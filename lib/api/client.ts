import axios, {
  AxiosError,
  type AxiosRequestConfig,
  type InternalAxiosRequestConfig,
} from 'axios';

import type { RefreshResponse } from '@/types/auth';

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000/api';

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

let accessToken: string | null = null;
let refreshRequest: Promise<string> | null = null;
let tokenVersion = 0;
const sessionExpiredListeners = new Set<() => void>();

export const onSessionExpired = (listener: () => void) => {
  sessionExpiredListeners.add(listener);
  return () => {
    sessionExpiredListeners.delete(listener);
  };
};

export const setAccessToken = (token: string | null) => {
  accessToken = token;
  tokenVersion += 1;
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
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
});

export const refreshAccessToken = async () => {
  if (!refreshRequest) {
    const version = tokenVersion;
    refreshRequest = refreshClient
      .post<RefreshResponse>('/auth/refresh')
      .then(({ data }) => {
        if (version !== tokenVersion) {
          throw new Error('Session changed while refreshing.');
        }
        setAccessToken(data.accessToken);
        return data.accessToken;
      })
      .catch(error => {
        if (version === tokenVersion) {
          setAccessToken(null);
          sessionExpiredListeners.forEach(listener => listener());
        }
        throw error;
      })
      .finally(() => {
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
      return Promise.reject(refreshError);
    }
  }
);

export const request = <ResponseData>(config: AxiosRequestConfig) =>
  api.request<ResponseData>(config).then(({ data }) => data);
