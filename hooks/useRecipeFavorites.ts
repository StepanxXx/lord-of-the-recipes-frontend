import {
  useMutation,
  useMutationState,
  useQuery,
  useQueryClient,
  type QueryClient,
} from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { addFavoriteRecipe, getFavoriteRecipeIds } from '@/lib/api/recipes';
import { removeFavoriteRecipe } from '@/lib/api/user';
import { useAuthStore } from '@/store/authStore';

type FavoriteChange = {
  id: string;
  save: boolean;
  userId: string;
};

export async function syncFavoriteRecipeIds(
  queryClient: QueryClient,
  userId: string,
  recipeId: string,
  isSaved: boolean
) {
  const filters = {
    queryKey: ['recipe-favorites', userId],
    predicate: ({ queryKey }: { queryKey: readonly unknown[] }) => {
      const recipeIds = queryKey[2];
      return Array.isArray(recipeIds) && recipeIds.includes(recipeId);
    },
  };
  await queryClient.cancelQueries(filters);
  queryClient.setQueriesData<Set<string>>(filters, previous => {
    if (!previous) return previous;
    const next = new Set(previous);
    if (isSaved) next.add(recipeId);
    else next.delete(recipeId);
    return next;
  });
  void queryClient.invalidateQueries(filters);
}

export function useRecipeFavorites(recipeIds: readonly string[]) {
  const queryClient = useQueryClient();
  const userId = useAuthStore(state => state.user?.id ?? null);
  const isInitializing = useAuthStore(state => state.isInitializing);
  const openModal = useAuthStore(state => state.openModal);
  const mutationKey = ['recipe-favorite-change', userId];
  const sortedRecipeIds = [...new Set(recipeIds)].sort();

  const { data: ids, isError } = useQuery({
    queryKey: ['recipe-favorites', userId, sortedRecipeIds],
    queryFn: ({ signal }) => getFavoriteRecipeIds(sortedRecipeIds, signal),
    enabled: !isInitializing && userId !== null && sortedRecipeIds.length > 0,
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchInterval: 60_000,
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
