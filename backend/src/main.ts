import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { readFileSync } from 'fs';
const certOptions = {
  cert: readFileSync(`C:/Certbot/live/sefa.fun/fullchain.pem`, "utf-8"),
  key: readFileSync(`C:/Certbot/live/sefa.fun/privkey.pem`, "utf-8"),
};
async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
    new FastifyAdapter({
      logger: false,
      https: { ...certOptions, allowHTTP1: true },
      http2: true,
    }),
  );
  await app.listen(8000);
}
bootstrap();
