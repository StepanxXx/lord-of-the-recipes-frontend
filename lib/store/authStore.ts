import { create } from 'zustand';
import type { AuthUser } from '@/types/auth';

type AuthStore = {
  user: AuthUser | null;
  isSessionReady: boolean;
  isSessionFailed: boolean;
  setUser: (user: AuthUser | null) => void;
  setSessionReady: () => void;
  setSessionFailed: () => void;
};

export const useAuthStore = create<AuthStore>()(set => ({
  user: null,
  isSessionReady: false,
  isSessionFailed: false,
  setUser: user => set({ user, isSessionFailed: false }),
  setSessionReady: () => set({ isSessionReady: true }),
  setSessionFailed: () => set({ isSessionFailed: true }),
}));
