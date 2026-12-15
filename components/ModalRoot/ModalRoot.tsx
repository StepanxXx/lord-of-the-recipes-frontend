'use client';

import { type ComponentType } from 'react';
import dynamic from 'next/dynamic';
import toast from 'react-hot-toast';
import ErrorBoundary from '@/components/ErrorBoundary/ErrorBoundary';
import Loader from '@/components/Loader/Loader';
import Modal from '@/components/Modal/Modal';
import { usePopState } from '@/hooks/usePopState';
import { useModalStore, type ModalName } from '@/lib/store/modalStore';

const SignInModal = dynamic(
  () => import('@/components/SignInModal/SignInModal'),
  { loading: Loader }
);
const SignUpModal = dynamic(
  () => import('@/components/SignUpModal/SignUpModal'),
  { loading: Loader }
);
const LogOutModal = dynamic(
  () => import('@/components/LogOutModal/LogOutModal'),
  { loading: Loader }
);

const MODALS: Record<ModalName, { label: string; Content: ComponentType }> = {
  'sign-in': { label: 'Sign in', Content: SignInModal },
  'sign-up': { label: 'Sign up', Content: SignUpModal },
  'log-out': { label: 'Log out', Content: LogOutModal },
};

export default function ModalRoot() {
  const activeModal = useModalStore(state => state.activeModal);
  const closeModal = useModalStore(state => state.closeModal);

  usePopState(closeModal);

  const handleError = () => {
    toast.error('Something went wrong. Please refresh the page');
    closeModal();
  };

  if (!activeModal) {
    return null;
  }

  const { label, Content } = MODALS[activeModal];

  return (
    <ErrorBoundary key={activeModal} onError={handleError}>
      <Modal label={label} onClose={closeModal}>
        <Content />
      </Modal>
    </ErrorBoundary>
  );
}
