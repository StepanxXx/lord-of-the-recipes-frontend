'use client';

import RecipeFilters from '@/components/RecipeFilters/RecipeFilters';
import { useRecipes } from '@/hooks/useRecipes';
import { useRecipeFavorites } from '@/hooks/useRecipeFavorites';
import type { Ingredient, RecipeArea } from '@/types/recipe';
import RecipeCard from '@/components/RecipeCard/RecipeCard';

import css from './RecipesPage.module.css';

interface RecipesClientProps {
  category: string;
  ingredient?: string;
  area?: string;
  ingredients: Ingredient[];
  areas: RecipeArea[];
}

export default function RecipesClient({
  category,
  ingredient,
  area,
  ingredients,
  areas,
}: RecipesClientProps) {
  const favorites = useRecipeFavorites();
  const { data, isLoading, isError, error } = useRecipes({
    category,
    ingredient,
    area,
  });

  if (isError) {
    throw error;
  }

  const recipes = data?.data ?? [];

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
      <div className={css.recipes}>
        {isLoading && <p role="status">Loading recipes...</p>}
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
      </div>
    </div>
  );
}
