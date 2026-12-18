'use client';

import { Toaster } from 'react-hot-toast';

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      containerStyle={{ top: 96 }}
      toastOptions={{
        duration: 4000,
      }}
    />
  );
}
