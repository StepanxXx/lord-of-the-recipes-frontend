'use client';

import { useEffect, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { ThreeDots } from 'react-loader-spinner';
import { useAuthStore } from '@/store/authStore';
import css from './PrivateRoute.module.css';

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
    return (
      <div className={css.loader} role="status" aria-label="Loading">
        <ThreeDots color="#050505" width={60} height={60} />
      </div>
    );
  }

  return children;
}
