import type { ReactNode } from 'react';
import Hero from '@/components/Hero/Hero';

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <main>
      <Hero />
      {children}
    </main>
  );
}
