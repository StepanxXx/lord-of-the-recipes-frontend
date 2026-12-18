'use client';

import Link from 'next/link';
import Image from 'next/image';
import { RecipeItem } from '@/types/user';
import Icon from '../Icon/Icon';
import styles from './RecipePreview.module.css';

interface RecipePreviewProps {
  recipe: RecipeItem;
  canDelete: boolean;
  onDelete: (recipeId: string) => void;
}

const DEFAULT_RECIPE_IMG = '/no-image.webp';

export default function RecipePreview({
  recipe,
  canDelete,
  onDelete,
}: RecipePreviewProps) {
  const cleanDescription = (recipe.description || '')
    .replace(/(\\r\\n|\r\n|\n|\r)/g, ' ')
    .trim();

  return (
    <article className={styles.recipeCard}>
      <Image
        src={recipe.thumb || DEFAULT_RECIPE_IMG}
        alt={recipe.title || 'Recipe preview'}
        className={`${styles.recipeThumb} ${recipe.thumb ? '' : styles.noThumb}`}
        width={75}
        height={75}
        onError={e => {
          e.currentTarget.src = DEFAULT_RECIPE_IMG;
        }}
      />

      <div className={styles.recipeBody}>
        <h3 className={styles.recipeTitle}>{recipe.title}</h3>
        <p className={styles.recipeDescription}>{cleanDescription}</p>
      </div>

      <div className={styles.recipeActions}>
        <Link
          href={`/recipe/${recipe.id}`}
          className={styles.circleBtn}
          aria-label={`Open recipe ${recipe.title}`}
        >
          <Icon name="arrow-up-right" size={16} className={styles.arrowIcon} />
        </Link>
        {canDelete && (
          <button
            type="button"
            className={styles.circleBtn}
            aria-label={`Delete recipe ${recipe.title}`}
            onClick={() => onDelete(recipe.id)}
          >
            <Icon name="trash" size={16} className={styles.trashIcon} />
          </button>
        )}
      </div>
    </article>
  );
}
