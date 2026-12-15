'use client';

import { useAuthStore } from '@/lib/store/authStore';
import { useModalStore } from '@/lib/store/modalStore';
import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { usePopState } from '@/hooks/usePopState';
import Icon from '@/components/Icon/Icon';
import css from './UserBar.module.css';

const DEFAULT_AVATAR = '/default-avatar.svg';

export default function UserBar() {
  const openModal = useModalStore(state => state.openModal);
  const user = useAuthStore(state => state.user);
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen]);

  usePopState(() => setIsOpen(false));
  useEscapeKey(isOpen, () => {
    setIsOpen(false);
    toggleRef.current?.focus();
  });

  if (!user) {
    return null;
  }

  const handleLogOut = () => {
    setIsOpen(false);
    toggleRef.current?.focus();
    openModal('log-out');
  };

  return (
    <div ref={rootRef} className={css.root}>
      <button
        ref={toggleRef}
        type="button"
        className={css.toggle}
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen(open => !open)}
      >
        <Image
          className={css.avatar}
          src={user.avatar || DEFAULT_AVATAR}
          alt=""
          width={50}
          height={50}
        />
        <span className={css.name}>{user.name}</span>
        <Icon name="chevron-down" size={18} className={css.chevron} />
      </button>
      {isOpen && (
        <ul id={menuId} className={css.menu}>
          <li>
            <Link
              className={css.item}
              href={`/user/${user.id}`}
              onClick={() => setIsOpen(false)}
            >
              Profile
            </Link>
          </li>
          <li>
            <button type="button" className={css.item} onClick={handleLogOut}>
              Log out
              <Icon name="arrow-up-right" size={18} />
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}
