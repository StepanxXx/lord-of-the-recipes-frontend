import css from './CategoryList.module.css';
import CategoryListItem from '../CategoryListItem/CategoryListItem';
import { Category } from '@/lib/api/categories';
import Link from 'next/link';

interface CategoryListProps {
  categories: Category[];
}

export default async function CategoryList({ categories }: CategoryListProps) {
  return (
    <section className={css.section}>
      <div className="container">
        <h2>Categories</h2>
        <p>
          Discover a limitless world of culinary possibilities and enjoy
          exquisite recipes that combine taste, style and the warm atmosphere of
          the kitchen.
        </p>
        <ul className={css.grid}>
          {categories.map(({ id, name }) => (
            <CategoryListItem
              key={id}
              name={name}
              image={`/categories/${name}.avif`}
              path={`/recipes/filter/${id}`}
            />
          ))}
          {categories && (
            <li className={css.allCategoriesItem}>
              <Link
                href="/recipes/filter/all"
                aria-label={`View all recipes`}
                aria-hidden="true"
              >
                All categories
              </Link>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
