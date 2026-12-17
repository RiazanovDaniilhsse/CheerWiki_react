## 🌐 Демо

- **Frontend (GitHub Pages):** [https://riazanovdaniilhsse.github.io/CheerWiki_react/](https://riazanovdaniilhsse.github.io/CheerWiki_react/)
- **Backend API (Yandex Cloud):** [https://153.51.186.135.nip.io/api](https://153.51.186.135.nip.io/api)
- **Репозиторий:** [https://github.com/riazanovdaniilhsse/CheerWiki_react](https://github.com/riazanovdaniilhsse/CheerWiki_react)

> ⚠️ Backend работает на виртуальной машине в Yandex Cloud. Если ВМ остановлена, API будет недоступен.

---

## 📋 О проекте

В СНГ нет структурированного источника по правилам и технике элементов чир-спорта: материалы разбросаны по соцсетям, роликам и тяжёлым PDF-документам. Это создаёт риски для здоровья спортсменов из-за ошибок в биомеханике стантов и пирамид.

**CheerWiki** решает это: каталог элементов с фильтрами по уровню и категории, видеодемонстрациями и разбором техники для каждой роли — флайер, база.

### Целевая аудитория

- **Спортсмены** — изучают технику своей роли в элементе.
- **Тренеры** — быстро подбирают элементы для занятия.

---

## ✨ Возможности

- Каталог элементов с фильтрами по уровню (1–6) и категории (стант, пирамида, баскет).
- Страница элемента с вкладками «Флайер» / «База» и блоком техники безопасности.
- Галерея с листанием: фото, локальные видео, встроенные iframe (YouTube).
- Добавление элемента: несколько фото с выбором главного, до 3 видео.
- Редактирование и удаление элементов.
- Состояния загрузки, ошибки и пустого результата.
- Адаптивный интерфейс.

---

## 🛠 Стек технологий

### Frontend

- **React 18** + **TypeScript**
- **Redux Toolkit** (`createAsyncThunk`, слайсы, типизированные хуки)
- **React Router** (HashRouter для GitHub Pages)
- **Vite** (сборка)
- **Vitest** + **React Testing Library** (unit- и компонентные тесты)
- **Storybook** (истории компонентов)
- **Playwright** (E2E-тесты)
- **CSS** (адаптивная вёрстка, CSS-переменные)

### Backend

- **Node.js 20** + **TypeScript**
- **Express**
- **SQLite** (`better-sqlite3`)
- **Multer** (загрузка файлов)
- **CORS**
- **dotenv**
- **PM2** (менеджер процессов на ВМ)
- **Nginx** (reverse proxy + HTTPS через Let's Encrypt)
- **Vitest** + **Supertest** (API-тесты)

---

## 🏗 Архитектура

### Frontend

```text
cheerwiki-mvp/
├── src/
│   ├── assets/              # Изображения
│   ├── components/
│   │   ├── layout/          # Header, Footer
│   │   └── ui/              # Button, Gallery, ConfirmDialog
│   ├── mocks/               # (устарело, данные с API)
│   ├── pages/               # HomePage, AboutPage, CatalogPage, ElementPage, AddElementPage, EditElementPage, LoginPage
│   ├── store/               # Redux Toolkit (index, hooks, elementsSlice)
│   ├── test/                # setup.ts
│   ├── types/               # TypeScript-интерфейсы
│   ├── utils/               # getEmbedUrl
│   ├── App.tsx              # Роутинг (HashRouter)
│   ├── main.tsx             # Точка входа
│   └── index.css            # Стили
├── e2e/                     # Playwright-тесты
├── .storybook/              # Конфигурация Storybook
├── .env.production          # VITE_API_URL для продакшена
├── playwright.config.ts
├── vite.config.ts
└── package.json
```

### Backend

```text
backend/
├── src/
│   ├── db/                  # Подключение к SQLite, создание таблиц
│   ├── routes/              # Маршруты (elements, auth)
│   ├── controllers/         # Обработчики запросов
│   ├── services/            # Бизнес-логика
│   ├── middleware/          # upload (multer), errorHandler
│   ├── types/               # TypeScript-интерфейсы
│   ├── app.ts               # Express-приложение
│   └── server.ts            # Точка входа
├── uploads/                 # Загруженные файлы (создаётся автоматически)
├── data/                    # Файл БД (создаётся автоматически)
├── tests/                   # Supertest API-тесты
├── .env.example
├── package.json
└── tsconfig.json
```

---

## 🗃 Модель данных

### Сущность `Element`

| Поле               | Тип                            | Описание                             |
| :----------------- | :----------------------------- | :----------------------------------- |
| `id`               | string                         | Уникальный идентификатор (timestamp) |
| `title`            | string                         | Название (рус.)                      |
| `englishTitle`     | string                         | Название (англ.)                     |
| `level`            | 1–6                            | Уровень сложности                    |
| `category`         | `stunt` / `pyramid` / `basket` | Категория                            |
| `descriptionFlyer` | string                         | Техника для флайера                  |
| `descriptionBase`  | string                         | Техника для базы                     |
| `safety`           | string                         | Техника безопасности                 |
| `videoUrl`         | string?                        | Первое видео (для совместимости)     |
| `videos`           | string[]                       | Массив URL видео                     |
| `photos`           | string[]                       | Массив URL фото                      |
| `mainPhoto`        | string?                        | Главное фото (на карточке)           |

### Таблица `elements` (SQLite)

```sql
CREATE TABLE elements (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  englishTitle TEXT NOT NULL,
  level INTEGER NOT NULL,
  category TEXT NOT NULL,
  descriptionFlyer TEXT NOT NULL,
  descriptionBase TEXT NOT NULL,
  safety TEXT NOT NULL,
  videoUrl TEXT,
  videos TEXT NOT NULL DEFAULT '[]',
  photos TEXT NOT NULL DEFAULT '[]',
  mainPhoto TEXT
);
```

---

## 📡 API

Базовый URL: `https://153.51.186.135.nip.io/api`

### Элементы

| Метод    | Маршрут            | Описание              | Тело запроса                                                                                                                          | Ответ                        |
| :------- | :----------------- | :-------------------- | :------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------- |
| `GET`    | `/elements`        | Список всех элементов | —                                                                                                                                     | `200` + массив               |
| `GET`    | `/elements/:id`    | Один элемент          | —                                                                                                                                     | `200` + объект / `404`       |
| `POST`   | `/elements`        | Создать элемент       | JSON (`title`, `englishTitle`, `level`, `category`, `descriptionFlyer`, `descriptionBase`, `safety`, `photos`, `videos`, `mainPhoto`) | `201` + объект / `400`       |
| `PUT`    | `/elements/:id`    | Обновить элемент      | JSON (частичные поля)                                                                                                                 | `200` + объект / `404`       |
| `DELETE` | `/elements/:id`    | Удалить элемент       | —                                                                                                                                     | `204` / `404`                |
| `POST`   | `/elements/upload` | Загрузить файлы       | `multipart/form-data` (поле `files`)                                                                                                  | `200` + `{ urls: string[] }` |

### Служебные

| Метод | Маршрут   | Описание                   |
| :---- | :-------- | :------------------------- |
| `GET` | `/health` | Проверка работоспособности |

**Пример запроса:**

```bash
curl -X POST https://153.51.186.135.nip.io/api/elements \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Либерти",
    "englishTitle": "Liberty",
    "level": 3,
    "category": "stunt",
    "descriptionFlyer": "Флайер стоит на одной ноге...",
    "descriptionBase": "База держит флайера...",
    "safety": "Обязательна страховка...",
    "photos": ["https://153.51.186.135.nip.io/uploads/photo.jpg"],
    "videos": ["https://153.51.186.135.nip.io/uploads/video.mp4"],
    "mainPhoto": "https://153.51.186.135.nip.io/uploads/photo.jpg"
  }'
```

---

## 🚀 Локальный запуск

### Frontend

```bash
cd cheerwiki-mvp
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`. В dev-режиме запросы к `/api` проксируются на `http://localhost:3001` (см. `vite.config.ts`).

### Backend

```bash
cd backend
npm install
cp .env.example .env
# отредактируйте .env при необходимости
npm run dev
```

Сервер запустится на `http://localhost:3001`. База данных SQLite создастся автоматически в `data/cheerwiki.db`.

---

## ⚙️ Переменные окружения

### Backend (`.env`)

```text
PORT=3001
CORS_ORIGIN=*
DB_PATH=./data/cheerwiki.db
UPLOAD_DIR=./uploads
```

### Frontend (`.env.production`)

```text
VITE_API_URL=https://153.51.186.135.nip.io/api
```

В репозитории должен быть `.env.example` без реальных секретов.

---

## 🧪 Тесты

### Frontend

```bash
cd cheerwiki-mvp

# Unit- и компонентные тесты (Vitest)
npm run test:run

# Storybook
npm run storybook

# E2E-тесты (Playwright)
npx playwright test
```

- **Unit-тесты:** редьюсер `elementsSlice`, утилита `getEmbedUrl`.
- **Компонентные:** `Button`, `Gallery`.
- **Визуальные:** Storybook-истории для `Button`, `Gallery`, `Header`, `Footer`, `ConfirmDialog`.
- **E2E:** сценарий «открыть каталог → открыть элемент» (Playwright).

### Backend

```bash
cd backend
npm test
```

- **API-тесты (Supertest):** успешный CRUD, ошибка валидации (400), запрос к несуществующему ресурсу (404).

---

## ☁️ Деплой

### Frontend (GitHub Pages)

```bash
cd cheerwiki-mvp
npm run build
npm run deploy
```

Сборка попадает в ветку `gh-pages`. В настройках репозитория GitHub Pages должен быть указан источник `gh-pages` → `/ (root)`.

### Backend (Yandex Cloud ВМ)

1. ВМ с Ubuntu, Node.js 20, Nginx, Certbot.
2. Код в `~/CheerWiki_backend`, сборка `npm run build`, запуск через PM2:
   ```bash
   pm2 start dist/server.js --name cheerwiki-api
   pm2 save
   ```
3. Nginx проксирует HTTPS-запросы на `http://localhost:3001`:

   ```nginx
   server {
       listen 443 ssl;
       server_name 153.51.186.135.nip.io;

       client_max_body_size 100M;

       location / {
           proxy_pass http://localhost:3001;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }

       ssl_certificate /etc/letsencrypt/live/153.51.186.135.nip.io/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/153.51.186.135.nip.io/privkey.pem;
   }
   ```

4. Сертификат Let's Encrypt для `153.51.186.135.nip.io` (через nip.io — домен, резолвящийся в IP).
5. Порты 80, 443, 3001 открыты в группе безопасности Yandex Cloud.

---

## 💡 Обоснование технических решений

- **HashRouter** вместо BrowserRouter — GitHub Pages не поддерживает SPA-роутинг без дополнительных настроек (404 при обновлении). HashRouter решает это без серверной конфигурации.
- **SQLite** — не требует отдельного сервера БД, идеально для ВМ с 2 ГБ RAM.
- **Локальное хранение файлов** (`uploads/`) — проще, чем S3, и достаточно для учебного проекта. На продакшене можно заменить на облачное хранилище.
- **Nginx + Let's Encrypt** — HTTPS обязателен, потому что GitHub Pages работает по HTTPS и блокирует HTTP-запросы (Mixed Content).
- **`createAsyncThunk`** — автоматически генерирует состояния `pending`/`fulfilled`/`rejected`, что упрощает отображение загрузки и ошибок.
- **Моки в early-стадии** — на 3-м этапе использовались моки, на 4-м заменены на реальные HTTP-запросы.

---

## ⚠️ Известные ограничения

- Нет авторизации: добавлять/удалять/редактировать элементы может любой пользователь. В планах — JWT и роли (админ / пользователь).
- Фото и видео хранятся на диске ВМ; при пересоздании ВМ файлы потеряются.
- Нет пагинации: все элементы загружаются сразу.
- Фильтрация на клиенте: при большом количестве элементов может быть медленно.
- Backend на ВМ с публичным IP без домена (используется nip.io); для продакшена лучше купить домен.

---

## 👤 Автор

**Рязанов Даниил**, 2 курс, ВШПИ.

```

```
