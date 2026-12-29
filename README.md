# Dota Cards

Тёмный сайт-«драфт-борд» по Dota 2 в стиле настольной игры со скриншота: карточки героев, скиллов и предметов, которые можно банить кликом.

## Что умеет

- **3 страницы** — `Heroes` (128 героев), `Skills` (756 способностей героев), `Items` (207 предметов магазина).
- **Бан по клику** — карточка становится серой, получает красную печать `BANNED`; повторный клик снимает бан.
- **Жёлтый трэй «Banned»** — как стопка забаненных карт в настольной игре: список забаненных чипсов, клик по чипсу снимает бан, `Clear all` сбрасывает всё.
- **Статистика** — всего карт / забанено / доступно.
- **Поиск и фильтры**:
  - герои — по имени и атрибуту (Strength / Agility / Intelligence / Universal);
  - скиллы — по названию способности или герою + фильтр по атрибуту героя;
  - предметы — по названию и категории (Basic / Upgraded).
- **Сохранение в браузере** — баны лежат в `localStorage` (`dotacards:bans:heroes`, `:skills`, `:items`), переживают перезагрузку; открытые вкладки синхронизируются.
- **Тёмная тема**, адаптив под мобильные, hover/ban-анимации, fallback-заглушка, если картинка не загрузилась.
- Картинки грузятся с официального CDN Valve (`cdn.cloudflare.steamstatic.com`), данные вшиты в бандл — офлайн нужен только кэш картинок.

## Стек

React 19, TypeScript, Vite 8, React Router (HashRouter), чистый CSS. Пакетный менеджер — npm.

## Запуск

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # сборка в dist/
npm run preview  # предпросмотр сборки
```

Сборка статическая: `base: './'` + `HashRouter`, поэтому `dist/` можно положить на GitHub Pages, Vercel, Netlify или любой статический хостинг без настройки SPA-роутинга.

## Деплой на GitHub Pages

В репозитории лежит workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml): каждый пуш в `main` (и ручной запуск из вкладки **Actions**) собирает проект и публикует `dist/` на GitHub Pages.

Один раз в настройках репозитория:

1. **Settings → Pages → Build and deployment → Source** — выбрать **GitHub Actions**.
2. Запушить в `main` или вручную запустить workflow **Deploy to GitHub Pages** во вкладке **Actions**.

Сайт откроется по адресу `https://zow4ik.github.io/DotaCards/`.

## Данные

Датасеты лежат в `src/data/*.json` и собраны скриптами:

```bash
npm run data:fetch   # скачать raw-файлы из github.com/odota/dotaconstants в _rawdata/
npm run data:build   # превратить их в компактные src/data/{heroes,abilities,items}.json
```

- `heroes.json` — id, ключ, имя, атрибут, роли, пути к картинкам.
- `abilities.json` — способности только героев (не предметов), с привязкой к герою; 39 innate-способностей без опубликованной иконки на CDN исключены.
- `items.json` — товары магазина с ценой > 0; рецепты и устаревшие/бесценовые предметы отфильтрованы.

## Структура

```
src/
  App.tsx                 # роутер, шапка, футер
  data.ts                 # типизированный доступ к JSON + списки id
  types.ts
  index.css               # вся тема
  lib/                    # cdn.ts, attrs.ts
  hooks/useBans.ts        # баны + localStorage + синхронизация вкладок
  components/             # DotaCard, BannedTray, BoardToolbar, FilterChips, ...
  pages/                  # HeroesPage, SkillsPage, ItemsPage
scripts/                  # fetch-data.mjs, build-data.mjs
public/favicon.svg
```

## Лицензия и дисклеймер

Фанатский проект. Dota 2 и изображения карточек — собственность Valve Corporation. Данные — из community-репозитория [odota/dotaconstants](https://github.com/odota/dotaconstants).
