# Робота над Foodies Frontend

## Гілки

Створюємо від `dev`: `feature/FE-03-homepage`, `fix/<опис>`. Прямих push у
`main` і `dev` немає.

## Коміти

Формат: `тип(область): опис`

- `feat(frontend): add recipe card`
- `fix(frontend): fix modal close on Escape`
- `chore: update eslint config`

## Pull Request

1. Перед PR: `git pull origin dev` і розв'яжіть конфлікти у своїй гілці.
2. PR у `dev`, назва за форматом коміту, прикріпіть картку Trello.
3. Мінімум 1 approve, CI зелений.
4. Після merge видаліть свою гілку.

## Іменування

- змінні та функції: camelCase
- компоненти та класи: PascalCase (у коді)
- константи: UPPER_SNAKE_CASE
- назви файлів і папок пишемо англійською, без пробілів. Для компонентів і їхніх
  CSS-модулів використовуємо PascalCase, наприклад
  `components/RecipeCard/RecipeCard.tsx` і
  `components/RecipeCard/RecipeCard.module.css`.
- для маршрутів зберігаємо файлові конвенції Next.js, зокрема `page.tsx` і
  `layout.tsx`. Назви сегментів URL пишемо в kebab-case, наприклад `add-recipe`.
- без `console.log`

## Структура

- `app/` — сторінки, маршрути й спільні layout-компоненти. Глобальні стилі та
  підключення шрифту розміщені тут.
- `components/` — спільні React-компоненти й провайдери. Стилі компонента
  зберігаємо поруч із ним у файлі `*.module.css`.
- `lib/` — допоміжні функції та код для роботи з API. Для запитів до бекенду
  використовуйте спільний Axios-клієнт із `lib/api/client.ts`.
- `types/` — спільні типи, наприклад `types/recipe.ts`. Пропси одного компонента
  залишаємо у файлі компонента, а типи конкретного запиту — поруч із ним у
  `lib/api/`.
- `hooks/` — спільні хуки, наприклад `hooks/useRecipeFilters.ts`. Хук одного
  компонента зберігаємо в папці цього компонента.
- `public/` — статичні файли, зокрема `favicon.svg`. У URL файлів із цієї папки
  пропускаємо `public`, наприклад `/favicon.svg`.
