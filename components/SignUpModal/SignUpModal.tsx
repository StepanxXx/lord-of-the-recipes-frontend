'use client';

import { useModalStore } from '@/lib/store/modalStore';
import AuthModalContent from '@/components/AuthModalContent/AuthModalContent';
import SignUpForm from '@/components/SignUpForm/SignUpForm';

export default function SignUpModal() {
  const openModal = useModalStore(state => state.openModal);

  return (
    <AuthModalContent
      title="Sign up"
      hint="I already have an account?"
      switchLabel="Sign in"
      onSwitch={() => openModal('sign-in')}
    >
      <SignUpForm />
    </AuthModalContent>
  );
}
