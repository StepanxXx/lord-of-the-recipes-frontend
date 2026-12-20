'use client';

import { useEffect } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import Loader from '@/components/Loader/Loader';
import RecipeFilters from '@/components/RecipeFilters/RecipeFilters';
import { useRecipes } from '@/hooks/useRecipes';
import { useRecipeFavorites } from '@/hooks/useRecipeFavorites';
import type { Ingredient, RecipeArea } from '@/types/recipe';
import RecipeCard from '@/components/RecipeCard/RecipeCard';
import ListPagination from '@/components/ListPagination/ListPagination';

import css from './RecipesPage.module.css';

interface RecipesClientProps {
  category: string;
  ingredient?: string;
  area?: string;
  ingredients?: Ingredient[];
  areas?: RecipeArea[];
}

function getPageHref(pathname: string, search: string, page: number) {
  const params = new URLSearchParams(search);

  if (page === 1) {
    params.delete('page');
  } else {
    params.set('page', String(page));
  }

  const query = params.toString();
  return query ? `${pathname}?${query}` : pathname;
}

export default function RecipesClient({
  category,
  ingredient,
  area,
  ingredients,
  areas,
}: RecipesClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const requestedPage = Number(searchParams.get('page') ?? 1);
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;
  const { data, isLoading, isFetching, isError, error } = useRecipes({
    category,
    ingredient,
    area,
    page,
  });
  const recipes = data?.data ?? [];
  const favorites = useRecipeFavorites(recipes.map(recipe => recipe.id));

  const totalPages = data?.pagination.totalPages;

  useEffect(() => {
    if (totalPages === undefined) return;

    const lastPage = Math.max(1, totalPages);
    if (page > lastPage) {
      router.replace(getPageHref(pathname, searchParams.toString(), lastPage), {
        scroll: false,
      });
    }
  }, [page, totalPages, pathname, router, searchParams]);

  function handlePageChange(nextPage: number) {
    router.push(getPageHref(pathname, searchParams.toString(), nextPage), {
      scroll: false,
    });
  }

  if (isError) {
    throw error;
  }

  return (
    <div className={css.wrapper}>
      <div className={css.sidebar}>
        <RecipeFilters
          category={category}
          ingredient={ingredient}
          area={area}
          ingredients={ingredients}
          areas={areas}
        />
      </div>
      <div className={css.recipes} aria-busy={isLoading || isFetching}>
        {isLoading && <Loader />}
        {!isLoading && recipes.length === 0 && (
          <p role="status">No recipes found.</p>
        )}
        {!isLoading && recipes.length > 0 && (
          <ul className={css.recipesCards} role="list">
            {recipes.map(recipe => (
              <li key={recipe.id}>
                <RecipeCard recipe={recipe} favorites={favorites} />
              </li>
            ))}
          </ul>
        )}
        {totalPages !== undefined && totalPages > 1 && (
          <ListPagination
            currentPage={Math.min(page, totalPages)}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            variant="recipes"
          />
        )}
      </div>
    </div>
  );
}
