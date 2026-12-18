import type { ReactNode } from 'react';
import ModalTitle from '@/components/ModalTitle/ModalTitle';
import css from './ConfirmModalContent.module.css';

interface ConfirmModalContentProps {
  title: string;
  text: string;
  children: ReactNode;
}

export default function ConfirmModalContent({
  title,
  text,
  children,
}: ConfirmModalContentProps) {
  return (
    <div className={css.content}>
      <ModalTitle>{title}</ModalTitle>
      <p className={css.text}>{text}</p>
      <div className={css.buttons}>{children}</div>
    </div>
  );
}
