import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiTags } from '@nestjs/swagger';
import { FastifyReply, FastifyRequest } from 'fastify';
import { AuthGuard } from 'src/decorators/authGuard.decorator';
import { TokenPayload } from 'src/decorators/tokenPayload.decorator';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';
import { convertStringTimeToSeconds } from 'src/helpers/helpers';
import { AuthService } from './auth.service';
import { CreateUserDto, LoginDto } from './dto/user.dto';
import addRefreshToken from 'src/helpers/addRefreshToken';

@ApiTags('User & Auth')
@Controller('usr-auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {}
  @Post('log-in')
  async login(
    @Body() body: LoginDto,
    @Res({ passthrough: true }) res: FastifyReply,
  ) {
    const { accessToken, refreshToken, foundUser } =
      await this.authService.login(body);

    const expireSeconds = convertStringTimeToSeconds(
      this.config.getOrThrow('JWT_REFRESH_EXPIRES_IN'),
    );
    addRefreshToken(res, refreshToken, expireSeconds);

    return { ...foundUser, accessToken };
  }

  @Post('refresh-tkn')
  async refreshToken(
    @Req() req: FastifyRequest,
    @Res({ passthrough: true }) res: FastifyReply,
  ) {
    const { accessToken, refreshToken } = await this.authService.refresh(
      req.cookies?.refreshToken,
    );

    const expireSeconds = convertStringTimeToSeconds(
      this.config.getOrThrow('JWT_REFRESH_EXPIRES_IN'),
    );
    addRefreshToken(res, refreshToken, expireSeconds);

    return { accessToken };
  }

  @AuthGuard()
  @Post('create-usr')
  async createUser(@Body() body: CreateUserDto) {
    return this.authService.createUser(body);
  }

  @AuthGuard()
  @Get('self')
  async getSelf(@TokenPayload() tokenPayload: TokenPayloadType) {
    return this.authService.getSelf(tokenPayload);
  }
}
