import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfigFactory } from './consts/typeormConfig';
import { FileModule } from './files/files.module';
import { StreamingModule } from './streaming/streaming.module';
import { AuthModule } from './auth/auth.module';
import { UploadingModule } from './uploading/uploading.module';
import { TranscodingModule } from './transcoding/transcoding.module';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: typeOrmConfigFactory,
    }),
    AuthModule,
    FileModule,
    StreamingModule,
    UploadingModule,
    TranscodingModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
