import { Module } from '@nestjs/common';
import { StreamingController } from './streaming.controller';
import { FileModule } from 'src/files/files.module';

@Module({
  imports: [FileModule],
  controllers: [StreamingController],
  providers: [],
  exports: [],
})
export class StreamingModule {}
