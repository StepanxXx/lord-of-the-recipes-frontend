'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Icon from '@/components/Icon/Icon';
import { raiseToastLayer } from '@/lib/toastLayer';
import css from './AuthModal.module.css';

type AuthModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  ariaLabel: string;
};

export default function AuthModal({
  isOpen,
  onClose,
  children,
  ariaLabel,
}: AuthModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    raiseToastLayer();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) closeButtonRef.current?.focus();
  }, [isOpen, ariaLabel]);

  return (
    <dialog
      ref={dialogRef}
      className={css.dialog}
      aria-label={ariaLabel}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={css.content}>
        <button
          ref={closeButtonRef}
          type="button"
          className={css.close}
          onClick={onClose}
          aria-label="Close modal"
        >
          <Icon name="x" />
        </button>
        {children}
      </div>
    </dialog>
  );
}
