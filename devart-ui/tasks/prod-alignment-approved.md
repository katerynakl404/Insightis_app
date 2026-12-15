# Звірка білда Approved з продом — список розбіжностей

**Дата звірки:** 2026-12-14
**Прод:** https://app.insightis.ai (акаунт katerinakleina@gmail.com, план Free — тому частину заповнених
станів довелося читати з коду, а не з екрана)
**Код прода:** `insightis-frontend`, гілка `origin/master` (не робоча копія — вона стоїть на
`Issues/PavelSh/datasets-metrics-mockup`, це редизайн)
**Що звіряли:** Metrics (Approved), Chats, Chat, Files, акаунт. Білд Redesigned не чіпали.

Позначки: **[ПРАВИТИ]** — схоже на дрейф, прод явно правий · **[ПИТАННЯ]** — схоже на свідоме рішення
прототипу (locked rule / стиль копірайту / рішення користувачки), сам не правлю · **[НЕ ДРЕЙФ]** —
перевірено, розбіжності немає або вона навмисна.

Найкорисніше джерело копірайту прода: `frontend/apps/web/src/shared/i18n/locales/en/*.json` —
там дослівно всі тексти.

---

## 1. Metrics (Approved) — `pages/approved/metrics-landing.html`

### Порожній стан

**1.1 [ПРАВИТИ] Категорії: інший набір, інший порядок, інша дефолтна.**
Прод (`metrics/empty-state/constants/metrics-categories.ts`, зафіксований список, на нього спираються
й автотести) — 7 чіпсів у фіксованому порядку:
`Marketing · Productivity · Sales & CRM · Commerce · Business Intelligence · Operations · Communication`,
дефолт — **Marketing**.
Прототип — 10 чіпсів за алфавітом: `Business Intelligence · Commerce · Communication · IT Operations ·
Marketing · Productivity · Sales & CRM · Storage & Files · Support · Other`, дефолт — Business Intelligence.
Різниці: у прода категорія зветься **Operations**, а не «IT Operations»; немає Storage & Files, Support, Other.
Наслідок — за замовчуванням показуються зовсім інші 5 карток.

**1.2 [ПРАВИТИ] Немає порожнього й помилкового стану сітки джерел.** У прода є:
«No data sources in this category» / «Pick another category to explore available data sources.» і
«Couldn't load data sources» / «Please try again in a moment.» / «Try again». У прототипі — ні.

**1.3 [ПИТАННЯ] Назва конектора Meta.** Прод зве його **Facebook Ads**, прототип — «Meta Ads».

**1.4 [НЕ ДРЕЙФ]** Текст героя (обидва варіанти — платний і `description_free` з назвою плану), CTA
«Create Connection», картка джерела (лого · назва · крапка + «Not connected» · 3 чіпси метрик зі
стрілкою · Connect на всю ширину з замком на Free), картка «Explore more {{category}} data sources» /
«200+ integrations available to connect», заголовок «Top 5 Data Sources for» — збігаються дослівно.

### Заповнений стан

**1.5 [ПИТАННЯ] Фільтр Type — інший контрол.** Прод: пігулки `ToggleGroup` (`variant="stroke"`,
`size="xs"`, `rounded="full"`) — All · Built-in · Custom, видно всі три одразу.
Прототип: `FilterMenu` «Type: All» (випадайка).

**1.6 [ПИТАННЯ] Фільтр Provider.** У прода його взагалі немає — тулбар це тільки пошук + Type + «Active
only». У прототипі він є і це зафіксоване рішення (коментар у сторінці «user, 2026-10-20», і правило 11
в `metrics-landing.rules.md` на нього спирається). Прибирати не став.

**1.7 [ПРАВИТИ] Немає стану «джерело без живого підключення».** У прода в шапці групи поруч із назвою
джерела з'являється кнопка **Connect**, якщо в нього немає активного підключення, з тултіпом
«Source unavailable. Connect it to use these metrics in chat.» (`MetricsListGroup` → `ConnectSourceButton`,
ключі `filled_state.list.connect` / `connect_tooltip`). У прототипі такого стану немає.

**1.8 [ПРАВИТИ] Немає стану «метрик ще немає».** Прод: «No metrics yet» / «Metrics from your connected
data sources and your custom metrics will appear here.» (є підключення, але жодної метрики). У прототипі
порожній стан сторінки — це завжди бібліотека-дискавері.

**1.9 [ПИТАННЯ] Заголовок панелі.** Прод — «Metric **D**etails», прототип — «Metric details».
Прототип тут тримається свого правила (титули діалогів — Sentence case, директива 2026-07-21).

