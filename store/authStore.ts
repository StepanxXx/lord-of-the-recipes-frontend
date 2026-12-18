'use client';

import { create } from 'zustand';
import {
  onSessionExpired,
  refreshAccessToken,
  setAccessToken,
} from '@/lib/api/client';
import {
  getCurrentUserRequest,
  loginRequest,
  logoutRequest,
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
  updateAvatar: (avatar: string | null) => void;
  register: (payload: RegisterPayload) => Promise<void>;
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  initAuth: () => Promise<void>;
};

let initialization: Promise<void> | undefined;

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isInitializing: true,
  activeModal: null,

  openModal: activeModal => set({ activeModal }),
  closeModal: () => set({ activeModal: null }),

  updateAvatar: avatar =>
    set(state => ({
      user: state.user ? { ...state.user, avatar } : null,
    })),

  register: async payload => {
    await get().initAuth();
    const { user } = await registerRequest(payload);
    // Close modal automatically once registration succeeds
    set({ user, isAuthenticated: true, activeModal: null });
  },

  login: async payload => {
    await get().initAuth();
    const { user } = await loginRequest(payload);
    // Close modal automatically once sign-in succeeds
    set({ user, isAuthenticated: true, activeModal: null });
  },

  logout: async () => {
    await get().initAuth();
    try {
      await logoutRequest();
    } finally {
      // Clear client auth state regardless of backend response
      set({ user: null, isAuthenticated: false, activeModal: null });
    }
  },

  initAuth: () => {
    initialization ??= (async () => {
      try {
        await refreshAccessToken();
        const user = await getCurrentUserRequest();
        set({ user, isAuthenticated: true });
      } catch {
        setAccessToken(null);
        set({ user: null, isAuthenticated: false });
      } finally {
        set({ isInitializing: false });
      }
    })();

    return initialization;
  },
}));

onSessionExpired(() => {
  const { activeModal } = useAuthStore.getState();
  useAuthStore.setState({
    user: null,
    isAuthenticated: false,
    activeModal: activeModal === 'logout' ? null : activeModal,
  });
});
