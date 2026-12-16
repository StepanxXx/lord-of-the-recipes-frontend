import Image from 'next/image';
import css from './CategoryListItem.module.css';
import Link from 'next/link';

interface CategoryListItemProps {
  name: string;
  image: string;
  path: string;
}

export default function CategoryListItem({
  name,
  image,
  path,
}: CategoryListItemProps) {
  return (
    <li className={css.listItem}>
      <Image
        src={image}
        alt={name}
        fill
        className={css.image}
        sizes="(min-width: 1440px) 590px, (min-width: 768px) 704px, 343px"
        loading="lazy"
        decoding="async"
      />
      <div className={css.titleWrapper}>
        <p className={css.title}>{name}</p>
        <Link
          href={path}
          className={css.link}
          aria-label={`View ${name} recipes`}
          aria-hidden="true"
        >
          <svg width="18" height="18">
            <use href="/sprite.svg#icon-arrow-up-right"></use>
          </svg>
        </Link>
      </div>
    </li>
  );
}
