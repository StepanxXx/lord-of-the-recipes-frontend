import { getCurrentUser, type AuthResponse } from '@/lib/api/auth';
import {
  refreshAccessToken,
  setAccessToken,
  setSessionExpiredHandler,
} from '@/lib/api/client';
import { isTransientError, isUnauthorizedError } from '@/lib/api/errors';
import { useAuthStore } from '@/lib/store/authStore';
import type { CurrentUser } from '@/types/auth';

const SESSION_KEY = 'foodies-has-session';
const RETRY_DELAYS_MS = [1000, 3000];

const hasStoredSession = () => {
  try {
    return localStorage.getItem(SESSION_KEY) !== null;
  } catch {
    return false;
  }
};

const storeSession = (isActive: boolean) => {
  try {
    if (isActive) {
      localStorage.setItem(SESSION_KEY, 'true');
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  } catch {
    return;
  }
};

export const startSession = ({ user, accessToken }: AuthResponse) => {
  setAccessToken(accessToken);
  storeSession(true);
  useAuthStore.getState().setUser(user);
};

export const endSession = () => {
  setAccessToken(null);
  storeSession(false);
  useAuthStore.getState().setUser(null);
};

const loadCurrentUser = async (attempt = 0): Promise<CurrentUser> => {
  try {
    await refreshAccessToken();
    return await getCurrentUser();
  } catch (error) {
    const delay = RETRY_DELAYS_MS[attempt];

    if (
      delay === undefined ||
      !isTransientError(error) ||
      !hasStoredSession() ||
      useAuthStore.getState().user
    ) {
      throw error;
    }

    await new Promise(resolve => setTimeout(resolve, delay));
    return loadCurrentUser(attempt + 1);
  }
};

export const restoreSession = async () => {
  const { setUser, setSessionReady, setSessionFailed } =
    useAuthStore.getState();

  try {
    if (hasStoredSession()) {
      const { id, name, email, avatar } = await loadCurrentUser();

      if (hasStoredSession() && !useAuthStore.getState().user) {
        setUser({ id, name, email, avatar });
      }
    }
  } catch (error) {
    if (useAuthStore.getState().user) {
      return;
    }

    if (isUnauthorizedError(error)) {
      endSession();
    } else if (hasStoredSession()) {
      setAccessToken(null);
      setSessionFailed();
    }
  } finally {
    setSessionReady();
  }
};

setSessionExpiredHandler(endSession);
