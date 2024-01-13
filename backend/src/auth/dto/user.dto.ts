import { PickType } from '@nestjs/swagger';
import { User } from '../entities/user';

export class LoginDto extends PickType(User, ['handle', 'accessKey']) {}
export class CreateUserDto extends PickType(User, ['handle', 'accessKey']) {}
