import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { readFileSync } from 'fs';
const cluster = require('cluster');
const os = require('os');
const numCPUs = os.cpus().length;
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
 
  if (cluster.isMaster) {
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
    await app.listen(8000);
    console.log(`Worker ${process.pid} started`);
  }
 }
 bootstrap();
 