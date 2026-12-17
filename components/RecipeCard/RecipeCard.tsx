'use client';

import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon/Icon';
import RecipeAuthor from '@/components/RecipeAuthor/RecipeAuthor';
import RecipeImage from '@/components/RecipeImage/RecipeImage';
import type { RecipeFavorites } from '@/hooks/useRecipeFavorites';
import type { RecipeCard as RecipeCardData } from '@/lib/api/recipes';
import styles from './RecipeCard.module.css';

interface RecipeCardProps {
  recipe: RecipeCardData;
  favorites: RecipeFavorites;
}

export default function RecipeCard({ recipe, favorites }: RecipeCardProps) {
  const { id, title, description, thumb, owner } = recipe;
  const router = useRouter();
  const isSaved = favorites.ids?.has(id) ?? false;

  return (
    <article className={styles.card}>
      <div className={styles.photo}>
        <RecipeImage
          src={thumb ?? undefined}
          alt=""
          sizes="(max-width: 767px) calc(min(100vw, 375px) - 32px), (max-width: 1439px) 342px, 305px"
          fallback="/no-image.webp"
        />
      </div>
      <div className={styles.details}>
        <div className={styles.text}>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <div className={styles.footer}>
          <RecipeAuthor author={owner} />
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.action}
              aria-pressed={isSaved}
              aria-label={
                isSaved
                  ? `Remove ${title} from favorites`
                  : `Add ${title} to favorites`
              }
              disabled={favorites.disabled || favorites.pendingIds.includes(id)}
              onClick={() => favorites.toggle(id)}
            >
              <Icon name="heart" size={18} />
            </button>
            <button
              type="button"
              className={styles.action}
              aria-label={`Open ${title}`}
              onClick={() => router.push(`/recipe/${encodeURIComponent(id)}`)}
            >
              <Icon name="arrow-up-right" size={18} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
