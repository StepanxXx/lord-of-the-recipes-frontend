'use client';

import { useAuthStore } from '@/store/authStore';
import css from './AuthBar.module.css';

export default function AuthBar() {
  const openModal = useAuthStore(state => state.openModal);

  return (
    <div className={css.bar}>
      <button
        type="button"
        className={`${css.button} ${css.signIn}`}
        onClick={() => openModal('signin')}
      >
        Sign in
      </button>
      <button
        type="button"
        className={`${css.button} ${css.signUp}`}
        onClick={() => openModal('signup')}
      >
        Sign up
      </button>
    </div>
  );
}
