import Recipes from '@/components/Recipes/Recipes';
import { ALL_AREAS_SLUG, ALL_CATEGORIES_SLUG } from '@/lib/api/recipes';

type Props = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{ area?: string | string[] }>;
};

const CategoryDetailsPage = async ({ params, searchParams }: Props) => {
  const { slug } = await params;
  const { area: rawArea } = await searchParams;

  const category =
    slug[0] === ALL_CATEGORIES_SLUG || slug[0] === undefined
      ? ALL_CATEGORIES_SLUG
      : slug[0];

  const area =
    typeof rawArea === 'string' && rawArea.length > 0
      ? rawArea
      : ALL_AREAS_SLUG;

  return <Recipes category={category} area={area} />;
};

export default CategoryDetailsPage;
