import { Body, Controller, Get, Post, Req, Res } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ApiTags } from '@nestjs/swagger';
import { FastifyReply, FastifyRequest } from 'fastify';
import { AuthGuard } from 'src/decorators/authGuard.decorator';
import { TokenPayload } from 'src/decorators/tokenPayload.decorator';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';
import { AuthService } from './auth.service';
import { CreateUserDto, LoginDto } from './dto/user.dto';
import addRefreshTokenCookie from 'src/helpers/addRefreshToken';

const SECONDS_IN_15_DAYS = 1_296_000;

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

    addRefreshTokenCookie(res, refreshToken, SECONDS_IN_15_DAYS);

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

    addRefreshTokenCookie(res, refreshToken, SECONDS_IN_15_DAYS);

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

  @Get('log-out')
  async logout(@Res({ passthrough: true }) res: FastifyReply) {
    res.clearCookie('refreshToken');

    return true;
  }
}
