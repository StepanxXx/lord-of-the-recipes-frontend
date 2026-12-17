import type { ReactNode } from 'react';
import RecipeAuthor from '@/components/RecipeAuthor/RecipeAuthor';
import RecipeImage from '@/components/RecipeImage/RecipeImage';
import type { RecipeDetails } from '@/lib/api/recipes';
import styles from './RecipeInfo.module.css';

interface RecipeMainInfoProps {
  recipe: Pick<
    RecipeDetails,
    'title' | 'thumb' | 'category' | 'time' | 'description' | 'owner'
  >;
  children: ReactNode;
}

export default function RecipeMainInfo({
  recipe,
  children,
}: RecipeMainInfoProps) {
  const { title, thumb, category, time, description, owner } = recipe;

  return (
    <div className={styles.layout}>
      <div className={styles.photo}>
        <RecipeImage
          src={thumb ?? undefined}
          alt={title}
          sizes="(max-width: 767px) calc(min(100vw, 375px) - 32px), (max-width: 1439px) 704px, 551px"
          fallback="/no-image.webp"
          eager
        />
      </div>

      <div className={styles.content}>
        <header className={styles.summary}>
          <h1>{title}</h1>
          {(category || time !== null) && (
            <ul className={styles.details} aria-label="Recipe details">
              {category && <li>{category.name}</li>}
              {time !== null && <li>{time} min</li>}
            </ul>
          )}
          {description && <p>{description}</p>}
          <RecipeAuthor author={owner} showLabel />
        </header>
        {children}
      </div>
    </div>
  );
}
