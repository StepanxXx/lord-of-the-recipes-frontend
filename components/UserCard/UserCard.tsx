'use client';

import Link from 'next/link';
import Image from 'next/image';
import { UserCardItem } from '@/types/user';
import styles from './UserCard.module.css';

interface UserCardProps {
  user: UserCardItem;
  currentUserId?: string;
  isFollowing: boolean;
  onToggleFollow: (userId: string, currentlyFollowing: boolean) => void;
}

const DEFAULT_AVATAR = '/no-image.webp';
const DEFAULT_RECIPE_IMG = '/no-image.webp';

export default function UserCard({
  user,
  currentUserId,
  isFollowing,
  onToggleFollow,
}: UserCardProps) {
  const isSelf = user.id === currentUserId;
  const previewRecipes = (user.recipes || []).slice(0, 4);

  return (
    <article className={styles.userCard}>
      <div className={styles.userMain}>
        <Image
          src={user.avatar || DEFAULT_AVATAR}
          alt={user.name || 'Avatar'}
          className={`${styles.userAvatar} ${user.avatar ? '' : styles.noImage}`}
          width={60}
          height={60}
          onError={e => {
            e.currentTarget.src = DEFAULT_AVATAR;
          }}
        />

        <div className={styles.userDetails}>
          <h3 className={styles.userName}>{user.name}</h3>
          <p className={styles.userRecipesCount}>
            Own recipes: {user.recipesCount ?? 0}
          </p>

          {!isSelf && (
            <button
              type="button"
              className={styles.followBtn}
              onClick={() => onToggleFollow(user.id, isFollowing)}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>
      </div>

      {previewRecipes.length > 0 && (
        <ul className={styles.userThumbs}>
          {previewRecipes.map(recipe => (
            <li key={recipe.id} className={styles.userThumbItem}>
              <Link
                href={`/recipe/${recipe.id}`}
                aria-label={recipe.title || 'Recipe'}
              >
                <Image
                  src={recipe.thumb || DEFAULT_RECIPE_IMG}
                  alt={recipe.title || 'Recipe preview'}
                  width={100}
                  height={100}
                  className={`${styles.userThumbImg} ${recipe.thumb ? '' : styles.noImage}`}
                  onError={e => {
                    e.currentTarget.src = DEFAULT_RECIPE_IMG;
                  }}
                />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link
        href={`/user/${user.id}`}
        className={styles.circleBtn}
        aria-label={`Open profile of ${user.name}`}
      >
        <svg width="18" height="18" className={styles.arrowIcon}>
          <use href="/sprite.svg#icon-arrow-up-right" />
        </svg>
      </Link>
    </article>
  );
}
