'use client';

import { useEffect, type ReactNode } from 'react';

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
  useEffect(() => {
    if (!isOpen) return;

    // Prevent background scrolling while the modal is open
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel}
      onClick={event => {
        // Close only when clicking the backdrop itself, not inner modal content
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div>
        <button type="button" onClick={onClose} aria-label="Close modal">
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
