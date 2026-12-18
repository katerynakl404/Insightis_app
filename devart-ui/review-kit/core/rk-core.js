/* ============================================================================================
   REVIEW KIT — core
   The prototype's own chrome: what a reviewer uses to see each state of a page. It does not
   exist in the product. Loaded after insightis-kit.js — it composes the product kit (h, cx,
   Icon, Logo, the theme + plan stores) and the product kit never refers back to it
   (tools/check.mjs, rule 4).

   window.ReviewKit (alias RK in page code) holds:
     ReviewBar, AuthReviewNav, AuthScreenSwitch — one per folder next to this one
     useQueryState  — a review state seeded from the URL, so a link opens the page in it
     versionPage / useVersion / version — Approved · Redesigned, the page's two builds
     story          — IK.story tagged kit: 'review', so the storybook lists these apart
   ============================================================================================ */
(function () {
  'use strict';
  var IK = window.InsightisKit, R = window.React;
  if (!IK || !IK.h) throw new Error('rk-core.js: load insightis-kit.js first');
  var RK = window.ReviewKit = window.ReviewKit || {};

  RK.story = function (component, s) { IK.story(component, Object.assign({ kit: 'review' }, s)); };

  /* Query-string state: ?state=empty&plan=free — lets a link open a page in a given state. */
  RK.useQueryState = function (key, fallback) {
    var init = new URLSearchParams(location.search).get(key) || fallback;
    var s = R.useState(init), v = s[0], set = s[1];
    var update = R.useCallback(function (next) {
      set(next);
      var u = new URL(location.href);
      if (next === fallback) u.searchParams.delete(key); else u.searchParams.set(key, next);
      history.replaceState(null, '', u);
    }, [key, fallback]);
    return [v, update];
  };

  /* How datasets show, one switch for Data Sources and a workspace (user, 2026-12-08: «сегмент контрол, який дає 2 опції
     візуалізації — окремі таби на конекшени і датасети, чи одна сторінка з конекшенами-акордеонами»): tab — Connections
     and Datasets each a tab; rows — one Connections tab, a connection unfolds into its datasets. The choice carries from
     page to page. There is no "off" any more: the datasets ARE the redesign, so the Version switch turns them on and off.
       var dl = RK.useDatasetsLayout();  dl.on · dl.tab · dl.rows · dl.control (a ReviewBar control) */
  /* VERSION — which build of the app a page shows (user, 2026-12-10: "кожна сторінка, яку ми зачіпали, має сегмент
     контрол зараз redesigned і approved"):
       approved   the page as it is on GitHub, the one the developers have — workspaces on, no datasets, the
                  approved Metrics
       redesign   the Datasets + new Metrics work in progress (default). It has NO workspaces behind it: nothing
                  shared, nowhere to share (user, 2026-12-10: "весь функціонал, який стосується воркспейсів … на
                  редизайненій версії не було") — workspaces on the redesign are a task of their own. The sidebar
                  keeps their place: the Workspaces row is there, takes no click, and its tooltip says it is still
                  to be worked out (user, 2026-12-10) — IK.NAV_PENDING, set by the ReviewBar.
     A page that calls RK.versionPage() (at the top of its script, before render) carries the switch and opens on the
     redesign. Every other page follows the choice made on one of those — so the redesign's app has the same waiting
     Workspaces row everywhere — and, with no choice made in this tab yet, is the approved page, workspaces and all. The workspace pages
     themselves call RK.approvedPage(): they are the approved feature, whatever is chosen elsewhere. The choice carries
     from page to page (sessionStorage, ?version=).
       RK.versionPage()      declares the page; RK.version() → 'approved' | 'redesign' anywhere, RK.redesign() → bool
       RK.approvedPage()     the page is the approved app, always
       var ver = RK.useVersion();   ver.redesign · ver.set(v) · ver.control (a ReviewBar control) */
  var VKEY = 'rk-version', vsubs = [];
  function vnorm(v) { return v === 'approved' || v === 'redesign' ? v : null; }
  function vstore(v) { try { if (v) sessionStorage.setItem(VKEY, v); return v; } catch (e) { return v; } }
  function vread() {
    if (RK.APPROVED_ONLY) return 'approved';
    var stored;
    try { stored = vnorm(sessionStorage.getItem(VKEY)); } catch (e) { stored = null; }
    if (!RK.VERSIONED) return stored || 'approved';
    return vnorm(new URLSearchParams(location.search).get('version')) || stored || 'redesign';
  }
  RK.versionPage = function () { RK.VERSIONED = true; vstore(vread()); };
  RK.approvedPage = function () { RK.APPROVED_ONLY = true; };
  RK.version = vread;
  RK.redesign = function () { return vread() === 'redesign'; };
  RK.useVersion = function () {
    var s = R.useState(vread), v = s[0], set = s[1];
    R.useEffect(function () { vsubs.push(set); return function () { vsubs = vsubs.filter(function (f) { return f !== set; }); }; }, []);
    var update = R.useCallback(function (next) {
      sessionStorage.setItem(VKEY, next);
      var u = new URL(location.href);
      if (next === 'redesign') u.searchParams.delete('version'); else u.searchParams.set('version', next);
      history.replaceState(null, '', u);
      vsubs.slice().forEach(function (fn) { fn(next); });
      /* the workspaces follow the version — their own subscribers re-read it (RK.setWs re-renders them) */
      if (RK.setWs) RK.setWs({});
    }, []);
    return { value: v, redesign: v === 'redesign', approved: v === 'approved', set: update,
      control: { label: 'Version', value: v, onChange: update,
        options: [{ value: 'redesign', label: 'Redesigned' }, { value: 'approved', label: 'Approved' }] } };
  };

  RK.useDatasetsLayout = function () {
    var KEY = 'rk-datasets', norm = function (v) { return v === 'on' || v === 'cards' || v === 'rows' ? 'rows' : v ? 'tab' : null; };
    var q = new URLSearchParams(location.search).get('datasets');
    var s = R.useState(norm(q) || norm(sessionStorage.getItem(KEY)) || 'tab'), v = s[0], set = s[1];
    var update = R.useCallback(function (next) {
      set(next); sessionStorage.setItem(KEY, next);
      var u = new URL(location.href);
      if (next === 'tab') u.searchParams.delete('datasets'); else u.searchParams.set('datasets', next);
      history.replaceState(null, '', u);
    }, []);
    var on = RK.redesign();   /* the approved build has no datasets at all */
    /* Tabs is the decision, taken long ago — so there is no switch left to flip, only the layout it chose
       (user, 2026-12-17: «давно узгоджене рішення про таби»); a review switch lives only while a choice is open */
    return { value: 'tab', on: on, tab: on, rows: false, set: update, control: null };
  };

  /* how the Datasets tab is arranged, while the choice is open (user, 2026-12-17: «підготую два альтернативних
     концепти з датасетами»):
       'grouped'  one's own under the connection each reads, what others shared under its source
       'flat'     no groups at all — one list, every row naming its source
     var dg = RK.useDatasetGrouping();  dg.flat · dg.grouped · dg.control */
  RK.useDatasetGrouping = function () {
    var KEY = 'rk-dsgroup', norm = function (v) { return v === 'flat' || v === 'cards' || v === 'grouped' ? v : null; };
    var q = norm(new URLSearchParams(location.search).get('dsgroup'));
    var s = R.useState(function () { try { return q || norm(sessionStorage.getItem(KEY)) || 'grouped'; } catch (e) { return q || 'grouped'; } });
    var v = s[0], set = s[1];
    var update = R.useCallback(function (next) {
      set(next);
      try { sessionStorage.setItem(KEY, next); } catch (e) {}
      var u = new URL(location.href);
      if (next === 'grouped') u.searchParams.delete('dsgroup'); else u.searchParams.set('dsgroup', next);
      history.replaceState(null, '', u);
    }, []);
    /* three concepts (user, 2026-12-17): Grouped — one's own under their connection, the shared ones in one
       list; Table — one table of them all, each row naming its source; Cards — the same one list as cards */
    return { value: v, flat: v !== 'grouped', cards: v === 'cards', grouped: v === 'grouped', set: update,
      control: { label: 'Lists', value: v, onChange: update,
        options: [{ value: 'grouped', label: 'Grouped' }, { value: 'flat', label: 'Table' }, { value: 'cards', label: 'Cards' }] } };
  };
  RK.useShareNotice = function () {
    var KEY = 'rk-mxshare', norm = function (v) { return v === 'on' || v === 'off' ? v : null; };
    var q = norm(new URLSearchParams(location.search).get('mxshare'));
    var s = R.useState(function () { try { return q || norm(sessionStorage.getItem(KEY)) || 'off'; } catch (e) { return q || 'off'; } });
    var v = s[0], set = s[1];
    var update = R.useCallback(function (next) {
      set(next);
      try { sessionStorage.setItem(KEY, next); } catch (e) {}
      var u = new URL(location.href);
      if (next === 'off') u.searchParams.delete('mxshare'); else u.searchParams.set('mxshare', next);
      history.replaceState(null, '', u);
    }, []);
    return { on: v === 'on', value: v, set: update,
      control: { label: 'Share notice', value: v, onChange: update,
        options: [{ value: 'off', label: 'Off' }, { value: 'on', label: 'On' }] } };
  };
})();
