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
