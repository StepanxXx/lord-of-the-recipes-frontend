'use client';

import { useQuery } from '@tanstack/react-query';
import {
  ALL_AREAS_SLUG,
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
  area = ALL_AREAS_SLUG,
  ingredient,
  page = 1,
}: UseRecipesParams) {
  const limit = useRecipesLimit();
  const resolvedLimit = limit ?? RECIPES_LIMIT_DESKTOP;
  const normalizedArea = area && area !== ALL_AREAS_SLUG ? area : undefined;
  const areaKey = normalizedArea ?? ALL_AREAS_SLUG;

  const query = useQuery({
    queryKey: getRecipesQueryKey({
      category,
      area: areaKey,
      ingredient,
      page,
      limit: resolvedLimit,
    }),
    queryFn: () =>
      getRecipes({
        category: category === ALL_CATEGORIES_SLUG ? undefined : category,
        area: normalizedArea,
        ingredient,
        page,
        limit: resolvedLimit,
      }),
    enabled: limit !== null,
  });

  return {
    ...query,
    isLoading: limit === null || query.isPending,
    limit,
  };
}
