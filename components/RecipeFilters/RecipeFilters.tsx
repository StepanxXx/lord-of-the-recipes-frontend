'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import CustomSelect, {
  type CustomSelectOption,
} from '@/components/CustomSelect/CustomSelect';
import type { Ingredient, RecipeArea } from '@/types/recipe';
import { useRecipeFiltersStore } from '@/store/recipeFiltersStore';
import css from './RecipeFilters.module.css';

interface RecipeFiltersProps {
  category: string;
  ingredient?: string;
  area?: string;
  ingredients?: Ingredient[];
  areas?: RecipeArea[];
}

export default function RecipeFilters({
  category,
  ingredient,
  area,
  ingredients,
  areas,
}: RecipeFiltersProps) {
  const router = useRouter();
  const cachedIngredients = useRecipeFiltersStore(state => state.ingredients);
  const cachedAreas = useRecipeFiltersStore(state => state.areas);
  const cacheIngredients = useRecipeFiltersStore(
    state => state.cacheIngredients
  );
  const cacheAreas = useRecipeFiltersStore(state => state.cacheAreas);

  useEffect(() => {
    if (ingredients !== undefined) cacheIngredients(ingredients);
    if (areas !== undefined) cacheAreas(areas);
  }, [ingredients, areas, cacheIngredients, cacheAreas]);

  const ingredientOptions: CustomSelectOption[] = (
    ingredients ??
    cachedIngredients ??
    []
  )
    .filter((item): item is Ingredient & { name: string } => Boolean(item.name))
    .map(({ id, name }) => ({ value: id, label: name }));

  const areaOptions: CustomSelectOption[] = (areas ?? cachedAreas ?? []).map(
    ({ id, name }) => ({
      value: id,
      label: name,
    })
  );

  const updateFilters = (nextIngredient?: string, nextArea?: string) => {
    const params = new URLSearchParams();

    if (nextIngredient) {
      params.set('ingredients', nextIngredient);
    }

    if (nextArea) {
      params.set('area', nextArea);
    }

    const query = params.toString();
    router.push(
      `/recipes/filter/${encodeURIComponent(category)}${query ? `?${query}` : ''}`
    );
  };

  const handleIngredientChange = (selected: string) => {
    updateFilters(selected === ingredient ? undefined : selected, area);
  };

  const handleAreaChange = (selected: string) => {
    updateFilters(ingredient, selected === area ? undefined : selected);
  };

  return (
    <div className={css.filters}>
      <CustomSelect
        id="recipe-filter-ingredients"
        value={ingredient ?? ''}
        onChange={handleIngredientChange}
        options={ingredientOptions}
        placeholder="Ingredients"
        searchPlaceholder="Search ingredient"
      />
      <CustomSelect
        id="recipe-filter-area"
        value={area ?? ''}
        onChange={handleAreaChange}
        options={areaOptions}
        placeholder="Area"
      />
    </div>
  );
}
