# Datasets + Metrics — what moves where

Review of 2026-12-15. Read-only; nothing was changed. Scope: `approved/metrics-landing.html` (Redesign),
`approved/data-sources_connections-landing.html` (Datasets), `approved/data-sources_files-landing.html`,
`concept/load-tray-states.html` and the kit parts they use. дизайн DevartUI read from its repo (`master` 8f1eee0 and
branches), not only from the vendored `ds-bundle/`. LinkAI read from `LinkAI/linkai-kit` + `_shared`.

## Summary

1. **Two things go up to дизайн DevartUI now:** the indeterminate ProgressBar (branch `claude/progress-indeterminate` is ready,
   retires `MovingBar`) and a **fix to the ⋮ reveal** in `RowMenuButton` + `TableActionsCell` (it stays visible after a click —
   a DevartUI bug, not a page one).
2. **One more is a fair DevartUI candidate:** docking `ActivityTray` in a corner — LinkAI and Insightis both hand-position it.
3. **GlowEdge, the changing status words and DetailsPanel tabs stay in the Insightis kit** — LinkAI has none of them, so by the
   rule they do not go up. They do need tidying inside the kit.
4. **Three duplicates in the kit:** status words built twice (`.ik-mla-steps` vs `IK.LoadWords`) plus a third text sheen in
   `ThinkingIndicator`; a hand-built stat strip next to DevartUI `StatTile`; a badge turned into a button.
5. **Pages are clean** — their `<style>` blocks hold layout only, and there are no inline components. The work is all in the
   kit and the library.

**Recommended order:** ① merge `progress-indeterminate`, re-vendor, delete `MovingBar` → ② the ⋮ reveal fix in дизайн DevartUI
(the same re-vendor) → ③ kit tidy: one `IK.LoadWords`, `StatTile` for the stats, the Verify control (S each) → ④ GlowEdge CSS
collapse (after the main session finishes with it) → ⑤ split `DsLoadTray.js` → ⑥ ActivityTray dock in DevartUI (needs a
LinkAI + Insightis API agreed) → ⑦ once the Metrics "Version" is decided, retire the losing list components.

## 1 · To дизайн DevartUI

| Piece | Now | Target | Why | Effort | Retires |
|---|---|---|---|---|---|
| **Indeterminate progress** (`MovingBar`) | kit, private fn in `DsLoadTray/DsLoadTray.js:66` + `.ik-dlt-bar-fill` / `@keyframes ik-dlt-run` in `DsLoadTray.css` | **DevartUI** — confirmed | DevartUI `ProgressBar` has no state for "end not known". Any product needs this (it is a Radix/ARIA state). Branch `claude/progress-indeterminate` (85009f5) adds `ProgressBar indeterminate` and makes `ActivityTrayItem hasProgress` with no `progress` indeterminate. It includes tests, stories and a changeset. It is **not merged or pushed, and is 2 commits behind master** (8f1eee0), so it needs a rebase first. | S | `MovingBar`; `.ik-dlt-bar-fill` + its keyframes and reduced-motion line; the `description: moving` trick at `DsLoadTray.js:117` becomes `hasProgress: true` with no `progress` |
| **⋮ stays visible after a click** | DevartUI `RowMenuButton` (`reveal`) and `TableActionsCell` (`reveal`) | **DevartUI fix** — confirmed from source | Both reveal on `group-focus-within/row`. When the menu closes, focus goes back to the trigger, so the row keeps focus-within and the ⋮ stays up with no pointer over it. That is the same fault the kit already fixed by hand in `IK.FavoriteToggle` (`FavoriteToggle.js:25`: "no group-focus-within: a click leaves the focus in the row"). Fix: reveal on **keyboard** focus only — `group-has-[:focus-visible]/row:opacity-100` in place of `group-focus-within/row:…` in both, keeping `aria-expanded:opacity-100`. It needs a regression test (the class list) and a check in Storybook. | S | Nothing to delete in Insightis — every ⋮ is fixed at once (`MxRedesign.js:515`, `MxMetricList.js:161`, `DatasetDetails.js:94`, Files, Connections, WsList). `FavoriteToggle`'s own `REVEAL` string could then follow the same recipe. |
| **ActivityTray docked in a corner** | Insightis: `.ik-dlt-dock` (fixed, 20px in, 26rem, full width on a phone), `DsLoadTray.css:3`. LinkAI: `ConfigurationTray.jsx:82` (absolute, `right-6 bottom-6`, z-40) | **DevartUI** — candidate | Both products hand-position the same plate in the bottom-right corner, with different offsets and different phone behaviour. LinkAI has it and Insightis needs it, so it meets the rule. Proposed API: `ActivityTray placement="inline" \| "corner"` (default `inline`), with `corner` = `fixed end-5 bottom-5 z-40 w-[min(26rem,100%-2.5rem)]`, and full width minus `1rem` below `sm`. LinkAI's "absolute inside the content area" also needs a `contained` option (`absolute` instead of `fixed`). **Agree the API with LinkAI's need first.** | M | `.ik-dlt-dock` and its media query; the `docked` prop of `IK.DsLoadTray`; LinkAI's wrapper div |

