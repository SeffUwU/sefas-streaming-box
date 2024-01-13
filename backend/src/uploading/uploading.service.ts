import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { UploadedVideo } from './entities/uploadedVideo.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/auth/entities/user';
import { MemoryStorageFile } from '@blazity/nest-file-fastify';
import { createHash } from 'crypto';
import { UploadDto } from './dto/upload.dto';
import { FileService } from 'src/files/files.service';
import { TokenPayloadType } from 'src/decorators/tokenPayload.decorator';
import { ConfigService } from '@nestjs/config';
import { UploadedVideoStatusEnum } from './enums/uploaded.enums';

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

    const createdUpload = await this.uploadingVideoRepository
      .create({
        ...body,
        userId: tokenPayload.id,
        hash,
      })
      .save();

    await this.fileService.appendToFile(
      `${this.publicFolder}/${tokenPayload.handle}/${createdUpload.id}`,
      chunk.buffer,
    );

    return createdUpload;
  }

  async continueUpload(
    chunk: MemoryStorageFile,
    id: string,
    tokenPayload: TokenPayloadType,
  ) {
    const foundUpload = await this.uploadingVideoRepository.findOneBy({ id });

    if (!foundUpload) {
      throw new NotFoundException('Upload not found');
    }

    foundUpload.currentChunk += 1;

    if (foundUpload.currentChunk > foundUpload.chunks) {
      throw new ConflictException('File has been fully uploaded.');
    }

    if (foundUpload.currentChunk === foundUpload.chunks) {
      foundUpload.status = UploadedVideoStatusEnum.DONE;
    }

    await foundUpload.save();

    await this.fileService.appendToFile(
      `${this.publicFolder}/${tokenPayload.handle}/${foundUpload.id}`,
      chunk.buffer,
    );

    return foundUpload;
  }
}
