import { Injectable, NotFoundException } from '@nestjs/common';
import * as fsPromises from 'fs/promises';
import { join, normalize, parse, resolve } from 'path';
import { BaseFile, ExtendedFile } from './types/types';
import {
  ReadStream,
  StatOptions,
  Stats,
  constants,
  createReadStream,
} from 'fs';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { UploadedVideo } from 'src/uploading/entities/uploadedVideo.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';
import { RoleEnum } from 'src/auth/enums/enums';

@Injectable()
export class FileService {
  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(UploadedVideo)
    private readonly uploadedVideoRepository: Repository<UploadedVideo>,
  ) {
    require('cachedfs').patchInPlace({
      skipUnimplemented: true,
      maxAge: 1000 * 60, // 60 seconds
    });
  }

  async getFilesTree(dir: string): Promise<ExtendedFile | BaseFile[]> {
    const publicFolder = this.configService.getOrThrow(
      'PUBLIC_FOLDER_LOCATION',
    );
    return (await Promise.all(
      (await fsPromises.readdir(normalize(dir), { withFileTypes: true }))
        .filter((child) => child.isDirectory() || child.name.endsWith('.mp4')) // skip non  mp4
        .map(async (child) => {
          const base = parse(child.name).base;
          const path = resolve(dir, child.name).replace(
            publicFolder,
            '%%BASE_FOLDER%%',
          ); // keep them paths secret! (somewhat)
          return child.isDirectory()
            ? {
                base,
                path,
                children: await this.getFilesTree(join(dir, child.name)),
              }
            : { base, path };
        }),
    )) as any;
  }

  statFile(
    path: string,
    opts?: StatOptions & { bigint?: false },
  ): Promise<Stats> {
    return fsPromises.stat(normalize(path), opts);
  }

  createReadStream(
    path: string,
    opts?: BufferEncoding | fsPromises.CreateReadStreamOptions,
  ): ReadStream {
    return createReadStream(normalize(path), opts);
  }

  async appendToFile(path: string, chunk: Buffer) {
    try {
      await fsPromises.access(path, constants.F_OK);
      await fsPromises.appendFile(path, chunk);
    } catch {
      const split = path.split('/');
      const newPath = path.replace(`/${split[split.length - 1]}`, '');
      await fsPromises.mkdir(newPath, { recursive: true });
      await fsPromises.writeFile(path, chunk, {});
    }
  }

  async existsPromise(path: string): Promise<boolean> {
    try {
      await fsPromises.access(path);
      return true;
    } catch {
      return false;
    }
  }

  async deleteFile(id: string, tokenPayload: TokenPayloadType) {
    const foundVideo = await this.uploadedVideoRepository.findOne({
      where: {
        id,
      },
      relations: ['user'],
    });

    if (
      (!foundVideo || foundVideo.userId !== tokenPayload.id) &&
      tokenPayload.role !== RoleEnum.ADMIN
    ) {
      throw new NotFoundException('Uploaded video not found.');
    }

    const publicFolder = this.configService.getOrThrow(
      'PUBLIC_FOLDER_LOCATION',
    );

    await fsPromises.unlink(
      resolve(
        `${publicFolder}/${foundVideo.user.handle}/${
          foundVideo.id
        }.${foundVideo.mimeType.split('/').pop()}`,
      ),
    );

    await foundVideo.remove();

    return true;
  }
}