**1.10 [ПИТАННЯ] Підтвердження видалення метрики.**
Прод: `Delete metric "<name>"?` / «This action can't be undone. "<name>" will be permanently removed and
will no longer be available in chat.»
Прототип (rules, п. 9): `Delete <name>?` / «This action can't be undone. The metric will be permanently removed.»

**1.11 [ПИТАННЯ] Текст «нічого не знайдено».**
Прод: «No metrics match your search or filters. Try a different term or clear the filters.»
Прототип: «No metrics match your search or filters — try a different term or clear them».

**1.12 [НЕ ДРЕЙФ]** Кнопка «Create Metric», пошук, свіч «Active only», групування джерело → підключення →
метрика, підзаголовки підключень, колонки рядка (тогл · назва · аліас · визначення · бейдж Built-in/Custom · ⋮),
дії ⋮ (Edit · Duplicate · Delete), «No built-in metrics for <name>. Create a custom metric →», банер
«Connect more data sources» з описом і CTA «Browse Data Sources», Add Metric у шапці групи на hover —
усе збігається.

---

## 2. Chats — `pages/concept/chats-landing.html`

**2.0 [ПИТАННЯ] Статус сторінки.** У прототипі вона лежить у `concept/` зі статусом **IN REDESIGN** і без
свіча Version. Тобто формально вона не в білді Approved. Якщо вирівнюємо її під прод — треба вирішити, чи
вона вертається в Approved, чи правки лягають у редизайн-версію.

**2.1 [ПРАВИТИ] Немає фільтра «тільки закріплені».** У прода праворуч від пошуку стоїть `IconButton`
з іконкою Pin (`size="lg"`, `rounded="md"`, `variant` міняється на `primary`, коли ввімкнений), тултіп
«Show pinned only» / «Show all». У прототипі його немає взагалі.

**2.2 [ПРАВИТИ] «Select» замість «Select all».** Прод показує одразу **Select all** (режиму «спочатку
увійти у виділення» немає; «Select» у прода — це пункт у ⋮ рядка). Прототип показує «Select», і лише
після нього з'являється «Select all / Deselect all». До того ж усередині самого прототипу це
неузгоджено: на Files уже «Select all».

**2.3 [ПИТАННЯ] Текст «нічого не знайдено» і плейсхолдер.**
Прод: «No conversations match "{{query}}". Try a different search.» · плейсхолдер `Search conversations...`
(три крапки).
Прототип: «No conversations match "q" — try a different search» · `Search conversations…` (символ …).

**2.4 [НЕ ДРЕЙФ]** Заголовок «Chats Library», лічильник «N conversation(s)», рядок (назва · пін поруч із
назвою · відносний час праворуч · ⋮ на hover), порожній стан «No conversations yet» / «Start a new chat
to explore your data and surface insights.», скелетон — збігаються.

---

## 3. Chat — `pages/approved/chat-landing.html` + `pages/approved/chat_page-landing.html`

**3.1 [ПРАВИТИ] Підказки на новому чаті — інші три.**
Прод (`chat.json → suggested_actions`): **What needs my attention? · Show key trends · Summarize my data**.
Прототип: «Show revenue trends · Analyze user churn · Find top movers».

**3.2 [НЕ ДРЕЙФ]** Герой «What insight / are you looking for?» з підсвіткою, плейсхолдер композера
«Ask anything about your data, or type @ to reference a metric…», нижній ряд композера (скріпка ·
Connections з іконкою Workflow / замком на Free · модель з «(Medium)», коли ввімкнене мислення ·
Send), шапка чату «назва ∨», бульбашка користувача праворуч із Copy + часом на hover, час під
відповіддю — усе збігається.

---

## 4. Files — `pages/approved/data-sources_files-landing.html`

**4.1 [ПРАВИТИ] Фільтр типу — інший контрол.** Прод: чіпси **All · Artifacts · Uploaded** (`FilterChips`).
Прототип: `FilterMenu` «Type: All». Це ще й розходиться з власним правилом проєкту (README, правило 11:
один-єдиний фільтр → чіпси). Застереження: у прода на чіпсах **немає лічильників**, а правило 11 каже
«з їхніми лічильниками» — треба вирішити, з лічильниками чи без.

**4.2 [ПРАВИТИ] Немає бейджа «Pasted».** У прода три теги: `Uploaded · Pasted · Artifact`
(`files.json → tags`). У прототипі — тільки Artifact і Uploaded.

