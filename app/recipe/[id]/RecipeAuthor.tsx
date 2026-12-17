import type { RecipeOwner } from '@/lib/api/recipes';
import RecipeImage from './RecipeImage';
import styles from './RecipeAuthor.module.css';

interface RecipeAuthorProps {
  author: RecipeOwner;
  showLabel?: boolean;
}

export default function RecipeAuthor({ author, showLabel }: RecipeAuthorProps) {
  const className = showLabel
    ? `${styles.author} ${styles.labeled}`
    : styles.author;

  return (
    <div className={className}>
      <span className={styles.avatar} aria-hidden="true">
        {author.name[0]}
        <RecipeImage
          src={author.avatar ?? undefined}
          alt=""
          width={50}
          height={50}
        />
      </span>
      <span className={styles.name}>
        {showLabel && <span>Created by:</span>}
        <strong>{author.name}</strong>
      </span>
    </div>
  );
}
