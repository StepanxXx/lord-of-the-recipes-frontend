'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import Loader from '@/components/Loader/Loader';
import { useAuthStore } from '@/store/authStore';

type Props = {
  children: ReactNode;
};

export default function PrivateRoute({ children }: Props) {
  const router = useRouter();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const isInitializing = useAuthStore(state => state.isInitializing);

  useEffect(() => {
    if (!isInitializing && !isAuthenticated) {
      router.replace('/');
    }
  }, [isInitializing, isAuthenticated, router]);

  if (isInitializing || !isAuthenticated) {
    return <Loader />;
  }

  return children;
}
