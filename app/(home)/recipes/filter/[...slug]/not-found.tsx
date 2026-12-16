'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
const NotFound = () => {
  const router = useRouter();
  useEffect(() => {
    // Редірект через 3 секунди
    const timer = setTimeout(() => router.push('/'), 3000);
    return () => clearTimeout(timer);
  }, [router]);
  return (
    <div>
      <h1>404 - Category Page Not Found</h1>{' '}
      <p>
        Sorry, the category page you&apos;re looking for doesn&apos;t exist.
      </p>
      <p>You will be redirected to the home page in a few seconds...</p>
      <Link href="/categories">Go back to categories</Link>{' '}
    </div>
  );
};
export default NotFound;
