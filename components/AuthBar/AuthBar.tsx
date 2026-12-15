'use client';

import { useModalStore } from '@/lib/store/modalStore';
import css from './AuthBar.module.css';

export default function AuthBar() {
  const openModal = useModalStore(state => state.openModal);

  return (
    <div className={css.bar}>
      <button
        type="button"
        className={`${css.button} ${css.signIn}`}
        onClick={() => openModal('sign-in')}
      >
        Sign in
      </button>
      <button
        type="button"
        className={`${css.button} ${css.signUp}`}
        onClick={() => openModal('sign-up')}
      >
        Sign up
      </button>
    </div>
  );
}
