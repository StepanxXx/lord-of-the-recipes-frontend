import css from './CategoryList.module.css';
import { cache } from 'react';
import CategoryListItem from '../CategoryListItem/CategoryListItem';
import { getCategories } from '@/lib/api/categories';
import { getApiErrorMessage } from '@/lib/api/errors';
import { API_URL } from '@/lib/api/client';

/*

### CategoryList

Компонент містить перелік карток з категоріями рецептів, кожна з яких містить:

- зображення категорії
- її назву
- кнопку типу `"button"` у вигляді іконки-стрілки, по clickу на яку має відправлятись запит на backend за рецептами обраної користувачем категорії:
  - якщо backend повернув помилку — необхідно її опрацювати і відобразити користувачеві у вигляді вспливаючого віконечка-notification
  - якщо запит на backend пройшов успішно і були отримані дані, то компонент `Categories` слід приховати, відмалювавши на його місці компонент `Recipes`

В результаті кліку по картці `AllCategories` повинен відбутись запит на бекенда за рецептами всіх категорій.
Поведінка додатку при даному запиті повинна бути аналогічною до запиту за рецептами однієї категорії.
Компонент з рецептами повинен відображати заголовок **All categories**.

*/

const getCashedCategories = cache(async () => {
  try {
    return await getCategories();
  } catch (error) {
    throw getApiErrorMessage(error);
  }
});

export default async function CategoryList() {
  const categories = await getCashedCategories();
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
              path={`${API_URL}/recipes?category=${id}`}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
