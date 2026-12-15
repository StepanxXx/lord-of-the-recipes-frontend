# Foodies Frontend

Клієнтський застосунок для
[Foodies API](https://github.com/StepanxXx/lord-of-the-recipes), побудований на
Next.js, React і TypeScript.

## Вимоги

- Node.js 22 або новіша версія;
- npm;

## Перший запуск

```bash
npm ci
cp .env.example .env
npm run dev
```

Якщо використовуєте `nvm`, перед `npm ci` можна виконати `nvm use`, щоб
активувати версію Node.js із файлу `.nvmrc`. Без `nvm` цей крок можна
пропустити.

Фронтенд відкриється на [http://localhost:5173](http://localhost:5173), а запити
підуть до `http://localhost:3000/api`.

Під час розробки `.env` бекенду значення `FRONTEND_URL` має містити
`http://localhost:5173`, наприклад:

```dotenv
FRONTEND_URL=http://localhost:5173
```

## Змінні середовища

| Змінна                 | Призначення                | Локальне значення           |
| ---------------------- | -------------------------- | --------------------------- |
| `NEXT_PUBLIC_API_URL`  | Базова URL-адреса REST API | `http://localhost:3000/api` |
| `NEXT_PUBLIC_SITE_URL` | URL фронтенду для metadata | `http://localhost:5173`     |

Не додавайте `.env` у Git. Комітьте лише `.env.example` без секретів.

## Робота з API

Налаштований Axios-клієнт розташований у `lib/api/client.ts`. Він:

- додає access token як `Authorization: Bearer ...`;
- надсилає HttpOnly refresh-cookie через `withCredentials`;
- після `401` один раз оновлює access token через `/auth/refresh` і повторює
  запит;
- об'єднує паралельні запити на оновлення токена в один.

Після `register` або `login` передайте отриманий access token у
`setAccessToken`. Для повідомлень бекенду у форматі `{ message }` використовуйте
`getApiErrorMessage` з `lib/api/errors.ts`.

## Команди

| Команда                | Призначення                             |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | dev-сервер на порту 5173                |
| `npm run build`        | production-збірка                       |
| `npm start`            | запуск production-збірки                |
| `npm run lint`         | перевірка ESLint                        |
| `npm run typecheck`    | перевірка TypeScript                    |
| `npm run format`       | форматування Prettier                   |
| `npm run format:check` | перевірка форматування без зміни файлів |

Swagger локального бекенду доступний на
[http://localhost:3000/api/docs](http://localhost:3000/api/docs).
