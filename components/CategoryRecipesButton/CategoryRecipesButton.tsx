'use client';

import { useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import {
  ALL_AREAS_SLUG,
  ALL_CATEGORIES_SLUG,
  getRecipes,
  getRecipesByCategory,
  getRecipesQueryKey,
} from '@/lib/api/recipes';
import { getApiErrorMessage } from '@/lib/api/errors';
import { getRecipesLimit } from '@/hooks/useRecipesLimit';

interface CategoryRecipesButtonProps {
  categoryId?: string;
  path: string;
  ariaLabel: string;
  className?: string;
  children: ReactNode;
}

export default function CategoryRecipesButton({
  categoryId,
  path,
  ariaLabel,
  className,
  children,
}: CategoryRecipesButtonProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    try {
      const page = 1;
      const limit = getRecipesLimit();
      const categoryKey = categoryId ?? ALL_CATEGORIES_SLUG;
      const data = categoryId
        ? await getRecipesByCategory({ category: categoryId, page, limit })
        : await getRecipes({ page, limit });

      queryClient.setQueryData(
        getRecipesQueryKey({
          category: categoryKey,
          area: ALL_AREAS_SLUG,
          page,
          limit,
        }),
        data
      );

      const separator = path.includes('?') ? '&' : '?';
      const targetPath = path.includes('area=')
        ? path
        : `${path}${separator}area=${ALL_AREAS_SLUG}`;
      router.push(targetPath);
    } catch (error) {
      toast.error(getApiErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      disabled={isLoading}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}
