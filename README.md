# 💡 Lights Out Game

> Браузерна головоломка на Next.js 15 + TypeScript. Мета — вимкнути всі лампочки на полі, натискаючи клітинки, які перемикають себе та сусідів.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

---

## 📖 Зміст

- [Про проєкт](#про-проєкт)
- [Стек технологій](#стек-технологій)
- [Швидкий старт](#швидкий-старт)
- [Конфігурація](#конфігурація)
- [Доступні команди](#доступні-команди)
- [Структура проєкту](#структура-проєкту)
- [Storybook](#storybook)
- [Ліцензія](#ліцензія)
- [Автор](#автор)

---

## Про проєкт

**Lights Out Game** — класична логічна гра, реалізована як SPA на Next.js.

**Правила:** Клацання на клітинку перемикає її та всіх 4 сусідів (зверху, знизу, зліва, справа). Мета — вимкнути всі лампочки. Гравець обирає складність (розмір поля 3×3, 5×5, 7×7).

**Основні фічі:**
- Вибір розміру поля (Easy / Medium / Hard)
- Унікальний ID сесії гравця через UUID
- Збереження результатів ігор через Zustand
- Модальне вікно перемоги
- Cookie Consent банер (GDPR)

---

## Стек технологій

| Технологія | Версія | Призначення |
|---|---|---|
| Next.js | 15.5.4 | React-фреймворк, SSR/SSG |
| React | 19.1.0 | UI бібліотека |
| TypeScript | ^5 | Статична типізація |
| Zustand | ^5.0.8 | Глобальний стан |
| react-hook-form | ^7.65.0 | Форми |
| lucide-react | ^0.546.0 | Іконки |
| uuid | ^13.0.0 | Генерація ID гравця |

---

## Швидкий старт

### Вимоги

- Node.js >= 18.x
- npm >= 9.x

### Встановлення

```bash
git clone https://github.com/HavryliukNP/lights-out-game.git
cd lights-out-game
npm install
```

### Запуск

```bash
npm run dev
```

Відкрити [http://localhost:3000](http://localhost:3000)

---

## Конфігурація

Створіть `.env.local` у корені проєкту:

```env
NEXT_PUBLIC_DEFAULT_BOARD_SIZE=5
NEXT_PUBLIC_COOKIE_CONSENT_KEY=lights_out_cookie_consent
NEXT_PUBLIC_APP_VERSION=0.1.0
```

---

## Доступні команди

| Команда | Опис |
|---|---|
| `npm run dev` | Dev-сервер на localhost:3000 |
| `npm run build` | Продакшн-білд |
| `npm run start` | Продакшн-сервер |
| `npm run lint` | ESLint перевірка |
| `npm run storybook` | Storybook на localhost:6006 |
| `npm run build-storybook` | Статичний білд Storybook |
| `npm run license-check` | Генерує license-report.md |

---

## Структура проєкту

```
lights-out-game/
├── public/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Головна (налаштування гри)
│   │   ├── layout.tsx            # Кореневий layout
│   │   ├── play/[userId]/        # Сторінка гри
│   │   └── results/              # Результати
│   ├── components/
│   │   ├── layouts/Header.tsx    # Навігація
│   │   └── ui/
│   │       ├── Modal.tsx         # Модальне вікно
│   │       └── CookieBanner.tsx  # GDPR Cookie Consent
│   ├── hooks/useLightsOutGame.ts # Логіка гри
│   ├── store/useGameStore.ts     # Zustand стор
│   └── utils/userId.ts           # UUID гравця
├── .storybook/
├── stories/
├── LICENSE
├── PRIVACY_POLICY.md
├── license-report.md
└── README.md
```

---

## Storybook

```bash
npm run storybook
```

Задокументовані компоненти:
- **`Cell`** — базова клітинка (ввімкнена / вимкнена)
- **`Modal`** — модальне вікно перемоги

---

## Посилання

- [Privacy Policy](./PRIVACY_POLICY.md)
- [License](./LICENSE)
- [License Report](./license-report.md)

---

## Ліцензія

**MIT** — деталі у файлі [LICENSE](./LICENSE).

---

## Автор

**Havryliuk N.P.**  
GitHub: [@HavryliukNP](https://github.com/HavryliukNP)

*Проєкт створено в рамках курсу КОП.*
