import type { Ingredient } from '@/types/recipe';
import { api } from './client';

export const getIngredients = async (): Promise<Ingredient[]> => {
  const { data } = await api.get<Ingredient[]>('/ingredients');
  return data;
};
