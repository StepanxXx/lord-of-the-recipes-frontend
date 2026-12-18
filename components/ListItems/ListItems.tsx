'use client';

import { RecipeItem, TabKey, UserCardItem } from '@/types/user';
import Loader from '../Loader/Loader';
import RecipePreview from '../RecipePreview/RecipePreview';
import UserCard from '../UserCard/UserCard';
import styles from './ListItems.module.css';

interface ListItemsProps {
  activeTab: TabKey;
  isOwnProfile: boolean;
  items: (RecipeItem | UserCardItem)[];
  isLoading: boolean;
  hasError: boolean;
  currentUserId?: string;
  followingIds: Set<string>;
  onDeleteRecipe: (recipe: RecipeItem) => void;
  onToggleUserFollow: (userId: string, currentlyFollowing: boolean) => void;
}

const EMPTY_MESSAGES = {
  recipes:
    'Nothing has been added to your recipes list yet. Please browse our recipes and add your favorites for easy access in the future.',
  favorites:
    'Nothing has been added to your favorite recipes list yet. Please browse our recipes and add your favorites for easy access in the future.',
  followers:
    'There are currently no followers on your account. Please engage our visitors with interesting content and draw their attention to your profile.',
  following:
    'Your account currently has no subscriptions to other users. Learn more about our users and select those whose content interests you.',
};

export default function ListItems({
  activeTab,
  isOwnProfile,
  items,
  isLoading,
  hasError,
  currentUserId,
  followingIds,
  onDeleteRecipe,
  onToggleUserFollow,
}: ListItemsProps) {
  if (isLoading) {
    return <Loader />;
  }

  if (hasError) {
    return (
      <p className={styles.emptyText} role="status">
        Could not load the list. Please try again later.
      </p>
    );
  }

  if (items.length === 0) {
    return <p className={styles.emptyText}>{EMPTY_MESSAGES[activeTab]}</p>;
  }

  const isRecipeTab = activeTab === 'recipes' || activeTab === 'favorites';

  return (
    <ul className={isRecipeTab ? styles.recipeList : styles.userList}>
      {items.map(item =>
        isRecipeTab ? (
          <li key={item.id}>
            <RecipePreview
              recipe={item as RecipeItem}
              canDelete={isOwnProfile}
              onDelete={onDeleteRecipe}
            />
          </li>
        ) : (
          <li key={item.id} className={styles.userListItem}>
            <UserCard
              user={item as UserCardItem}
              currentUserId={currentUserId}
              isFollowing={followingIds.has(item.id)}
              onToggleFollow={onToggleUserFollow}
            />
          </li>
        )
      )}
    </ul>
  );
}