### Checked and NOT for дизайн DevartUI

| Piece | Verdict | Why |
|---|---|---|
| **Changing status words** (`IK.LoadWords`, `.ik-mla-steps`) | stays in the kit | LinkAI has no rotating status line or text sheen (`grep shimmer\|sheen` in `linkai-kit` finds nothing). It is product copy (`IK.DLT_STEPS`). Revisit if LinkAI ever shows a long-running step. |
| **GlowEdge** | stays in the kit | It is the Insightis brand moment ("AI is working on this card") with 3 kit consumers: `MxLoadAnim` (Add moment), `MxChatFix`, `MxVerifyStep`. LinkAI has nothing like it. DevartUI `Spotlight` is a different thing (a scrim with a cut-out for tours), not a duplicate. |
| **DetailsPanel `tabs`** | stays in the kit | It is a plain composition of DevartUI `Tabs` / `TabsList` / `TabsTrigger count` (`DetailsPanel.js:183-193`), with no repaint. LinkAI's `SidePanel` (a card of tabs beside the page, itself marked `ds-candidate`) is a different shape (inline card, not a Sheet). Not a duplicate. |
| **Details Sheet width** (`.ik-dp-sheet.ik-dp-sheet { width: 26.25rem }`) | stays | It overrides `Sheet`'s `sm:max-w-sm` with a doubled class. LinkAI does not use `Sheet`, so there is no second product. Note it as a `Sheet size` candidate if LinkAI adds a side sheet. |
| **ActivityTrayItem: words at the end of the title** (`DsLoadTray.js:114` passes a flex span as `title`) | stays, `ds-candidate` comment | It uses the `title` slot, so nothing is repainted. A `titleEnd` slot would be cleaner (the doc already notes that `rightSlot` cuts the bar short), but only Insightis needs it. |
| Sparkline / DeltaBadge / LineChart | already on their way up | They are bridged in `ds-bridge.js:188+` as "§215–§217". Their source sits in the worktree `devart.ui.react-linkai-promote` and is **not committed on any branch** (`git ls-tree feat/linkai-promote` does not list them). This is outside this review, but they are a risk: the bridge has no committed source behind it. |

## 2 · Inside the Insightis kit

