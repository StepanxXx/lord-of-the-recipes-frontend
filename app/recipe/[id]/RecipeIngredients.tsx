import RecipeImage from '@/components/RecipeImage/RecipeImage';
import type { RecipeDetails } from '@/lib/api/recipes';
import styles from './RecipeInfo.module.css';

interface RecipeIngredientsProps {
  ingredients: RecipeDetails['ingredients'];
}

export default function RecipeIngredients({
  ingredients,
}: RecipeIngredientsProps) {
  return (
    <section
      className={styles.section}
      aria-labelledby="recipe-ingredients-heading"
    >
      <h2 id="recipe-ingredients-heading">Ingredients</h2>
      {ingredients.length === 0 ? (
        <p>No ingredients listed.</p>
      ) : (
        <ul className={styles.ingredients} role="list">
          {ingredients.map(({ ingredient, measure }) => (
            <li key={ingredient.id} className={styles.ingredient}>
              <div className={styles.ingredientThumb}>
                <span className={styles.ingredientCrop}>
                  <RecipeImage
                    src={ingredient.img ?? undefined}
                    alt=""
                    sizes="60px"
                  />
                </span>
              </div>
              <p className={styles.ingredientText}>
                <span>{ingredient.name || 'Ingredient'}</span>
                {measure && (
                  <span className={styles.ingredientAmount}>{measure}</span>
                )}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
