import type { ReactNode } from 'react';
import css from './MainTitle.module.css';

interface MainTitleProps {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
}

export default function MainTitle({
  children,
  as: Tag = 'h1',
}: MainTitleProps) {
  return <Tag className={css.title}>{children}</Tag>;
}
