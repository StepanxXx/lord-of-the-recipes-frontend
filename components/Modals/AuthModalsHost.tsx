'use client';

import { useAuthStore } from '@/store/authStore';
import AuthModal from './AuthModal';
import SignInForm from './SignInForm';
import LogOutModal from './LogOutModal';

export default function AuthModalsHost() {
  const activeModal = useAuthStore(state => state.activeModal);
  const closeModal = useAuthStore(state => state.closeModal);
  const openModal = useAuthStore(state => state.openModal);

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
      {/* Temporary placeholder until the teammate merges SignUpForm */}
      {activeModal === 'signup' && (
        <div>
          <h2>Sign up</h2>
          <p>Sign up form is under development.</p>
          <button type="button" onClick={() => openModal('signin')}>
            Sign in
          </button>
        </div>
      )}
      {activeModal === 'signin' && <SignInForm />}
      {activeModal === 'logout' && <LogOutModal />}
    </AuthModal>
  );
}
