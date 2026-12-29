/* ds-bridge (TEMPORARY) — parts of дизайн DevartUI (../Design system/devart.ui.react) that the vendored
   ds-bundle/ does not ship yet, with the SAME API on window.DevartUI, so the kit and the pages call D.<Name>
   as they will once the bundle is re-vendored. Loaded first by the insightis-kit loader
   (tools/build-index.mjs), ahead of the product kit.

   Re-vendored 2026-12-16 from master 1e28a55, which landed the parked kit promotion. Eleven bridges
   retired with it: TableRowName, Sparkline + sparklinePath, DeltaBadge + deltaDirection + percentChange,
   LineChart, TableGroupTitle (the bundle ships them), and the three prop shims flush, titleBadge and
   bleed — the bundle's Button, PageHeader and Alert now take those props, so their D.<name>(props)
   wrappers are gone from the call sites.

   2026-12-29 — the last three went too, and NONE is left here:
   - filterMenu — the library's own FilterMenu takes `searchable` and `multiple` and draws the
     "N selected · Clear" row itself; the call sites are h(D.FilterMenu, {…}) again.
   - splitPane — the library's SplitPane has `ruled`; `pin: "both"`, this product's own, had no caller
     left, so it went with the bridge rather than waiting for one.
   - usePinnedHeader — the library takes `pinnedHeader`, so the hook had been returning its props
     untouched since the re-vendor: the header has been the library's own all along, and the two product
     decisions in ds-bridge.css (condensed a 10px band from lg against the library's 6px, and stepping
     instead of gliding) HAVE NOT APPLIED since 2026-12-16. They were asked for here and were never put
     to the library — raise them there if they are still wanted; keeping dead CSS would not bring them back.

   ds-bridge.css still carries three CSS fixes (Checkbox 'sm', the tooltip's text-wrap, the skeleton's
   pulse), so this folder stays.

   Each bridge was guarded — bridge('<Name>', …) only fills a gap: once the bundle ships the part, the
   bridge is skipped and tools/check.mjs warns it is dead weight. A new one goes in the same way. */
(function () {
  'use strict';
  /* No JS bridge is left: every part this file stood in for now ships in the vendored bundle. The file
     stays because the kit loader lists it and ds-bridge.css still carries three CSS fixes; the next one
     that is needed goes here, guarded the same way. */
})();
