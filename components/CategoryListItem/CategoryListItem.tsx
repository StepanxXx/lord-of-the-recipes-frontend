import Image from 'next/image';
import css from './CategoryListItem.module.css';
import CategoryRecipesButton from '../CategoryRecipesButton/CategoryRecipesButton';
import Icon from '../Icon/Icon';

interface CategoryListItemProps {
  id?: string;
  name: string;
  image: string;
  path: string;
}

export default function CategoryListItem({
  id,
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
        <CategoryRecipesButton
          categoryId={id}
          path={path}
          className={css.link}
          ariaLabel={`View ${name} recipes`}
        >
          <Icon name="arrow-up-right" className={css.icon} size={18} />
        </CategoryRecipesButton>
      </div>
    </li>
  );
}
