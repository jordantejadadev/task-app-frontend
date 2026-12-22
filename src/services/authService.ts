import api from "./api";
import type {
  LoginRequest,
  LoginResponse,
  RefreshTokenRequest,
  RegisterRequest,
  UserResponse,
} from "../types/auth";
import { clearTokens, getRefreshToken } from "./tokenService";

export const login = async (
  credentials: LoginRequest,
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>(
    "/api/auth/login",
    credentials,
  );

  return response.data;
};

export const refreshToken = async (
  request: RefreshTokenRequest,
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/api/auth/refresh", request);

  return response.data;
};

export const logout = async (request: RefreshTokenRequest): Promise<void> => {
  await api.post("/api/auth/logout", request);
};

export const performLogout = async (): Promise<void> => {
  const refreshToken = getRefreshToken();

  try {
    if (refreshToken) {
      await logout({ refreshToken });
    }
  } finally {
    clearTokens();
  }
};

export const register = async (
  userData: RegisterRequest,
): Promise<UserResponse> => {
  const response = await api.post<UserResponse>("/api/auth/register", userData);
  return response.data;
};
