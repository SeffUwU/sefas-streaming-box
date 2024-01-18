import {
  FileInterceptor,
  MemoryStorageFile,
  UploadedFile,
} from '@blazity/nest-file-fastify';
import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiConsumes,
  ApiParam,
  ApiResponse,
  ApiTags,
  OmitType,
} from '@nestjs/swagger';
import { AuthGuard } from 'src/decorators/authGuard.decorator';
import { TokenPayload } from 'src/decorators/tokenPayload.decorator';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';
import { ContinueUploadDto, UploadDto } from './dto/upload.dto';
import { UploadedVideo } from './entities/uploadedVideo.entity';
import { UploadingService } from './uploading.service';

@ApiBearerAuth()
@AuthGuard()
@ApiTags('Uploading')
@Controller('upl')
export class UploadingController {
  constructor(private readonly uploadingService: UploadingService) {}
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('chunk'))
  @ApiResponse({
    status: 201,
    description: 'The record has been successfully created.',
    type: OmitType(UploadedVideo, ['user']),
  })
  @Post('initial')
  async initialUpload(
    @UploadedFile('chunk') chunk: MemoryStorageFile,
    @TokenPayload() tokenPayload: TokenPayloadType,
    @Body() body: UploadDto,
  ) {
    return this.uploadingService.initialUpload(chunk, tokenPayload, body);
  }

  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FileInterceptor('chunk'))
  @ApiResponse({
    status: 201,
    description: 'The record has been successfully created.',
    type: OmitType(UploadedVideo, ['user']),
  })
  @ApiParam({
    name: 'id',
    description: 'Uploaded video ID to resume upload',
    required: true,
    type: String,
  })
  @Post('continue/:id')
  async continueUpload(
    @Param('id', new ParseUUIDPipe()) id: string,
    @UploadedFile('chunk') chunk: MemoryStorageFile,
    @Body() _body: ContinueUploadDto,
    @TokenPayload() tokenPayload: TokenPayloadType,
  ) {
    return this.uploadingService.continueUpload(chunk, id, tokenPayload);
  }

  @Get('all')
  async getAll(@TokenPayload() tokenPayload: TokenPayloadType) {
    return this.uploadingService.getAll(tokenPayload);
  }
}
