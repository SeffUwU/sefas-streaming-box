import { AppConfig } from "@/config/config";
import { getServerAuthSession } from "@/server/auth";
import axios from "axios";
import { cookies, headers } from "next/headers";

const token = "";

export const APIClient = axios.create({
  baseURL: AppConfig.PUBLIC_API_URL,
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

APIClient.interceptors.request.use(
  async function (config) {
    const session = await getServerAuthSession();
    config.headers["Authorization"] = `Bearer ${session?.user.accessToken}`;

    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

const interceptor = APIClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response.status !== 401) {
      return Promise.reject(error);
    }
    const session = await getServerAuthSession();
    if (!session) {
      return Promise.reject(error);
    }

    APIClient.interceptors.response.eject(interceptor);

    cookies().set("refreshTkn", session?.user.refreshToken!, { expires: 0 });

    APIClient.post("usr-auth/refresh-tkn", undefined, {
      withCredentials: true,
    })
      .then((response) => {
        error.response.config.headers["Authorization"] =
          "Bearer " + response.data.accessToken;
        return axios(error.response.config);
      })
      .catch((error2) => {
        return Promise.reject(error2);
      });
  }
);
