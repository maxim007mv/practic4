# Практические работы 7-8

Серверное приложение на `Node.js + Express`, которое закрывает требования двух практических работ:

- практика 7: регистрация пользователя, вход по `email`, хеширование пароля через `bcrypt`, CRUD товаров;
- практика 8: выдача JWT при логине, middleware проверки токена, `GET /api/auth/me`, защита части маршрутов товаров.

## Что нужно было выполнить

### Практика 7

Нужно было сделать API, в котором есть:

- `POST /api/auth/register` - регистрация пользователя;
- `POST /api/auth/login` - вход в систему;
- `POST /api/products` - создание товара;
- `GET /api/products` - список товаров;
- `GET /api/products/:id` - товар по id;
- `PUT /api/products/:id` - обновление товара;
- `DELETE /api/products/:id` - удаление товара.

Также требовалось:

- использовать `email` как логин;
- хранить пароль не в открытом виде, а в виде хеша.

### Практика 8

Нужно было доработать тот же сервер и добавить:

- JWT при успешном логине;
- маршрут `GET /api/auth/me`;
- middleware, которое читает `Authorization: Bearer <token>`;
- защиту маршрутов:
  - `GET /api/products/:id`
  - `PUT /api/products/:id`
  - `DELETE /api/products/:id`

## Что реализовано

- регистрация нового пользователя с хешированием пароля;
- логин по `email` и `password`;
- возврат JWT после успешного логина;
- получение текущего пользователя через `GET /api/auth/me`;
- создание, просмотр, изменение и удаление товаров;
- хранение данных в JSON-файлах без базы данных;
- инструкции по ручному тестированию и сдаче через репозиторий.

## Структура проекта

```text
kr2/
  package.json
  .env.example
  .gitignore
  README.md
  src/
    app.js
    server.js
    routes/
      auth.routes.js
      product.routes.js
    controllers/
      auth.controller.js
      product.controller.js
    middleware/
      auth.middleware.js
      error.middleware.js
    services/
      password.service.js
      token.service.js
    utils/
      file-db.js
      validators.js
      sanitize-user.js
      id.js
    data/
      users.json
      products.json
```

Где что лежит:

- `src/server.js` - запуск сервера;
- `src/app.js` - настройка Express и подключение маршрутов;
- `src/routes` - маршруты API;
- `src/controllers` - логика обработки запросов;
- `src/middleware` - JWT middleware и обработка ошибок;
- `src/services` - работа с паролями и токенами;
- `src/utils` - файловое хранилище, валидация и вспомогательные функции;
- `src/data` - JSON-файлы с пользователями и товарами.

## Установка и запуск

Требования:

- `Node.js` 18+;
- `npm`.

Установка:

```bash
npm install
```

Создание файла окружения:

```bash
cp .env.example .env
```

Для Windows PowerShell можно так:

```powershell
Copy-Item .env.example .env
```

Запуск в обычном режиме:

```bash
npm start
```

Запуск в режиме разработки:

```bash
npm run dev
```

По умолчанию сервер стартует на:

```text
http://localhost:3000
```

## Переменные окружения

Пример содержимого `.env`:

```env
PORT=3000
JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=1h
BCRYPT_SALT_ROUNDS=10
```

## Формат данных

### Пользователь

Пользователь хранится в `src/data/users.json`:

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "first_name": "Ivan",
  "last_name": "Petrov",
  "password": "hashed_password"
}
```

Поле `password` в ответах API не возвращается.

### Товар

Товар хранится в `src/data/products.json`:

```json
{
  "id": "uuid",
  "title": "MacBook Air M2",
  "category": "laptops",
  "description": "13-inch, 8GB RAM, 256GB SSD",
  "price": 119990
}
```

## Маршруты API

### Публичные маршруты

| Метод | Маршрут | Назначение |
| --- | --- | --- |
| POST | `/api/auth/register` | Регистрация пользователя |
| POST | `/api/auth/login` | Вход в систему |
| POST | `/api/products` | Создать товар |
| GET | `/api/products` | Получить список товаров |

### Защищенные маршруты

Эти маршруты требуют заголовок:

```http
Authorization: Bearer <token>
```

| Метод | Маршрут | Назначение |
| --- | --- | --- |
| GET | `/api/auth/me` | Получить текущего пользователя |
| GET | `/api/products/:id` | Получить товар по id |
| PUT | `/api/products/:id` | Обновить товар по id |
| DELETE | `/api/products/:id` | Удалить товар по id |

## Тестовые данные

### Регистрация пользователя

```json
{
  "email": "ivan@example.com",
  "first_name": "Ivan",
  "last_name": "Petrov",
  "password": "qwerty123"
}
```

### Логин

```json
{
  "email": "ivan@example.com",
  "password": "qwerty123"
}
```

### Создание товара

```json
{
  "title": "MacBook Air M2",
  "category": "laptops",
  "description": "13-inch, 8GB RAM, 256GB SSD",
  "price": 119990
}
```

### Обновление товара

```json
{
  "title": "MacBook Air M2 Updated",
  "category": "laptops",
  "description": "13-inch, 16GB RAM, 512GB SSD",
  "price": 149990
}
```

## Пошаговая ручная проверка

### 1. Регистрация

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"ivan@example.com\",\"first_name\":\"Ivan\",\"last_name\":\"Petrov\",\"password\":\"qwerty123\"}"
```

