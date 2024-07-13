import { AppConfig } from "@/config/config";
import { APIClient } from "./axios.client";
import { LoginResponse, User } from "@/types/user";
import { cookies } from "next/headers";

export class UserService {
  static async authenticate(handle: string, accessKey: string) {
    console.log(handle, accessKey, AppConfig);
    const response = await APIClient.post<LoginResponse>(
      "/usr-auth/log-in",
      {
        handle,
        accessKey,
      },
      { withCredentials: true }
    );
    return {
      response,
      refreshToken: response.headers["set-cookie"]
        ?.toString()
        .split("=")[1]
        .split(";")[0],
    };
  }
}
