// curl --location 'http://localhost:3000/api/categories'

import { api } from '@/lib/api/client';

export interface Category {
  id: string;
  name: string;
}

export async function getCategories(): Promise<Category[]> {
  const { data } = await api.get<Category[]>('/categories');
  return data;
}
