import RecipeFilters from '@/components/RecipeFilters/RecipeFilters';
import Recipes from '@/components/Recipes/Recipes';
import { ALL_CATEGORIES_SLUG } from '@/lib/api/recipes';
import { getCachedAreas, getCachedIngredients } from '@/lib/api/serverCache';

type Props = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{
    ingredients?: string | string[];
    area?: string | string[];
  }>;
};

const getSingleParam = (value?: string | string[]) =>
  typeof value === 'string' && value.length > 0 ? value : undefined;

const CategoryDetailsPage = async ({ params, searchParams }: Props) => {
  const [
    { slug },
    { ingredients: rawIngredients, area: rawArea },
    ingredients,
    areas,
  ] = await Promise.all([
    params,
    searchParams,
    getCachedIngredients(),
    getCachedAreas(),
  ]);

  const category =
    slug[0] === ALL_CATEGORIES_SLUG || slug[0] === undefined
      ? ALL_CATEGORIES_SLUG
      : slug[0];

  const ingredient = getSingleParam(rawIngredients);
  const area = getSingleParam(rawArea);

  return (
    <section>
      <div className="container">
        <RecipeFilters
          category={category}
          ingredient={ingredient}
          area={area}
          ingredients={ingredients}
          areas={areas}
        />
        <Recipes category={category} ingredient={ingredient} area={area} />
      </div>
    </section>
  );
};

export default CategoryDetailsPage;
