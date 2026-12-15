'use client';

import { useRouter } from 'next/navigation';
import Button from '@/components/Button/Button';
import ModalTitle from '@/components/ModalTitle/ModalTitle';
import { logOut } from '@/lib/api/auth';
import { endSession } from '@/lib/session';
import { useModalStore } from '@/lib/store/modalStore';
import css from './LogOutModal.module.css';

export default function LogOutModal() {
  const router = useRouter();
  const isPending = useModalStore(state => state.isLocked);
  const setLocked = useModalStore(state => state.setLocked);
  const closeModal = useModalStore(state => state.closeModal);

  const handleLogOut = async () => {
    setLocked(true);
    await logOut().catch(() => undefined);
    endSession();
    setLocked(false);
    closeModal();
    router.replace('/');
  };

  return (
    <div className={css.content}>
      <ModalTitle>Are you logging out?</ModalTitle>
      <p className={css.text}>You can always log back in at any time.</p>
      <div className={css.buttons}>
        <Button disabled={isPending} onClick={handleLogOut}>
          Log out
        </Button>
        <Button variant="outline" disabled={isPending} onClick={closeModal}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
