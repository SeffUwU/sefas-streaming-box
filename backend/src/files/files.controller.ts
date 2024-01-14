import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/decorators/authGuard.decorator';
import { FileService } from './files.service';

@ApiTags('Files')
@AuthGuard()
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
