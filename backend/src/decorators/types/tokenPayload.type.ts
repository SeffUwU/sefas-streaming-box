import { User } from 'src/auth/entities/user';

export type TokenPayloadType = Pick<User, 'id' | 'handle' | 'role'>;
