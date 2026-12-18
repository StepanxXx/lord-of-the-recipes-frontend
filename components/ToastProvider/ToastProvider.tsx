'use client';

import { useEffect, useRef } from 'react';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';
import css from './ToastProvider.module.css';

export default function ToastProvider() {
  const layerRef = useRef<HTMLDivElement>(null);
  const activeModal = useAuthStore(state => state.activeModal);

  // Reopen the popover after the dialog to keep toasts above its backdrop
  useEffect(() => {
    const layer = layerRef.current;
    layer?.showPopover?.();

    return () => layer?.hidePopover?.();
  }, [activeModal]);

  return (
    <div ref={layerRef} popover="manual" className={css.layer}>
      <Toaster
        position="top-right"
        reverseOrder={false}
        containerStyle={{ top: 96 }}
        toastOptions={{
          duration: 4000,
          className: css.toast,
        }}
      />
    </div>
  );
}
