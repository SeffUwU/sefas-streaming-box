import { Controller, Delete, Param, ParseUUIDPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/decorators/authGuard.decorator';
import { FileService } from './files.service';
import { TokenPayload } from 'src/decorators/tokenPayload.decorator';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';

@ApiTags('Files')
@AuthGuard()
@Controller('files')
export class FileController {
  constructor(
    private readonly fileService: FileService,
    private readonly configService: ConfigService,
  ) {}

  @Delete(':id')
  getFileList(
    @Param('id', new ParseUUIDPipe()) id: string,
    @TokenPayload() tokenPayload: TokenPayloadType,
  ) {
    return this.fileService.deleteFile(id, tokenPayload);
  }
}
