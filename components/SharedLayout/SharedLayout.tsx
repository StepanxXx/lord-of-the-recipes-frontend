import type { ReactNode } from 'react';
import Footer from '@/components/Footer/Footer';
import css from './SharedLayout.module.css';

interface SharedLayoutProps {
  children: ReactNode;
}

export default function SharedLayout({ children }: SharedLayoutProps) {
  return (
    <div className={css.layout}>
      <main className={css.main}>{children}</main>
      <Footer />
    </div>
  );
}
