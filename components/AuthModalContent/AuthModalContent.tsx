import type { ReactNode } from 'react';
import ModalTitle from '@/components/ModalTitle/ModalTitle';
import css from './AuthModalContent.module.css';

interface AuthModalContentProps {
  title: string;
  hint: string;
  switchLabel: string;
  onSwitch: () => void;
  children: ReactNode;
}

export default function AuthModalContent({
  title,
  hint,
  switchLabel,
  onSwitch,
  children,
}: AuthModalContentProps) {
  return (
    <>
      <ModalTitle>{title}</ModalTitle>
      <div className={css.body}>{children}</div>
      <p className={css.hint}>
        {hint}{' '}
        <button type="button" className={css.switch} onClick={onSwitch}>
          {switchLabel}
        </button>
      </p>
    </>
  );
}
