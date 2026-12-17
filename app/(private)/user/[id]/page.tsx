import type { Metadata } from 'next';
import UserPageClient from './UserPageClient';

export const metadata: Metadata = {
  title: 'Profile',
  description:
    'View user profile, shared recipes, favorites, followers, and following lists.',
  robots: {
    index: false,
    follow: false,
  },
};

interface UserPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserPage({ params }: UserPageProps) {
  const { id } = await params;

  return <UserPageClient key={id} profileId={id} />;
}
