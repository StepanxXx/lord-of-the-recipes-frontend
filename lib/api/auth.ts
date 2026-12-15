import { request, setAccessToken } from '@/lib/api/client';
import type {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RefreshResponse,
  RegisterPayload,
} from '@/types/auth';

export const registerRequest = async (payload: RegisterPayload) => {
  const data = await request<AuthResponse>({
    method: 'POST',
    url: '/auth/register',
    data: payload,
  });
  // Store access token in memory for subsequent authenticated requests
  setAccessToken(data.accessToken);
  return data;
};

export const loginRequest = async (payload: LoginPayload) => {
  const data = await request<AuthResponse>({
    method: 'POST',
    url: '/auth/login',
    data: payload,
  });
  setAccessToken(data.accessToken);
  return data;
};

export const refreshSessionRequest = async () => {
  // Refresh cookie is sent automatically via Axios withCredentials
  const data = await request<RefreshResponse>({
    method: 'POST',
    url: '/auth/refresh',
  });
  setAccessToken(data.accessToken);
  return data;
};

export const getCurrentUserRequest = async () => {
  // Uses the fresh in-memory access token set by login/register/refresh
  return request<AuthUser>({
    method: 'GET',
    url: '/users/current',
  });
};

export const logoutRequest = async () => {
  try {
    await request<void>({
      method: 'POST',
      url: '/auth/logout',
    });
  } finally {
    // Always clear the in-memory token even if the server request fails
    setAccessToken(null);
  }
};
