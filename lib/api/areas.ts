import type { RecipeArea } from '@/types/recipe';
import { api } from './client';

export const getAreas = async (): Promise<RecipeArea[]> => {
  const { data } = await api.get<RecipeArea[]>('/areas');
  return data;
};
