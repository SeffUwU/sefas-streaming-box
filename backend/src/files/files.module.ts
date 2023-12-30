import { Module } from '@nestjs/common';
import { FileService } from './files.service';
import { FileController } from './files.controller';

@Module({
  imports: [],
  controllers: [FileController],
  providers: [FileService],
  exports: [FileService],
})
export class FileModule {}
