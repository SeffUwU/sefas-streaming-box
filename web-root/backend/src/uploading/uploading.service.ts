import { MemoryStorageFile } from '@blazity/nest-file-fastify';
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { createHash } from 'crypto';
import { groupBy } from 'lodash';
import { User } from 'src/auth/entities/user';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';
import { FileService } from 'src/files/files.service';
import { Repository } from 'typeorm';
import { UploadDto } from './dto/upload.dto';
import { UploadedVideo } from './entities/uploadedVideo.entity';
import {
  TranscodedStatusEnum,
  UploadedVideoStatusEnum,
} from './enums/uploaded.enums';

@Injectable()
export class UploadingService {
  constructor(
    @InjectRepository(UploadedVideo)
    private readonly uploadingVideoRepository: Repository<UploadedVideo>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly fileService: FileService,
    private readonly configService: ConfigService,
  ) {}
  protected publicFolder: string = this.configService.getOrThrow(
    'PUBLIC_FOLDER_LOCATION',
  );

  async initialUpload(
    chunk: MemoryStorageFile,
    tokenPayload: TokenPayloadType,
    body: UploadDto,
  ) {
    const hash = createHash('sha256')
      .update(String(chunk.buffer))
      .digest('hex');

    const foundUpload = await this.uploadingVideoRepository.findOneBy({ hash });

    if (foundUpload) {
      return foundUpload;
    }

    const isLastChunk = Math.ceil(body.size / body.chunkSize) === 1;
    const extension = body?.mimeType.split('/').pop();
    const createdUpload = await this.uploadingVideoRepository
      .create({
        ...body,
        filename: body.name, // temp
        userId: tokenPayload.id,
        status: isLastChunk
          ? UploadedVideoStatusEnum.DONE
          : UploadedVideoStatusEnum.IN_PROGRESS,
        transcodedStatus:
          extension === 'mp4'
            ? TranscodedStatusEnum.TRANSCODED
            : TranscodedStatusEnum.NOT_TRANSCODED,
        hash,
      })
      .save();

    await this.fileService.appendToFile(
      `${this.publicFolder}/${tokenPayload.handle}/${createdUpload.id}${
        extension ? `.${extension}` : ''
      }`,
      chunk.buffer,
    );

    return createdUpload;
  }

  async continueUpload(
    chunk: MemoryStorageFile,
    id: string,
    tokenPayload: TokenPayloadType,
  ) {
    const foundUpload = await this.uploadingVideoRepository.findOne({
      where: {
        id,
      },
      relations: ['user'],
    });

    if (!foundUpload) {
      throw new NotFoundException('Upload not found');
    }
    const nextChunk = foundUpload.currentChunk + 1;
    foundUpload.currentChunk = nextChunk;

    if (foundUpload.currentChunk > foundUpload.chunks) {
      throw new ConflictException('File has been fully uploaded.');
    }

    if (nextChunk === foundUpload.chunks) {
      foundUpload.status = UploadedVideoStatusEnum.DONE;
    }

    await foundUpload.save();
    const extension = foundUpload?.mimeType.split('/').pop();

    await this.fileService.appendToFile(
      `${this.publicFolder}/${foundUpload.user.handle}/${foundUpload.id}${
        extension ? `.${extension}` : ''
      }`,
      chunk.buffer,
    );

    return foundUpload;
  }

  async getAll(tokenPayload: TokenPayloadType) {
    const foundVideos = await this.uploadingVideoRepository.find({
      ...(tokenPayload.role === 'USER' && {
        where: {
          user: { handle: tokenPayload.handle },
        },
      }),
      relations: ['user'],
    });

    return groupBy(foundVideos, 'user.handle');
  }
}
