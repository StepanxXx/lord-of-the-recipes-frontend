'use client';

import { useQuery } from '@tanstack/react-query';
import {
  ALL_CATEGORIES_SLUG,
  getRecipes,
  getRecipesQueryKey,
} from '@/lib/api/recipes';
import {
  RECIPES_LIMIT_DESKTOP,
  useRecipesLimit,
} from '@/hooks/useRecipesLimit';

interface UseRecipesParams {
  category: string;
  area?: string;
  ingredient?: string;
  page?: number;
}

export function useRecipes({
  category,
  area,
  ingredient,
  page = 1,
}: UseRecipesParams) {
  const limit = useRecipesLimit();
  const resolvedLimit = limit ?? RECIPES_LIMIT_DESKTOP;
  const normalizedArea = area || undefined;
  const normalizedIngredient = ingredient || undefined;

  const query = useQuery({
    queryKey: getRecipesQueryKey({
      category,
      area: normalizedArea,
      ingredient: normalizedIngredient,
      page,
      limit: resolvedLimit,
    }),
    queryFn: () =>
      getRecipes({
        category: category === ALL_CATEGORIES_SLUG ? undefined : category,
        area: normalizedArea,
        ingredient: normalizedIngredient,
        page,
        limit: resolvedLimit,
      }),
    placeholderData: (previousData, previousQuery) => {
      const previous = previousQuery?.queryKey[1];

      if (
        previous?.category === category &&
        previous.area === normalizedArea &&
        previous.ingredient === normalizedIngredient &&
        previous.limit === resolvedLimit
      ) {
        return previousData;
      }
    },
    enabled: limit !== null,
  });

  return {
    ...query,
    isLoading: limit === null || query.isPending,
    limit,
  };
}
