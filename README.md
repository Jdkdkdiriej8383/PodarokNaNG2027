# 🎄 PodarokNaNG2027 — Подарок на Новый 2027 Год

> Интерактивный сайт-подарок на Новый 2027 год с персональными письмами, плейлистами, предсказаниями и тайными кодами для каждой девушки.

[![Deploy to GitHub Pages](https://github.com/jdkdkdiriej8383/PodarokNaNG2027/actions/workflows/deploy.yml/badge.svg?branch=react-version)](https://github.com/jdkdkdiriej8383/PodarokNaNG2027/actions/workflows/deploy.yml)
[![Deploy to Firebase](https://github.com/jdkdkdiriej8383/PodarokNaNG2027/actions/workflows/deploy-firebase.yml/badge.svg?branch=main)](https://github.com/jdkdkdiriej8383/PodarokNaNG2027/actions/workflows/deploy-firebase.yml)

---

## ✨ О проекте

> Интерактивный сайт-подарок на Новый 2027 год с персональными письмами, плейлистами, предсказаниями и тайными кодами для каждой девушки.

**PodarokNaNG2027** — это single-page application, созданный с ❤️ и новогодним волшебством. Сайт объединяет:

| Возможность | Описание |
|-------------|----------|
| 💌 **Персональные письма** | Четыре девушки — Даша, Кира, Вика, Софа — каждая получает своё тёплое поздравление |
| 🎵 **Плейлисты** | 17 треков у Даши, новогодний джингл для всех |
| 🔮 **Предсказания на год** | 6 карт-тартёв с сутью и комментарием на 2027 |
| 🔑 **Секретные коды** | Разблокируй «уровень солидности» и скрытый контент |
| 🎆 **Анимации** | Canvas-фейерверки, переливы, маркёр и визуальные эффекты |
| 🛡️ **Админ-панель** | Управление контентом и удалённое управление (Remote Control) |
| 🏆 **Достижения** | Система ачивок за действия на сайте |

---

## 🛠 Стек технологий

| Технология | Версия | Назначение |
|------------|--------|------------|
| React | 19.3.1 | UI-библиотека |
| TypeScript | ~7.1.2 | Типизация |
| Vite | 8.4.5 | Сборка и dev-сервер |
| @vitejs/plugin-react | 6.3.1 | React-плагин для Vite |
| Oxlint | 1.98.0 | Линтер (без ESLint) |
| CSS (plain) | — | Стили без фреймворков |

**Нет:** Next.js, Tailwind, React Router, Redux/Zustand, UI-библиотек (shadcn/MUI/Chakra). Чистый React + Vite + TypeScript.

---

## 📁 Структура проекта

```
PodarokNaNG2027/
├── .github/workflows/          # CI/CD: GitHub Pages + Firebase Hosting
├── public/                     # Статические ассеты (иконки, аудио)
│   └── audio/                  # Треки и джинглы
├── src/
│   ├── App.tsx                 # Корень + hash-роутинг
│   ├── data.ts                 # Весь контент: девушки, треки, предсказания
│   ├── main.tsx                # Точка входа React
│   ├── index.css               # Глобальные стили
│   ├── App.css                 # Стили приложения
│   ├── components/             # React-компоненты (UI)
│   │   ├── Hero.tsx            # Геро-секция
│   │   ├── GirlCards.tsx       # Карточки девушек на хабе
│   │   ├── GirlPage.tsx        # Страница конкретной девушки
│   │   ├── GirlPlayer.tsx      # Плеер девушки
│   │   ├── MusicPlayer.tsx     # Главный плеер
│   │   ├── MusicBar.tsx        # Верхняя панель управления музыкой
│   │   ├── Predictions.tsx     # Предсказания на год
│   │   ├── TreeSection.tsx     # Ёлка-секция
│   │   ├── ClosingSection.tsx  # Финальное пожелание
│   │   ├── AgePage.tsx         # Страница возраста/др
│   │   ├── AdminPanel.tsx      # Админ-панель
│   │   ├── RemoteControl.tsx   # Пульт удалённого управления
│   │   ├── Header.tsx          # Шапка сайта
│   │   ├── Footer.tsx          # Подвал сайта
│   │   ├── IntroOverlay.tsx    # Интро-оверлей (разблокировка аудио)
│   │   ├── Marquee.tsx         # Бегущая строка
│   │   ├── Achievements.tsx    # Достижения
│   │   ├── ErrorBoundary.tsx   # Граница ошибок React
│   │   └── Icon.tsx            # Компонент иконок
│   └── utils/                  # Утилиты
│       ├── audioManager.ts     # Управление аудио
│       ├── achievements.ts     # Логика достижений
│       └── fx.ts               # Визуальные эффекты (Canvas, фейерверки)
├── vite.config.ts              # Конфиг Vite
├── tsconfig*.json              # TypeScript конфиги
├── .oxlintrc.json              # Конфиг линтера
└── package.json
```

---

## 🚀 Быстрый старт

```bash
# Клонируем репозиторий
git clone https://github.com/jdkdkdiriej8383/PodarokNaNG2027.git
cd PodarokNaNG2027

# Устанавливаем зависимости
npm install

# Запускаем dev-сервер (http://localhost:5173)
npm run dev

# Собираем production-версию
npm run build

# Превью сборки
npm run preview

# Линтер
npm run lint
```

---

## 🚀 Деплой

Проект развёрнут на двух платформах через GitHub Actions:

| Платформа | Ветка | URL |
|-----------|-------|-----|
| **GitHub Pages** | `react-version` | `https://jdkdkdiriej8383.github.io/PodarokNaNG2027/` |
| **Firebase Hosting** | `main` | `ny2027girl` |

CI/CD workflows:
* `.github/workflows/deploy.yml` — GitHub Pages (при пуше в `react-version`)
* `.github/workflows/deploy-firebase.yml` — Firebase Hosting (при пуше в `main`)

---

## 🔑 Секретные коды (уровень солидности)

| Девушка | Код | Сообщение |
|---------|-----|-----------|
| Даша | `67` | Уровень солидности +1000 |
| Кира | `2027` | Смелость подтверждена |
| Вика | `16` | Год будет твой |
| Софа | `01` | Тепло включено |

---

## 👥 Девушки в подарке

| Имя | Иконка | День рождения | Статус подарка | Ссылка |
|-----|--------|---------------|----------------|--------|
| Даша | 🎄 | — | ✅ Готов | [PodarokNaDR](https://jdkdkdiriej8383.github.io/PodarokNaDR/) |
| Кира | ❄️ | 28 ноября | ⏳ В процессе | — |
| Вика | ✨ | — | ✅ Готов | [PodarokVike](https://jdkdkdiriej8383.github.io/PodarokVike/) |
| Софа | 🎁 | 2 июня | ⏳ В процессе | — |

---

## 📜 Лицензия

Приватный проект. Распространяется только с разрешения автора.

---

## 🙌 Автор

Сделано с ❤️ и немного новогоднего волшебства.

**GitHub:** [@jdkdkdiriej8383](https://github.com/jdkdkdiriej8383)  
**Telegram:** [@i396343](https://t.me/i396343)  
**Telegram-канал:** [Jdkdkdiriej8383](https://t.me/Jdkdkdiriej8383)

---