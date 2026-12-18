'use client';

import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/authStore';
import css from './Hero.module.css';

export default function AddRecipeButton() {
  const router = useRouter();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const isInitializing = useAuthStore(state => state.isInitializing);
  const openModal = useAuthStore(state => state.openModal);

  function handleClick() {
    if (isAuthenticated) {
      router.push('/recipe/add');
    } else {
      openModal('signin');
    }
  }

  return (
    <button
      type="button"
      className={css.linkBtn}
      disabled={isInitializing}
      onClick={handleClick}
    >
      Add&nbsp;recipe
    </button>
  );
}
