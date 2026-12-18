import Loader from '@/components/Loader/Loader';
import RecipeCard from '@/components/RecipeCard/RecipeCard';
import type { RecipeCard as RecipeCardData } from '@/lib/api/recipes';
import styles from './PopularRecipes.module.css';
import type { RecipeFavorites } from '@/hooks/useRecipeFavorites';

interface PopularRecipesProps {
  recipes: RecipeCardData[] | undefined;
  hasError: boolean;
  favorites: RecipeFavorites;
}

export default function PopularRecipes({
  recipes,
  hasError,
  favorites,
}: PopularRecipesProps) {
  return (
    <section
      className={styles.section}
      aria-labelledby="popular-recipes-heading"
    >
      <h2 id="popular-recipes-heading">Popular recipes</h2>
      {hasError && <p role="status">Could not load popular recipes.</p>}
      {!recipes && !hasError && <Loader />}
      {recipes?.length === 0 && <p>No popular recipes yet.</p>}
      {recipes && recipes.length > 0 && (
        <ul className={styles.cards} role="list">
          {recipes.map(recipe => (
            <li key={recipe.id}>
              <RecipeCard recipe={recipe} favorites={favorites} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
