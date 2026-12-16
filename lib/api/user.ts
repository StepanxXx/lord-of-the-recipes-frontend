import {
  FetchUserTabParams,
  PaginatedApiResponse,
  RecipeItem,
  TabResponse,
  UserCardItem,
  UserProfileData,
} from '@/types/user';
import { api } from './client';

export async function fetchUserProfile(
  userId: string,
  isOwnProfile: boolean
): Promise<UserProfileData> {
  const endpoint = isOwnProfile ? '/users/current' : `/users/${userId}`;
  const { data } = await api.get<UserProfileData>(endpoint);
  return data;
}

export async function fetchUserTabItems({
  userId,
  isOwnProfile,
  tab,
  page = 1,
  limit = 9,
}: FetchUserTabParams): Promise<TabResponse> {
  let endpoint = '';
  const params: Record<string, string | number> = { page, limit };

  switch (tab) {
    case 'recipes':
      if (isOwnProfile) {
        endpoint = '/recipes/own';
      } else {
        endpoint = '/recipes';
        params.owner = userId;
      }
      break;

    case 'favorites':
      endpoint = '/recipes/favorites';
      break;

    case 'followers':
      endpoint = `/users/${userId}/followers`;
      break;

    case 'following':
      endpoint = '/users/following';
      break;
  }

  const { data } = await api.get<
    PaginatedApiResponse<RecipeItem | UserCardItem>
  >(endpoint, { params });

  return {
    items: data.data,
    totalPages: data.pagination.totalPages,
    currentPage: data.pagination.page,
    totalItems: data.pagination.total,
  };
}

export async function updateUserAvatar(file: File): Promise<string> {
  const formData = new FormData();
  formData.append('avatar', file);

  const { data } = await api.patch<{
    avatar: string;
  }>('/users/avatars', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return data.avatar;
}

export async function deleteOwnRecipe(recipeId: string): Promise<void> {
  await api.delete(`/recipes/${recipeId}`);
}

export async function removeFavoriteRecipe(recipeId: string): Promise<void> {
  await api.delete(`/recipes/${recipeId}/favorites`);
}

export async function toggleFollowUser(
  targetUserId: string,
  shouldFollow: boolean
): Promise<void> {
  if (shouldFollow) {
    await api.post(`/users/${targetUserId}/follow`);
  } else {
    await api.delete(`/users/${targetUserId}/follow`);
  }
}
