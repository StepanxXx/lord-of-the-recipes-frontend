import type { ReactNode } from 'react';
import Footer from '@/components/Footer/Footer';
import Header from '@/components/Header/Header';
import { APP_ROOT_ID } from '@/lib/constants';
import css from './SharedLayout.module.css';

interface SharedLayoutProps {
  children: ReactNode;
}

export default function SharedLayout({ children }: SharedLayoutProps) {
  return (
    <div id={APP_ROOT_ID} className={css.layout}>
      <Header />
      <main className={css.main}>{children}</main>
      <Footer />
    </div>
  );
}
