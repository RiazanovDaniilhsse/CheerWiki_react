# CheerWiki — Frontend MVP

Единая база знаний по чир-спорту: каталог элементов с фильтрами, разбором техники по ролям (флайер / база) и правилами безопасности.

## 🌐 Демо

Проект опубликован на GitHub Pages:
**[https://riazanovdaniilhsse.github.io/CheerWiki_react/](https://riazanovdaniilhsse.github.io/CheerWiki_react/)**

## 📋 О проекте

CheerWiki решает проблему разрозненности знаний в чир-спорте: материалы разбросаны по соцсетям и PDF-регламентам, а единой базы нет. Приложение предоставляет структурированный каталог элементов с фильтрами по уровню и категории, видеодемонстрациями и разбором техники для каждой роли.

### Целевая аудитория

- **Спортсмены** — изучают технику своей роли в элементе.
- **Тренеры** — быстро подбирают элементы для занятия.

## 🛠 Стек технологий

- **React 18** + **TypeScript**
- **Redux Toolkit** (`createAsyncThunk`, слайсы, типизированные хуки)
- **React Router** (HashRouter для GitHub Pages)
- **Vite** (сборка)
- **Vitest** + **React Testing Library** (тесты)
- **CSS** (адаптивная вёрстка, CSS-переменные)

## 🚀 Локальный запуск

```bash
# Установка зависимостей
npm install

# Запуск dev-сервера
npm run dev

# Сборка
npm run build

# Предпросмотр сборки
npm run preview
```

## 🧪 Тесты

```bash
# Запуск в интерактивном режиме
npm run test

# Однократный запуск (для CI)
npm run test:run
```

## Покрытие:

- Unit-тесты редьюсера elementsSlice (5 тестов).

- Компонентные тесты Button (5 тестов).

- Компонентные тесты Gallery (4 теста).

## 📁 Структура проекта

```text
src/
├── assets/ # Изображения
├── components/
│ ├── layout/ # Header, Footer
│ └── ui/ # Button, Gallery
├── mocks/ # elements.json (моковые данные)
├── pages/ # HomePage, AboutPage, CatalogPage, ElementPage, AddElementPage, LoginPage
├── store/ # Redux Toolkit (index, hooks, elementsSlice)
├── test/ # setup.ts
├── types/ # TypeScript-интерфейсы
├── App.tsx # Роутинг
├── main.tsx # Точка входа
└── index.css # Стили
```

## 👤 Автор

### Рязанов Даниил, 2 курс, ВШПИ.
