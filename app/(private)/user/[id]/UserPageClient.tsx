'use client';

import { useMemo, useState } from 'react';
import { useQueryClient, useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { getApiErrorMessage } from '@/lib/api/errors';
import { syncFavoriteRecipeIds } from '@/hooks/useRecipeFavorites';
import { useAuthStore } from '@/store/authStore';
import { RecipeItem, TabKey, TabResponse, UserProfileData } from '@/types/user';
import {
  deleteOwnRecipe,
  fetchUserProfile,
  fetchUserTabItems,
  removeFavoriteRecipe,
  toggleFollowUser,
  updateUserAvatar,
} from '@/lib/api/user';
import Loader from '@/components/Loader/Loader';
import PathInfo from '@/components/PathInfo/PathInfo';
import MainTitle from '@/components/MainTitle/MainTitle';
import Subtitle from '@/components/Subtitle/Subtitle';
import UserInfo from '@/components/UserInfo/UserInfo';
import TabsList from '@/components/TabsList/TabsList';
import ListItems from '@/components/ListItems/ListItems';
import ListPagination from '@/components/ListPagination/ListPagination';
import DeleteRecipeModal from '@/components/DeleteRecipeModal/DeleteRecipeModal';
import styles from './UserPage.module.css';

interface UserPageClientProps {
  profileId: string;
}

export default function UserPageClient({ profileId }: UserPageClientProps) {
  const queryClient = useQueryClient();
  const currentUser = useAuthStore(s => s.user);
  const isInitializing = useAuthStore(s => s.isInitializing);
  const updateAvatar = useAuthStore(s => s.updateAvatar);
  const openModal = useAuthStore(s => s.openModal);

  const isOwnProfile =
    Boolean(currentUser?.id) && profileId === currentUser?.id;

  const [activeTab, setActiveTab] = useState<TabKey>('recipes');
  const [page, setPage] = useState<number>(1);
  const [recipeToDelete, setRecipeToDelete] = useState<RecipeItem | null>(null);

  const profileQueryKey = ['user-profile', profileId, isOwnProfile];
  const {
    data: profile,
    isPending: isProfilePending,
    error: profileError,
  } = useQuery<UserProfileData>({
    queryKey: profileQueryKey,
    queryFn: () => fetchUserProfile(profileId, isOwnProfile),
    enabled: Boolean(profileId) && !isInitializing,
  });

  const myFollowingQueryKey = [
    'my-following-ids',
    currentUser?.id,
    isOwnProfile,
  ];
  const { data: myFollowingData } = useQuery<TabResponse>({
    queryKey: myFollowingQueryKey,
    queryFn: () => {
      const userId = currentUser?.id;
      if (!userId) throw new Error('User ID is required');

      return fetchUserTabItems({
        userId,
        isOwnProfile,
        tab: 'following',
        page: 1,
        limit: 100,
      });
    },
    enabled: Boolean(currentUser?.id) && !isInitializing,
  });

  const followingIds = useMemo(
    () => new Set((myFollowingData?.items ?? []).map(u => u.id)),
    [myFollowingData]
  );

  const tabQueryKey = ['user-tab', profileId, isOwnProfile, activeTab, page];
  const {
    data: tabData,
    isLoading: isTabLoading,
    isError: isTabError,
  } = useQuery<TabResponse>({
    queryKey: tabQueryKey,
    queryFn: () =>
      fetchUserTabItems({
        userId: profileId,
        isOwnProfile,
        tab: activeTab,
        page,
      }),
    enabled: Boolean(profileId) && Boolean(currentUser?.id) && !isInitializing,
    placeholderData: (previousData, previousQuery) =>
      previousQuery?.queryKey[3] === activeTab ? previousData : undefined,
  });

  const items = tabData?.items ?? [];
  const totalPages = tabData?.totalPages ?? 1;

  const avatarMutation = useMutation({
    mutationFn: (file: File) => updateUserAvatar(file),
    onSuccess: newAvatarUrl => {
      toast.success('Photo updated');
      updateAvatar(newAvatarUrl);
      queryClient.setQueryData<UserProfileData>(profileQueryKey, old =>
        old ? { ...old, avatar: newAvatarUrl } : old
      );
    },
  });

  const deleteItemMutation = useMutation({
    mutationKey: ['profile-action'],
    mutationFn: ({ id, tab }: { id: string; tab: 'recipes' | 'favorites' }) =>
      tab === 'recipes' ? deleteOwnRecipe(id) : removeFavoriteRecipe(id),
    onSettled: (_data, _error, { tab }) =>
      queryClient.invalidateQueries({
        queryKey: ['user-tab', profileId, isOwnProfile, tab],
      }),
    onSuccess: async (_, { id, tab }) => {
      if (tab === 'recipes') toast.success('Recipe deleted');
      queryClient.setQueryData<UserProfileData>(profileQueryKey, old => {
        if (!old) return old;
        if (tab === 'recipes') {
          return { ...old, recipesCount: Math.max(0, old.recipesCount - 1) };
        }
        return {
          ...old,
          favoritesCount: Math.max(0, (old.favoritesCount ?? 0) - 1),
        };
      });

      if (activeTab === tab && items.length === 1 && page > 1) {
        setPage(prev => prev - 1);
      }
      if (tab === 'favorites') {
        await syncFavoriteRecipeIds(queryClient, profileId, id, false);
      }
    },
  });

  const profileFollowMutation = useMutation({
    mutationFn: (nextFollowingState: boolean) =>
      toggleFollowUser(profileId, nextFollowingState),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: myFollowingQueryKey }),
    onSuccess: (_, nextFollowingState) => {
      queryClient.setQueryData<UserProfileData>(profileQueryKey, old =>
        old
          ? {
              ...old,
              followersCount: Math.max(
                0,
                old.followersCount + (nextFollowingState ? 1 : -1)
              ),
            }
          : old
      );

      queryClient.invalidateQueries({
        queryKey: ['user-tab', profileId, isOwnProfile, 'followers'],
      });
    },
  });

  const cardFollowMutation = useMutation({
    mutationKey: ['profile-action'],
    mutationFn: ({
      id,
      nextFollowingState,
    }: {
      id: string;
      nextFollowingState: boolean;
    }) => toggleFollowUser(id, nextFollowingState),
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: myFollowingQueryKey }),
    onSuccess: (_, { nextFollowingState }) => {
      if (isOwnProfile) {
        queryClient.setQueryData<UserProfileData>(profileQueryKey, old =>
          old
            ? {
                ...old,
                followingCount: Math.max(
                  0,
                  (old.followingCount ?? 0) + (nextFollowingState ? 1 : -1)
                ),
              }
            : old
        );
      }

      if (isOwnProfile && activeTab === 'following' && !nextFollowingState) {
        if (items.length === 1 && page > 1) {
          setPage(prev => prev - 1);
        } else {
          queryClient.invalidateQueries({
            queryKey: ['user-tab', profileId, 'following'],
          });
        }
      }
    },
  });

  const isActionPending = (id: string) =>
    queryClient.isMutating({
      mutationKey: ['profile-action'],
      predicate: ({ state }) => (state.variables as { id: string }).id === id,
    }) > 0;

  const handleDeleteRecipe = (recipe: RecipeItem) => {
    if (isActionPending(recipe.id)) return;

    if (activeTab === 'recipes') {
      setRecipeToDelete(recipe);
    } else {
      deleteItemMutation.mutate({ id: recipe.id, tab: 'favorites' });
    }
  };

  const handleConfirmDelete = () => {
    if (!recipeToDelete) return;

    deleteItemMutation.mutate({ id: recipeToDelete.id, tab: 'recipes' });
    setRecipeToDelete(null);
  };

  const handleCardFollow = (id: string, currentlyFollowing: boolean) => {
    if (!isActionPending(id)) {
      cardFollowMutation.mutate({
        id,
        nextFollowingState: !currentlyFollowing,
      });
    }
  };

  const handleTabChange = (tabKey: TabKey) => {
    if (tabKey === activeTab) return;
    setActiveTab(tabKey);
    setPage(1);
  };

  const handleLogout = () => {
    openModal('logout');
  };

  if (isProfilePending) return <Loader />;

  if (!profile) {
    return (
      <section className={styles.section}>
        <p className={styles.container} role="status">
          {getApiErrorMessage(profileError)}
        </p>
      </section>
    );
  }

  const isFollowingProfile = followingIds.has(profile.id);

  const handleProfileFollow = () => {
    if (!profileFollowMutation.isPending) {
      profileFollowMutation.mutate(!isFollowingProfile);
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <PathInfo current="Profile" />
          <MainTitle>Profile</MainTitle>
          <Subtitle>
            Reveal your culinary art, share your favorite recipe and create
            gastronomic masterpieces with us.
          </Subtitle>
        </div>

        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <UserInfo
              user={profile}
              isOwnProfile={isOwnProfile}
              isFollowing={isFollowingProfile}
              isAvatarUploading={avatarMutation.isPending}
              onAvatarChange={file => avatarMutation.mutate(file)}
              onLogout={handleLogout}
              onFollowToggle={handleProfileFollow}
            />
          </aside>

          <div className={styles.content}>
            <TabsList
              isOwnProfile={isOwnProfile}
              activeTab={activeTab}
              onSelectTab={handleTabChange}
            />
            <ListItems
              activeTab={activeTab}
              isOwnProfile={isOwnProfile}
              items={items}
              isLoading={isTabLoading}
              hasError={isTabError && !tabData}
              currentUserId={currentUser?.id}
              followingIds={followingIds}
              onDeleteRecipe={handleDeleteRecipe}
              onToggleUserFollow={handleCardFollow}
            />
            {totalPages > 1 && (
              <ListPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            )}
          </div>
        </div>
      </div>
      <DeleteRecipeModal
        recipe={recipeToDelete}
        onConfirm={handleConfirmDelete}
        onClose={() => setRecipeToDelete(null)}
      />
    </section>
  );
}
