# Практическое занятие 5: Расширенный REST API и Swagger

## Структура проекта
В данной ветке `practic5` содержится проект:
- `practic5/backend/` — Express сервер с автогенерацией документации через Swagger.
- `practic5/frontend/` — React приложение (клиент).

## Как запустить

### 1. Запуск бэкенда
1. Перейдите в папку `practic5/backend`:
   ```bash
   cd practic5/backend
   ```
2. Установите зависимости:
   ```bash
   npm install
   ```
3. Запустите сервер:
   ```bash
   node app.js
   ```
   *Сервер будет доступен по адресу: http://localhost:3000*
   *Документация Swagger (UI): http://localhost:3000/api-docs*

### 2. Запуск фронтенда
1. Перейдите в папку `practic5/frontend`:
   ```bash
   cd practic5/frontend
   ```
2. Установите зависимости:
   ```bash
   npm install
   ```
3. Запустите проект (если используется React Scripts / Vite):
   ```bash
   npm start # или npm run dev
   ```

## Особенности реализации
- **Swagger UI**: Полное описание всех эндпоинтов (GET, POST, PATCH, DELETE) через JSDoc-аннотации.
- **REST API**: Работа с сущностью "User" (id, name, age) вместо типичного примера с товарами.
- **Интерактивность**: Можно тестировать запросы прямо из браузера через Swagger UI.
