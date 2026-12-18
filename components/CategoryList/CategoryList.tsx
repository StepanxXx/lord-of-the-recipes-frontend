import css from './CategoryList.module.css';
import CategoryListItem from '../CategoryListItem/CategoryListItem';
import { Category } from '@/lib/api/categories';
import CategoryRecipesButton from '../CategoryRecipesButton/CategoryRecipesButton';
import MainTitle from '../MainTitle/MainTitle';
import Subtitle from '../Subtitle/Subtitle';

const initCategoriesForMobile = [
  'Beef',
  'Breakfast',
  'Dessert',
  'Lamb',
  'Goat',
  'Miscellaneous',
  'Pasta',
  'Pork',
];

const initCategoriesForTabletAndDesktop = [
  ...initCategoriesForMobile,
  'Seafood',
  'Side',
  'Starter',
];

interface CategoryListProps {
  categories: Category[];
}

export default async function CategoryList({ categories }: CategoryListProps) {
  const visibleCategories = initCategoriesForTabletAndDesktop.map(name => {
    return {
      name,
      id:
        categories.length === 0
          ? undefined
          : categories.find(category => category.name === name)?.id,
    };
  });
  return (
    <section className={css.section}>
      <div id="categories" className="container">
        <MainTitle as="h2">Categories</MainTitle>
        <Subtitle>
          Discover a limitless world of culinary possibilities and enjoy
          exquisite recipes that combine taste, style and the warm atmosphere of
          the kitchen.
        </Subtitle>
        <ul className={css.grid}>
          {visibleCategories.map(({ id, name }) => (
            <CategoryListItem
              key={id ?? name}
              id={id}
              name={name}
              image={`/categories/${name}.avif`}
              path={
                id ? `/recipes/filter/${id}` : '/recipes/filter/all-categories'
              }
            />
          ))}
          {visibleCategories.length > 0 && (
            <li className={css.allCategoriesItem}>
              <CategoryRecipesButton
                path="/recipes/filter/all-categories"
                ariaLabel="View all recipes"
              >
                All categories
              </CategoryRecipesButton>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
