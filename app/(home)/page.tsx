import { cache } from 'react';
import { getCategories } from '@/lib/api/categories';
import { getApiErrorMessage } from '@/lib/api/errors';
import CategoryList from '@/components/CategoryList/CategoryList';

const getCashedCategories = cache(async () => {
  try {
    return await getCategories();
  } catch (error) {
    console.log(getApiErrorMessage(error));
  }
});

export default async function Home() {
  const categories = await getCashedCategories();
  return <CategoryList categories={categories || []} />;
}
