---
created: 2026-12-25
updated: 2026-12-25
project: PodarokNaNG2027
tags: [project/PodarokNaNG2027, audit, report]
---

# 03_Audit.md — Аудит проекта PodarokNaNG2027

## Цель аудита

Проверить состояние кода React-приложения, сборку, типы, линтинг и соответствие документации в Obsidian реальному репозиторию.

## Результат проверок

| Команда | Статус | Детали |
|---------|--------|--------|
| `tsc -b` | ✅ Прошёл | Ошибок типов нет |
| `vite build` | ✅ Прошёл | Сборка за 1.17с, JS 270 кб, CSS 28 кб |
| `oxlint` | ⚠️ 23 предупреждения | Ошибок нет, все — предупреждения |

## Расхождения документации и кода (критично)

Документация в Obsidian (`00_Overview.md`, `01_Dependencies.md`, `02_Changelog.md`) описывает **старый статический сайт** (Vanilla JS, `index.html`, `app.js`, `styles.css`, `age.html`, `admin.html`, `graphify-out/`). Фактический репозиторий — **React + TypeScript + Vite**. Документация не актуализирована после миграции.

## Найденные проблемы

### Битой функционал после миграции

1. `src/components/GirlPage.tsx:6` — ссылка на `age.html?g=...&v=2`. Страницы `age.html` в React-приложении нет, кнопка «Сайт закрыт — узнать когда» ведёт в никуда.
2. `src/components/IntroOverlay.tsx:17` — вызов `(window as any).Celeb?.unlockAudio?.()`. Глобального объекта `Celeb` в коде нет (см. также старую заметку в `02_Changelog.md` про модуль `Celeb`).
3. CSS (`src/index.css`) содержит много мёртвых классов, которые нигде не рендерятся в React-компонентах: `.celeb`, `.celeb__*`, `.admin-banner`, `.admin-panel`, `.ban-overlay`, `.age-body`, `.age-card`, `.age-card__*`, `.girl-player-block`, `.music-bar`, `.music-bar__*`, `.counter`, `.floating-tag--*`.

### react-immutability / react-exhaustive-deps (линтер)

- `src/components/Predictions.tsx:41` — `setCards(PREDICTIONS)` синхронно внутри `useEffect`.
- `src/components/TreeSection.tsx:29` — `setLitCount(onCount)` синхронно внутри `useEffect`.
- `src/components/GirlCards.tsx:8` — `setGirls(GIFT_CONFIG.girls)` синхронно внутри `useEffect`.
- `src/components/Header.tsx:8` — `setSnowOn(FX.isSnowOn())` синхронно внутри `useEffect`.
- `src/components/AdminPanel.tsx:23` — `setIsOwner(true)` синхронно внутри `useEffect`; `loadEverything` читается при инициализации (стр. 25); fehl依赖 `loadEverything` в депах `useEffect` (стр. 32).
- `src/components/MusicPlayer.tsx:11` — мутация `seeking` после рендера; fehl зависимость `seeking` в `useEffect`.
- `src/components/ClosingSection.tsx:22,59` — мутация `rafId` и `fireworks` после рендера; fehl зависимостей `fireworks`, `rafId` в `useCallback`/`useEffect`.

### no-unused-vars

- `src/components/IntroOverlay.tsx:15,18` — пустые `catch (_)`.
- `src/components/AdminPanel.tsx:41,90` — пустые `catch (_)`.

### Безопасность

1. `src/data.ts:267` — `OWNER_ID = 1965081517` захардкожен клиент-side. Любой может открыть админ-панель, подставив этот id.
2. `src/components/AdminPanel.tsx:82` — `PUT` напрямую на Firebase RTDB `FLAG_URL` без правил безопасности и без проверки прав на сервере.
3. Нет заголовков безопасности: CSP, X-Frame-Options, X-Content-Type-Options.

### Смежное (уже было в changelog)

- `FIREWORKS_COLORS` определён в `data.ts:265` и дублируется в `src/utils/fx.ts:5` — исходная проблема ReferenceError исправлена, но дублирование осталось.
- `age.html` дублирует `GIFT_CONFIG` — в React-приложении страница отсутствует, проблема отпала сама по себе.

## Рекомендации

1. Актуализировать `00_Overview.md`, `01_Dependencies.md` под React-стек (убрать ссылки на `app.js`, `styles.css`, `age.html`, `admin.html`, `graphify-out/`).
2. Исправить битой ссылку `age.html` в `GirlPage.tsx` или удалить кнопку.
3. Убрать несуществующий вызов `Celeb.unlockAudio()` в `IntroOverlay.tsx`.
4. Удалить мёртвые CSS-классы из `index.css`.
5. Переписать `useEffect` с `setState` на инициализацию состояния напрямую (Predictions, TreeSection, GirlCards, Header, AdminPanel).
6. Заменить мутации `let`-переменных на `useRef` (MusicPlayer, ClosingSection).
7. Защитить Firebase RTDB правилами безопасности; не хранить `OWNER_ID` открытым текстом на клиенте.
8. Добавить заголовки безопасности (CSP, X-Frame-Options, X-Content-Type-Options) при деплое.

## Связанные заметки

- [[00_Overview.md]]
- [[01_Dependencies.md]]
- [[02_Changelog.md]]
