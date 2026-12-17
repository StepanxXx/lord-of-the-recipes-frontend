import Button from '@/components/Button/Button';
import styles from './RecipeInfo.module.css';

interface RecipePreparationProps {
  instructions: string | null;
  isFavorite: boolean;
  isFavoriteDisabled: boolean;
  hasFavoriteError: boolean;
  onToggleFavorite: () => void;
}

export default function RecipePreparation({
  instructions,
  isFavorite,
  isFavoriteDisabled,
  hasFavoriteError,
  onToggleFavorite,
}: RecipePreparationProps) {
  const paragraphs =
    instructions
      ?.replaceAll('\\r\\n', '\n')
      .trim()
      .split(/\r?\n+/)
      .filter(Boolean) ?? [];

  return (
    <section
      className={styles.content}
      aria-labelledby="recipe-preparation-heading"
    >
      <div className={`${styles.section} ${styles.preparation}`}>
        <h2 id="recipe-preparation-heading">Recipe preparation</h2>
        {paragraphs.length === 0 ? (
          <p>No preparation instructions listed.</p>
        ) : (
          paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)
        )}
      </div>
      <Button
        variant="outline"
        className={styles.favoriteButton}
        aria-pressed={isFavorite}
        disabled={isFavoriteDisabled}
        onClick={onToggleFavorite}
      >
        {isFavorite ? 'Remove from favorites' : 'Add to favorites'}
      </Button>
      {hasFavoriteError && <p role="status">Could not load your favorites.</p>}
    </section>
  );
}
