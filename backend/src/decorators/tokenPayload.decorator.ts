import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { User } from 'src/auth/entities/user';

export const TokenPayload = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();

    return request.user as Pick<User, 'id' | 'accessKey' | 'handle'>;
  },
);

export type TokenPayloadType = Pick<User, 'id' | 'accessKey' | 'handle'>;
