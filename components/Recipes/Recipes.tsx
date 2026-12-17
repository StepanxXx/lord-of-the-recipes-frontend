'use client';

import { useQuery } from '@tanstack/react-query';
import { notFound } from 'next/navigation';
import {
  ALL_CATEGORIES_SLUG,
  getRecipes,
  getRecipesByCategory,
  getRecipesQueryKey,
} from '@/lib/api/recipes';
import {
  RECIPES_LIMIT_DESKTOP,
  useRecipesLimit,
} from '@/hooks/useRecipesLimit';

interface RecipesProps {
  category: string;
}

export default function Recipes({ category }: RecipesProps) {
  const page = 1;
  const limit = useRecipesLimit();
  const resolvedLimit = limit ?? RECIPES_LIMIT_DESKTOP;

  const { data, isPending, isError, error } = useQuery({
    queryKey: getRecipesQueryKey(category, page, resolvedLimit),
    queryFn: () =>
      category === ALL_CATEGORIES_SLUG
        ? getRecipes({ page, limit: resolvedLimit })
        : getRecipesByCategory({ category, page, limit: resolvedLimit }),
    enabled: limit !== null,
  });

  if (limit === null || isPending) {
    return <div>Loading...</div>;
  }

  if (isError) {
    throw error;
  }

  if (data.pagination.total === 0) {
    notFound();
  }

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