| Piece | Now | Target | Why | Effort | Retires |
|---|---|---|---|---|---|
| **Status words, twice** — `IK.LoadWords` + `.ik-dlt-steps` (`DsLoadTray`) vs `.ik-mla-steps` (`MxLoadAnim.js:230`, CSS 104-116) | kit, 2 copies with different timings (2.4s vs 1.8s per phrase; the Add moment also has a one-shot run over `--add-ms`) | **duplicate → keep `IK.LoadWords`** in its own folder `LoadWords/` (one folder per component, with a story), with props `words`, `step` (ms), `once` (the Add moment) | It is the same job. Also, `.ik-dlt-steps` uses `@keyframes ik-mla-shimmer`, which is **defined in `MxLoadAnim.css`**. The tray's sheen silently depends on a concept component that is meant to collapse once a variant is picked. | S | `.ik-mla-steps` rules and `ik-mla-step` keyframes; the cross-file keyframe dependency |
| **Text sheen, a third time** — `ThinkingIndicator` (`.ik-thinking-t`, `ik-thinking-sweep`) | kit | **merge** the sheen into `LoadWords`' CSS (one `.ik-sheen` + one keyframe), and use it in both | It is the same "highlight sweeping the text" with the same reduced-motion fallback, written three times. | S | `ik-thinking-sweep`, `ik-mla-shimmer` |
| **`DsLoadTray.js` holds 4 things** — the tray (`IK.DsLoadTray`), the words (`IK.LoadWords`), the app store + ticker (`IK.loads`, `tick`, `IK.loadsRows`), the app tray (`IK.LoadsTray`) | kit, one file (254 lines) | **split**: `LoadWords/` (above); `IK.loads` + ticker → `core/loads.js` (app state, as `useShared`); `LoadsTray/` (the app tray that `AppShell` draws) | Kit contract 1: one folder per component, with shared model in `core/`. Today `IK.LoadsTray` has no story of its own, and the store is found by reading the tray. | M | — (a move only). Also delete the **stale header line** `DsLoadTray.js:32-33` ("The Files page still draws its own tray inline") — Files now uses `IK.loads.addFiles` + `IK.LoadsTray`. |
| **GlowEdge CSS** | kit (`GlowEdge.css`, 94 lines) | **stays — collapse** | It is three passes stacked: the turning conic + `ik-ge-turn` are cancelled by `animation: none`, the halo `box-shadow` is defined 3×, and the pulse goes `ik-ge-pulse` → `pulse2` → `flicker`, with `inset` / `padding` re-set at the end. Rewrite it to the final rules only. **The main session is editing it now — do this after.** | S | ~40 lines of dead rules |
| **Stat strip** `.ik-mxr-stats` / `.ik-mxr-stat` (Start · Now · Lowest · Highest) | kit CSS hand-built (`MxRedesign.css`, used at `MxRedesign.js:331-373`) | **duplicate → DevartUI `StatTile size="sm"`** in a grid, as `MxMetricEditor` and `WsOverview` already do | It rebuilds a DevartUI part (borders, padding, label/value) by hand. The "inset, heading a chart card, hairlines between" look is the only gap. If the joined strip is wanted, that is a `StatTile` group capability, and it only goes to DevartUI once LinkAI needs it too. | S | `.ik-mxr-stats`, `.ik-mxr-stat`, `.is-inset` + phone rules |
| **Verify badge as a button** `IK.MxVerifyBadge` (`MxRedesign.js:173`, `.ik-mxr-verbtn`) | kit: `<button>` around a DevartUI `Badge`, with its hover repainted; `IK.Tip` around the badges | **kit fix** | DevartUI's own `Badge` contract says "a STATUS, never a control" and ships a `tooltip` prop for exactly this. Keep the status as a Badge with `tooltip`, and make the action a real control (e.g. `Button variant="secondary" size="xs"` "Verify", or a `LinkButton`). | S | `.ik-mxr-verbtn`; `IK.Tip` around the badges |
| **`MxLoadAnim`** (Load animation Off · Rows · Line · Dataset; Add animation glow tones) | kit, a concept with review stores (`IK.mxLoadAnim`, `IK.mxAddAnim`, localStorage) | **stays — collapse after the pick** | The variants are the concept. Once one is chosen, delete the others and their CSS (most of 153 lines). The stores are app state the review bar flips, which is allowed by kit-build rule 3. | M (later) | the unchosen variants |
| **Metrics lists, two generations** — `MxMetricsTable` + `MxMetricList` (Approved) vs `MxRedesign`'s `MyGroup` table (Redesign) | kit | **stays until the Version is decided** | `metrics-landing` keeps both behind `RK.useVersion`. Note that `MxMetricsTable` / `MxMetricList` are also read by `Workspaces`, `WsMetrics` and `DsDatasets`, so they do not simply retire with the page's Approved build. | L (later) | the losing generation, after its other consumers move |
| `Datasets` (data), `DsDatasets`, `DatasetDetails`, `DsFilesTable`, `MxChatFix`, `AppShell` | kit | **stay** | They are product-only, built from DevartUI (Table, nested TableRow, Badge, ProgressBar, RowMenuButton, Alert, Tabs). `AppShell` draws the one `IK.LoadsTray`. Nothing else in them is hand-built. `DsDatasetName`'s ProgressBar shows a known percentage, so it is not a `MovingBar` case. | — | — |
| Page `<style>` blocks (Metrics 19 lines, Connections 11, Files 10, load-tray-states none) | page | **stay** | They hold layout only (grids, gaps, the slide-open section, the split). There are no components inline. `load-tray-states.html`'s `Tile` is review chrome for a states page, which is fine. | — | — |

## Could not verify

