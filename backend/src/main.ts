import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { TokenGuard } from './guards/TokenGuard';
const certOptions = {
  // cert: fs.readFileSync(`C:/Certbot/live/${host}/fullchain.pem`, "utf-8"),
  // key: fs.readFileSync(`C:/Certbot/live/${host}/privkey.pem`, "utf-8"),
};
async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
    new FastifyAdapter({
      logger: false,
      // https: { ...certOptions, allowHTTP1: true },
      // http2: true,
    }),
  );
  app.enableCors({ origin: '*' });
  app.setGlobalPrefix('api');
  await app.listen(3000);
}
bootstrap();
