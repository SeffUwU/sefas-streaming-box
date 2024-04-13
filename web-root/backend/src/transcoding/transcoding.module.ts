import { FluentFfmpegModule } from '@mrkwskiti/fluent-ffmpeg-nestjs';
import { Logger, Module, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as fsPromises from 'fs/promises';
import { resolve } from 'path';
import { FileModule } from 'src/files/files.module';
import { FileService } from 'src/files/files.service';
import { UploadedVideo } from 'src/uploading/entities/uploadedVideo.entity';
import { TranscodingController } from './transcoding.controller';
import { TranscodingService } from './transcoding.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { typeOrmConfigFactory } from 'src/consts/typeormConfig';
import { AuthModule } from 'src/auth/auth.module';

const DURABLE_FILENAME = 'durable_ids';
export const DURABLE_PATH = resolve(`${__dirname}/${DURABLE_FILENAME}`);

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: typeOrmConfigFactory,
    }),
    AuthModule,
    TypeOrmModule.forFeature([UploadedVideo]),
    FileModule,
    FluentFfmpegModule.forRoot(),
  ],
  controllers: [TranscodingController],
  providers: [TranscodingService],
})
export class TranscodingModule implements OnModuleInit, OnModuleDestroy {
  constructor(
    private readonly fileService: FileService,
    private readonly transcodingService: TranscodingService,
  ) {}

  private readonly logger = new Logger(TranscodingModule.name);

  async onModuleInit() {
    const durableExists = await this.fileService.existsPromise(DURABLE_PATH);

    if (!durableExists) {
      this.logger.warn('Transcoding IDs file is missing');
      this.logger.warn('Creating new one...');
      await fsPromises.writeFile(DURABLE_PATH, '');
    } else {
      this.logger.log('Transcoding IDs file check OK');
    }

    const readIds = (await fsPromises.readFile(DURABLE_PATH))
      .toString()
      .split('\n')
      .filter(Boolean);

    this.transcodingService.setInternalQueueArray(readIds);

    this.transcodingService.startInternalQueueProcessing();
  }

  async onModuleDestroy() {
    const newIds = this.transcodingService.getInternalQueueArray().join('\n');

    try {
      await fsPromises.writeFile(DURABLE_PATH, newIds);
    } catch (err: unknown) {
      this.logger.error(err);
      this.logger.warn('LAST SAVE EFFORT');
    }
  }
}
