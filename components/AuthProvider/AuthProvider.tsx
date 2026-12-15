'use client';

import { useEffect, type ReactNode } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { restoreSession } from '@/lib/session';
import { useAuthStore } from '@/lib/store/authStore';

type Props = {
  children: ReactNode;
};

export default function AuthProvider({ children }: Props) {
  const queryClient = useQueryClient();

  useEffect(() => {
    restoreSession().then(isRestored => {
      if (!isRestored) {
        toast.error('Could not restore your session. Please try again later.', {
          id: 'session-failed',
        });
      }
    });
  }, []);

  useEffect(
    () =>
      useAuthStore.subscribe((state, previousState) => {
        if (previousState.user && !state.user) {
          queryClient.resetQueries();
        }
      }),
    [queryClient]
  );

  return children;
}
