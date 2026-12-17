import CategoryList from '@/components/CategoryList/CategoryList';
import { getCachedCategories } from '@/lib/api/serverCache';

export const revalidate = 3600;

export default async function Home() {
  const categories = await getCachedCategories();
  return <CategoryList categories={categories} />;
}
