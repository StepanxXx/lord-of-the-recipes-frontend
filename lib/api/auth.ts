import type {
  AuthUser,
  CurrentUser,
  SignInValues,
  SignUpValues,
} from '@/types/auth';
import { withAuthLock } from '@/lib/authLock';
import { AUTH_TIMEOUT_MS, request } from './client';

const LOG_OUT_TIMEOUT_MS = 15_000;
const CURRENT_USER_TIMEOUT_MS = 15_000;

export type AuthResponse = {
  user: AuthUser;
  accessToken: string;
};

export const signIn = (data: SignInValues, signal?: AbortSignal) =>
  withAuthLock(() =>
    request<AuthResponse>({
      method: 'POST',
      url: '/auth/login',
      data,
      signal,
      timeout: AUTH_TIMEOUT_MS,
    })
  );

export const signUp = (data: SignUpValues) =>
  withAuthLock(() =>
    request<AuthResponse>({
      method: 'POST',
      url: '/auth/register',
      data,
      timeout: AUTH_TIMEOUT_MS,
    })
  );

export const logOut = () => {
  const signal = AbortSignal.timeout(LOG_OUT_TIMEOUT_MS);
  const timeout = new Promise<never>((_, reject) => {
    signal.addEventListener('abort', () => reject(signal.reason));
  });

  return Promise.race([
    request<void>({ method: 'POST', url: '/auth/logout', signal }),
    timeout,
  ]);
};

export const getCurrentUser = () =>
  request<CurrentUser>({
    method: 'GET',
    url: '/users/current',
    timeout: CURRENT_USER_TIMEOUT_MS,
  });
