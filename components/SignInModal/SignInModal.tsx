'use client';

import { useModalStore } from '@/lib/store/modalStore';
import AuthModalContent from '@/components/AuthModalContent/AuthModalContent';
import SignInForm from '@/components/SignInForm/SignInForm';

export default function SignInModal() {
  const openModal = useModalStore(state => state.openModal);

  return (
    <AuthModalContent
      title="Sign in"
      hint="Don't have an account?"
      switchLabel="Create an account"
      onSwitch={() => openModal('sign-up')}
    >
      <SignInForm />
    </AuthModalContent>
  );
}
