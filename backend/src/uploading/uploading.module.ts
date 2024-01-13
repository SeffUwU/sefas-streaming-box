import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UploadedVideo } from './entities/uploadedVideo.entity';
import { UploadingController } from './uploading.controller';
import { UploadingService } from './uploading.service';
import { User } from 'src/auth/entities/user';
import { FileModule } from 'src/files/files.module';

@Module({
  imports: [TypeOrmModule.forFeature([User, UploadedVideo]), FileModule],
  controllers: [UploadingController],
  providers: [UploadingService],
})
export class UploadingModule {}
