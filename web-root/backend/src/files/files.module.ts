import { Module } from '@nestjs/common';
import { FileService } from './files.service';
import { FileController } from './files.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadedVideo } from 'src/uploading/entities/uploadedVideo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UploadedVideo])],
  controllers: [FileController],
  providers: [FileService],
  exports: [FileService],
})
export class FileModule {}
