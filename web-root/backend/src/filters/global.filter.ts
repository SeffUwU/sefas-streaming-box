import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { FastifyReply, FastifyRequest } from 'fastify';
import { isQueryFailedError } from 'src/decorators/isQueryFailed.decorator';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<FastifyReply>();
    const request = ctx.getRequest<FastifyRequest>();
    console.error(exception);
    if (exception instanceof HttpException) {
      const status = exception.getStatus();

      response.status(status).send({
        statusCode: status,
        timestamp: new Date().toISOString(),
        path: request.url,
        message: exception.message,
      });
    }

    if (isQueryFailedError(exception)) {
      if (exception.code === '23505') {
        return response.status(500).send({
          statusCode: 409,
          timestamp: new Date().toISOString(),
          message: exception.message,
        });
      }
    }

    response.status(500).send({
      statusCode: 500,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