**4.3 [ПИТАННЯ] Текст порожнього стану.**
Прод: «No files yet» / «Files will appear here as they are uploaded or opened.»
Прототип: «No files yet» / «Files you upload or create in chats will appear here».

**4.4 [ПИТАННЯ] Текст «нічого не знайдено».**
Прод: «No matches found» / «No files match the selected filter. Try a different one.»
Прототип: «No matches found» / «No files match this filter — switch back to All to see every file».

**4.5 [НЕ ДРЕЙФ]** Заголовок «Files» з ⓘ, дропзона дослівно («Drag & drop files here» / «or click to
browse — files you upload are available to query in chats» / «Browse Files»), «N files» + «Select all»,
колонки Name · Type · Size · Modified (сортування) · Actions, квадратна марка типу файлу, дії рядка
(Add to Chat · Download · Delete), Load more — збігаються.

---

## 5. Акаунт — `pages/approved/user_profile-modal.html`

**5.1 [ПРАВИТИ] У лівій колонці модалки немає «About Insightis».** У прода в секції Support три пункти:
Leave feedback · Resources ↗ · **About Insightis** (з рядками Version / Released). У прототипі в модалці
тільки перші два — хоча в меню акаунта (`IK.AccountMenu`) «About Insightis» уже є. Тобто розійшлися меню
й модалка всередині самого прототипу.

**5.2 [ПИТАННЯ] Блок «Delete my account».** У прода його немає взагалі — у локалях немає жодного рядка
про видалення акаунта. У прототипі це окремий блок із червоною кнопкою «Delete Account» і текстом
«The datasets and chat sessions will also be permanently cleared».

**5.3 [ПРАВИТИ] Колонки таблиці Credit usage.**
Прод: **Date · Type · Credits**, і значення Type іменовані: «Chat usage», «Compute usage»,
«Subscription top-up», «Credits purchase», «Period reset», «Deduction».
Прототип: «Date · Request type · Spent credits», значення «Chat / Report / Insight».

**5.4 [ПРАВИТИ] Бейдж біля балансу.** Прод: **Free** (`plan_free`). Прототип: «Free plan».

**5.5 [ПРАВИТИ] Назва дії зміни пароля.** Прод у меню/посиланні: «Change **p**assword»
(`user_profile_change_password`); заголовок самої форми — «Change Password». Прототип скрізь
«Change Password».

**5.6 [ПИТАННЯ] Ціни, склад планів і пакети кредитів.** Тут розбіжність велика й системна:

| | Прод | Прототип |
|---|---|---|
| Starter Monthly | $9.99 (було $19.99) | $7.99 (було $19.99) |
| Pro Monthly | $19.99 (було $39.99) | — (інший набір карток) |
| Free, буліти | Daily credit limits · No connectors available · Read-only metrics · Community support | 1 user · 500 AI credits / month · Up to 3 data connectors · 24-hour data refresh · Community support |
| Free, підзаголовок | «Get started for free with 20 credits per day.» | «For getting started» |
| Пакети кредитів | Credits Pack Small $9.99 / 5 000 · Medium $19.99 / 15 000 · Large $39.99 / 25 000 | Small $9.99 / 5 000 · Medium $19.99 / 12 500 (+ «Most popular») · Large $29.99 / 20 000 |

Прототип свідомо дзеркалить лендінг (`insightis-landing.vercel.app/Pricing`) — це зафіксовано. Прод бере
пакети з API. Сам не чіпаю: скажи, що з двох джерело істини.
(Бейдж «Most popular» у прода теж є — `balance_popular` — просто на поточних пакетах не стоїть, це не дрейф.)

**5.7 [НЕ ДРЕЙФ]** Секція «Billing» у прототипі — у прода є ключ `user_profile_billing: "Billing"`,
просто на Free-акаунті пункт не показується. Структура рейлу (Account / Support + Log out знизу
червоним), «Your email», тема Light / Dark / System на всю ширину, «Your credit balance» + «Upgrade Plan»,
рядки Subscription / Daily limit / Purchased зі смужками, «Buy credits» + «Purchased credits never
expire — they're used only after your monthly credits run out.», екран Authorized apps («Use Insightis
from your AI assistant», How to Connect + Upgrade to Pro, «Available on the Pro plan»), «Choose a plan» +
Monthly / Yearly, «excl. VAT», «50% OFF», «Current Plan» / «Switch to <name>» / «Upgrade to <name>» /
«Cancel Plan» / «Expires on <date>» — усе збігається.

