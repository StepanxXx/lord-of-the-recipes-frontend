'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { APP_ROOT_ID } from '@/lib/constants';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { usePopState } from '@/hooks/usePopState';
import Icon from '@/components/Icon/Icon';
import Logo from '@/components/Logo/Logo';
import Nav from '@/components/Nav/Nav';
import css from './MobileMenu.module.css';

const DESKTOP_QUERY = '(min-width: 768px)';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = () => {
    setIsOpen(true);
    setHasOpened(true);
  };

  const close = () => setIsOpen(false);

  useBodyScrollLock(isOpen);
  useEscapeKey(isOpen, close);
  usePopState(close);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const appRoot = document.getElementById(APP_ROOT_ID);
    const toggle = toggleRef.current;
    const mediaQuery = window.matchMedia(DESKTOP_QUERY);
    const handleChange = () => setIsOpen(false);

    if (appRoot) {
      appRoot.inert = true;
    }
    closeRef.current?.focus();
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      if (appRoot) {
        appRoot.inert = false;
      }
      toggle?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className={css.button}
        aria-label="Open menu"
        aria-expanded={isOpen}
        onClick={open}
      >
        <Icon name="burger" size={28} />
      </button>
      {createPortal(
        <div
          className={`${css.panel} ${isOpen ? css.open : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!isOpen}
        >
          <div className={`container ${css.top}`}>
            <Logo onClick={close} />
            <button
              ref={closeRef}
              type="button"
              className={css.button}
              aria-label="Close menu"
              onClick={close}
            >
              <Icon name="x" size={28} />
            </button>
          </div>
          <div className={css.body}>
            <Nav variant="menu" onNavigate={close} />
          </div>
          {hasOpened && (
            <div className={css.images} aria-hidden="true">
              <Image
                className={css.small}
                src="/hero-small.avif"
                alt=""
                width={77}
                height={70}
              />
              <Image
                className={css.big}
                src="/hero-big.avif"
                alt=""
                width={190}
                height={172}
              />
            </div>
          )}
        </div>,
        document.body
      )}
    </>
  );
}
