import { ConfigService } from '@nestjs/config';
import { User } from 'src/auth/entities/user';
import { UploadedVideo } from 'src/uploading/entities/uploadedVideo.entity';

export const utilizedEntities = [User, UploadedVideo];

export const typeOrmConfigFactory = (config: ConfigService) => ({
  type: 'postgres' as const,
  host: config.getOrThrow('POSTGRES_HOST'),
  port: +config.getOrThrow('POSTGRES_PORT'),
  username: config.getOrThrow('POSTGRES_USER'),
  password: config.getOrThrow('POSTGRES_PASSWORD'),
  database: config.getOrThrow('POSTGRES_DB'),
  entities: utilizedEntities,
  synchronize: false,
});
