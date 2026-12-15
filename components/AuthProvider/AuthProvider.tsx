'use client';

import { useEffect, type ReactNode } from 'react';
import { useAuthStore } from '@/store/authStore';

type AuthProviderProps = {
  children: ReactNode;
};

export default function AuthProvider({ children }: AuthProviderProps) {
  const initAuth = useAuthStore(state => state.initAuth);

  useEffect(() => {
    // Restore the session from the HttpOnly refresh cookie on first client load
    void initAuth();
  }, [initAuth]);

  return <>{children}</>;
}
