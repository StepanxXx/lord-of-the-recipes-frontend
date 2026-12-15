import { create } from 'zustand';
import type { AuthUser } from '@/types/auth';

type AuthStore = {
  user: AuthUser | null;
  isSessionReady: boolean;
  setUser: (user: AuthUser | null) => void;
  setSessionReady: () => void;
};

export const useAuthStore = create<AuthStore>()(set => ({
  user: null,
  isSessionReady: false,
  setUser: user => set({ user }),
  setSessionReady: () => set({ isSessionReady: true }),
}));
