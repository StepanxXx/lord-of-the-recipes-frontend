'use client';

import { useRouter } from 'next/navigation';
import RecipeImage from '@/components/RecipeImage/RecipeImage';
import type { RecipeOwner } from '@/lib/api/recipes';
import { useAuthStore } from '@/store/authStore';
import styles from './RecipeAuthor.module.css';

interface RecipeAuthorProps {
  author: RecipeOwner;
  showLabel?: boolean;
}

export default function RecipeAuthor({ author, showLabel }: RecipeAuthorProps) {
  const router = useRouter();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const isInitializing = useAuthStore(state => state.isInitializing);
  const openModal = useAuthStore(state => state.openModal);
  const className = showLabel
    ? `${styles.author} ${styles.labeled}`
    : styles.author;

  const content = (
    <>
      <span className={styles.avatar} aria-hidden="true">
        {author.name[0]}
        <RecipeImage
          src={author.avatar ?? undefined}
          alt=""
          sizes="(max-width: 767px) 32px, 50px"
        />
      </span>
      <span className={styles.name}>
        {showLabel && <span>Created by:</span>}
        <strong>{author.name}</strong>
      </span>
    </>
  );

  function openAuthor() {
    if (isAuthenticated) {
      router.push(`/user/${encodeURIComponent(author.id)}`);
    } else {
      openModal('signin');
    }
  }

  return (
    <button
      type="button"
      className={className}
      disabled={isInitializing}
      onClick={openAuthor}
    >
      {content}
    </button>
  );
}
