'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '@/lib/api/errors';
import { useAuthStore } from '@/store/authStore';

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
    <div>
      <h2>Log out</h2>
      <p>Are you logging out? You can always log back in at any time.</p>
      <div>
        <button
          type="button"
          onClick={handleConfirmLogout}
          disabled={isLoading}
        >
          {isLoading ? 'Logging out...' : 'Log out'}
        </button>
        <button type="button" onClick={closeModal} disabled={isLoading}>
          Cancel
        </button>
      </div>
    </div>
  );
}
