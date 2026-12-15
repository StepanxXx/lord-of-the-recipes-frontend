import type { ReactNode } from 'react';
import css from './Subtitle.module.css';

interface SubtitleProps {
  children: ReactNode;
}

export default function Subtitle({ children }: SubtitleProps) {
  return <p className={css.subtitle}>{children}</p>;
}
