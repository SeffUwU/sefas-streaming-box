import { Controller, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { TokenPayload } from 'src/decorators/tokenPayload.decorator';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';
import { TranscodingService } from './transcoding.service';
import { AuthGuard } from 'src/decorators/authGuard.decorator';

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
  getStatus(@TokenPayload() tokenPayload: TokenPayloadType) {
    return this.transcodingService.getInternalQueueArray().length;
  }
}
