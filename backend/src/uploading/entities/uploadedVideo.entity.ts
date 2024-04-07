import { ApiProperty, OmitType } from '@nestjs/swagger';
import { User } from 'src/auth/entities/user';
import { ExtendedBaseEntity } from 'src/shared/entities/extendedBaseEntity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import {
  TranscodedStatusEnum,
  UploadedVideoStatusEnum,
  VisibilityStatusEnum,
} from '../enums/uploaded.enums';

@Entity()
export class UploadedVideo extends ExtendedBaseEntity {
  @ApiProperty({
    description: 'Uploaded video ID',
    example: '7b15940c-0fb8-46af-b745-e4923cc4a1f5',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ApiProperty({
    description: 'Displayed name',
    example: 'Adventures 2023 03 12',
  })
  @Column()
  name: string;

  @ApiProperty({
    description: 'Original filename',
    example: 'My_vrChat_adventures.2023.03.12.mp4',
  })
  @Column()
  filename: string;

  @ApiProperty({
    description: 'File hash (of first chunk)',
    example: 'My_vrChat_adventures.2023.03.12.mp4',
  })
  @Column({ unique: true })
  hash: string;

  @ApiProperty({
    description: 'Uploaded video status',
    example: UploadedVideoStatusEnum.DONE,
  })
  @Column({
    enum: UploadedVideoStatusEnum,
    default: UploadedVideoStatusEnum.IN_PROGRESS,
  })
  status: UploadedVideoStatusEnum;

  @ApiProperty({
    description: 'Total number of chunks',
    example: 382,
  })
  @Column()
  chunks: number;

  @ApiProperty({
    description: 'Last successful chunk',
    example: 47,
  })
  @Column({ default: 1 })
  currentChunk: number;

  @ApiProperty({
    description: 'Chunk size of initial upload in bytes',
    example: 5_242_880, // 5MB
  })
  @Column()
  chunkSize: number; // bytes

  @ApiProperty({
    description: 'Total file size',
    example: 5_242_880, // 5MB
  })
  @Column({ type: 'bigint' })
  size: number; // bytes

  @ApiProperty({
    description: 'File extension',
    example: 'video/mp4', // 5MB
  })
  @Column({ nullable: true })
  mimeType: string; // bytes

  @ApiProperty({
    description: 'Transcode status',
    required: false,
  })
  @Column({
    enum: TranscodedStatusEnum,
    default: TranscodedStatusEnum.NOT_TRANSCODED,
  })
  transcodedStatus: TranscodedStatusEnum;

  @ApiProperty({
    description: 'Error reason during transcoding',
    readOnly: true,
  })
  @Column({ type: 'text', nullable: true })
  errorReason: string;

  @ApiProperty({
    description: 'Uploader',
    example: OmitType(User, ['accessKey']),
  })
  @ManyToOne(() => User)
  @JoinColumn()
  user: User;

  @ApiProperty({
    description: 'Uploader ID',
    example: '7b15940c-0fb8-46af-b745-e4923cc4a1f5', // 5MB
  })
  @Column()
  userId: string;

  @Column({ enum: VisibilityStatusEnum, default: VisibilityStatusEnum.PRIVATE })
  visibility: VisibilityStatusEnum;
}
