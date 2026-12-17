'use client';

import { useQuery } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import PathInfo from '@/components/PathInfo/PathInfo';
import { getPopularRecipes, getRecipe } from '@/lib/api/recipes';
import PopularRecipes from './PopularRecipes';
import RecipeAuthor from './RecipeAuthor';
import RecipeImage from './RecipeImage';
import styles from './RecipeContent.module.css';

function isMissingRecipe(error: unknown) {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return status === 400 || status === 404;
}

export default function RecipeContent({ id }: { id: string }) {
  const detail = useQuery({
    queryKey: ['recipe', id],
    queryFn: ({ signal }) => getRecipe(id, signal),
    retry: (failureCount, error) => failureCount < 1 && !isMissingRecipe(error),
  });
  const popular = useQuery({
    queryKey: ['recipes', 'popular'],
    queryFn: ({ signal }) => getPopularRecipes(signal),
  });

  if (detail.isPending) {
    return (
      <p className={`container ${styles.page}`} role="status">
        Loading recipe...
      </p>
    );
  }
  if (!detail.data) {
    return (
      <p className={`container ${styles.page}`} role="status">
        {isMissingRecipe(detail.error)
          ? 'Recipe not found.'
          : 'Could not load the recipe.'}
      </p>
    );
  }

  const recipe = detail.data;

  const paragraphs =
    recipe.instructions
      ?.replaceAll('\\r\\n', '\n')
      .trim()
      .split(/\r?\n+/)
      .filter(Boolean) ?? [];

  return (
    <article className={`container ${styles.page}`}>
      <PathInfo current={recipe.title} />

      <div className={styles.layout}>
        <div className={styles.photo}>
          <RecipeImage
            src={recipe.thumb ?? undefined}
            alt={recipe.title}
            width={350}
            height={350}
          />
        </div>

        <div className={styles.content}>
          <header className={styles.summary}>
            <h1>{recipe.title}</h1>
            {(recipe.category || recipe.time !== null) && (
              <ul className={styles.details} aria-label="Recipe details">
                {recipe.category && <li>{recipe.category.name}</li>}
                {recipe.time !== null && <li>{recipe.time} min</li>}
              </ul>
            )}
            {recipe.description && <p>{recipe.description}</p>}
            <RecipeAuthor author={recipe.owner} showLabel />
          </header>

          <section
            className={styles.section}
            aria-labelledby="recipe-ingredients-heading"
          >
            <h2 id="recipe-ingredients-heading">Ingredients</h2>
            {recipe.ingredients.length === 0 ? (
              <p>No ingredients listed.</p>
            ) : (
              <ul className={styles.ingredients} role="list">
                {recipe.ingredients.map(({ ingredient, measure }) => (
                  <li key={ingredient.id} className={styles.ingredient}>
                    <div className={styles.ingredientThumb}>
                      <span className={styles.ingredientCrop}>
                        <RecipeImage
                          src={ingredient.img ?? undefined}
                          alt=""
                          loading="lazy"
                        />
                      </span>
                    </div>
                    <p className={styles.ingredientText}>
                      <span>{ingredient.name || 'Ingredient'}</span>
                      {measure && (
                        <span className={styles.ingredientAmount}>
                          {measure}
                        </span>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section
            className={styles.content}
            aria-labelledby="recipe-preparation-heading"
          >
            <div className={`${styles.section} ${styles.preparation}`}>
              <h2 id="recipe-preparation-heading">Recipe preparation</h2>
              {paragraphs.length === 0 ? (
                <p>No preparation instructions listed.</p>
              ) : (
                paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      <PopularRecipes
        recipes={popular.data}
        hasError={popular.isError && !popular.data}
      />
    </article>
  );
}
