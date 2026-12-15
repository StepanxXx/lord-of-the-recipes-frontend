'use client';

import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import Icon from '@/components/Icon/Icon';
import css from './Modal.module.css';

const FOCUSABLE_SELECTOR =
  'a[href], button:not(:disabled), input:not(:disabled)';

interface ModalProps {
  label: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ label, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useBodyScrollLock(true);

  useEffect(() => {
    const opener = document.activeElement;

    dialogRef.current?.focus();

    return () => {
      if (opener instanceof HTMLElement) {
        opener.focus();
      }
    };
  }, []);

  useEffect(() => {
    const trapFocus = (event: KeyboardEvent) => {
      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }

      const focusable =
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const isOutside = !dialog.contains(active);

      if (
        event.shiftKey &&
        (active === first || active === dialog || isOutside)
      ) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (active === last || isOutside)) {
        event.preventDefault();
        first?.focus();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'Tab') {
        trapFocus(event);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    const isOnScrollbar = event.clientX >= event.currentTarget.clientWidth;

    if (event.target === event.currentTarget && !isOnScrollbar) {
      onClose();
    }
  };

  return createPortal(
    <div className={css.backdrop} onMouseDown={handleBackdropMouseDown}>
      <div
        ref={dialogRef}
        className={css.dialog}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
      >
        <button
          type="button"
          className={css.close}
          aria-label="Close"
          onClick={onClose}
        >
          <Icon name="x" />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
