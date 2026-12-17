import Link from 'next/link';
import Icon from '@/components/Icon/Icon';
import type { RecipeCard } from '@/lib/api/recipes';
import styles from './PopularRecipes.module.css';
import RecipeAuthor from '@/components/RecipeAuthor/RecipeAuthor';
import RecipeImage from '@/components/RecipeImage/RecipeImage';

interface PopularRecipesProps {
  recipes: RecipeCard[] | undefined;
  hasError: boolean;
}

export default function PopularRecipes({
  recipes,
  hasError,
}: PopularRecipesProps) {
  return (
    <section
      className={styles.section}
      aria-labelledby="popular-recipes-heading"
    >
      <h2 id="popular-recipes-heading">Popular recipes</h2>
      {hasError && <p role="status">Could not load popular recipes.</p>}
      {!recipes && !hasError && <p role="status">Loading popular recipes...</p>}
      {recipes?.length === 0 && <p>No popular recipes yet.</p>}
      {recipes && recipes.length > 0 && (
        <ul className={styles.cards} role="list">
          {recipes.map(({ id, title, description, thumb, owner }) => {
            return (
              <li key={id} className={styles.card}>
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
                    <Link
                      className={styles.recipeLink}
                      href={`/recipe/${encodeURIComponent(id)}`}
                      aria-label={`Open ${title}`}
                    >
                      <Icon name="arrow-up-right" size={18} />
                    </Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
