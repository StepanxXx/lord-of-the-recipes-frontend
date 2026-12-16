import type { ReactNode } from 'react';
import css from './ModalTitle.module.css';

interface ModalTitleProps {
  children: ReactNode;
}

export default function ModalTitle({ children }: ModalTitleProps) {
  return <h2 className={css.title}>{children}</h2>;
}
