/* ============================================================================================
   INSIGHTIS CUSTOM KIT — core
   Loaded after ds-bundle/_vendor/react.js and ds-bundle/_ds_bundle.js, before any component.

   window.InsightisKit (alias IK in page code) holds:
     h, Fragment, cx          — React.createElement, React.Fragment, class joiner
     Icon, defineIcons, ICONS — lucide 24×24 outlines, stored as inner SVG markup
     Logo                     — the Insightis wordmark / mark / text
     setTheme, useTheme       — `dark` class on <html>, the only theme switch DevartUI reads
     setPlan, usePlan         — the account's plan, Paid / Free (persists across pages)
     Providers, mount         — TooltipProvider (300 ms, no warm-up) + createRoot into #root

   Components live one per folder next to this one and register themselves on IK.<Name>.
   Review chrome (ReviewBar, the auth nav, URL-seeded review states) is NOT here: it lives in
   ../review-kit/ on window.ReviewKit, composes this kit, and this kit never refers to it.
   Component code references other components as IK.<Name> at RENDER time, never at load
   time, so script order between component files does not matter.
   ============================================================================================ */
(function () {
  'use strict';
  var R = window.React, RD = window.ReactDOM, D = window.DevartUI;
  if (!R || !D) throw new Error('ik-core.js: load react.js and _ds_bundle.js first');

  var IK = window.InsightisKit = window.InsightisKit || {};
  var h = IK.h = R.createElement;
  IK.Fragment = R.Fragment;

  /* IK.Toaster — the product's one toaster: DevartUI's, with the time a toast stays on screen. 4s (sonner's
     default) read as a flash — what a toast says is often the only record of what just happened
     (user, 2026-12-17: «тости зникають зараз дуже швидко, як мінімум вдвічі треба збільшити час») */
  IK.TOAST_MS = 8000;
  IK.Toaster = function Toaster(p) {
    var D = window.DevartUI;
    return h(D.Toaster, Object.assign({ duration: IK.TOAST_MS }, p));
  };

  /* IK.useCreateLabel(full, short) — a page's title-row create action as the room allows: its whole name, the
     short one, then the glyph alone, the name in its tooltip (user, 2026-12-17: «кнопка Create Workspace …
     потім просто Create з плюсом … потім лише іконка, як на link.ai»). One ladder for every page's create. */
  IK.useCreateLabel = function (full, short) {
    var D = window.DevartUI;
    /* 1100 down: the sidebar is open and the title row is tight, so the short name;
       640 down there is no sidebar and the row holds the title and this button alone — the whole name
       fits again, and the glyph on its own is kept for a screen too narrow even for that (user,
       2026-12-18: «кнопку Create Add Metric, якщо вона спокійно там поміщалась») */
    var narrow = D.useMaxWidth ? D.useMaxWidth(1100) : false;
    var phone = D.useMaxWidth ? D.useMaxWidth(640) : false;
    var tiny = D.useMaxWidth ? D.useMaxWidth(360) : false;
    /* on a phone the title is beside it: a name of up to 14 characters leaves it whole ("Create Dataset",
       "Add Metric"), a longer one would break it mid-word ("Workspac/es" under "Create Workspace"), so that
       one shortens */
    var fits = !phone || String(full).length <= 14;
    return { text: tiny ? null : (narrow && !phone) || !fits ? (short || full) : full, only: !!tiny, label: full };
  };

  /* cx('a', cond && 'b', ['c', null]) → "a b c" */
  IK.cx = function () {
    var out = [];
    (function walk(a) {
      for (var i = 0; i < a.length; i++) {
        var v = a[i];
        if (!v) continue;
        if (Array.isArray(v)) walk(v); else out.push(v);
      }
    })(arguments);
    return out.join(' ');
  };

  /* ── Icons ───────────────────────────────────────────────────────────────────────────────
     An entry is the INNER markup of a lucide <svg> (copy it verbatim from the original page),
     or { inner, viewBox, fill } for a filled / non-24 glyph. Components and pages add their
     own with IK.defineIcons({...}) in their own file — never edit another file's set.        */
  var ICONS = IK.ICONS = {
    /* menu-item dictionary — extracted verbatim from the kit's <symbol id="mi-*"> block */
    "add-chat": "<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/><path d=\"M12 7v6\"/><path d=\"M9 10h6\"/>",
    "rename": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>",
    "duplicate": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>",
    "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"15\"/>",
    "pin": "<path d=\"M12 17v5\"/><path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/>",
    "unpin": "<path d=\"M12 17v5\"/><path d=\"M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89\"/><path d=\"m2 2 20 20\"/><path d=\"M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11\"/>",
    "select": "<path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/><path d=\"M13 6h8\"/><path d=\"M13 12h8\"/><path d=\"M13 18h8\"/>",
    "deselect": "<path d=\"M11 12H3\"/><path d=\"M16 6H3\"/><path d=\"M11 18H3\"/><path d=\"m19 10 4 4\"/><path d=\"m19 14 4-4\"/>",
    "test-conn": "<path d=\"M3 12a9 9 0 1 0 9-9 9 9 0 0 0-6.36 2.64L3 8\"/><path d=\"M3 3v5h5\"/>",
    "delete": "<path d=\"M3 6h18\"/><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\"/><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/><line x1=\"10\" y1=\"11\" x2=\"10\" y2=\"17\"/><line x1=\"14\" y1=\"11\" x2=\"14\" y2=\"17\"/>",
    "disconnect": "<path d=\"m19 5 3-3\"/><path d=\"m2 22 3-3\"/><path d=\"M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z\"/><path d=\"M7.5 13.5 10 11\"/><path d=\"M10.5 16.5 13 14\"/><path d=\"M12 6l6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z\"/>",
    "lock": "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>",
    "unlock": "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 9.9-1\"/>",
    "view-only": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
    "model": "<path d=\"M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z\"/><path d=\"M14.5 2a2.5 2.5 0 0 0-2.5 2.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z\"/>",
    "connections": "<rect x=\"2\" y=\"2\" width=\"7\" height=\"7\" rx=\"1.2\"/><rect x=\"15\" y=\"15\" width=\"7\" height=\"7\" rx=\"1.2\"/><path d=\"M5.5 9v4a2 2 0 0 0 2 2h7\"/>",
    "metrics": "<path d=\"M21.21 15.89A10 10 0 1 1 8 2.83\"/><path d=\"M22 12A10 10 0 0 0 12 2v10z\"/>",
    "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>",
    "warning": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
    /* an Alert's glyph is its variant's (ds-bridge) — error and success beside info and warning */
    "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 8v4\"/><path d=\"M12 16h.01\"/>",
    "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
    /* common lucide glyphs */
    "x": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
    "plus": "<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>",
    "check": "<path d=\"M20 6 9 17l-5-5\"/>",
    "chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
    "chevron-up": "<path d=\"m18 15-6-6-6 6\"/>",
    "chevron-left": "<path d=\"m15 18-6-6 6-6\"/>",
    "chevron-right": "<path d=\"m9 18 6-6-6-6\"/>",
    /* the details dock's own toggle, the mirror of the sidebar trigger's panel-left in дизайн DevartUI */
    "panel-right": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M15 3v18\"/>",
    "ellipsis": "<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>",
    "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>",
    "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>",
    "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>",
    "monitor": "<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>",
    "external-link": "<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>",
    "mail": "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/>",
    "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
    "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>",
    /* brand — the Insightis wordmark, mark and text, verbatim from the kit's <symbol id="lg*"> */
    "logo": { viewBox: "0 0 418 100", fill: true, inner: "<g fill=\"currentColor\"><path d=\"M400.473 31.3711C403.905 31.3711 406.789 31.9429 409.125 33.0869C411.461 34.1834 413.272 35.7095 414.56 37.6641C415.894 39.571 416.729 41.7642 417.062 44.2432L407.838 44.6719C407.6 43.3847 407.171 42.264 406.551 41.3105C405.931 40.3572 405.097 39.6427 404.048 39.166C402.999 38.6416 401.759 38.3789 400.329 38.3789C398.184 38.3789 396.563 38.808 395.467 39.666C394.37 40.5241 393.822 41.6685 393.822 43.0986C393.822 44.0998 394.06 44.9341 394.537 45.6016C395.062 46.269 395.896 46.817 397.04 47.2461C398.184 47.6275 399.709 47.9856 401.616 48.3193C405.621 48.9391 408.767 49.7489 411.056 50.75C413.392 51.7035 415.037 52.9432 415.99 54.4688C416.991 55.9466 417.492 57.7345 417.492 59.832C417.492 62.2633 416.8 64.3375 415.418 66.0537C414.083 67.7698 412.176 69.0806 409.697 69.9863C407.266 70.8444 404.406 71.2734 401.116 71.2734C397.35 71.2734 394.18 70.7253 391.605 69.6289C389.079 68.5324 387.124 67.0064 385.741 65.0518C384.359 63.0972 383.573 60.8802 383.382 58.4014L392.749 57.9727C393.083 59.9749 393.917 61.5246 395.252 62.6211C396.587 63.7176 398.565 64.2656 401.188 64.2656C403.333 64.2656 405.002 63.9321 406.193 63.2646C407.433 62.5496 408.053 61.4525 408.053 59.9746C408.053 59.1169 407.838 58.402 407.409 57.8301C406.98 57.258 406.169 56.7572 404.978 56.3281C403.786 55.8991 402.022 55.4701 399.686 55.041C395.776 54.3736 392.702 53.5628 390.461 52.6094C388.22 51.6082 386.623 50.3685 385.67 48.8906C384.764 47.4128 384.312 45.5776 384.312 43.3848C384.312 39.8093 385.67 36.9254 388.388 34.7324C391.153 32.4918 395.181 31.3711 400.473 31.3711Z\"/><path d=\"M376.246 70.415H367.093V32.2295H376.246V70.415ZM376.46 27.1523H366.949V19H376.46V27.1523Z\"/><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M350.297 32.2295H360.38V39.3086H350.297V58.6162C350.297 60.3801 350.679 61.6199 351.441 62.335C352.204 63.0022 353.396 63.3359 355.017 63.3359H360.38V70.415H352.228C348.414 70.415 345.601 69.5334 343.789 67.7695C342.025 66.0056 341.144 63.2406 341.144 59.4746V39.3086H335.137V32.2295H341.144V23.29H350.297V32.2295Z\"/><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M305.783 37.3545C306.109 36.7073 306.49 36.1185 306.928 35.5898C308.072 34.1598 309.478 33.1108 311.146 32.4434C312.815 31.7283 314.651 31.3711 316.653 31.3711C319.466 31.3711 321.826 31.991 323.732 33.2305C325.687 34.4223 327.141 36.1147 328.095 38.3076C329.096 40.5006 329.597 43.0273 329.597 45.8877V70.415H320.443V48.1045C320.443 45.0058 319.919 42.6935 318.87 41.168C317.821 39.5948 316.176 38.8086 313.936 38.8086C311.457 38.8086 309.478 39.6184 308 41.2393C306.522 42.8601 305.783 45.2206 305.783 48.3193V70.415H296.63V19.6436H305.783V37.3545Z\"/><path d=\"M266.857 31.3711C269.622 31.3711 272.007 31.991 274.009 33.2305C276.011 34.4698 277.464 36.1145 278.37 38.1641V32.2295H287.31V67.0547C287.31 70.2963 286.546 73.0377 285.021 75.2783C283.543 77.5188 281.445 79.1878 278.728 80.2842C276.058 81.4281 272.912 82 269.289 82C265.952 82 263.092 81.5473 260.708 80.6416C258.324 79.7358 256.393 78.4479 254.915 76.7793C253.485 75.1586 252.484 73.2758 251.912 71.1309L261.352 70.4873C261.828 71.9172 262.638 73.0373 263.782 73.8477C264.974 74.6581 266.81 75.0635 269.289 75.0635C272.102 75.0634 274.27 74.4198 275.796 73.1328C277.321 71.8933 278.084 69.9382 278.084 67.2686V62.4062C277.178 64.2653 275.725 65.767 273.723 66.9111C271.72 68.0076 269.479 68.5557 267 68.5557C263.854 68.5556 261.041 67.793 258.562 66.2676C256.131 64.6944 254.224 62.5256 252.842 59.7607C251.459 56.948 250.768 53.706 250.768 50.0352C250.768 46.3643 251.435 43.1459 252.77 40.3809C254.152 37.5682 256.06 35.3759 258.491 33.8027C260.922 32.1819 263.711 31.3711 266.857 31.3711ZM269.146 38.5225C266.333 38.5225 264.14 39.5714 262.566 41.6689C261.041 43.7188 260.278 46.484 260.278 49.9639C260.278 53.4439 261.065 56.2325 262.639 58.3301C264.26 60.3799 266.428 61.4052 269.146 61.4053C271.863 61.4053 274.032 60.4036 275.653 58.4014C277.274 56.3515 278.109 53.539 278.156 49.9639C278.204 47.5803 277.846 45.5542 277.083 43.8857C276.368 42.1695 275.319 40.8579 273.937 39.9521C272.602 38.9988 271.005 38.5225 269.146 38.5225Z\"/><path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M243.632 70.415H234.479V32.2295H243.632V70.415ZM243.847 27.1523H234.335V19H243.847V27.1523Z\"/><path d=\"M210.315 31.3711C213.748 31.3711 216.632 31.9429 218.968 33.0869C221.304 34.1834 223.116 35.7095 224.403 37.6641C225.738 39.5709 226.573 41.7643 226.906 44.2432L217.681 44.6719C217.442 43.3847 217.013 42.264 216.394 41.3105C215.774 40.3573 214.939 39.6427 213.891 39.166C212.842 38.6417 211.603 38.3789 210.173 38.3789C208.028 38.3789 206.406 38.8079 205.31 39.666C204.213 40.5241 203.665 41.6685 203.665 43.0986C203.665 44.0997 203.903 44.9342 204.38 45.6016C204.904 46.2689 205.739 46.8171 206.883 47.2461C208.027 47.6275 209.553 47.9856 211.46 48.3193C215.464 48.9391 218.611 49.7489 220.899 50.75C223.235 51.7034 224.88 52.9433 225.833 54.4688C226.834 55.9466 227.335 57.7344 227.335 59.832C227.335 62.2633 226.643 64.3375 225.261 66.0537C223.926 67.7697 222.019 69.0806 219.54 69.9863C217.109 70.8444 214.248 71.2734 210.959 71.2734C207.193 71.2734 204.023 70.7254 201.448 69.6289C198.922 68.5324 196.967 67.0063 195.585 65.0518C194.202 63.0972 193.415 60.8803 193.225 58.4014L202.593 57.9727C202.926 59.9749 203.761 61.5246 205.096 62.6211C206.43 63.7173 208.409 64.2656 211.03 64.2656C213.175 64.2656 214.844 63.932 216.036 63.2646C217.276 62.5496 217.896 61.4525 217.896 59.9746C217.895 59.1168 217.681 58.402 217.252 57.8301C216.823 57.258 216.012 56.7572 214.82 56.3281C213.629 55.8991 211.865 55.47 209.529 55.041C205.62 54.3736 202.544 53.5628 200.304 52.6094C198.063 51.6083 196.466 50.3684 195.513 48.8906C194.607 47.4128 194.154 45.5775 194.154 43.3848C194.154 39.8093 195.513 36.9254 198.23 34.7324C200.995 32.4918 205.024 31.3711 210.315 31.3711Z\"/><path d=\"M173.353 31.3711C176.165 31.3711 178.526 31.991 180.433 33.2305C182.387 34.47 183.865 36.1861 184.866 38.3789C185.867 40.5242 186.367 43.0273 186.367 45.8877V70.415H177.214V48.8193C177.214 46.6741 176.999 44.8626 176.57 43.3848C176.141 41.907 175.427 40.7862 174.426 40.0234C173.472 39.213 172.184 38.8076 170.563 38.8076C168.132 38.8077 166.178 39.6667 164.7 41.3828C163.27 43.099 162.555 45.5777 162.555 48.8193V70.415H153.401V32.2295H161.696L161.914 38.7656C162.298 37.755 162.774 36.8633 163.342 36.0908C164.533 34.4701 165.987 33.2784 167.703 32.5156C169.419 31.7529 171.303 31.3711 173.353 31.3711Z\"/><path d=\"M142.113 70.415H132.817V19.6436H142.113V70.415Z\"/></g><path class=\"ik-logo-mark\" d=\"M100 40.3752L85.0185 49.5197L100 58.6227L50 89L0 58.6227L14.9815 49.5197L0 40.3752L22.499 26.7072L30 31.2639L15 40.3752L50 61.6391L85 40.3752L70 31.2639L77.501 26.7072L100 40.3752ZM50 70.7525L22.4723 54.0287L14.9979 58.6227L50 79.8887L85.0021 58.6227L77.5257 54.0287L50 70.7525ZM70 40.398L50 52.5485L30 40.398L37.5175 35.831L50 43.4144L62.4825 35.831L70 40.398ZM70 22.1505L50 34.301L30 22.1505L50 10L70 22.1505ZM45 22.1484L50 25.1876L55 22.1484L50 19.1113L45 22.1484Z\"/>" },
    "logo-mark": { viewBox: "0 0 26 26", fill: true, inner: "<path class=\"ik-logo-mark\" fill=\"currentColor\" d=\"M25.4928 10.4153L21.6736 12.7515L25.4928 15.077L12.7464 22.8373L0 15.077L3.81921 12.7515L0 10.4153L5.73562 6.92364L7.64785 8.08772L3.82392 10.4153L12.7464 15.8475L21.6689 10.4153L17.845 8.08772L19.7572 6.92364L25.4928 10.4153ZM12.7464 18.1757L5.72881 13.9033L3.8234 15.077L12.7464 20.5097L21.6694 15.077L19.7635 13.9033L12.7464 18.1757ZM17.845 10.4212L12.7464 13.5252L7.64785 10.4212L9.56426 9.25445L12.7464 11.1918L15.9286 9.25445L17.845 10.4212ZM17.845 5.75956L12.7464 8.86359L7.64785 5.75956L12.7464 2.65552L17.845 5.75956ZM11.4718 5.75903L12.7464 6.53543L14.0211 5.75903L12.7464 4.98315L11.4718 5.75903Z\"/>" },
    "logo-text": { viewBox: "0 0 73 17", fill: true, inner: "<g fill=\"currentColor\"><path d=\"M0 13.2361V1.31819H2.31135V13.2361H0Z\"/><path d=\"M5.00515 13.2361V3.79206H6.90118L6.84701 6.68124H7.17204C7.34058 5.97099 7.56328 5.38713 7.84016 4.92968C8.12908 4.47222 8.49625 4.12913 8.94167 3.9004C9.38708 3.67168 9.90473 3.55731 10.4946 3.55731C11.566 3.55731 12.3786 3.93652 12.9324 4.69493C13.4982 5.45334 13.7811 6.62707 13.7811 8.21613V13.2361H11.4878V8.45087C11.4878 7.42762 11.3313 6.68124 11.0183 6.21175C10.7173 5.73022 10.2659 5.48946 9.66396 5.48946C9.15835 5.48946 8.731 5.65197 8.38189 5.97701C8.03278 6.29 7.76192 6.71134 7.5693 7.24102C7.38873 7.75867 7.29242 8.33049 7.28038 8.95648V13.2361H5.00515Z\"/><path d=\"M19.8509 13.4708C19.2129 13.4708 18.635 13.4046 18.1174 13.2722C17.6118 13.1518 17.1784 12.9773 16.8172 12.7485C16.4561 12.5078 16.1672 12.2249 15.9505 11.8998C15.7338 11.5628 15.6014 11.1896 15.5532 10.7803L17.3409 10.1122C17.365 10.4251 17.4854 10.708 17.7021 10.9609C17.9187 11.2016 18.2197 11.3942 18.6049 11.5387C18.9901 11.6832 19.4536 11.7554 19.9953 11.7554C20.5973 11.7554 21.0607 11.6651 21.3858 11.4845C21.7228 11.2919 21.8914 11.021 21.8914 10.6719C21.8914 10.4191 21.8011 10.2205 21.6205 10.076C21.4399 9.91954 21.1751 9.79314 20.826 9.69683C20.4889 9.58849 20.0796 9.48616 19.5981 9.38986C19.1527 9.29355 18.7012 9.18521 18.2438 9.06482C17.7984 8.9324 17.383 8.76387 16.9978 8.55922C16.6246 8.34253 16.3177 8.06565 16.0769 7.72858C15.8482 7.37947 15.7338 6.94007 15.7338 6.41038C15.7338 5.83255 15.8843 5.33296 16.1852 4.91162C16.4982 4.49028 16.9436 4.15923 17.5215 3.91846C18.1114 3.67769 18.8216 3.55731 19.6523 3.55731C20.4347 3.55731 21.1089 3.66566 21.6747 3.88235C22.2525 4.09903 22.722 4.41203 23.0832 4.82133C23.4443 5.21859 23.673 5.69411 23.7693 6.24787L21.8914 6.84376C21.8553 6.50669 21.7409 6.22379 21.5483 5.99506C21.3557 5.7543 21.0968 5.57372 20.7718 5.45334C20.4468 5.33296 20.0676 5.27277 19.6342 5.27277C19.0804 5.27277 18.6471 5.36907 18.3341 5.56169C18.0211 5.7543 17.8646 6.01312 17.8646 6.33815C17.8646 6.603 17.9609 6.81367 18.1535 6.97016C18.3581 7.12666 18.635 7.25306 18.9841 7.34937C19.3453 7.44568 19.7546 7.54198 20.212 7.63829C20.6936 7.73459 21.157 7.84896 21.6025 7.98138C22.0599 8.10176 22.4692 8.26428 22.8304 8.46893C23.1915 8.67358 23.4804 8.94444 23.6971 9.28151C23.9138 9.60655 24.0222 10.0279 24.0222 10.5455C24.0222 11.1715 23.8536 11.7072 23.5165 12.1526C23.1795 12.586 22.6979 12.9171 22.0719 13.1458C21.458 13.3625 20.7176 13.4708 19.8509 13.4708Z\"/><path d=\"M25.9369 13.2361V3.79206H28.2122V13.2361H25.9369ZM27.0746 2.31135C26.6171 2.31135 26.262 2.21504 26.0092 2.02243C25.7684 1.81778 25.648 1.52886 25.648 1.15567C25.648 0.782488 25.7684 0.499589 26.0092 0.306976C26.262 0.102325 26.6171 0 27.0746 0C27.5561 0 27.9172 0.0963064 28.158 0.288919C28.3988 0.481531 28.5192 0.77045 28.5192 1.15567C28.5192 1.52886 28.3927 1.81778 28.1399 2.02243C27.8992 2.21504 27.5441 2.31135 27.0746 2.31135Z\"/><path d=\"M34.4344 16.4864C33.4111 16.4864 32.5684 16.4082 31.9063 16.2517C31.2563 16.0952 30.7747 15.8604 30.4617 15.5474C30.1487 15.2344 29.9922 14.8492 29.9922 14.3918C29.9922 13.838 30.2089 13.3866 30.6423 13.0375C31.0877 12.6763 31.7438 12.4536 32.6106 12.3693V12.0082C31.9605 12.0202 31.4669 11.954 31.1299 11.8096C30.7928 11.6531 30.6243 11.4063 30.6243 11.0692C30.6243 10.7442 30.7868 10.4552 31.1118 10.2024C31.4489 9.94964 32.0026 9.73897 32.7731 9.57043V9.20928C32.0387 9.17317 31.4669 8.94444 31.0576 8.5231C30.6483 8.08972 30.4437 7.52994 30.4437 6.84376C30.4437 6.22981 30.6122 5.68809 30.9493 5.21859C31.2864 4.7491 31.7799 4.38193 32.43 4.11709C33.0921 3.84021 33.8926 3.70177 34.8316 3.70177H39.5085V5.50751L36.5471 5.07413V5.4714C37.2935 5.59178 37.8412 5.80245 38.1903 6.10341C38.5515 6.40436 38.732 6.81367 38.732 7.33131C38.732 7.82488 38.5755 8.26428 38.2625 8.6495C37.9495 9.02269 37.4921 9.31763 36.8902 9.53432C36.3003 9.73897 35.584 9.84129 34.7413 9.84129C34.5848 9.84129 34.4163 9.83527 34.2357 9.82324C34.0552 9.8112 33.7723 9.7811 33.387 9.73295C33.1342 9.91352 32.9296 10.076 32.7731 10.2205C32.6166 10.3529 32.5383 10.4793 32.5383 10.5997C32.5383 10.696 32.5985 10.7803 32.7189 10.8525C32.8393 10.9127 32.9958 10.9548 33.1884 10.9789C33.381 11.003 33.5676 11.015 33.7482 11.015H36.2582C36.4989 11.015 36.8059 11.0331 37.1791 11.0692C37.5643 11.1053 37.9435 11.2016 38.3167 11.3581C38.7019 11.5146 39.021 11.7614 39.2738 12.0985C39.5386 12.4355 39.671 12.9111 39.671 13.525C39.671 14.2112 39.4724 14.771 39.0751 15.2043C38.6899 15.6498 38.106 15.9748 37.3236 16.1794C36.5531 16.3841 35.59 16.4864 34.4344 16.4864ZM34.633 14.6446C35.3794 14.6446 35.9753 14.6024 36.4207 14.5182C36.8661 14.4339 37.1851 14.2955 37.3777 14.1028C37.5703 13.9223 37.6666 13.6875 37.6666 13.3986C37.6666 13.1338 37.6065 12.9291 37.4861 12.7847C37.3657 12.6282 37.2092 12.5198 37.0166 12.4596C36.836 12.3994 36.6494 12.3633 36.4568 12.3513C36.2642 12.3392 36.1017 12.3332 35.9692 12.3332H33.7482C33.1703 12.4175 32.761 12.58 32.5203 12.8208C32.2916 13.0615 32.1772 13.3264 32.1772 13.6153C32.1772 13.9042 32.2735 14.1209 32.4661 14.2654C32.6587 14.4219 32.9356 14.5242 33.2967 14.5723C33.6699 14.6205 34.1154 14.6446 34.633 14.6446ZM34.6872 8.59533C35.3132 8.59533 35.7887 8.45087 36.1137 8.16195C36.4387 7.861 36.6013 7.46975 36.6013 6.98822C36.6013 6.47057 36.4327 6.04923 36.0956 5.7242C35.7706 5.38713 35.2951 5.21859 34.6691 5.21859C34.0431 5.21859 33.5556 5.38111 33.2065 5.70614C32.8694 6.03118 32.7009 6.4465 32.7009 6.95211C32.7009 7.27714 32.7731 7.56606 32.9175 7.81886C33.074 8.05963 33.2967 8.25224 33.5857 8.3967C33.8866 8.52912 34.2538 8.59533 34.6872 8.59533Z\"/><path d=\"M41.5079 13.2361V0.415321H43.8012V3.35868C43.8012 3.61148 43.7892 3.87031 43.7651 4.13515C43.7531 4.39999 43.729 4.67085 43.6929 4.94773C43.6568 5.22461 43.6146 5.50149 43.5665 5.77837C43.5304 6.05525 43.4882 6.33214 43.4401 6.60902H43.8193C43.9878 5.95895 44.2045 5.41121 44.4694 4.96579C44.7342 4.50834 45.0713 4.15923 45.4806 3.91846C45.9019 3.67769 46.4135 3.55731 47.0154 3.55731C48.1109 3.55731 48.9295 3.94254 49.4713 4.71299C50.013 5.4714 50.2838 6.62707 50.2838 8.18001V13.2361H47.9906V8.50504C47.9906 7.46975 47.8341 6.70532 47.5211 6.21175C47.2201 5.71818 46.7626 5.4714 46.1487 5.4714C45.6431 5.4714 45.2217 5.6279 44.8847 5.94089C44.5476 6.24185 44.2888 6.64513 44.1082 7.15074C43.9276 7.65635 43.8193 8.22816 43.7832 8.86619V13.2361H41.5079Z\"/><path d=\"M55.9749 13.4528C54.9757 13.4528 54.2414 13.1879 53.7719 12.6583C53.3024 12.1165 53.0676 11.2799 53.0676 10.1483V5.61586H51.6772L51.7133 3.81012H52.6343C52.9834 3.81012 53.2422 3.75594 53.4107 3.6476C53.5793 3.53925 53.6816 3.34664 53.7177 3.06976L53.9344 1.6974H55.2526V3.79206H57.7445V5.68809H55.2526V10.058C55.2526 10.5034 55.3549 10.8284 55.5596 11.0331C55.7763 11.2377 56.0953 11.3401 56.5166 11.3401C56.7453 11.3401 56.968 11.316 57.1847 11.2678C57.4135 11.2076 57.6241 11.1113 57.8167 10.9789V13.1458C57.4436 13.2662 57.1005 13.3444 56.7875 13.3805C56.4865 13.4287 56.2157 13.4528 55.9749 13.4528Z\"/><path d=\"M59.6888 13.2361V3.79206H61.964V13.2361H59.6888ZM60.8264 2.31135C60.369 2.31135 60.0138 2.21504 59.761 2.02243C59.5203 1.81778 59.3999 1.52886 59.3999 1.15567C59.3999 0.782488 59.5203 0.499589 59.761 0.306976C60.0138 0.102325 60.369 0 60.8264 0C61.3079 0 61.6691 0.0963064 61.9099 0.288919C62.1506 0.481531 62.271 0.77045 62.271 1.15567C62.271 1.52886 62.1446 1.81778 61.8918 2.02243C61.651 2.21504 61.2959 2.31135 60.8264 2.31135Z\"/><path d=\"M68.1862 13.4708C67.5482 13.4708 66.9704 13.4046 66.4527 13.2722C65.9471 13.1518 65.5137 12.9773 65.1526 12.7485C64.7914 12.5078 64.5025 12.2249 64.2858 11.8998C64.0691 11.5628 63.9367 11.1896 63.8886 10.7803L65.6762 10.1122C65.7003 10.4251 65.8207 10.708 66.0374 10.9609C66.2541 11.2016 66.555 11.3942 66.9403 11.5387C67.3255 11.6832 67.789 11.7554 68.3307 11.7554C68.9326 11.7554 69.3961 11.6651 69.7211 11.4845C70.0582 11.2919 70.2267 11.021 70.2267 10.6719C70.2267 10.4191 70.1364 10.2205 69.9558 10.076C69.7753 9.91954 69.5104 9.79314 69.1613 9.69683C68.8242 9.58849 68.4149 9.48616 67.9334 9.38986C67.488 9.29355 67.0366 9.18521 66.5791 9.06482C66.1337 8.9324 65.7184 8.76387 65.3331 8.55922C64.96 8.34253 64.653 8.06565 64.4122 7.72858C64.1835 7.37947 64.0691 6.94007 64.0691 6.41038C64.0691 5.83255 64.2196 5.33296 64.5206 4.91162C64.8336 4.49028 65.279 4.15923 65.8568 3.91846C66.4467 3.67769 67.1569 3.55731 67.9876 3.55731C68.7701 3.55731 69.4442 3.66566 70.01 3.88235C70.5879 4.09903 71.0574 4.41203 71.4185 4.82133C71.7796 5.21859 72.0084 5.69411 72.1047 6.24787L70.2267 6.84376C70.1906 6.50669 70.0762 6.22379 69.8836 5.99506C69.691 5.7543 69.4322 5.57372 69.1071 5.45334C68.7821 5.33296 68.4029 5.27277 67.9695 5.27277C67.4158 5.27277 66.9824 5.36907 66.6694 5.56169C66.3564 5.7543 66.1999 6.01312 66.1999 6.33815C66.1999 6.603 66.2962 6.81367 66.4888 6.97016C66.6935 7.12666 66.9704 7.25306 67.3195 7.34937C67.6806 7.44568 68.0899 7.54198 68.5474 7.63829C69.0289 7.73459 69.4924 7.84896 69.9378 7.98138C70.3952 8.10176 70.8045 8.26428 71.1657 8.46893C71.5268 8.67358 71.8158 8.94444 72.0325 9.28151C72.2491 9.60655 72.3575 10.0279 72.3575 10.5455C72.3575 11.1715 72.1889 11.7072 71.8519 12.1526C71.5148 12.586 71.0333 12.9171 70.4073 13.1458C69.7933 13.3625 69.053 13.4708 68.1862 13.4708Z\"/></g>" }
  };

  /* ── Alert ──────────────────────────────────────────────────────────────────────────────────────────
     DevartUI's Alert draws a glyph only when the call passes `icon`, so eight of ours carried one and
     twenty-one went bare — the same warning read two ways (user, 2026-12-16: «по якому принципу ти взагалі
     ставиш чи не ставиш іконку? Іконка є опційною, але це не означає, що її всюди треба вимкнути»).
     IK.Alert IS DevartUI's Alert with one default: the glyph of its variant — error the circle-alert, warning
     the triangle, success the check, info and neutral the circle-i. An explicit `icon`, or an `illustration`
     (which takes the glyph's place), is left as it is. Every alert in the pages and the kit goes through it.
     The default belongs in дизайн DevartUI's Alert; it could not be bridged, because the bundle exports Alert
     as a non-configurable getter. ── */
  var ALERT_GLYPH = { error: 'circle-alert', warning: 'warning', success: 'circle-check', info: 'info', neutral: 'info' };
  IK.ItemTitle = function ItemTitle(p) {
    return R.createElement(D.Typography, {
      element: p.element || 'span', textStyle: 'label14', textColor: 'primary',
      className: IK.cx('min-w-0 truncate', p.className), title: p.title
    }, p.children);
  };

  IK.Alert = function Alert(p) {
    var D = window.DevartUI;
    if (p.icon || p.illustration) return IK.h(D.Alert, p);
    var g = ALERT_GLYPH[p.variant || 'neutral'];
    return IK.h(D.Alert, g ? Object.assign({}, p, { icon: IK.h(IK.Icon, { name: g }) }) : p);
  };

  IK.pickLabel = function (verb, n, single, plural) {
    return n > 1 ? verb + ' ' + n + ' ' + (plural || single + 's') : verb + ' ' + single;
  };

  IK.CountList = function CountList(p) {
    var D = window.DevartUI, R = window.React;
    var st = R.useState(false), open = st[0], setOpen = st[1];
    var items = p.items || [], n = p.count == null ? items.length : p.count;
    if (!items.length) return null;
    return IK.h('div', { className: 'flex flex-col gap-1.5' },
      IK.h(D.LinkButton, { href: '#', 'aria-expanded': open ? 'true' : 'false',
        onClick: function (e) { e.preventDefault(); setOpen(!open); },
        rightSlot: IK.h(IK.Icon, { name: open ? 'chevron-up' : 'chevron-down', size: 14 }) },
        n + ' ' + (n === 1 ? (p.one || 'item') : (p.many || 'items'))),
      open ? IK.h('ul', { className: 'm-0 flex list-none flex-col gap-1 p-0' }, items.map(function (x, i) {
        return IK.h('li', { key: i, className: 'min-w-0 truncate text-sm text-ink-body' }, x);
      })) : null);
  };

  IK.REVEAL = 'opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 max-md:opacity-100 [@media(hover:none)]:opacity-100';

  IK.RowRemove = function RowRemove(p) {
    p = p || {};
    var D = window.DevartUI;
    return IK.h(IK.Tip, { tip: p.tip || 'Remove from Workspace' },
      IK.h(D.IconButton, { variant: 'destructiveTertiary', size: p.size || '2xs', type: 'button',
        'aria-label': p.label || p.tip || 'Remove from Workspace',
        className: IK.cx('shrink-0', p.always ? null : IK.REVEAL, p.className),
        onClick: function (e) { e.stopPropagation(); p.onClick(e); }, onKeyDown: function (e) { e.stopPropagation(); } },
        IK.h(IK.Icon, { name: p.icon || 'ws-remove', size: p.glyph || 14 })));
  };

  IK.mxAlias = function (m) {
    m = m || {};
    var a = m.alias || m.name || '';
    return String(a).replace(/^@/, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  };

  IK.mxOrphanText = function (m) {
    m = m || {};
    if (m.shared) return 'The dataset it read was deleted — ask its owner to point it at another one';
    if (m.orphanBy) return m.orphanBy + ' deleted the dataset it read — point it at another one';
    return 'The dataset it read was deleted — point it at another one';
  };

  IK.Checkbox = function Checkbox(p) {
    return IK.h(window.DevartUI.Checkbox, Object.assign({ labelPosition: 'left' }, p));
  };

  IK.DialogEmpty = function DialogEmpty(p) {
    var D = window.DevartUI;
    p = p || {};
    return IK.h(D.StatusView, { size: 'sm', surface: 'embedded', tone: 'transparent', withIconHalo: false, role: 'status',
      icon: IK.h(D.EmptyStateIllustration), title: p.title, description: p.description, actions: p.actions || undefined, className: p.className });
  };

  IK.MetricMark = function MetricMark(p) {
    p = p || {};
    var D = window.DevartUI, size = p.size || 'md';
    var px = { '2xs': 10, xs: 14, sm: 16, md: 20, lg: 24, xl: 28 }[size] || 20;
    return IK.h('span', {
      className: IK.cx((D.cn || IK.cx)(D.connectorLogoVariants({ size: size }), 'border border-stroke bg-surface-card2 text-ink-secondary'), p.className),
      role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : true
    }, IK.h(IK.Icon, { name: 'dlt-metric', size: px }));
  };

  IK.AlertBand = function AlertBand(p) {
    var own = Object.assign({}, p); delete own.className;
    return IK.h('div', { className: IK.cx('border-b border-stroke', p.className) }, IK.h(IK.Alert, Object.assign(own, { bleed: true })));
  };

  IK.defineIcons = function (map) {
    for (var k in map) if (Object.prototype.hasOwnProperty.call(map, k)) ICONS[k] = map[k];
  };

  /* <Icon name="lock" size={16} />  — or <Icon inner="<path d=…/>" /> for a one-off glyph.
     Decorative by default (aria-hidden); pass `label` to make it an image with a name.      */
  IK.Icon = function Icon(p) {
    var e = p.name ? ICONS[p.name] : (p.inner != null ? p.inner : null);
    if (e == null) {
      if (p.name) console.warn('[InsightisKit] unknown icon "' + p.name + '"');
      e = '';
    }
    var spec = typeof e === 'string' ? { inner: e } : e;
    var size = p.size == null ? 16 : p.size;
    var props = {
      width: size, height: size,
      viewBox: spec.viewBox || '0 0 24 24',
      className: IK.cx('ik-icon', p.className),
      style: p.style,
      focusable: 'false',
      dangerouslySetInnerHTML: { __html: spec.inner }
    };
    if (spec.fill) { props.fill = 'currentColor'; }
    else {
      props.fill = 'none'; props.stroke = 'currentColor';
      props.strokeWidth = p.strokeWidth || spec.strokeWidth || 2;
      props.strokeLinecap = 'round'; props.strokeLinejoin = 'round';
    }
    if (p.label) { props.role = 'img'; props['aria-label'] = p.label; }
    else props['aria-hidden'] = 'true';
    return h('svg', props);
  };

  /* <Logo variant="full|mark|text" height={24} /> */
  IK.Logo = function Logo(p) {
    var v = p.variant || 'full';
    var name = v === 'mark' ? 'logo-mark' : v === 'text' ? 'logo-text' : 'logo';
    var spec = ICONS[name];
    var vb = spec.viewBox.split(' ').map(Number);
    var ht = p.height || 24;
    return h('svg', {
      className: IK.cx('ik-logo', p.className),
      viewBox: spec.viewBox, height: ht, width: Math.round(ht * vb[2] / vb[3]),
      role: p.label ? 'img' : undefined, 'aria-label': p.label || undefined,
      'aria-hidden': p.label ? undefined : 'true', focusable: 'false',
      dangerouslySetInnerHTML: { __html: spec.inner }
    });
  };

  /* ── App state stores: theme + plan ──────────────────────────────────────────────────────
     Product components read them (AccountMenu's Theme, every plan-gated screen); the review
     kit's ReviewBar only flips them. Both SURVIVE navigation, like the originals' kit-kit.js
     harness (same localStorage keys, so a reviewer's choice carries between the original and
     the rebuilt page too).
     Theme: DevartUI re-themes on a `dark` class; overlays portal to <body>, so the class
     always goes on <html> — set here, at load, so a page never paints light and flips.
     Plan: 'paid' | 'free' — the Free view of every gated screen. It lives in sessionStorage: it carries
     between pages in a tab, but a link opened anew always starts Paid (user, 2026-10-20: "дефолтний стан
     паід мав бути" — a Free picked once in localStorage stuck for good).                     */
  function store(key, values, fallback, apply, session) {
    function box() { return session ? sessionStorage : localStorage; }
    var subs = [];
    function get() {
      try { var v = box().getItem(key); return values.indexOf(v) >= 0 ? v : fallback; }
      catch (e) { return fallback; }
    }
    var cur = get();
    if (apply) apply(cur);
    return {
      get: function () { return cur; },
      set: function (v) {
        cur = v;
        try { box().setItem(key, v); } catch (e) {}
        if (apply) apply(v);
        subs.slice().forEach(function (fn) { fn(v); });
      },
      use: function () {
        var s = R.useState(cur), v = s[0], setV = s[1];
        R.useEffect(function () {
          subs.push(setV); setV(cur);
          return function () { subs = subs.filter(function (f) { return f !== setV; }); };
        }, []);
        return v;
      }
    };
  }
  var theme = store('insightis.theme', ['light', 'dark'], 'light', function (t) {
    document.documentElement.classList.toggle('dark', t === 'dark');
    document.documentElement.style.colorScheme = t;
  });
  var plan = store('insightis.plan', ['paid', 'free'], 'paid', null, true);
  IK.getTheme = theme.get; IK.setTheme = theme.set;
  IK.useTheme = function () { return [theme.use(), theme.set]; };
  IK.getPlan = plan.get; IK.setPlan = plan.set;
  IK.usePlan = function () { return [plan.use(), plan.set]; };

  /* ── Providers + mount ───────────────────────────────────────────────────────────────────
     Tooltip timing is a locked contract: 300 ms on EVERY hover, no warm-up — Radix's
     skipDelayDuration (300 ms by default) is exactly the warm-up, so it is zeroed here.     */
  IK.TOOLTIP_DELAY = 300;
  IK.Providers = function Providers(p) {
    return h(D.TooltipProvider, { delayDuration: IK.TOOLTIP_DELAY, skipDelayDuration: 0 }, p.children);
  };
  IK.mount = function (App, el) {
    var node = el || document.getElementById('root');
    RD.createRoot(node).render(h(IK.Providers, null, h(App)));
  };

  /* Small helper used everywhere: a Tooltip around any trigger. Pass `tip` = string.
     `wrap` puts the trigger in an inline-flex <span>: REQUIRED around anything that carries its
     own data-state (Tabs / SegmentedControl triggers, Switch, Checkbox, menu triggers) —
     TooltipTrigger asChild writes ITS data-state onto the child and the active pill never paints. */
  IK.Tip = function Tip(p) {
    if (!p.tip) return p.children;
    var trigger = p.wrap ? h('span', { className: 'ik-tip-wrap' }, p.children) : p.children;
    return h(D.Tooltip, null,
      h(D.TooltipTrigger, { asChild: true }, trigger),
      h(D.TooltipContent, { side: p.side || 'top' }, p.tip));
  };

  /* Storybook registry — each <Name>.stories.js calls
       IK.story('Name', { title, description?, wide?, render: function () { return h(…); } })
     once per state / variant. storybook.html renders every entry, grouped by component.   */
  IK.stories = IK.stories || [];
  IK.story = function (component, s) { IK.stories.push(Object.assign({ component: component }, s)); };

})();