Ожидается:

- статус `201`;
- объект пользователя без `password`.

### 2. Логин

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"ivan@example.com\",\"password\":\"qwerty123\"}"
```

Ожидается:

- статус `200`;
- поле `token`.

Сохраните значение `token` для следующих запросов.

### 3. `GET /api/auth/me` без токена

```bash
curl http://localhost:3000/api/auth/me
```

Ожидается:

- статус `401`.

### 4. `GET /api/auth/me` с токеном

```bash
curl http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Ожидается:

- статус `200`;
- данные текущего пользователя.

### 5. Создание товара

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"MacBook Air M2\",\"category\":\"laptops\",\"description\":\"13-inch, 8GB RAM, 256GB SSD\",\"price\":119990}"
```

Ожидается:

- статус `201`;
- объект товара с `id`.

Скопируйте `id` товара.

### 6. Получение списка товаров

```bash
curl http://localhost:3000/api/products
```

Ожидается:

- статус `200`;
- массив `products`.

### 7. `GET /api/products/:id` без токена

```bash
curl http://localhost:3000/api/products/PRODUCT_ID
```

Ожидается:

- статус `401`.

### 8. `GET /api/products/:id` с токеном

```bash
curl http://localhost:3000/api/products/PRODUCT_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Ожидается:

- статус `200`;
- нужный товар.

### 9. Обновление товара

```bash
curl -X PUT http://localhost:3000/api/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d "{\"title\":\"MacBook Air M2 Updated\",\"category\":\"laptops\",\"description\":\"13-inch, 16GB RAM, 512GB SSD\",\"price\":149990}"
```

Ожидается:

- статус `200`;
- обновленный товар.

### 10. Удаление товара без токена

```bash
curl -X DELETE http://localhost:3000/api/products/PRODUCT_ID
```

Ожидается:

- статус `401`.

### 11. Удаление товара с токеном

```bash
curl -X DELETE http://localhost:3000/api/products/PRODUCT_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

Ожидается:

- статус `200`;
- сообщение об успешном удалении.

## Что проверить перед сдачей

- регистрация создаёт пользователя;
- в `src/data/users.json` пароль хранится как хеш;
- повторная регистрация с тем же `email` возвращает ошибку;
- логин с правильным паролем возвращает JWT;
- логин с неправильным паролем возвращает `401`;
- `GET /api/auth/me` без токена возвращает `401`;
- `GET /api/auth/me` с токеном возвращает пользователя;
- `POST /api/products` создаёт товар;
- `GET /api/products` возвращает список товаров;
- `GET /api/products/:id` без токена возвращает `401`;
- `GET /api/products/:id` с токеном возвращает товар;
- `PUT /api/products/:id` с токеном обновляет товар;
- `DELETE /api/products/:id` с токеном удаляет товар;
- запрос к несуществующему товару возвращает `404`.

## Как работает проект

1. Пользователь отправляет данные на `POST /api/auth/register`.
2. Сервер валидирует данные, хеширует пароль и сохраняет пользователя в `src/data/users.json`.
3. Пользователь логинится через `POST /api/auth/login`.
4. Сервер сравнивает пароль с хешем и возвращает JWT.
5. Для защищенных маршрутов пользователь передаёт токен в `Authorization: Bearer <token>`.
6. Middleware проверяет токен и пропускает запрос дальше только если токен валидный.
7. Товары хранятся в `src/data/products.json`.

## Сдача работы

Нужно загрузить ссылку на репозиторий в СДО:

`Задания для самостоятельной работы -> Практические занятия 7-8`

Сдача идёт именно ссылкой на репозиторий.
