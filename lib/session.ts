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

const loadCurrentUser = async (
  attempt = 0,
  hasToken = false
): Promise<CurrentUser> => {
  let isRefreshed = hasToken;

  try {
    if (!isRefreshed) {
      await refreshAccessToken();
      isRefreshed = true;
    }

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
    return loadCurrentUser(attempt + 1, isRefreshed);
  }
};

export const restoreSession = async (): Promise<boolean> => {
  const { setUser, setSessionReady } = useAuthStore.getState();

  try {
    if (hasStoredSession()) {
      const { id, name, email, avatar } = await loadCurrentUser();

      if (hasStoredSession() && !useAuthStore.getState().user) {
        setUser({ id, name, email, avatar });
      }
    }

    return true;
  } catch (error) {
    if (useAuthStore.getState().user) {
      return true;
    }

    if (isUnauthorizedError(error)) {
      endSession();
    } else if (hasStoredSession()) {
      setAccessToken(null);
      return false;
    }

    return true;
  } finally {
    setSessionReady();
  }
};

setSessionExpiredHandler(endSession);
