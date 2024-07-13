import NextAuth, { DefaultSession, DefaultJWT } from "next-auth";
import { JWT } from "next-auth/jwt";
import { RoleEnum, TokenPayloadType } from "./user";

declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      id: string;
      accessToken: string;
      refreshToken: string;
      role: RoleEnum;
    } & DefaultSession["user"];
  }

  interface User extends DefaultSession["user"] {
    handle: string;
    accessToken: string;
    refreshToken: string;
    role: RoleEnum;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user: TokenPayloadType & { accessToken: string; refreshToken: string };
  }
}
