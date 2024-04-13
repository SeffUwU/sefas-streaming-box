import { Ffmpeg, InjectFluentFfmpeg } from '@mrkwskiti/fluent-ffmpeg-nestjs';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as fsPromises from 'fs/promises';
import { resolve } from 'path';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';
import { FileService } from 'src/files/files.service';
import { UploadedVideo } from 'src/uploading/entities/uploadedVideo.entity';
import { TranscodedStatusEnum } from 'src/uploading/enums/uploaded.enums';
import { Repository } from 'typeorm';
import { DURABLE_PATH } from './transcoding.module';

@Injectable()
export class TranscodingService {
  constructor(
    @InjectRepository(UploadedVideo)
    private readonly uploadingVideoRepository: Repository<UploadedVideo>,
    private readonly fileService: FileService,
    private readonly configService: ConfigService,
    @InjectFluentFfmpeg()
    private readonly fluentFfmpeg: Ffmpeg,
  ) {}

  private queue: string[] = [];
  private queueBusy: boolean = false;
  private separator: string = '&sep&';

  private readonly logger = new Logger(TranscodingService.name);

  setInternalQueueArray(ids: string[]) {
    this.queue = ids;
  }

  getInternalQueueArray(): string[] {
    return this.queue;
  }

  startInternalQueueProcessing() {
    this.logger.log(
      `Starting transcoding queue effort. (Entities to process: ${this.queue.length})`,
    );
    setInterval(this.update.bind(this), 5000);
  }

  async addToQueue(id: string, tokenPayload: TokenPayloadType) {
    const foundVideo = await this.uploadingVideoRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    this.queue.push(`${id}${this.separator}${foundVideo.user.handle}`);

    await this.uploadingVideoRepository.update(
      { id },
      { transcodedStatus: TranscodedStatusEnum.IN_PROGRESS },
    );
    await fsPromises.writeFile(DURABLE_PATH, this.queue.join('\n'));
  }

  async shiftFromQueue() {
    this.queue.shift();
    await fsPromises.writeFile(DURABLE_PATH, this.queue.join('\n'));
  }

  async update() {
    try {
      if (this.queueBusy || !this.queue.length) {
        return;
      }

      this.queueBusy = true;

      // don't mutate array yet
      const queueMember = this.queue.slice().shift();
      const [id, handle] = queueMember.split(this.separator);
      this.logger.log(`Started transcoding effort for: \`${id}\``);

      const foundUploadedVideo = await this.uploadingVideoRepository.findOneBy({
        id,
      });

      if (!foundUploadedVideo) {
        this.logger.error(`Missing video to encode with ID: \`${id}\``);
        this.shiftFromQueue();

        return;
      }

      const ffmpegCommand = this.fluentFfmpeg();
      // original command: ffmpeg -i "%%a" -movflags +faststart -c:v libx264 -crf 27 -preset veryfast -c:a aac -threads 0 "%%~pa%%~na.mp4"

      const resolvedPathWithExt = resolve(
        `${this.configService.getOrThrow(
          'PUBLIC_FOLDER_LOCATION',
        )}/${handle}/${id}.${foundUploadedVideo.mimeType.split('/').pop()}`,
      );
      const resolvedPathNoExt = resolve(
        `${this.configService.getOrThrow(
          'PUBLIC_FOLDER_LOCATION',
        )}/${handle}/${id}`,
      );
      await this.uploadingVideoRepository.update(
        { id },
        { transcodedStatus: TranscodedStatusEnum.IN_PROGRESS },
      );

      await fsPromises.rename(
        resolvedPathWithExt,
        resolvedPathWithExt + '.temp',
      );
      ffmpegCommand
        .input(resolvedPathWithExt + '.temp')
        .videoCodec('libx264')
        .addOptions([
          '-movflags faststart',
          '-profile:v baseline',
          '-crf 23',
          '-preset veryfast',
          '-c:a aac',
          '-threads 0',
          '-y',
        ])
        .on(
          'end',
          (async () => {
            await fsPromises.unlink(resolvedPathWithExt + '.temp');

            await this.uploadingVideoRepository.update(
              { id },
              {
                transcodedStatus: TranscodedStatusEnum.TRANSCODED,
                mimeType: 'video/mp4',
              },
            );

            this.shiftFromQueue();
            this.queueBusy = false;
            this.logger.log(`Transcoding effort finished for: \`${id}\``);
          }).bind(this),
        )
        .on(
          'error',
          (async (err) => {
            this.logger.error(`Transcoding effort failed for: \`${id}\``);
            this.logger.error(err);

            this.shiftFromQueue();

            this.uploadingVideoRepository.update(
              { id },
              {
                transcodedStatus: TranscodedStatusEnum.ERROR,
                errorReason: String(err),
              },
            );
          }).bind(this),
        )
        .output(resolvedPathNoExt + '.mp4')
        .run();
    } catch (err: unknown) {
      this.logger.error('Transcoding effort failed:');
      this.logger.error(err);
    }
  }
}
