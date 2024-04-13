import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Response,
} from '@nestjs/common';
import { TokenPayload } from 'src/decorators/tokenPayload.decorator';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';
import { TranscodingService } from './transcoding.service';
import { AuthGuard } from 'src/decorators/authGuard.decorator';
import { FastifyReply } from 'fastify';

@AuthGuard()
@Controller('transcode')
export class TranscodingController {
  constructor(private readonly transcodingService: TranscodingService) {}

  @Post(':id')
  addToQueue(
    @Param('id', new ParseUUIDPipe()) id: string,
    @TokenPayload() tokenPayload: TokenPayloadType,
  ) {
    return this.transcodingService.addToQueue(id, tokenPayload);
  }

  @Get('queue-length')
  getStatus(
    @TokenPayload() tokenPayload: TokenPayloadType,
    @Response({ passthrough: true }) res: FastifyReply,
  ) {
    res.header('Cache-Control', 'no-cache');
    return this.transcodingService.getInternalQueueArray().length;
  }
}
