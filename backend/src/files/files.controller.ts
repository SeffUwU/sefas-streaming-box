import { Controller, Get, Param, Request, Response } from '@nestjs/common';
import { FileService } from './files.service';
import { ConfigService } from '@nestjs/config';
import { get } from 'http';
import { FastifyReply, FastifyRequest } from 'fastify';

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
