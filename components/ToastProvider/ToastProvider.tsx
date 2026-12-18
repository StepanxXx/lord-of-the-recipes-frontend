'use client';

import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { raiseToastLayer, TOAST_LAYER_ID } from '@/lib/toastLayer';
import css from './ToastProvider.module.css';

export default function ToastProvider() {
  useEffect(() => {
    raiseToastLayer();
  }, []);

  return (
    <div id={TOAST_LAYER_ID} popover="manual" className={css.layer}>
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
