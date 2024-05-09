import fastifyCookie, { FastifyCookieOptions } from '@fastify/cookie';
import multiPart from '@fastify/multipart';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { Cluster } from 'cluster';
import { readFileSync } from 'fs';
import { GlobalExceptionFilter } from './filters/global.filter';

const cluster = require('cluster') as Cluster;
const os = require('os');

let numCPUs = os.cpus().length;

export async function bootstrap(
  module: any,
  port: number,
  shouldCluster: boolean = true,
) {
  const IS_DEV = process.env?.NODE_ENV === 'dev';

  const app = await NestFactory.create<NestFastifyApplication>(
    module,
    new FastifyAdapter({
      logger: false,
      bodyLimit: 25 * 1024 * 1024, // 25mb
      ...(!IS_DEV && {
        https: {
          cert: readFileSync(
            `/etc/letsencrypt/live/npm-1/fullchain.pem`,
            'utf-8',
          ),
          key: readFileSync(
            `/etc/letsencrypt/live/npm-1/privkey.pem`,
            'utf-8',
          ),
          allowHTTP1: true,
        },
        http2: true,
      }),
    }),
  );

  app.setGlobalPrefix('api');

  await app.register(
    fastifyCookie as any,
    {
      secret: process.env.COOKIE_SECRET, // for cookies signature
    } as FastifyCookieOptions,
  );
  await app.register(multiPart as any);

  app.useGlobalFilters(new GlobalExceptionFilter());
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors({
    origin: process.env.ALLOWED_ORIGIN,
    credentials: true,
    exposedHeaders: 'Set-Cookie',
  });

  if (IS_DEV) {
    const config = new DocumentBuilder()
      .addBearerAuth()
      .setTitle('Streaming API')
      .setVersion('1.0')
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);
  }

  if (shouldCluster && cluster.isPrimary && !IS_DEV) {
    console.log(`Master ${process.pid} is running`);

    // Fork workers.
    for (let i = 0; i < numCPUs; i++) {
      cluster.fork();
    }

    cluster.on('exit', (worker, code, signal) => {
      console.log(`Worker ${worker.process.pid} died`);
    });
  } else {
    // Workers can share any TCP connection
    // In this case it is an HTTP server
    await app.listen(port, '0.0.0.0', () => {
      console.log(`Listening at ${port}`);
    });

    console.log(`Worker ${process.pid} started`);
  }
}
