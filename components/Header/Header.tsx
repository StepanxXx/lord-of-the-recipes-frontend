'use client';

import { usePathname } from 'next/navigation';
import AuthBar from '@/components/AuthBar/AuthBar';
import Logo from '@/components/Logo/Logo';
import MobileMenu from '@/components/MobileMenu/MobileMenu';
import Nav from '@/components/Nav/Nav';
import UserBar from '@/components/UserBar/UserBar';
import { useAuthStore } from '@/store/authStore';
import isHomeSection from '@/lib/isHomeSection';
import css from './Header.module.css';

export default function Header() {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const isInitializing = useAuthStore(state => state.isInitializing);
  const pathname = usePathname();
  const isDark = isHomeSection(pathname);

  return (
    <header className={`${css.header} ${isDark ? css.dark : css.light}`}>
      <div className={`container ${css.inner}`}>
        <Logo />
        {isAuthenticated && (
          <div className={css.nav}>
            <Nav />
          </div>
        )}
        <div className={css.actions}>
          {isAuthenticated && (
            <>
              <UserBar />
              <MobileMenu />
            </>
          )}
          {!isInitializing && !isAuthenticated && <AuthBar />}
        </div>
      </div>
    </header>
  );
}
