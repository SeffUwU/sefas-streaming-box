import type { TranscodedStatusEnum, UploadedVideoStatusEnum } from '../enums/enums';

export interface UploadedVideo {
	id: string;
	name: string;
	filename: string;
	hash: string;
	status: UploadedVideoStatusEnum;
	chunks: number;
	currentChunk: number;
	chunkSize: number;
	size: number;
	mimeType?: string;
	transcodedStatus: TranscodedStatusEnum;
	user: User;
	userId: string;
}

export interface User {
	id: string;
	handle: string;
	accessKey: string;
}

export enum RoleEnum {
    ADMIN = 'ADMIN',
    USER = 'USER',
  }

export type TokenPayloadType = User;

