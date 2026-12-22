import axios from "axios";
import {
  getAccessToken,
  getRefreshToken,
  saveTokens,
  clearTokens,
} from "./tokenService";
import { refreshToken } from "./authService";
import { notifySessionExpired } from "./authEvents";

const api = axios.create({
  baseURL: "https://task-management-api-b3k3.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const accessToken = getAccessToken();

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/api/auth/refresh")
    ) {
      originalRequest._retry = true;

      try {
        const currentRefreshToken = getRefreshToken();

        if (!currentRefreshToken) {
          clearTokens();
          notifySessionExpired();
          return Promise.reject(error);
        }

        const tokens = await refreshToken({
          refreshToken: currentRefreshToken,
        });

        saveTokens(tokens);

        originalRequest.headers.Authorization = `Bearer ${tokens.token}`;

        return api(originalRequest);
      } catch (refreshError) {
        clearTokens();
        notifySessionExpired();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
