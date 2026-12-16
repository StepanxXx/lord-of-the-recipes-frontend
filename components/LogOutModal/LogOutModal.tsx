'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '@/lib/api/errors';
import Button from '@/components/Button/Button';
import ModalTitle from '@/components/ModalTitle/ModalTitle';
import { useAuthStore } from '@/store/authStore';
import css from './LogOutModal.module.css';

export default function LogOutModal() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const logout = useAuthStore(state => state.logout);
  const closeModal = useAuthStore(state => state.closeModal);

  const handleConfirmLogout = async () => {
    setIsLoading(true);
    try {
      await logout();
      toast.success('Logged out');
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsLoading(false);
      // Always redirect to HomePage after clearing local session
      router.replace('/');
    }
  };

  return (
    <div className={css.content}>
      <ModalTitle>Are you logging out?</ModalTitle>
      <p className={css.text}>You can always log back in at any time.</p>
      <div className={css.buttons}>
        <Button onClick={handleConfirmLogout} disabled={isLoading}>
          {isLoading ? 'Logging out...' : 'Log out'}
        </Button>
        <Button variant="outline" onClick={closeModal} disabled={isLoading}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
