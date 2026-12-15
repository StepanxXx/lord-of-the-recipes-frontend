'use client';

import { create } from 'zustand';
import { setAccessToken } from '@/lib/api/client';
import {
  getCurrentUserRequest,
  loginRequest,
  logoutRequest,
  refreshSessionRequest,
  registerRequest,
} from '@/lib/api/auth';
import type {
  ActiveAuthModal,
  AuthUser,
  LoginPayload,
  RegisterPayload,
} from '@/types/auth';

type AuthState = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  // Prevents premature redirects on protected routes while checking the initial session
  isInitializing: boolean;
  activeModal: ActiveAuthModal;
  openModal: (modal: ActiveAuthModal) => void;
  closeModal: () => void;
  register: (payload: RegisterPayload) => Promise<void>;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  initAuth: () => Promise<void>;
};

export const useAuthStore = create<AuthState>(set => ({
  user: null,
  isAuthenticated: false,
  isInitializing: true,
  activeModal: null,

  openModal: activeModal => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),

  register: async payload => {
    const { user } = await registerRequest(payload);
    // Close modal automatically once registration succeeds
    set({ user, isAuthenticated: true, activeModal: null });
  },

  login: async payload => {
    const { user } = await loginRequest(payload);
    // Close modal automatically once sign-in succeeds
    set({ user, isAuthenticated: true, activeModal: null });
  },

  logout: async () => {
    try {
      await logoutRequest();
    } finally {
      // Clear client auth state regardless of backend response
      set({ user: null, isAuthenticated: false, activeModal: null });
    }
  },

  // Restores the session and loads the current user profile on page reload
  initAuth: async () => {
    set({ isInitializing: true });
    try {
      await refreshSessionRequest();
      const user = await getCurrentUserRequest();
      set({ user, isAuthenticated: true });
    } catch {
      setAccessToken(null);
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isInitializing: false });
    }
  },
}));
