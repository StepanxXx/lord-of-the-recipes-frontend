import Recipes from '@/components/Recipes/Recipes';
import { ALL_CATEGORIES_SLUG } from '@/lib/api/recipes';

type Props = {
  params: Promise<{ slug: string[] }>;
};

const CategoryDetailsPage = async ({ params }: Props) => {
  const { slug } = await params;
  const category =
    slug[0] === ALL_CATEGORIES_SLUG || slug[0] === undefined
      ? ALL_CATEGORIES_SLUG
      : slug[0];

  return <Recipes category={category} />;
};

export default CategoryDetailsPage;
