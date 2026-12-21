# Every screen by link

One address per screen, so a state can be opened, pinned to a task or sent to someone instead of
being clicked through to. Local: `http://localhost:8765/devart-ui/pages/…`; published:
`https://katerynakl404.github.io/Insightis_app/devart-ui/pages/…` (GitHub Pages, rebuilt on push).

Параметри складаються: `?version=redesign&state=empty`. Це ті самі перемикачі, що в рев'ю-панелі, —
посилання відкриває рівно той стан, який там видно. **Тема й план посиланням не задаються**: вони
живуть у сховищі сесії, тож їх перемикають у панелі.

## Metrics — `approved/metrics-landing.html`

| Екран | Параметри |
|---|---|
| Каталог (Library) — сторінка відкривається на ньому | — |
| Каталог, звужений до джерела / таблиці | `?mxsource=HubSpot` · `?mxtable=orders` |
| My metrics | `?mxtab=mine` |
| My metrics, знайдене | `?mxfind=Contacts%20created` |
| **Метрика відкрита** — панель деталей | `?mxopen=Contacts%20created` |
| **Edit метрики** — повний екран | `?mxedit=Contacts%20created` |
| **Create metric** — порожній редактор | `?mxnew=1` |
| Create metric на джерелі | `?mxnew=1&mxsource=HubSpot` |
| Редактор: порожня / заповнена форма | `?mxnew=1&mxform=empty` · `&mxform=filled` |
| Білдер датасета з редактора: дерево / список | `&builder=tree` · `&builder=list` |
| Його колонки: картки / таблиця | `&dscols=cards` · `&dscols=table` |
| Порожня сторінка | `?state=empty` |
| Скелетон · помилка завантаження | `?load=skeleton` · `?state=empty&load=error` |
| Нічого не підключено | `?mxdata=none` |
| Список рядками, без обраних | `?list=rows&fav=none` |

## Datasets і Connections — `approved/data-sources_connections-landing.html`

| Екран | Параметри |
|---|---|
| Список датасетів | — |
| **Датасет відкритий** — панель деталей | `?dsopen=orders` |
| Його вкладка Metrics / Workspaces | `?dsopen=orders&dstab=metrics` · `&dstab=workspaces` |
| **Прев'ю даних** (Open Data) | `?dsdata=orders` |
| **Edit датасета** — повний екран | `?dsedit=orders` |
| **Create Dataset** — вибір конекшена | `?dsstart=1` |
| Create Dataset на конекшені | `?dsadd=Production%20DB` |
| Датасети одного конекшена | `?dsof=Production%20DB` |
| Білдер: дерево / список · колонки | `?builder=tree` · `?dscols=cards` |
| Конекшени: порожньо · багато | `?state=empty` · `?state=many` |
| Перепідключення конекшена | `?reauth=Production%20DB` |

## Files — `approved/data-sources_files-landing.html`

| Екран | Параметри |
|---|---|
| Список файлів | — |
| Порожньо | `?data=empty` |
| Скелетон | `?load=skeleton` |
| Місце вичерпано | `?storage=over` |
| Прев'ю файла | клік по рядку — посилання ще нема |

## Workspaces — `approved/workspaces.html`

| Екран | Параметри |
|---|---|
| Список воркспейсів | — |
| **Відкритий воркспейс** | `?w=sales` |
| Його вкладки | `?w=sales&tab=datasets` · `metrics` · `files` · `members` |
| Діалог усередині | `?w=sales&do=add` · `do=invite` · `do=files` |
| Список: тільки свої / тільки чужі | `?own=mine` · `?own=shared` |
| Пошук у списку | `?q=sales` |
| Фіча вимкнена — як було до неї | `?ws=0` |

## Листи — `approved/workspace-emails.html`

| Екран | Параметри |
|---|---|
| Запрошення | — |
| Прохання поновити план | `?email=renewal` |

## Chats — `concept/chats-landing.html`

| Екран | Параметри |
|---|---|
| Бібліотека чатів | — |
| Скелетон | `?load=skeleton` |

## Спільне

| Що | Параметри |
|---|---|
| Білд | `?version=redesign` · `?version=approved` |
| Воркспейси | `?ws=1` · `?ws=0` |

Перевірено в браузері: `mxtab`, `mxopen`, `mxedit`, `mxnew`, `dsopen`, `dsdata`, `dsedit`, `w` і `tab`.
Решта — з самих перемикачів рев'ю-панелі кожної сторінки.
