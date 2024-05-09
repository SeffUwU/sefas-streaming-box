import {
  Controller,
  Get,
  Head,
  Request,
  Response,
  applyDecorators,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiTags } from '@nestjs/swagger';
import { FastifyReply, FastifyRequest } from 'fastify';
import { normalize } from 'path';
import { FileService } from 'src/files/files.service';

@ApiTags('Streaming')
@Controller('stream')
export class StreamingController {
  constructor(
    private readonly fileService: FileService,
    private readonly configService: ConfigService,
  ) {}
  @applyDecorators(Head('/*'), Get('/*'))
  async getFile(
    @Request() request: FastifyRequest,
    @Response() reply: FastifyReply,
  ) {
    const BASE_FOLDER = this.configService.getOrThrow('PUBLIC_FOLDER_LOCATION');
    const options: any = {};
    const sanitizedFilePath = normalize(decodeURIComponent(request.url))
      .replace('/stream', '')
      .replace('/api', '')
      .replace(/^(\.\.(\/|\\|$))+/, '')
      .replace(/\/..\//g, '/');
    const filePath = `${BASE_FOLDER}${sanitizedFilePath}`;
    const range = request.headers.range;
    let start, end;

    if (range) {
      const bytesPrefix = 'bytes=';
      if (range.startsWith(bytesPrefix)) {
        const bytesRange = range.substring(bytesPrefix.length);
        const parts = bytesRange.split('-');
        if (parts.length === 2) {
          const rangeStart = parts[0] && parts[0].trim();
          if (rangeStart && rangeStart.length > 0) {
            options.start = start = parseInt(rangeStart);
          }
          const rangeEnd = parts[1] && parts[1].trim();
          if (rangeEnd && rangeEnd.length > 0) {
            options.end = end = parseInt(rangeEnd);
          }
        }
      }
    }

    reply.header('Content-Type', 'video/mp4');

    const stat = await this.fileService.statFile(filePath).catch(() => {
      return null;
    });

    if (!stat) {
      console.error(`File stat error for ${filePath}.`);
      return reply.code(404).send();
    }

    let contentLength = stat.size;

    if (request.raw.method === 'HEAD') {
      return reply
        .code(200)
        .header('Accept-Ranges', 'bytes')
        .header('Content-Length', contentLength)
        .send();
    } else {
      let retrievedLength;
      if (start !== undefined && end !== undefined) {
        retrievedLength = end + 1 - start;
      } else if (start !== undefined) {
        retrievedLength = contentLength - start;
      } else if (end !== undefined) {
        retrievedLength = end + 1;
      } else {
        retrievedLength = contentLength;
      }

      reply
        .code(start !== undefined || end !== undefined ? 206 : 200)
        .header('Content-Length', retrievedLength);

      if (range !== undefined) {
        reply
          .header(
            'Content-Range',
            `bytes ${start || 0}-${end || contentLength - 1}/${contentLength}`,
          )
          .header('Accept-Ranges', 'bytes');
      }

      const fileStream = this.fileService.createReadStream(filePath, {
        start,
        end,
      });

      fileStream.on('error', (error) => {
        console.log(`Error reading file ${filePath}.`);
        console.log(error);
        reply.code(500).send();
      });

      return reply.send(fileStream);
    }
  }
}
