import type { ReactNode } from 'react';
import Hero from '@/components/Hero/Hero';
import Testimonials from '@/components/Testimonials/Testimonials';

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Hero />
      {children}
      <Testimonials />
    </>
  );
}
