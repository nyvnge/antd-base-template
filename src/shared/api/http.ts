import axios, { isAxiosError } from "axios";
import { config } from "@/app/config";
import { useSessionStore } from "@/shared/auth/session";
import { useServiceStatusStore } from "../stores/useServiceStatusStore";

export const http = axios.create({
  baseURL: config.apiUrl,
  timeout: 30_000,
});

http.interceptors.request.use((request) => {
  const token = useSessionStore.getState().session?.accessToken;
  if (token) request.headers.Authorization = `Bearer ${token}`;
  return request;
});

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (isAxiosError(error)) {
      const status = error.response?.status;

      if (
        !error.response ||
        status === 502 ||
        status === 503 ||
        status === 504
      ) {
        useServiceStatusStore.getState().markDown();
      }

      if (status === 401) {
        useSessionStore.getState().clearSession();
      }
    }
    return Promise.reject(error);
  },
);
