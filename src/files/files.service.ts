import { Injectable } from '@nestjs/common';
import * as fsPromises from 'fs/promises';
import { join, parse, resolve } from 'path';
import { BaseFile, ExtendedFile } from './types/types';
import { ReadStream, StatOptions, Stats, createReadStream } from 'fs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class FileService {
  constructor(private readonly configService: ConfigService) {}
  async getFilesTree(dir: string): Promise<ExtendedFile | BaseFile[]> {
    const publicFolder = this.configService.getOrThrow(
      'PUBLIC_FOLDER_LOCATION',
    );
    return await Promise.all(
      (await fsPromises.readdir(dir, { withFileTypes: true }))
        .filter((child) => !child.name.endsWith('.mp4')) // skip non  mp4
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
    );
  }

  statFile(
    path: string,
    opts?: StatOptions & { bigint?: false },
  ): Promise<Stats> {
    return fsPromises.stat(path, opts);
  }

  createReadStream(
    path: string,
    opts?: BufferEncoding | fsPromises.CreateReadStreamOptions,
  ): ReadStream {
    return createReadStream(path, opts);
  }
}
