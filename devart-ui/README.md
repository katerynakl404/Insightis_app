# devart-ui — the prototypes rebuilt on @devart/ui-react

Every prototype in [`legacy-html/pages/`](../legacy-html/pages/) rebuilt on the real Devart UI library
([`ds-bundle/`](../ds-bundle/README.md), `window.DevartUI`, 99 components) — **every
state included**. What the library does not have is built once, as a React component, in
the **Insightis custom kit** ([`insightis-kit/`](insightis-kit/)), and composed from
DevartUI primitives wherever it can be.

No npm, no build step: pages are plain HTML with `React.createElement`, and open from
`file://`, a local server or GitHub Pages alike.

- **The review chrome is not the kit.** What exists only so a reviewer can flip a page's states
  (the ReviewBar, the auth flow's top nav, URL-seeded review states) is the **review kit**
  ([`review-kit/`](review-kit/), `window.ReviewKit`, `RK`). It composes the custom kit; the
  custom kit never refers to it (`tools/check.mjs` enforces this).
- **Kit storybook:** [`insightis-kit/storybook.html`](insightis-kit/storybook.html) — the
  storybook of THIS layer only (DevartUI's own components live in the Storybook of дизайн DevartUI), in two
  sections: **Components** — used by more than one page — and **Page elements** — found on one
  page only, grouped by that page with a link to it (`GROUPS` in the storybook; once a second
  page uses one, move it up). One kit, one folder: the split is the storybook's, not the disk's.
  One component per view (`#/<Name>`), its stories at
  Desktop or Phone (375px iframes, so media queries see a real phone), a Docs tab with the
  header comment of `<Name>/<Name>.js`, and what it is built from — the DevartUI components
  its code calls and the kit components it composes. The review kit has its own view:
  `storybook.html?kit=review`. Docs and "built from" are read over http (not on `file://`).
  A new folder lands under "Other" until it is added to `GROUPS` in the storybook.
- **The originals are archived, not gone.** The HTML/CSS pages on `kit-theme.css` moved with the
  rest of the previous approach into [`legacy-html/`](../legacy-html/README.md) on 2026-10-16 —
  frozen, and still the reference each page here is checked against
  (`legacy-html/pages/<page>.html`); nothing in `devart-ui/` loads from them.

## Layout

```
devart-ui/
  README.md                    ← this file: rules + progress
  insightis-kit/               ← the product: window.InsightisKit (IK)
    core/ik-core.js|.css       ← h, cx, Icon, Logo, theme + plan stores, Providers, mount, Tip, story
    <Name>/<Name>.js           ← one custom component per folder, registers IK.<Name>
    <Name>/<Name>.css          ← its styles (DS tokens only), if utilities can't express it
    <Name>/<Name>.stories.js   ← every state of it, for the storybook
    insightis-kit.css|.js      ← GENERATED index — tools/build-index.mjs
    storybook.html             ← the kit's storybook; ?kit=review → the review kit's
  review-kit/                  ← review chrome, NOT product: window.ReviewKit (RK)
    core/rk-core.js            ← RK.useQueryState (URL-seeded review states), RK.story
    ReviewBar/                 ← the sticky strip above every page: title, status, state switches
    AuthReviewNav/             ← the auth flow's top nav (stands in for the ReviewBar there)
    AuthScreenSwitch/          ← its "Screen" jump menu
    review-kit.css|.js         ← GENERATED index — tools/build-index.mjs
  pages/                       ← mirrors legacy-html/pages/: approved/, concept/, concept/auth/;
                                 <page>.rules.md beside a page = its rules locked since the move
  ds-bridge/                   ← TEMPORARY, only while it is needed (none now — the 2026-10-29 bundle ships
                                 SearchInput, AlertStack, ConfirmationDialog, FilterMenu and the Button
                                 primaryTertiary / Spotlight / Alert / disabled-secondary §165 fixes, the
                                 2026-11-12 one dark --ink-inactive Grey-400 §174, ModalBody / SheetBody
                                 scrolling in the padding §176 / §178 and the tooltip above a dialog §177,
                                 and the 2026-12-01 one LinkButton `secondary` taking the colour of the
                                 text it sits in, so the folder is gone):
                                 components or fixes of дизайн DevartUI the vendored ds-bundle/ lacks,
                                 as JS ports of the same API (D.<Name>, each skipped once the bundle has
                                 it) and CSS rules with a "ships-when:" comment, loaded first by
                                 insightis-kit.js; delete the folder + re-run build-index.mjs once a
                                 rebuilt bundle ships them (check.mjs warns)
  tools/
    build-index.mjs            ← regenerate BOTH kit indexes after adding/removing a folder; stamps every
                                 kit file the loaders load, and every page's kit <script>/<link>, ?v=<stamp>
    kit-stamp.mjs              ← that stamp: a hash of ds-bridge/, insightis-kit/, review-kit/ (so a browser
                                 never mixes a new page with a cached old kit)
    check.mjs                  ← static check — run before every commit (re-runs build-index: restamps)
```

The `pages/` tree mirrors the original one (`legacy-html/pages/`) file for file, so relative links between
prototypes (`../concept/chats-landing.html`) keep working unchanged.

## A page

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Insightis · Data Sources</title>
<link rel="stylesheet" href="../../../ds-bundle/styles.css">
<link rel="stylesheet" href="../../insightis-kit/insightis-kit.css">
<link rel="stylesheet" href="../../review-kit/review-kit.css">
<script src="../../../ds-bundle/_vendor/react.js"></script>
<script src="../../../ds-bundle/_ds_bundle.js"></script>
<script src="../../insightis-kit/insightis-kit.js"></script>
<script src="../../review-kit/review-kit.js"></script>
</head>
<body>
<div id="root"></div>
<script>
(function () {
  var IK = window.InsightisKit, RK = window.ReviewKit, D = window.DevartUI, R = window.React, h = IK.h;
  function App() {
    var plan = RK.useQueryState('plan', 'paid');
    return h(IK.Fragment, null,
      h(RK.ReviewBar, { title: 'Data Sources', status: 'approved', controls: [
        { label: 'Plan', value: plan[0], onChange: plan[1],
          options: [{ value: 'paid', label: 'Paid' }, { value: 'free', label: 'Free' }] }] }),
      /* … the screen … */);
  }
  IK.mount(App);
})();
</script>
</body>
</html>
```

(`../../` from `pages/approved/`; one more `../` from `pages/concept/auth/`.) The review kit
loads after the custom kit, never before. An auth page has no ReviewBar: it renders
`RK.AuthReviewNav` then `IK.AuthLayout`, side by side in a Fragment.

## Rules

1. **DevartUI first, as it ships.** If the library has the component, use it as it is: its
   variants and sizes, never a `className` that repaints it. Layout utilities on it (`w-full`,
   `ms-auto`, `flex-1`) are fine. Where a DevartUI component's OWN look differs from the kit
   (badge weight, InputGroup inset, card shadow …), DevartUI's look is accepted — decided
   2026-10-08; the list lives in `working/devart-compare/DIFFERENCES.md` § A.
1a. **Everything else is visually identical to the original** — layout, spacing, sizes, copy,
   colours, which theme it shows, and even the original's quirks (a page that overflows the
   viewport, a review sheet with no dark theme, an always-dark auth flow): the rebuilt page
   must LOOK like the original, not like what it meant (decided 2026-10-08). A review sheet
   that hard-codes colours outside the token set may reproduce them, each such line marked
   `ik-allow-raw`. Proof is `tools/compare.mjs` + `tools/measure.mjs` (below): the only
   differences left are DevartUI's own.
1b. **What DevartUI ships, the kit does not copy** (decided 2026-10-19). Where the kit had its
   own version of something дизайн DevartUI now has — the list-page layout, the code block, the
   list row with its ⋮ / pin / rename, the sidebar parts — the kit uses DevartUI's and takes its
   behaviour whole, even where that departs from the original (list pages scroll in their column,
   their title row sticks below `lg`). What is missing is added to дизайн DevartUI, one capability
   at a time. The departures are listed in `DIFFERENCES.md` § A (A78–A86).
2. **Not in DevartUI → an Insightis kit component.** One folder in `insightis-kit/`, registered
   as `IK.<Name>`, built from DevartUI primitives (Popover, DropdownMenu, Button, Card …)
   wherever it can be, with a `<Name>.stories.js` showing **every** state and variant. Never
   a component defined inside a page — if two pages could use it, it is a kit component.
   After adding a folder: `node devart-ui/tools/build-index.mjs`.
2a. **Product or review chrome?** Would it exist in the shipped product? Yes → `insightis-kit/`
   (`IK.<Name>`). No — it is only there so a reviewer can see a state (a state switch, a
   screen jump menu, a "Concept" scaffold header, a deep-link helper) → `review-kit/`
   (`RK.<Name>`, stories via `RK.story`). Review chrome may use the custom kit; nothing in
   `insightis-kit/` may use `RK` (`tools/check.mjs` fails on it). App state that a product
   component reads stays in the custom kit even when the ReviewBar is what flips it (the
   theme and plan stores).
3. **Styling vocabulary = the DevartUI one.** Tailwind utilities over semantic tokens
   (`bg-surface-card`, `text-ink-secondary`, `border-stroke`, `gap-4`, `rounded-lg`,
   `shadow-rest`) — see [`ds-bundle/README.md`](../ds-bundle/README.md). Only utilities that
   were **compiled** into `_ds_bundle.css` work (`tools/check.mjs` verifies every class). What
   utilities cannot express goes in the component's CSS file with DS tokens:
   `hsl(var(--x))` when the token is a bare HSL triplet (most colours), `var(--x)` when it is
   already a colour (`--state-hover`, `--badge-*`, anything `color-mix`) — check
   `ds-bundle/_ds_bundle.css`, which is where the token declarations ship (the bundle used to copy
   them to `tokens/globals.css` as well; the 2026-12-16 build stopped, and nothing ever loaded that
   copy — `styles.css` imports the fonts and `_ds_bundle.css`, nothing else).
   **No raw colours, no arbitrary values, 4px step.**
4. **Page-owned CSS is layout only**, in one `<style>` block, every class prefixed `pg-`.
   No colour, type or component appearance in a page.
5. **Every state of the original.** The ReviewBar carries the original topbar's switches
   one for one — same labels, same order, same default — and every menu, popover, modal,
   drawer, hover, empty / loading / error state and responsive layout of the original works
   here too. Read the page's rules first: `legacy-html/page-changes/<page>.md` (locked before
   2026-10-16, still binding) and `pages/<path>.rules.md` beside the page (locked since).
   Seeding a state from the URL (`RK.useQueryState`) keeps deep links working.
6. **Copy is verbatim** from the original — buttons Title Case, labels and dialog titles
   Sentence case, as the original already has them.
7. **Icons are copied verbatim** from the original's SVG into `IK.defineIcons({...})` in the
   file that needs them (shared ones in `ik-core.js`). Connector / product logos are
   `IK.ConnectorMark` (same props as `D.ConnectorLogo`) — never `D.ConnectorLogo` directly,
   never a hand-written `<img>`: it uses DevartUI's mark where the library has one and the
   original prototype's logo otherwise (decided 2026-10-08).
8. **Tooltips** are `IK.Tip` / `D.Tooltip` — never a `title=` attribute. `IK.Providers` fixes
   the timing (300 ms on every hover, no warm-up).
9. **Overlays portal to `<body>`**, so dark theme lives on `<html>` (`IK.setTheme`) — never a
   scoped `.dark`.
10. **Locked decisions in [`CLAUDE.md`](../CLAUDE.md) still bind the custom kit**: square
    type/icon marks, the card hover recipe, plan gating (locked ≠ disabled), the 4px grid,
    "visibility class never on a component — wrap it".
11. **Filter chips only for a single filter** (locked 2026-12-08). A list whose ONLY filter is one set of values
    (categories, sources) lays them out as DevartUI `FilterChips` with their counts. A list with two or more
    filters puts them ALL in one row of DevartUI `FilterMenu`s (as My metrics: Type · Data source · Verification)
    — no chips beside or under the menus, not even for the "main" one. User: «ми ж домовлялись що чіпсами окремо
    тільки якщо один фільтр».
12. **No lone word on a tooltip's last line** (locked 2026-12-09). The text of every default tooltip (DevartUI
    `Tooltip`, `IK.Tip`, a field's `hint`) wraps so its last line holds at least two words. The bridge sets
    `text-wrap: pretty` on DevartUI's TooltipContent; when a line still ends with one word, reword the tip. Check
    every new tooltip by hovering it. User: «вже ж не раз домовлялись щоб тексти в дефолтних тултіпах не
    переносились одним словом на нову строку!».
    Missed again 2026-12-15 (Dataset details · Created: «…of its / source»), so it is a TEXT requirement, not a
    layout one: write every tip, hint and helper line so it fits one line of the tooltip (288px, 12px type, ≈45
    characters) or breaks into two lines of which the last holds several words — shorten or reword, never leave it to
    the wrap. Before calling a change done, measure each new or changed tip at that width (User: «по одному слову ми не
    переносимо на наступний рядок. Перефразовуй так тексти. Це правило … вимоги до тексту»).

13. **Skeletons pulse, and they read on every surface** (locked 2026-12-14). DevartUI `Skeleton` ships two
    defaults that do not work here: its `shimmer` sweep is painted in the brand colour, so ghosts glide green,
    and its base is `bg-surface-chips`, the very value of `--surface-page`, so a ghost outside a card is
    invisible. The bridge fixes both for every skeleton, DevartUI’s own included — do not pass
    `animation` per call and never patch the colour on a page. A skeleton must have the SAME geometry as the
    thing it stands in for (column widths, row heights, how many), so Loaded ↔ Skeleton never shifts the
    layout; a surface that waits on data has one, lists and tables included. User: «мені не подобаються оці
    скелетони з зеленим переливом», «ти ж мав намалювати скелетони до існуючих сторінок».

14. **Review chrome never disturbs what the product is showing** (locked 2026-12-16). The ReviewBar marks
    itself `data-ik-review`, and a press inside it is not a press "outside" a panel or an overlay:
    `IK.DetailsPanel` keeps the sheet open for it. A switch must be judgeable — flip it and watch the
    thing it changes — so a flip that closed the panel the change plays in made the switch useless (the
    Load animation, user 2026-12-16: «зараз вона не відтворюється»). A switch is also shown only where it
    acts: Load animation appears on My metrics while a metric's details are open, because that is where
    the moment plays.

15. **One world of data, whatever page shows it** (locked 2026-12-17). A connection, a dataset or a metric
    is never invented for one page: everything the person owns is the stored world Data Sources writes
    (`IK.useShared('connections' | 'datasets' | 'metrics')`, seeded by `IK.dsSeed*`), and everything
    others share with them is the shared pool (`IK.dsSharedPool()`, which the workspaces' seed carries).
    A workspace, the chat composer, a dialog and a picker all read those — so a source a workspace shows
    is one Data Sources shows too (user, 2026-12-17: «Так не може бути, що якісь дата-сервіси живуть
    тільки в workspaces. Якщо вони є в workspaces, вони мали б бути і в дата-сервісах. Крапка»). The Many
    state is part of that world, not a workspace's own: `wdata=many` adds `IK.DS_MANY_CONNECTIONS` to the
    person's own and `IK.DS_MANY_SHARED_CONNECTIONS` to what Olena shares, and each world keeps its own
    store, so flipping the switch moves between worlds instead of mixing them.

16. **The same thing reads the same in a preview panel, a docked panel and a page** (locked 2026-12-17).
    A side **preview** panel is tabbed — a dataset's About · Metrics · Workspaces, a metric's About ·
    Workspaces — and the tab row sits right under the name, so the value, the description and the rows all
    live inside the first tab. A panel **docked beside the data**, where a page is already open, lays the
    same blocks out one under another (`sections`), because tabs would split three short blocks across a
    narrow column (user, 2026-12-17: «в preview details будуть таби на датасеті і метриках, а вже в
    деталях, коли в нас ціла сторінка відкрита, то там вже нема сенсу таб»). Two stacked blocks never carry
    two full empty states: in sections an empty block is one quiet line and its action (`IK.dpQuietEmpty`),
    in a tab the illustration and the primary action.
17. **An empty state explains itself in its own description** (locked 2026-12-17). What travels with the
    thing — «Goes with its dataset, contacts», «Its connection goes with it, Production DB» — is the empty
    state's description, with its link and its ⓘ inside it, never a sentence standing over the illustration
    (user, 2026-12-17: «чому би не писати цей описовий текст якраз в описі empty state, а не займати
    верхній рядок»). It shows in none as in many: that line is where a person learns how sharing works.
18. **A button says what it does, not which step it skips** (locked 2026-12-17). Add Metrics → «Add from My
    Metrics» (it picks from what the person has, it does not create), Skip → «Skip to Create Dataset» (it
    names where it lands), «Create in Chat» → «Create Metric in Chat» wherever the menu around it does not
    already say «metric» (a connection's ⋮). A menu's order follows the thing: the connection (Edit, Test),
    then what it holds (Create Dataset), then its metrics under a divider.
19. **An action is offered in every place or in none** (locked 2026-12-17). A connection's ⋮ and its details
    panel carry the same metric actions, judged by the same test — a source with no library metrics offers
    «Add Metric from Library» nowhere (user, 2026-12-17: «якщо … ми не можемо додати метрику from library …
    цієї кнопки не має бути в жодному зі станів»). Pass the connector down (`source`) so every host can
    judge it; never let one host guess.
20. **A table's columns are sized by what they hold** (locked 2026-12-17). The Actions column holds one ⋮:
    it is 88px (`ACT_W`), not a share of the table, and the column with the longest text (the name) carries
    no width at all, so `layout: fixed` gives it the slack instead of leaving a gap between the last value
    and the ⋮ (user, 2026-12-17: «вона зараз непропорційна для екшенів, виділена забагато місця»). This
    supersedes the 8% in `legacy-html/page-changes/data-sources_connections-landing.md`.
21. **Nested choices are a tree, not cards inside cards** (locked 2026-12-17). Where a pick carries its own
    children — a connection and its tables in Add connections — the row is a tree item: the chevron, the
    checkbox, the name with its counts («PostgreSQL · 2 datasets · 4 metrics»), and the children indented
    under it with their checkboxes in the same leading column (user, 2026-12-17: «зроби як акордіонну
    ієрархію, як дерево, а не як плашки, в яких там щось додається»). A scrolling list of choice cards gets
    `p-px` inside the scroller, or the selected card's ring is clipped at its edge.
22. **Every picker over five rows has a search** (locked 2026-12-17). Add connections, Add metrics, Add
    datasets and «Where is your data?» all search by name and source, with a no-match state of their own
    (user, 2026-12-17: «бракує пошуку в цьому попапі»).

23. **A connection is never shared; data is** (locked 2026-12-17). A workspace holds datasets, metrics
    and files — never a connection, and no copy anywhere may say otherwise. A shared dataset shows its
    **source**, not the connection it came from; metrics are never grouped by connection and never name one.
    **A dataset does not own the metrics on it**, so it is shared alone — no tick, no option, and the
    share dialogs say nothing about how many metrics read it (user, 2026-12-18: «датасет шериться без
    метрики, а от метрика потягне свій датасет за собою»). Sharing travels one way only: a metric shared
    on its own carries its dataset, because there is nothing to read it without. A metric written on a
    dataset that is already shared stays its author's until they send it too — the metric editor says so,
    with the switch that does it. A metric can
    be shared on its own, and its dataset goes with it. Anyone may write their own metric on a dataset shared
    with them; it stays theirs. In the product's words it is **data** or a **dataset**, never «a table»
    (user, 2026-12-17: «не тейбл, дані»).

24. **One title component for every item** (locked 2026-12-17). The name of a row, a card or a metric in a
    panel is `IK.ItemTitle` — DevartUI label14, ink-primary, the same in the chat rows, the metrics, the
    datasets and the workspace cards. Never a hand-written `title14`/`text-sm font-medium`: that is how the
    metrics table came to read heavier than the datasets table beside it (user, 2026-12-17: «зроби
    уніфікований компонент, який використовується для тайтлу»).

25. **Datasets and metrics are cards — everywhere, with no other shape** (locked 2026-12-18). Data Sources,
    Metrics and a workspace's tabs all list them as cards carrying the columns the old table showed; the
    Grouped · Table · Cards review switch and the grouping by connection it offered are gone (user,
    2026-12-18: «картки лиши на метрики та датасети», after «ми ж відмовились від ідеї групувань по конекшену»).

26. **Sharing wears the share glyph, never a plus** — every Share Datasets / Share Metrics / Share Files
    action (menu row, tile action, cell link, empty state) carries `ws-share`; a plus says "make a new one",
    which sharing is not (user, 2026-12-18: «чому не іконка share»). Every empty state of a tab the Owner
    can fill carries that action — the Datasets tab included.

27. **The library is checked, not remembered** (locked 2026-12-29, after a kit component was written for
    work `MetaRowAction` already did). Three habits, because the fault has three moments:
    - **Before building anything**, read what дизайн DevartUI ships *today* —
      `node ~/.claude/skills/kit-audit/ds-roster.mjs "<path to devart.ui.react>"` — and grep the vendored
      bundle for the role, not the name you would give it: a hand-made copy never carries the name of
      the part it copies (the search field inside `ChatLibrary` was `InputGroup` + a glyph + a ✕).
      `## Kit → DevartUI` below maps the roles we already know.
    - **When `ds-bundle/` is re-vendored**, the same commit retires what the new bundle answers: run
      `tools/check.mjs` and clear every WARNING it prints (stale note, rebuilt shape, dead bridge), and
      say in the commit message which notes and bridges went. A note that waits for the library
      ("ds-candidate: X", "not in DevartUI … X") is true the day it is written and quietly false after;
      nothing re-reads it on its own.
    - **A bridge's guard tests the whole bundle, never `String(D.<Component>)`.** A minified component's
      own source does not contain the strings its children render: the `filterMenu` guard looked for
      "Clear selection" inside `FilterMenu` and never fired, so the bridge drew a copy of a menu the
      library had been shipping for thirteen days. And when a guard DOES fire, the product deviations
      that lived in that bridge's CSS stop applying — silently: `usePinnedHeader`'s 10px condensed band
      and its step went that way on 2026-12-16, unnoticed until 2026-12-29. So a retired bridge's
      deviations are written down as an ask to дизайн DevartUI, never left in dead CSS.

## Verifying a page

1. `node devart-ui/tools/check.mjs` — clean.
2. `node devart-ui/tools/compare.mjs --only <path>` — every theme × desktop/phone × every
   original topbar state: pixel diff, missing / extra / changed text, JS errors. Report in
   `working/devart-compare/<stamp>/report.html`. Expect 0 missing, 0 extra, 0 JS errors.
3. `node devart-ui/tools/measure.mjs <specs.json>` — the same element on both pages, computed
   styles with token names; use it to prove every remaining difference is DevartUI's own.
4. `node devart-ui/tools/interact.mjs --only <path>` — **interactive states**, with real pointer
   and keyboard events: a hover sweep over every interactive element (style change + any
   tooltip / popover that appears), the Tab focus order with each stop's focus ring, and the
   scripted scenarios in `tools/scenarios/<page path>.json` (open a menu, type a password,
   tick a box … then capture both sides). Every page ships its scenarios file covering every
   overlay and typed state it has. Report in `working/devart-interact/<stamp>/report.html`.
5. `node devart-ui/tools/bulk.mjs` — **bulk actions**, on a page or kit component with a
   selection bar (it finds them itself and serves the repo on its own): ticks rows and checks the
   bar against the rows' ⋮ — nothing that works one item at a time (Add to Chat, View, Rename …),
   the rows' own names, nothing enabled that a ticked row cannot do, and lists of the same thing
   (files, workspaces …) agreeing on what is bulk. `--verbose` prints what each list offers.
6. In the browser: anything the scripts cannot reach (drag, timing), against the original.

## Kit → DevartUI

| Insightis kit (`kit-theme.css`) | Devart UI |
|---|---|
| `.btn` · `.iconbtn` · `.link` | `Button` · `IconButton` · `LinkButton` |
| `.badge` · `.banner` · `.alert` · `.toast` | `Badge` · `Banner` · `Alert` · `ToastMessage` / `Toaster` |
| `.card` · `.promo-card` · `.ds-card` | `Card` · `PromoCard` · `IconCard` |
| `.field` / `.input` · `.igrp` · `.ta` · password | `Input` · `InputGroup` · `TextArea` · `PasswordInput` |
| `.cbx` · `.radio` · `.swt` | `Checkbox` · `RadioGroup` + `RadioButton` · `Switch` |
| `.segctrl` · `.tabs` · filter `.chip` | `SegmentedControl` · `Tabs` · `FilterChips` |
| `.menu` / `.mi` · `.pop` · `[data-tip]` | `DropdownMenu` · `Popover` · `Tooltip` |
| `.modal` · `.sheet` | `Modal` · `Sheet` |
| `.tbl` · row actions · pagination | `Table` + `TableActionsCell` · `Pagination` |
| progress · spinner · skeleton · empty state | `ProgressBar` / `CircularProgress` · `Spinner` · `Skeleton` · `StatusView` |
| accordion · collapsible · stepper · step slider | `Accordion` · `Collapsible` · `Stepper` · `StepSlider` |
| upload tray · file · metarow · counter · avatar | `ActivityTray` · `File` · `MetaRow` · `Counter` · `Avatar` |
| datepicker · autocomplete · scroll fade · resizable | `SingleDatePicker` / `DateRangePicker` · `Autocomplete` · `ScrollShadow` · `ResizablePanelGroup` |
| app sidebar shell | `SidebarProvider` / `Sidebar` / `SidebarInset` (wrapped by `IK.AppShell`) |
| page title row `.cl-page` + `.cl-page-head` | `ListPageLayout` + `PageHeader` (wrapped by `IK.ListPage`) |
| code run `.cp-code` · tool-call arguments / output | `CodeBlock` (`header`, `lineNumbers`, `maxHeight`, `wrap`, `variant="error"`) + `codeSyntaxVariants` |
| chat row `.chat-row` · its ⋮ · pin · inline rename | `SelectableListCard` `layout="row"` · `RowMenuButton` · `PinToggle` · `InlineRename` |
| sidebar nav row · Pinned / Recent · chat row · user row · balance row · burger | `SidebarNavItem` · `SidebarSection` · `SidebarChatItem` · `SidebarUser` · `SidebarStat` · `SidebarMobileTrigger` |
| account menu: Resources ↗ · theme row | `DropdownMenuItem` `isExternal` · `DropdownMenuSegmentedItem` |

Component APIs: no `.d.ts` ships with the bundle — read the source, it is unminified:
`grep -n "var Button = \|function Button(" ds-bundle/_ds_bundle.js`, or list exports with
`for (const k in DevartUI) console.log(k)` in a page's console (`Object.keys` misses them while
`ds-bridge` overlays a fixed component — then only the fixed ones are own keys).

## Progress

| Page | Status | Custom kit components it brought | Notes |
|---|---|---|---|
| concept/auth/* (14) | Rebuilt · verified | AuthLayout, AuthCard, AuthStatus, AuthIllustration, AuthField, AuthResendButton, AuthGoogleButton, AuthTerms (+ review kit: AuthReviewNav, AuthScreenSwitch) | always dark and 804/856px tall like the original; Screen `<select>` → DropdownMenu (A10); 0.2–4% pixel diff, all group A |

| concept/tokens-popover-review | Rebuilt · verified | BalancePopover, Meter, Coin | keeps the original's own Light/Dark button (no ReviewBar), opens light, not stored |
| concept/coin-review | Rebuilt · verified | Coin (8 SVGs in `Coin/assets/`) | reproduces the original as it renders (no kit-theme.css): 0% pixel diff |
| app shell (for 9 pages) | Kit ready | AppShell, AppSidebar, SidebarChats, AccountMenu, PlanFeatures, Locked, PlanLock, UpgradePopover, UpgradeModal, ConnectorMark | API in each file's header; `AppShell` is a direct child of `#root` after the ReviewBar; `IK.chatsWith()` for per-page chat lists |

| approved/data-sources_connections-landing | Rebuilt · verified | ListPage (shared), ConnectDialog (shared), DsCatalog, DsLastCheck, DsConnections, DsConnectionDialogs, ConnectionDetails (on DetailsPanel, shared) | logos via ConnectorMark (original logos where DevartUI has none); Connection details is the one panel since 2026-10-22 (the old DsConnectionPanel is gone) |
| approved/data-sources_files-landing | Rebuilt · verified | DsDropZone, DsFileMark, DsFilesTable, FileDetails (on DetailsPanel; the preview parts from DsFilePreview), DsFileDialogs, DsStorageMark, LoadMore, ChatRow, SortableList | File details is the one panel since 2026-10-22 (the old DsFilePreview split panel is gone) |
| approved/user_profile-modal | Rebuilt · verified | AcctModal, AcctSettings, AcctBalance, AcctPlans | AcctModal is an in-page panel, not `D.Modal` (the original sits over the main column only); the three plan dialogs are SHOWN (the original hides them by a bug) |
| concept/balance-versions-v2-v3 | Rebuilt · verified | (Acct* retired variants) | |
| approved/chat-landing | Rebuilt · verified | Composer, ChatPrompt, ChatHero | |
| approved/chat_page-landing | Rebuilt · verified | ChatHeader, ChatThread, ChatToolCalls | `AppShell classic` (older sidebar copy) |
| approved/metrics-landing | Rebuilt · verified | MxProviderCard, MxMetricsTable, MetricDetails + ConnectionDetails over it (on DetailsPanel), MxMetricDialog (+ shared ListPage, ConnectDialog) · MxMetricList, FavoriteToggle (concept) | review switch List: Table · Rows — Rows is a concept (Card rows + Favorites), browser-checked only; Metric details is the one panel since 2026-10-22 (the old MxMetricSheet is gone); rules: `pages/approved/metrics-landing.rules.md` |
| concept/chats-landing | Rebuilt · verified | ChatLibrary (+ ChatRow extended) | the original's row-menu items ignore a mouse click (a bug) — they work here |
| concept/chat_page-charts-landing | Rebuilt · verified | AskUserPanel, ChatChart, ChatFilePreview, ChatCodeRun (in ChatToolCalls) | review switches: Popover state, AskUserPanel; `?pop=` / `?ask=` deep links |
| concept/onboarding | Built · browser-checked (no legacy original) | OnbSetup, OnbSourcePicker, OnbTour, Onboarding (store + data) · design DevartUI (§117–§123, committed and published 2026-10-19; in the vendored bundle; on the developers' 1.4.0 API since 2026-10-29, §154): StepProgress (`label`, `labelPosition="top"`), ChoiceGroup/ChoiceCard, Spotlight, GuideCard (was Coachmark), AnnotationGroup/Annotation, Tour, CardFooter `sticky` | steps 1–3 here; steps 4–5 overlay approved/metrics-landing + chat-landing (`?onb=`); AskUserPanel now on D.StepProgress + D.ChoiceCard; rules: `pages/concept/onboarding.rules.md` |
| concept/chat_page-queue | Rebuilt · verified | QueueBand, QueueItem, ThinkingIndicator | the 16-state picker + Reset in the ReviewBar; `?state=` deep link; drag reorder checked by hand (the scripts cannot drag) |
| concept/assistant-consent + approved/user_profile-modal `?section=authorized-apps` | Built · browser-checked (no legacy original) | AppScopes (shared: `badges` in Settings, `rows` on consent), AuthConsentPair (on DevartUI CardIcon), AcctApps (+ AcctModal `apps`, AccountMenu row, AuthCard `above` / `reserve`, WsIntro parts, ConnectorMark Claude + ChatGPT logos, PlanFeatures `assistants`) · review kit: AppsReview (Screen switch) · дизайн DevartUI §165 (a disabled secondary fades; in the bundle since 2026-10-29) | AIINS-1778: the Identity consent screen and Settings → Authorized apps, built from existing parts and matched to the sign-in flow (spacing, status screens, one primary CTA); review switches Screen + State on consent, Screen + State + Revoke on the section (Plan = the shared switch); rules: `pages/concept/assistant-consent.rules.md` |
| approved/workspaces + workspace-emails | Approved 2026-10-22 · browser-checked (no legacy original) | Workspaces (store, WsNotice, WsSharedBy, WsOwnerMark, WsNames, wsToast, useWsPanelActions, useWsRemoveConfirm …), WsList, WsOverview, WsMembers, WsConnections, WsMetrics, WsFiles, WsDialogs (+ WsDeleteConfirm / WsLeaveConfirm), WsEmail, LoadMore, StatusMark, ConnectionDetails / MetricDetails / FileDetails on DetailsPanel (+ DsConnections / DsFilesTable (DsOriginBadge) / DsFileMark / MxMetricsTable / MxMetricDialog / DsConnectionDialogs / Composer / ChatHero / AcctSettings / AppSidebar / ListPage / PlanFeatures extended) · DevartUI SearchInput, FilterMenu, AlertStack, ConfirmationDialog (in the bundle since 2026-10-29; until then via `ds-bridge/`), ChoiceCard, StatusView | shared workspaces, phase 1; overlays approved Data Sources, Files, Metrics, Chat, Account — on by default, `?ws=0` turns it off (= as approved); review kit: WsReview (`RK.workspaceControls`); rules: `pages/approved/workspace.rules.md` |

| concept/error-pages | Built · browser-checked (no legacy original) | ErrorPage (`IK.ErrorPage` — the root stub in its five kinds, on DevartUI `StatusView` `kind`; `IK.NotFoundPage` — the in-app 404) | the three stubs the product already ships, read off `insightis-frontend` (`shared/containers/RootErrorPage/` + its `error-configs.ts` / `classify-error.ts`, `NotFoundPage/`, `RouteErrorBoundary.tsx`; copy carried on from `public/locales/en/common.json` `error_page.*`): the root card (not_found · auth · server · network · unknown), the in-app 404 inside the shell, and the route error, which is DevartUI `StatusView` itself and needs no kit component. Review switches Error (404 · 403 · 500 · Offline · Unknown) · Surface (Full page · In app) — two axes, not the three "screens" the first draft mixed them into; `?error=` / `?surface=` deep links. **The glyph carries the meaning, and the code is spent rather than displayed** (locked 2026-12-14 / 15, after a numeral-as-hero, a 12px code line and a parenthetical title were each tried and dropped): every kind keeps its illustration — «не треба цифру ставити в основу, не всі знають цифри» — and the number is printed only where someone would say it out loud, to support about a failure on our side («для чого код зазначати в дужках до тайтлу»), so `server` and `unknown` end with "If you contact support, quote error 500" and 404 / 403 show no code at all. Buttons are Title Case and headings Sentence case per rule 6, which the product's own strings are not; its "Go to home" also loses the stray "to". `auth` takes shield-alert where the product draws the sign-in arrow: the glyph says what happened, the arrow is already on the button. **Illustrations and copy, after the competitors were looked at** (user, 2026-12-15, «ілюстрації + копірайт»): the product's 56px tinted chip gives way to the 104px halo — `IK.AuthIllustration`, the auth flow's own artwork, with `search-x` / `server-crash` / `wifi-off` added to its glyph set, because the halo is the product's one illustration language (Metabase, Hex and ThoughtSpot all draw their failure, none of them puts an icon in a disc). Its accent is info where nothing is broken (404, offline) and error where something failed or was refused. The copy stays **neutral and formal, never playful** — «не ігрівим… але більш формальним», which is why Hex's pun and Metabase's «We're a little lost…» are not followed — and was rewritten only where it now says what can be done: 403 names the remedy, 500 says the failure is recorded. **The big numeral stays on the in-app 404 and only there** — that screen has the app alive around it, the full-page stub has nothing else on it. **The three surfaces are one design** (locked 2026-12-15): no card on either full-window stub — both are composed like the in-app 404, centred on the page surface; one button everywhere (DevartUI default, 36px / 6px, the route error's pill brought into line through StatusView's own `retryButton` prop); one glyph per kind at two sizes (104px full window, 64px for a block inside a page, via StatusView's `icon` + `withIconHalo: false`). Before this they were three looks — card vs none, 32/6 vs 36/6 vs a pill, and StatusView's own glyph where the kind draws triangle-alert. Rules: `pages/concept/error-pages.rules.md` |

**On дизайн DevartUI since 2026-12-15** — `IK.ErrorPage` draws `D.StatusView` (`kind` · `surface="page"` ·
`size="xl"`, §229) with its `GlyphIllustration` (§230); the kit keeps the product's words, the code in the
support sentence and the buttons. The `textStyle="display"` defect found building them (the 404 at 14px,
2026-12-14) is fixed upstream (§231), and `ErrorPage.css` no longer restates the rung.

**Loading states (2026-12-10)** — every page that has one in the product now has one here, built
from DevartUI `Skeleton` and read off `insightis-frontend` (`frontend/apps/web/src/features/…`):
`IK.MxMetricsSkeleton` + `IK.MxProviderCardSkeleton` (Metrics, Approved — filled and empty),
`IK.ChatLibrarySkeleton` + `IK.ChatRowSkeleton` (Chats library), `IK.ChatThreadSkeleton` and
`IK.ComposerFileChipSkeleton` (Chat), `IK.AcctBalanceSkeleton`, `IK.AcctCreditPackSkeleton`
(`IK.AcctBuyCredits { loading }`) and `IK.AcctPlanCardSkeleton` (Account window), beside the
`IK.DsConnectionsSkeleton` / `IK.DsFilesSkeleton` / `IK.DsCatalogSkeleton` Data Sources already had.
Each page switches to it on ReviewBar **Page state → Skeleton** (`?load=skeleton`); the Files
skeleton's bar over the list is now DevartUI's own `ListSelectionBar isPending`, so it measures
37px like the loaded one. Each skeleton is built on the real component's own box (the Card row,
the bubble, the table card, the plan card), so the loading page measures like the loaded one.

**A nav row the build has not got to yet (2026-12-10)** — the redesign has no workspaces behind it,
but the place stays in the sidebar: `IK.NAV_PENDING` (the ReviewBar sets it, as it does
`IK.NAV_LABELS`) names the row and the line it says on hover — "Workspaces are not redesigned yet
— to be worked out later". The row is a span, not a link: it takes no click, never paints active,
keeps its 32px (28px on the rail), and is a Tab stop so the tooltip is there for the keyboard too.
A page can pass its own `navPending`, or `null` for a sidebar that waits on nothing.

"Verified" = `compare.mjs` + `interact.mjs` (every theme, viewport, review state and scenario):
0 product text missing or extra, 0 JS errors, every remaining difference DevartUI's own (group A
in `working/devart-compare/DIFFERENCES.md`) or review chrome. Last full pass: 2026-10-15.

Bundle refresh 2026-10-29: дизайн DevartUI at c9feeed — the developers' 1.3.0–1.4.0 base (its
DESIGN-SYSTEM-CHANGES §154); rebuilt the same evening from the repo's working copy, which adds §165 (a
disabled `secondary` / `destructiveSecondary` fades) and Tooltip `sideOffset` 8 → 4 (§13); the vendored copy is
the 19:07 build LinkAI took too, which also has RadioButton's checked ring (ChoiceCard's radio mark on the
onboarding Role step) and Tree's last-row rule — all not yet committed there (user, 2026-10-29). The kit
moved with it: StepProgress `label` / `labelPosition="top"` / steps `{ title, done }`, ChoiceGroup
`columns={2}` → `className="sm:grid-cols-2 sm:gap-3"`, PageHeader `leading` / `badge` → `titleLeft` /
`titleRight`, Button `destructiveOutline` → `destructiveSecondary`. Button now paints `aria-disabled` as
disabled, so the chat page's idle Send keeps its fill without it. Checked page by page, old bundle against
new (light / dark × desktop / phone): no JS errors; what differs is DevartUI's own — FilterMenu's label
drawn in three spans (sub-pixel), and on dark a pinned chat's pin (PinToggle, IconButton
`primaryTertiary`) is Brand/Primary as the repo has it: the retired ds-bridge rule had also repainted
IconButton, while the repo's fix is Button's only.

Bundle refresh 2026-11-12: дизайн DevartUI's 10:45 build of its working copy — committed there at
11:30 as 1d00a57; its later bb06c4b (Button / IconButton on the package's code) is not in it — with the
button rules §179–§183. Button `destructiveSecondary` is `destructiveOutline` again, the developers' name, and
the kit moved with it. Every unfilled button switches off one way: label `--ink-body`, the whole control
faded, no hover (§181). Hover / press washes are one per family: neutral 8% / 12%; red 8% / 12% on light
and 12% / 15% on dark (§180). An `xs` Button takes IconButton xs's radius (§182). With `fullWidth` the
icon stays beside the label (§183). IconButton `primaryTertiary` is Ink/Highlight on dark like Button's,
so the pinned chat's pin above is no longer Brand/Primary. The bundle also ships the four ds-bridge fixes —
dark `--ink-inactive` Grey-400 (§174), ModalBody / SheetBody scrolling in the padding (§176 / §178), the
tooltip above a dialog (§177) — so `ds-bridge/` is gone and `tools/check.mjs` is clean. Checked with the
bridges and without, every page light / dark × desktop / phone × every review switch and every interact
scenario: the same text, no JS errors, the same pixels but for anti-aliasing (1/255); what differed on one
run differed between two loads of the same page as well (timing).

Gotcha: `D.LinkButton` forces every `svg` inside it to 16px — a logo link is a plain `<a>`.
