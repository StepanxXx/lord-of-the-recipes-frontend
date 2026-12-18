import type { Metadata } from 'next';
import RecipesClient from './Recipes.client';
import { ALL_CATEGORIES_SLUG } from '@/lib/api/recipes';
import {
  getCachedAreas,
  getCachedIngredients,
  getCachedCategories,
} from '@/lib/api/serverCache';
import MainTitle from '@/components/MainTitle/MainTitle';
import Subtitle from '@/components/Subtitle/Subtitle';
import Link from 'next/link';
import Icon from '@/components/Icon/Icon';

import css from './RecipesPage.module.css';

type Props = {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<{
    ingredients?: string | string[];
    area?: string | string[];
  }>;
};

const getSingleParam = (value?: string | string[]) =>
  typeof value === 'string' && value.length > 0 ? value : undefined;

export async function generateMetadata({
  params,
}: Pick<Props, 'params'>): Promise<Metadata> {
  const [{ slug }, categories] = await Promise.all([
    params,
    getCachedCategories(),
  ]);
  const category = categories.find(item => item.id === slug[0]);

  if (!category) {
    return {
      title: 'All recipes',
      description:
        'Browse all Foodies recipes and filter them by ingredient or area.',
    };
  }

  return {
    title: `${category.name} recipes`,
    description: `Browse ${category.name.toLowerCase()} recipes on Foodies and filter them by ingredient or area.`,
  };
}

const CategoryDetailsPage = async ({ params, searchParams }: Props) => {
  const [
    { slug },
    { ingredients: rawIngredients, area: rawArea },
    categories,
    ingredients,
    areas,
  ] = await Promise.all([
    params,
    searchParams,
    getCachedCategories(),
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
    <section className={css.section}>
      <div className="container">
        <Link href="/#categories" className={css.backBtn}>
          <Icon name="arrow-back" size={8} /> Back
        </Link>
        <MainTitle as="h2">
          {categories.find(item => item.id === category)?.name ||
            'All categories'}
        </MainTitle>
        <Subtitle>
          Go on a taste journey, where every sip is a sophisticated creative
          chord, and every dessert is an expression of the most refined
          gastronomic desires.
        </Subtitle>
        <RecipesClient
          category={category}
          ingredient={ingredient}
          area={area}
          ingredients={ingredients}
          areas={areas}
        />
      </div>
    </section>
  );
};

export default CategoryDetailsPage;
