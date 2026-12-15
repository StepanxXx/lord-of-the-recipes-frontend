import axios, {
  AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';
import { withAuthLock } from '@/lib/authLock';
import { isUnauthorizedError } from './errors';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api';

export const AUTH_TIMEOUT_MS = 60_000;

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

type RefreshResponse = {
  accessToken: string;
};

let accessToken: string | null = null;
let refreshRequest: Promise<string> | null = null;
let onSessionExpired: (() => void) | null = null;

export const setAccessToken = (token: string | null) => {
  accessToken = token;
};

export const setSessionExpiredHandler = (handler: () => void) => {
  onSessionExpired = handler;
};

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
});

const refreshClient = axios.create({
  baseURL: API_URL,
  timeout: AUTH_TIMEOUT_MS,
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
});

export const refreshAccessToken = async () => {
  if (!refreshRequest) {
    refreshRequest = withAuthLock(async () => {
      const { data } =
        await refreshClient.post<RefreshResponse>('/auth/refresh');
      setAccessToken(data.accessToken);
      return data.accessToken;
    }).finally(() => {
      refreshRequest = null;
    });
  }

  return refreshRequest;
};

api.interceptors.request.use(config => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  response => response,
  async (error: AxiosError) => {
    const request = error.config as RetryableRequestConfig | undefined;
    const skipsTokenRefresh = [
      '/auth/login',
      '/auth/register',
      '/auth/refresh',
    ].some(path => request?.url?.startsWith(path));

    if (
      error.response?.status !== 401 ||
      !request ||
      request._retry ||
      skipsTokenRefresh
    ) {
      return Promise.reject(error);
    }

    request._retry = true;

    try {
      const token = await refreshAccessToken();
      request.headers.Authorization = `Bearer ${token}`;
      return api(request);
    } catch (refreshError) {
      setAccessToken(null);

      if (isUnauthorizedError(refreshError)) {
        onSessionExpired?.();
      }

      return Promise.reject(refreshError);
    }
  }
);

export const request = <ResponseData>(config: AxiosRequestConfig) =>
  api.request<ResponseData>(config).then(({ data }) => data);
