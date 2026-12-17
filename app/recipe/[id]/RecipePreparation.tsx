import styles from './RecipeInfo.module.css';

interface RecipePreparationProps {
  instructions: string | null;
}

export default function RecipePreparation({
  instructions,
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
    </section>
  );
}
