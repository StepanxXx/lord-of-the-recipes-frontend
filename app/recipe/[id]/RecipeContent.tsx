'use client';

import { useQuery } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import Loader from '@/components/Loader/Loader';
import PathInfo from '@/components/PathInfo/PathInfo';
import { useRecipeFavorites } from '@/hooks/useRecipeFavorites';
import { getPopularRecipes, getRecipe } from '@/lib/api/recipes';
import PopularRecipes from './PopularRecipes';
import RecipeInfo from './RecipeInfo';
import styles from './RecipeContent.module.css';

function isMissingRecipe(error: unknown) {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return status === 400 || status === 404;
}

export default function RecipeContent({ id }: { id: string }) {
  const detail = useQuery({
    queryKey: ['recipe', id],
    queryFn: ({ signal }) => getRecipe(id, signal),
    retry: (failureCount, error) => failureCount < 1 && !isMissingRecipe(error),
  });
  const popular = useQuery({
    queryKey: ['recipes', 'popular'],
    queryFn: ({ signal }) => getPopularRecipes(signal),
  });
  const favorites = useRecipeFavorites(
    detail.data && !popular.isPending
      ? [detail.data.id, ...(popular.data ?? []).map(recipe => recipe.id)]
      : []
  );

  if (detail.isPending) return <Loader />;

  if (!detail.data) {
    return (
      <p className={`container ${styles.page}`} role="status">
        {isMissingRecipe(detail.error)
          ? 'Recipe not found.'
          : 'Could not load the recipe.'}
      </p>
    );
  }

  const recipe = detail.data;

  return (
    <article className={`container ${styles.page}`}>
      <PathInfo current={recipe.title} />

      <RecipeInfo recipe={recipe} favorites={favorites} />

      <PopularRecipes
        recipes={popular.data}
        hasError={popular.isError && !popular.data}
        favorites={favorites}
      />
    </article>
  );
}