---

## 6. Поперек сторінок

**6.1 [НЕ ДРЕЙФ] Порядок пунктів навігації.** Прод: New Chat · Data Sources · Metrics · Files.
Прототип: New Chat · **Metrics · Data Sources** · Files — це свідома зміна («user, 2026-12-09:
метрики підніми вище»). Не чіпаю.

**6.2 [НЕ ДРЕЙФ] «See all» у секціях Pinned / Recent** — у прототипі є (через `action` у
`D.SidebarSection`), як і в прода. Дрібниця: у прода «See all» під Pinned веде на
`/chats?is_favorite=true`, у прототипі обидва ведуть на ту саму сторінку.

**6.3 [ПИТАННЯ] Три крапки проти символу «…» у плейсхолдерах.** Прод у списках пише `Search metrics...`,
`Search conversations...` (три крапки), а в композері чату — `…`. Прототип скрізь послідовно `…`.
Це системний стилістичний вибір прототипу — питаю, а не правлю.

---

## Підсумок

- **[ПРАВИТИ] — 13 пунктів:** 1.1, 1.2, 1.7, 1.8, 2.1, 2.2, 3.1, 4.1, 4.2, 5.1, 5.3, 5.4, 5.5
  (5.5 потім закрито як свідому розбіжність — див. нижче).
- **[ПИТАННЯ] — 13 пунктів:** 1.3, 1.5, 1.6, 1.9, 1.10, 1.11, 2.0, 2.3, 4.3, 4.4, 5.2, 5.6, 6.3.
- Найважчі за обсягом: 1.1 (категорії + перелік джерел під кожну), 5.6 (ціни/плани/пакети).

---

## Що зроблено (2026-12-14, після «прав 13»)

Виправлено **12 із 13**; тринадцятий (5.5) власниця закрила рішенням «лишити тайтл-кейс».
Нічого не закомічено. `node devart-ui/tools/check.mjs` — clean.

| # | Що зроблено | Де |
|---|---|---|
| 1.1 | 7 категорій прода в його порядку (Marketing за замовчуванням) + курований Top-5 під кожну (`CATS`, `TOP5`, `CAT_TO_CATALOG`); 30 карток перетеговано | `pages/approved/metrics-landing.html` |
| 1.2 | «No data sources in this category» і «Couldn't load data sources» + Try Again; у ReviewBar з'явився Page state → Error | те саме |
| 1.7 | Порожня бібліотека: «No metrics yet» проти «No matches found» під фільтром | те саме |
| 1.8 | Кнопка **Connect** у шапці групи без підключення + тултип | `MxMetricsTable`, `MxMetricList` (спільний `IK.MxConnectSource`) |
| 2.1 | Фільтр «тільки закріплені» — IconButton із пін-іконкою поруч із пошуком, із власним порожнім станом | `ChatLibrary` |
| 2.2 | `Select` → `Select all` одразу (без кроку «увімкнути вибір») | `ChatLibrary` |
| 3.1 | Підказки прода: What needs my attention? · Show key trends · Summarize my data (іконки lucide BellRing/ChartLine/FileText) | `ChatHero` |
| 4.1 | `Type: All` → чіпси **All · Artifacts · Uploaded** (з Owner, тобто у воркспейсах, лишаються дві пігулки — правило 11) | `pages/approved/data-sources_files-landing.html` |
| 4.2 | Третій бейдж походження — **Pasted** | `DsFilesTable` (`IK.DsOriginBadge`) |
| 5.1 | **About Insightis** у групі Support — відкриває той самий `IK.AboutDialog`, що й меню акаунта | `AcctModal` + сторінка |
| 5.3 | Колонки Credit usage → **Date · Type · Credits**, типи транзакцій прода | `pages/approved/user_profile-modal.html` |
| 5.4 | Бейдж плану `Free plan` → **Free** (і `Pro plan` → **Pro**, щоб не розходились) | те саме |

### 5.5 — ЗАКРИТО: лишаємо тайтл-кейс (user, 2026-12-14)

`Change Password` лишається Title Case. Прод пише `Change password`
(`user.json → user_profile_change_password`) — **це свідома розбіжність, не дрейф**. Locked-правило
«Casing — "Change Password" trigger is Title Case (user decision)» у
`legacy-html/page-changes/user_profile-modal.md` далі діє; тепер воно ще й перевірене проти прода.
Не виносити це в звірки наступного разу.

### Рішення, які я прийняв сам (скажи, якщо інакше)

