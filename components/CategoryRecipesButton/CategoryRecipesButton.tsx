'use client';

import { useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { getRecipes, getRecipesByCategory } from '@/lib/api/recipes';
import { getApiErrorMessage } from '@/lib/api/errors';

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
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    setIsLoading(true);
    try {
      if (categoryId) {
        await getRecipesByCategory({ category: categoryId, limit: 1 });
      } else {
        await getRecipes({ limit: 1 });
      }
      router.push(path);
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
