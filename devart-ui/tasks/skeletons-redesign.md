# Завдання: скелетони для редизайну (датасети + нові метрики)

**Кому:** дизайнеру, який веде прототипи Insightis на DevartUI (`devart-ui/`).
**Коли:** після того, як редизайн Datasets + Metrics усталився (лейаути зафіксовані 2026-12-10).

## Контекст

Редизайн живе на тих самих сторінках, що й погоджена версія, і перемикається свічем ReviewBar
**Version: Redesigned · Approved**. Approved — це білд, який уже на GitHub і в розробників; Redesigned —
датасети на Data Sources і нові метрики.

Скелетонів у редизайні немає жодного: екрани нові, у справжньому фронтенді
(`insightis-frontend/frontend/apps/web/src/features/`) їх ще не існує, тож копіювати нема з чого — їх
треба придумати.

Окремо йде задача «вирівняти наявні сторінки з продом» (Metrics approved, Chats, Chat, Files,
акаунт) — це **не** сюди. Тут тільки те, чого в продукті ще немає.

Референси стилю: у прототипі — `IK.DsConnectionsSkeleton`, `IK.DsFilesSkeleton`, `IK.DsCatalogSkeleton`;
у продукті — `MetricsFilledStateSkeleton`, `ConnectionCardSkeleton`.

## Сторінки й стани

### Data Sources — `pages/approved/data-sources_connections-landing.html`, білд Redesigned

| Поверхня | Що вантажиться | Компонент |
|---|---|---|
| Панель **Dataset details** | картка датасета після кліку в списку | `IK.DatasetDetails` |
| **Open Data** | грід рядків даних (окремий, повільніший запит) | `IK.DsDataView`, `IK.DataPreviewGrid` |
| Конструктор датасета | прев'ю таблиці й список колонок, поки їде схема | `IK.DatasetBuilder` |

Таб **My datasets** уже зроблено (`IK.DsDatasetsSkeleton`, 2026-12-10): групи, справжні заголовки колонок,
примарні рядки — геометрія зміряна, свіч **Page state** на цьому табі знову видимий. Беріть його за зразок.
Акордеонний лейаут показує скелетон конекшенів (`IK.DsConnectionsSkeleton`) — чи потрібні там ще й
примарні рядки датасетів, вирішувати вам.

### Metrics — `pages/approved/metrics-landing.html`, білд Redesigned

| Поверхня | Що вантажиться | Компонент |
|---|---|---|
| Таб **My metrics** | метрики, згруповані по джерелах | `IK.MxRedesign`, `IK.MxMetricsTable` |
| Таб **Library** | картки метрик бібліотеки | `IK.MxRedesign` |
| Панель **Metric details** | картка метрики | `IK.MetricDetails` на `IK.DetailsPanel` |
| Редактор метрики | поля й прев'ю значення | `IK.MxMetricEditor` |
| Крок верифікації | `pages/concept/metric-verify.html` | `IK.MxVerifyStep` |

### Панелі деталей — `pages/concept/details-panels.html`

Connection / Metric / File / Dataset у момент відкриття: панель уже на екрані, вміст ще їде.

## Правила

- Скелетон будується з DevartUI `D.Skeleton`, окремим компонентом кіта поруч зі «справжнім»
  (як `IK.DsFilesSkeleton` біля `IK.DsFilesTable`), без локальних стилів на сторінці.
- Геометрія збігається із завантаженим станом: ті самі ширини колонок, висоти рядків, кількість карток.
  Перемикання Loaded ↔ Skeleton не повинно смикати лейаут.
- Вмикається свічем ReviewBar **Page state: Loaded · Skeleton** — так, як це зроблено на Files і Connections.
- Кожен новий компонент кіта — запис у сторібуці (`insightis-kit/storybook.html`).
- `node devart-ui/tools/check.mjs` має бути чистим.

## Готово, коли

Кожна поверхня зі списку має скелетон, що збігається за геометрією із завантаженим станом; свіч
Page state видимий і працює на всіх табах; усі нові компоненти в сторібуці; check чистий.
