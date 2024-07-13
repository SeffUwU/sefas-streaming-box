"use server";

import { APIClient } from "@/services/axios.client";
import { BaseFile, ExtendedFile } from "@/types/backend";
import { UploadedVideo } from "@/types/user";
type Response = { [key: string]: UploadedVideo[] };
export async function getFileList(): Promise<Response> {
  const request = await APIClient.get<Response>("/upl/all").catch((error) => {
    return error;
  });

  return request.data;
}
