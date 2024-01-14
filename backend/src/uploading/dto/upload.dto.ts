import { ApiProperty, PickType } from '@nestjs/swagger';
import { UploadedVideo } from '../entities/uploadedVideo.entity';

export class UploadDto extends PickType(UploadedVideo, [
  'chunkSize',
  'filename',
  'size',
  'chunks',
  'name',
  'mimeType',
]) {
  @ApiProperty({ type: 'string', format: 'binary' })
  chunk: any;
}

export class ContinueUploadDto extends PickType(UploadDto, ['chunk']) {}
