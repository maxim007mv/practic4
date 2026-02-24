# Практическое занятие 5: Расширенный REST API и Swagger

## Структура проекта
- `backend/` — Express сервер с автогенерацией документации через Swagger.
- `frontend/` — React приложение (клиент).

## Как запустить

### 1. Запуск бэкенда
1. Перейдите в папку `backend`:
   ```bash
   cd backend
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
1. В новом терминале перейдите в папку `frontend`:
   ```bash
   cd frontend
   ```
2. Установите зависимости:
   ```bash
   npm install
   ```
3. Запустите проект (если настроен Vite/Create React App):
   ```bash
   npm run dev  # или npm start
   ```

## Возможности
- CRUD операции с пользователями (GET, POST, PATCH, DELETE).
- Автоматическая документация всех эндпоинтов в Swagger.
- Логирование запросов в консоль сервера.
