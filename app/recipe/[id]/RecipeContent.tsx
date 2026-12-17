'use client';

import { isAxiosError } from 'axios';
import { useEffect, useState } from 'react';
import PathInfo from '@/components/PathInfo/PathInfo';
import {
  getPopularRecipes,
  getRecipe,
  type RecipeCard,
  type RecipeDetails,
} from '@/lib/api/recipes';
import PopularRecipes from './PopularRecipes';
import RecipeAuthor from './RecipeAuthor';
import RecipeImage from './RecipeImage';
import styles from './RecipeContent.module.css';

type RecipeState =
  | { status: 'loading' }
  | { status: 'not-found' | 'error' }
  | { status: 'ready'; recipe: RecipeDetails };

export default function RecipeContent({ id }: { id: string }) {
  const [detail, setDetail] = useState<RecipeState>({ status: 'loading' });
  const [popular, setPopular] = useState<RecipeCard[]>();
  const [popularError, setPopularError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    void getRecipe(id, controller.signal).then(
      recipe => {
        if (!controller.signal.aborted) setDetail({ status: 'ready', recipe });
      },
      error => {
        if (controller.signal.aborted) return;
        const code = isAxiosError(error) ? error.response?.status : undefined;
        setDetail({
          status: code === 404 || code === 400 ? 'not-found' : 'error',
        });
      }
    );

    void getPopularRecipes(controller.signal).then(
      recipes => {
        if (!controller.signal.aborted) setPopular(recipes);
      },
      () => {
        if (!controller.signal.aborted) setPopularError(true);
      }
    );

    return () => controller.abort();
  }, [id]);

  if (detail.status === 'loading') {
    return (
      <p className={`container ${styles.page}`} role="status">
        Loading recipe...
      </p>
    );
  }
  if (detail.status !== 'ready') {
    return (
      <p className={`container ${styles.page}`} role="status">
        {detail.status === 'not-found'
          ? 'Recipe not found.'
          : 'Could not load the recipe.'}
      </p>
    );
  }

  const { recipe } = detail;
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

      <PopularRecipes recipes={popular} hasError={popularError} />
    </article>
  );
}
