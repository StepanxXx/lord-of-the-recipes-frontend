'use client';

import { notFound } from 'next/navigation';
import { useRecipes } from '@/hooks/useRecipes';

interface RecipesProps {
  category: string;
  ingredient?: string;
  area?: string;
}

export default function Recipes({ category, ingredient, area }: RecipesProps) {
  const { data, isLoading, isError, error } = useRecipes({
    category,
    ingredient,
    area,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    throw error;
  }

  if (!data || data.pagination.total === 0) {
    notFound();
  }

  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
