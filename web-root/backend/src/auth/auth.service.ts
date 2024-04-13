import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { omit } from 'lodash';
import { Repository } from 'typeorm';
import { User } from './entities/user';
import { TokenPayloadType } from 'src/decorators/types/tokenPayload.type';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
  ) {}

  async signPayload(payload: object) {
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.config.getOrThrow('JWT_SECRET'),
        expiresIn: this.config.getOrThrow('JWT_ACCESS_EXPIRES_IN'),
      }),
      this.jwtService.signAsync(payload, {
        secret: this.config.getOrThrow('JWT_SECRET'),
        expiresIn: this.config.getOrThrow('JWT_REFRESH_EXPIRES_IN'),
      }),
    ]);

    return { accessToken, refreshToken };
  }

  async verify(token: string) {
    return this.jwtService.verifyAsync(token, {
      secret: this.config.getOrThrow('JWT_SECRET'),
    });
  }

  async login({ handle, accessKey }: Pick<User, 'accessKey' | 'handle'>) {
    const foundUser = await this.userRepository.findOneBy({
      handle,
      accessKey,
    });

    if (!foundUser) {
      throw new NotFoundException('User not found');
    }

    const payload = {
      id: foundUser.id,
      handle: foundUser.handle,
      role: foundUser.role,
    };

    const signed = await this.signPayload(payload);

    return { ...signed, foundUser: omit(foundUser, 'accessKey') };
  }

  async createUser({ accessKey, handle }: Pick<User, 'accessKey' | 'handle'>) {
    const createdUser = await this.userRepository
      .create({ accessKey, handle })
      .save();

    return { ...omit(createdUser, 'id') };
  }

  async getSelf(tokenPayload: TokenPayloadType) {
    const foundUser = await this.userRepository.findOneBy({
      id: tokenPayload.id,
    });

    return omit(foundUser, 'accessKey');
  }

  async refresh(refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedException(
        'Refresh token is not present in headers',
      );
    }

    const payload: TokenPayloadType = await this.verify(refreshToken).catch(
      () => {
        throw new UnauthorizedException('Refresh token invalid');
      },
    );
    const { handle, id, role } = payload;

    return this.signPayload({ handle, id, role });
  }
}
