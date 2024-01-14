import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FastifyRequest } from 'fastify';
import { Observable } from 'rxjs';

@Injectable()
export class TokenGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const req: FastifyRequest = context.switchToHttp().getRequest();
    if (
      !req.headers.authorization ||
      req.headers.authorization !== this.configService.get('API_ACCESS_TOKEN')
    ) {
      throw new UnauthorizedException('Authorization token is missing');
    }

    return true;
  }
}
