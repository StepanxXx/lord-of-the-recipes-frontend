import 'modern-normalize/modern-normalize.css';
import './reset.css';
import './globals.css';
import type { Metadata } from 'next';
import { Mulish } from 'next/font/google';
import type { ReactNode } from 'react';
import AuthProvider from '@/components/AuthProvider/AuthProvider';
import AuthModalsHost from '@/components/AuthModalsHost/AuthModalsHost';
import SharedLayout from '@/components/SharedLayout/SharedLayout';
import TanStackProvider from '@/components/TanStackProvider/TanStackProvider';
import ToastProvider from '@/components/ToastProvider/ToastProvider';
import baseUrl from '@/lib/getBaseUrl';

const mulish = Mulish({
  subsets: ['latin'],
  weight: ['500', '700', '800'],
  variable: '--font-family',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  icons: {
    icon: { url: '/favicon.svg', type: 'image/svg+xml' },
  },
  title: {
    default: 'Foodies',
    template: '%s | Foodies',
  },
  description: 'Discover, create, and share delicious recipes with Foodies.',
  openGraph: {
    title: 'Foodies',
    description: 'Discover, create, and share delicious recipes with Foodies.',
    url: baseUrl,
    siteName: 'Foodies',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Foodies — discover, create, and share recipes',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Foodies',
    description: 'Discover, create, and share delicious recipes with Foodies.',
    images: ['/opengraph-image'],
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={mulish.variable}>
        <TanStackProvider>
          {/* Restore session state on mount and host global auth modals */}
          <AuthProvider>
            <SharedLayout>{children}</SharedLayout>
            <AuthModalsHost />
          </AuthProvider>
          <ToastProvider />
        </TanStackProvider>
      </body>
    </html>
  );
}