1. **Підміни джерел у Top-5.** Прод має ClickUp, Chargebee, Aha! — у прототипі немає їхніх
   логотипів, а нові ассети без твого слова не малюю. У цих слотах стоїть найближче джерело
   з наявних (Asana, QuickBooks, ServiceNow). Скажи — додам справжні.
2. **Нова копія йде за нашими правилами пунктуації й регістру**, не за продовою: без крапки в
   кінці описів, `Try Again` у Title Case. Самі ці розбіжності — питання 1.11 / 4.3 / 4.4, ще
   не погоджені, тож я не вводив їх через чорний хід.
3. **Чіпси Files без лічильників** — так у прода і так уже зроблено в чіпсах категорій Metrics,
   хоча правило 11 згадує «з лічильниками».
4. **About Insightis відкривається поверх вікна акаунта**, не замість нього: у прода вікно —
   роут поверх сторінки, у нас вікно і є сторінка.
5. **Сценарій `chat-landing.json`** клікав «Analyze user churn» — переписано на «Show key trends».
   Через 3.1 ця сторінка тепер навмисно розходиться з оригіналом у `legacy-html/pages/`.

---

## Скелетони наявних сторінок (2026-12-14)

Перевірила кожну сторінку з перемикачем **Page state → Skeleton**. Знайшла дві речі.

### 1. Чому скелетонів «не було видно» — колір самого D.Skeleton

`D.Skeleton` малюється на `bg-surface-chips`, а в цій темі `--surface-chips` **дорівнює**
`--surface-page` (обидва `210 40% 98%`). Привид на картці читається (98% на білому), привид на
полотні сторінки — ні. Тобто вони були намальовані, але невидимі:

- **Metrics**, білд Approved, Filled → Skeleton: поле пошуку, три пігулки фільтрів і «Active only»;
- **Files** → Skeleton: три чіпси фільтра і лічильник над таблицею;
- **Chats** → Skeleton: лічильник у мета-рядку.

Привиди всередині карток (рядки таблиць, смуги груп, бульбашки чату, картки джерел) видно було завжди.

**Полагоджено тимчасово в `devart-ui/ds-bridge/ds-bridge.css`**: база скелетона стала напівпрозорою
(`color-mix` зі `--stroke-border`), тож привид однаково притемнює і картку, і полотно — так само, як
працюють стани наведення. Перевірено у світлій і темній темі.

**Справжнє місце цієї правки — дизайн DevartUI**: `Skeleton` не має читатися лише на картці.
**Рішення (user, 2026-12-14): поки лишаємо місток**, правку в бібліотеці не відкриваємо. Коли дійдуть
руки — місток знімає та сесія, що перевендорить бандл.

### 2. Два списки акаунта взагалі не мали стану завантаження

**Credit usage** (Balance) і **Billing history** (Billing) малювали справжні рядки навіть при
`Page state → Skeleton`; у прода обидва мають свій `isLoading` (`DataTable`).

- `IK.AcctTable` дістав `loading`, `rowCount` і `ghost` на колонку: заголовки лишаються, клітинки
  стають привидами, рядків стільки ж, скільки буде даних — таблиця не змінює висоту.
- `IK.AcctBilling` дістав `loading`: значення «Current plan» / «Payment method» і «Next charge»
  стають привидами, кнопки лишаються.
- Перемикач **Page state** тепер є і на секції Billing (раніше тільки Balance і Manage plan).
- Заодно суми Credit usage отримали знак, як у прода (`signDisplay: 'exceptZero'`):
  `−15`, `+5,000`.
- Сторі: «Billing — loading», «AcctTable — loading», оновлене «AcctTable — credit usage».

### 3. Зелений перелив

Анімація `Skeleton` за замовчуванням — `shimmer`, і її промінь намальований у
`hsl(var(--brand-primary)/.1)`, тобто фірмовим зеленим. Це вже визнали поганим 2026-10-29, але правку тоді
поклали на ОДИН компонент (`IK.AcctApps` передає `animation: 'pulse'`) замість на роль — решта продукту
лишилась із зеленим переливом. Тепер промінь прибрано і пульсують усі скелетони, разом із тими, що всередині
компонентів DevartUI (`ListSelectionBar isPending`, `AsyncList loadingContent`, таблиці) — туди ми пропси не
передаємо. Там же, у `ds-bridge.css`. Зафіксовано як правило 13 у `devart-ui/README.md`.

Скелетони **редизайну** (нові екрани датасетів і метрик) сюди не входять — вони в
`devart-ui/tasks/skeletons-redesign.md`.
