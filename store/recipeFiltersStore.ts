'use client';

import { create } from 'zustand';
import type { Ingredient, RecipeArea } from '@/types/recipe';

interface RecipeFiltersState {
  ingredients: Ingredient[] | undefined;
  areas: RecipeArea[] | undefined;
  cacheIngredients: (ingredients: Ingredient[]) => void;
  cacheAreas: (areas: RecipeArea[]) => void;
}

export const useRecipeFiltersStore = create<RecipeFiltersState>(set => ({
  ingredients: undefined,
  areas: undefined,
  cacheIngredients: ingredients => set({ ingredients }),
  cacheAreas: areas => set({ areas }),
}));
