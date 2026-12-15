'use client';

import { useAuthStore } from '@/lib/store/authStore';
import { usePathname } from 'next/navigation';
import AuthBar from '@/components/AuthBar/AuthBar';
import Logo from '@/components/Logo/Logo';
import MobileMenu from '@/components/MobileMenu/MobileMenu';
import Nav from '@/components/Nav/Nav';
import UserBar from '@/components/UserBar/UserBar';
import css from './Header.module.css';

export default function Header() {
  const isLoggedIn = useAuthStore(state => state.user !== null);
  const isSessionReady = useAuthStore(state => state.isSessionReady);
  const pathname = usePathname();
  const isDark = pathname === '/';

  return (
    <header className={`${css.header} ${isDark ? css.dark : css.light}`}>
      <div className={`container ${css.inner}`}>
        <Logo />
        {isLoggedIn && (
          <div className={css.nav}>
            <Nav />
          </div>
        )}
        <div className={css.actions}>
          {isLoggedIn && (
            <>
              <UserBar />
              <MobileMenu />
            </>
          )}
          {isSessionReady && !isLoggedIn && <AuthBar />}
        </div>
      </div>
    </header>
  );
}
