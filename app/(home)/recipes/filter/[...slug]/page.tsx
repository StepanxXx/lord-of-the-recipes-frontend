import { getRecipesByCategory, getRecipes } from '@/lib/api/recipes';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string[] }>;
};

const CategoryDetailsPage = async ({ params }: Props) => {
  const { slug } = await params;
  const category = slug[0] === 'all' || slug[0] === undefined ? 'all' : slug[0];
  const recipes =
    category == 'all'
      ? await getRecipes()
      : await getRecipesByCategory({ category });
  if (recipes.pagination.total === 0) {
    notFound();
  }
  return <pre>{JSON.stringify(recipes, null, 2)}</pre>;
};

export default CategoryDetailsPage;
