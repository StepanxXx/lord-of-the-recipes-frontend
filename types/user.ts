export type TabKey = 'recipes' | 'favorites' | 'followers' | 'following';

export interface UserProfileData {
  id: string;
  name: string;
  email?: string;
  avatar: string | null;
  recipesCount: number;
  favoritesCount?: number;
  followersCount: number;
  followingCount?: number;
}

export interface RecipeOwner {
  id: string;
  name: string;
  avatar: string | null;
}

export interface RecipeItem {
  id: string;
  title: string;
  description: string;
  thumb: string | null;
  owner?: RecipeOwner;
}

export interface UserCardRecipePreview {
  id: string;
  title: string;
  thumb: string | null;
}

export interface UserCardItem {
  id: string;
  name: string;
  avatar: string | null;
  recipesCount: number;
  recipes?: UserCardRecipePreview[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PaginatedApiResponse<T> {
  data: T[];
  pagination: PaginationMeta;
}

export interface TabResponse {
  items: (RecipeItem | UserCardItem)[];
  totalPages: number;
  currentPage: number;
  totalItems: number;
}

export interface FetchUserTabParams {
  userId: string;
  isOwnProfile: boolean;
  tab: TabKey;
  page?: number;
  limit?: number;
}
