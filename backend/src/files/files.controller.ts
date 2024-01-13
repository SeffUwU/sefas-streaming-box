import { Controller, Get, UseGuards } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TokenGuard } from 'src/guards/TokenGuard';
import { FileService } from './files.service';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Files')
@UseGuards(TokenGuard)
@Controller('files')
export class FileController {
  constructor(
    private readonly fileService: FileService,
    private readonly configService: ConfigService,
  ) {}
  @Get('list')
  getFileList() {
    const publicFolder = this.configService.getOrThrow(
      'PUBLIC_FOLDER_LOCATION',
    );
    return this.fileService.getFilesTree(publicFolder);
  }
}