- **The ⋮ fault was not reproduced in a browser.** It is read from source: the classes in `RowMenuButton/index.tsx` and
  `TableActionsCell.tsx`, plus focus going back to the trigger. The kit's own `FavoriteToggle` fix of the same fault is the evidence.
  Before landing: click ⋮ → pick an item → move the pointer away → the ⋮ should fade.
- The `group-has-[:focus-visible]` variant needs a check that it compiles in дизайн DevartUI's Tailwind setup.
- The ActivityTray dock API was not discussed with LinkAI. The offsets (20px vs 24px) and `fixed` vs `absolute` differ today.
- `check.mjs` is clean, so raw palette tokens in `GlowEdge.css` (`--blue-400`, `--violet-400`, `--white`) are evidently allowed.
  I did not check whether they carry an `ik-allow-raw` marker.

---

## Done — 2026-12-15

**дизайн DevartUI** — branch `claude/tray-reveal-progress`, merged into local `master` (fast-forward, **8222b05**; not pushed).
- `ProgressBar indeterminate` + `ActivityTrayItem hasProgress` with no `progress` — `claude/progress-indeterminate` merged on top of
  the current master (5c0afcb, upstream 2.0.0). Checked in Insightis: a third of the track runs along it, 1.6s, eased, 3.2s
  under reduced motion (§226).
- `RowMenuButton` / `TableActionsCell` reveal on `group-focus-visible/row` + `group-has-[:focus-visible]/row` instead of
  `group-focus-within/row`, plus a regression test (§227). Checked on Metrics › My metrics: after a pointer click the focus stays
  on ⋮, it is not `:focus-visible`, and ⋮ fades (opacity 0). With Escape (keyboard) it stays, as it should.
- `ActivityTray placement` (`bottom-end` default · `bottom-start` · `top-end` · `top-start` · `inline`) + `strategy`
  (`fixed` default · `absolute`), 20px in, `z-40`, and 16px in across the width below `sm`. Includes tests, a Placement story,
  the `.md` and changesets (§228). Checked: 20/20px and 416px on desktop, 16/16px on a 375px phone.
- Gates: all vitest runs (806 + the new ones) pass, plus tsc, biome, story coverage and check-bundle-css.

**Insightis** (nothing committed):
- `ds-bundle/` re-vendored from 8222b05 (`_ds_bundle.js/.css`, `tokens/`). The previous copy is in
  `_archive/ds-bundle-before-2026-12-15/`.
- **One status line:** `IK.LoadWords` in its own folder (`LoadWords/`, with a story), used by the tray and by the Add Metric
  moment. `.ik-mla-steps` and `.ik-dlt-steps` are gone, and `IK.DLT_STEPS` is now `IK.LOAD_STEPS`.
- **One sheen:** `.ik-sheen` in `core/ik-core.css`, used by LoadWords and `ThinkingIndicator`. `ThinkingIndicator` looks the
  same, because its values are the sheen's defaults.
- **`DsLoadTray.js` split:** the tray (`DsLoadTray`), the words (`LoadWords/`), and the app list with its ticker + `IK.LoadsTray`
  (`LoadsTray/`, with a story).
- **Removed:** `MovingBar`, `.ik-dlt-dock`, `DsLoadTray.css` (archived in `_archive/dsloadtray-split-2026-12-15/`), and the
  `docked` prop (now `placement` / `strategy`).
- **Stats:** `.ik-mxr-stats` is replaced by DevartUI `StatTile` sm (4 in a row, 2×2 on a phone). They now stand above the chart
  card, no longer inset into it. The delta sits beside the value; in a very narrow tile (an 800px pane) the badge truncates.
- **Verify:** a DevartUI `Button` (secondary xs, "Verify") instead of a `<button>` around a Badge. "Verified" uses the Badge's own
  `tooltip`. `.ik-mxr-verbtn` is gone.
- **`GlowEdge.css`:** collapsed to the final rules (94 → 64 lines, the same look, measured: rim = the card's border, halo
  `ik-ge-flicker`).
- `node devart-ui/tools/check.mjs` clean, and the console is clean on Metrics, Datasets, Files, Loads tray and the storybook.

**Left:**
- **LinkAI** is not re-vendored. When it is, `ConfigurationTray` either drops its wrapper and passes
  `placement="bottom-end" strategy="absolute"`, or keeps the wrapper with `placement="inline"`. Its Effective-access
  `SearchInput results` also breaks then (upstream 2.0.0).
- `master` is not pushed.
