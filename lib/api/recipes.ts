import { api } from '@/lib/api/client';

export interface RecipesQueryParams {
  category?: string;
  area?: string;
  ingredient?: string;
  owner?: string;
  page?: number;
  limit?: number;
}

export interface RecipeOwner {
  id: string;
  name: string;
  avatar: string | null;
}

export interface RecipeCard {
  id: string;
  title: string;
  description: string | null;
  thumb: string | null;
  owner: RecipeOwner;
}

export interface RecipeDetails extends RecipeCard {
  category: { id: string; name: string } | null;
  time: number | null;
  instructions: string | null;
  ingredients: {
    measure: string | null;
    ingredient: { id: string; name: string | null; img: string | null };
  }[];
}

export interface RecipeCardsPage {
  data: RecipeCard[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const ALL_CATEGORIES_SLUG = 'all-categories';

export interface RecipesQueryKeyParams {
  category: string;
  area?: string;
  ingredient?: string;
  page: number;
  limit: number;
}

export function getRecipesQueryKey({
  category,
  area,
  ingredient,
  page,
  limit,
}: RecipesQueryKeyParams) {
  return [
    'recipes',
    {
      category,
      area: area || undefined,
      ingredient: ingredient || undefined,
      page,
      limit,
    },
  ] as const;
}

export async function getRecipes(
  params?: RecipesQueryParams
): Promise<RecipeCardsPage> {
  const { data } = await api.get<RecipeCardsPage>('/recipes', { params });
  return data;
}

export async function getRecipesByCategory({
  category,
  page = 1,
  limit = 12,
}: RecipesQueryParams): Promise<RecipeCardsPage> {
  return getRecipes({ category, page, limit });
}

export async function getRecipe(id: string, signal: AbortSignal) {
  const { data } = await api.get<RecipeDetails>(
    `/recipes/${encodeURIComponent(id)}`,
    { signal }
  );
  return data;
}

export async function getPopularRecipes(signal: AbortSignal) {
  const { data } = await api.get<RecipeCard[]>('/recipes/popular', { signal });
  return data;
}

export async function getFavoriteRecipeIds(signal: AbortSignal) {
  const ids = new Set<string>();
  let totalPages = 1;

  for (let page = 1; page <= totalPages; page++) {
    const { data } = await api.get<RecipeCardsPage>('/recipes/favorites', {
      params: { page, limit: 100 },
      signal,
    });
    data.data.forEach(({ id }) => ids.add(id));
    totalPages = data.pagination.totalPages;
  }

  return ids;
}

export async function addFavoriteRecipe(recipeId: string): Promise<void> {
  await api.post(`/recipes/${encodeURIComponent(recipeId)}/favorites`);
}

export interface CreateRecipeData {
  thumb: File;
  title: string;
  description: string;
  category: string;
  area: string;
  time: number;
  instructions: string;
  ingredients: { id: string; measure: string }[];
}

export async function createRecipe(
  recipe: CreateRecipeData
): Promise<{ id: string }> {
  const formData = new FormData();
  formData.append('thumb', recipe.thumb);
  formData.append('title', recipe.title);
  formData.append('description', recipe.description);
  formData.append('category', recipe.category);
  formData.append('area', recipe.area);
  formData.append('time', String(recipe.time));
  formData.append('instructions', recipe.instructions);
  formData.append('ingredients', JSON.stringify(recipe.ingredients));

  const { data } = await api.post<{ id: string }>('/recipes', formData);
  return data;
}
