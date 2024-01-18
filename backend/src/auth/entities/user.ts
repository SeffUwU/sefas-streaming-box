import { ApiProperty } from '@nestjs/swagger';
import { ExtendedBaseEntity } from 'src/shared/entities/extendedBaseEntity';
import { Column, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';
import { RoleEnum } from '../enums/enums';

@Entity()
export class User extends ExtendedBaseEntity {
  @ApiProperty({
    description: 'Users ID',
    example: '7b15940c-0fb8-46af-b745-e4923cc4a1f5',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'Users handle they use for authentification',
    example: 'seffa',
  })
  @Column({ unique: true })
  handle: string;

  @Index()
  @Column({ default: RoleEnum.USER, enum: RoleEnum })
  role: RoleEnum;

  @ApiProperty({
    description: 'Users accessToken that they use for authentification',
    example: 'QXtTJkwFvX8NJscj6nLCtxOIwONmbJwkhs4B2QOCc6yQZh0wAj',
  })
  @Column()
  accessKey: string;
}
