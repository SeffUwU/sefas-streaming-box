import { Body, Controller, Post, Res } from '@nestjs/common';
import { CreateUserDto, LoginDto } from './dto/user.dto';
import { AuthService } from './auth.service';
import { convertStringTimeToSeconds } from 'src/helpers/helpers';
import { ConfigService } from '@nestjs/config';
import { FastifyReply } from 'fastify';
import { ApiTags } from '@nestjs/swagger';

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
    console.log(expireSeconds);
    res.setCookie('refreshToken', refreshToken, {
      maxAge: expireSeconds * 1000,
      httpOnly: true,
      secure: process.env?.NODE_ENV !== 'dev',
      expires: new Date(+new Date() + expireSeconds * 1000),
    });

    return { ...foundUser, accessToken };
  }

  @Post('create-usr')
  async createUser(@Body() body: CreateUserDto) {
    return this.authService.createUser(body);
  }
}
