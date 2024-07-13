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
  role: RoleEnum;
}

export enum RoleEnum {
  ADMIN = "ADMIN",
  USER = "USER",
}

export type TokenPayloadType = User;

export enum UploadedVideoStatusEnum {
  FAILED = "FAILED",
  DONE = "DONE",
  IN_PROGRESS = "IN_PROGRESS",
}

export enum TranscodedStatusEnum {
  NOT_TRANSCODED = "NOT_TRANSCODED",
  IN_PROGRESS = "IN_PROGRESS",
  TRANSCODED = "TRANSCODED",
  ERROR = "ERROR",
}

// qaNlEhIYOeKG7sEI
export type LoginResponse = {
  id: string;
  createdAt: string;
  updatedAt: string;
  handle: string;
  role: RoleEnum;
  accessToken: string;
};
