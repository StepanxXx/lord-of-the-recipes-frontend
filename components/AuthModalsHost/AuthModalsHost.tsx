'use client';

import { useAuthStore } from '@/store/authStore';
import AuthModal from '@/components/AuthModal/AuthModal';
import SignInForm from '@/components/SignInForm/SignInForm';
import SignUpForm from '@/components/SignUpForm/SignUpForm';
import LogOutModal from '@/components/LogOutModal/LogOutModal';

export default function AuthModalsHost() {
  const activeModal = useAuthStore(state => state.activeModal);
  const closeModal = useAuthStore(state => state.closeModal);

  const labelMap = {
    signup: 'Sign up modal',
    signin: 'Sign in modal',
    logout: 'Log out confirmation modal',
  } as const;

  return (
    <AuthModal
      isOpen={activeModal !== null}
      onClose={closeModal}
      ariaLabel={activeModal ? labelMap[activeModal] : 'Authentication modal'}
    >
      {activeModal === 'signup' && <SignUpForm />}
      {activeModal === 'signin' && <SignInForm />}
      {activeModal === 'logout' && <LogOutModal />}
    </AuthModal>
  );
}
