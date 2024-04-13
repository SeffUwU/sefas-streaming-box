import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { TokenPayloadType } from './types/tokenPayload.type';

export const TokenPayload = createParamDecorator(
  (_: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();

    return request.user as TokenPayloadType;
  },
);
