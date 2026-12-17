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

export interface RecipeCardsPage {
  data: RecipeCard[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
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
