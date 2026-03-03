# AUREA — Авторские украшения

## О проекте
Полноценный сайт-магазин авторских украшений AUREA. Минималистичный бренд-стиль, React + TypeScript + Tailwind CSS + React Router DOM.

## Технологии
- React 18 + TypeScript
- Tailwind CSS 3 с кастомной темой
- React Router DOM v6
- Lucide React (иконки)
- Vite 7

## Архитектура
```
src/
  data/products.ts     — Данные: 8 товаров, 12 отзывов, варианты упаковки
  types/index.ts       — TypeScript типы
  components/          — UI компоненты
    AnnouncementBar.tsx — Верхняя плашка с Telegram
    Navbar.tsx         — Sticky навигация с бургером
    Footer.tsx         — Подвал со ссылками и копирайтом
    CookieBanner.tsx   — Cookie уведомление
    ProductCard.tsx    — Карточка товара
  layouts/Layout.tsx   — Общий layout (AnnouncementBar + Navbar + main + Footer + Cookie)
  pages/
    Home.tsx           — Главная страница (12 блоков)
    Shop.tsx           — Каталог с фильтрами
    Product.tsx        — Карточка товара
    About.tsx          — О бренде
    Packaging.tsx      — Упаковка
    Delivery.tsx       — Доставка и возврат
    Care.tsx           — Уход за украшениями
  App.tsx              — BrowserRouter + Routes
```

## Роутинг
- `/` — Главная
- `/shop` — Каталог (с параметром `?category=`)
- `/product/:slug` — Карточка товара
- `/about` — О бренде
- `/packaging` — Упаковка
- `/delivery` — Доставка и возврат
- `/care` — Уход за украшениями

## Дизайн-система
### Цвета (тёплая нейтральная палитра)
- `cream-100` / `cream-200` — фоны
- `charcoal-900/700` — заголовки и основной текст
- `gold-400/500/600` — акцентный цвет
- `mocha-50/200/400/600` — второстепенный текст и бордюры

### Шрифты (подключены из Google Fonts через index.html)
- **Cormorant Garamond** — заголовки (font-display / font-serif в CSS)
- **Inter** — основной текст

### Классы-утилиты (в index.css)
- `.btn-primary` — основная кнопка (тёмная)
- `.btn-secondary` — вторичная кнопка (outline)
- `.section-title` — стиль заголовков секций
- `.product-card` — карточка товара
- `.badge`, `.badge-hit`, `.badge-new`, `.badge-sale` — бейджи

## Важные детали
- `padding-top` на `<main>` = `pt-[calc(2rem+4rem)]` — компенсация AnnouncementBar (2rem) + Navbar (4rem)
- Navbar sticky сверху, ниже AnnouncementBar
- `group` класс нельзя использовать в `@apply` (ошибка Tailwind) — применять напрямую в JSX
- Изображения из Pixabay CDN (royalty-free)

## Команды
```bash
npm install    # установить зависимости
npm run build  # production сборка
npm run dev    # dev сервер
```
