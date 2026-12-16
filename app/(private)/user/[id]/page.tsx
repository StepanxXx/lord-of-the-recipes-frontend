import UserPageClient from './UserPageClient';

interface UserPageProps {
  params: Promise<{ id: string }>;
}

export default async function UserPage({ params }: UserPageProps) {
  const { id } = await params;

  return <UserPageClient key={id} profileId={id} />;
}
