import {
  useMutation,
  useMutationState,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '@/lib/api/errors';
import { addFavoriteRecipe, getFavoriteRecipeIds } from '@/lib/api/recipes';
import { removeFavoriteRecipe } from '@/lib/api/user';
import { useAuthStore } from '@/store/authStore';

type FavoriteChange = {
  id: string;
  save: boolean;
  userId: string;
};

const favoriteIdsKey = (userId: string | null) => ['recipe-favorites', userId];

export async function syncFavoriteRecipeIds(
  queryClient: QueryClient,
  userId: string,
  recipeId: string,
  isSaved: boolean
) {
  const queryKey = favoriteIdsKey(userId);
  await queryClient.cancelQueries({ queryKey });
  queryClient.setQueryData<Set<string>>(queryKey, previous => {
    if (!previous) return previous;
    const next = new Set(previous);
    if (isSaved) next.add(recipeId);
    else next.delete(recipeId);
    return next;
  });
  void queryClient.invalidateQueries({ queryKey });
}

export function useRecipeFavorites() {
  const queryClient = useQueryClient();
  const userId = useAuthStore(state => state.user?.id ?? null);
  const isInitializing = useAuthStore(state => state.isInitializing);
  const openModal = useAuthStore(state => state.openModal);
  const mutationKey = ['recipe-favorite-change', userId];

  const { data: ids, isError } = useQuery({
    queryKey: favoriteIdsKey(userId),
    queryFn: ({ signal }) => getFavoriteRecipeIds(signal),
    enabled: !isInitializing && userId !== null,
  });

  const pendingIds = useMutationState({
    filters: { mutationKey, exact: true, status: 'pending' },
    select: mutation => (mutation.state.variables as FavoriteChange).id,
  });

  const { mutate } = useMutation({
    mutationKey,
    mutationFn: async ({ id, save }: FavoriteChange) => {
      try {
        await (save ? addFavoriteRecipe(id) : removeFavoriteRecipe(id));
      } catch (error) {
        const alreadySet =
          isAxiosError(error) && error.response?.status === (save ? 409 : 404);
        if (!alreadySet) throw error;
      }
    },
    onSuccess: async (_, { id, save, userId }) => {
      await syncFavoriteRecipeIds(queryClient, userId, id, save);
      void queryClient.invalidateQueries({
        queryKey: ['user-profile', userId, true],
      });
      void queryClient.invalidateQueries({
        queryKey: ['user-tab', userId, true, 'favorites'],
      });
    },
    onError: error => toast.error(getApiErrorMessage(error)),
  });

  function toggle(id: string) {
    if (isInitializing) return;
    if (userId === null) {
      openModal('signin');
      return;
    }

    const isPending = queryClient.isMutating({
      mutationKey,
      exact: true,
      predicate: mutation =>
        (mutation.state.variables as FavoriteChange).id === id,
    });
    if (!ids || isPending) return;
    mutate({ id, save: !ids.has(id), userId });
  }

  return {
    ids,
    pendingIds,
    disabled: isInitializing || (userId !== null && !ids),
    hasError: userId !== null && isError,
    toggle,
  };
}

export type RecipeFavorites = ReturnType<typeof useRecipeFavorites>;
