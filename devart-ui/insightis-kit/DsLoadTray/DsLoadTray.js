/* DsLoadTray — what is loading, in the corner: DevartUI's ActivityTray docked bottom-right, one row per
   load, as the Files page shows its uploads (user, 2026-12-06: "мав бути як в файлах при завантаженні";
   "компонент який кріпиться в правий нижній кут та показує завантаження і їх прогрес"). The same header
   ("2 loading" → "2 loads complete" / "1 of 2 loads failed"), the same spinner / tick / alert glyphs, Retry on a
   failure, the tick when done. A dataset's load and a metric's load both go in (user, 2026-12-14: «коли в нас метрика
   завантажується, або коли датасет завантажується … воно має туди додаватися»); it opens collapsed — the page passes
   open false first — and unfolds on the header.

   The time of a dataset's or a metric's load is not known, so its row shows no percentage: it says what is happening
   now, in three steps that go round as long as it runs (steps, or the kind's own IK.DLT_STEPS — the Add Metric moment's
   status line), a moving bar under
   them (progress 'bar') or the words alone ('words') (user, 2026-12-14: «не може бути незрозуміло, скільки часу …
   лоадінг з змінними словами»). A row with pct (a file's upload) keeps the bar and the percentage.

   It holds no timer for the progress: the page moves it (as the Files page does its uploads). Once every load is done
   and none failed, it calls onDismiss after autoHide ms (4000) — the loaded toast and the list already said so.

     h(IK.DsLoadTray, {
       items: [{ id, title: 'deals', kind: 'dataset' | 'metric' | 'file', icon, pct, steps: [3 × '…'], state: 'loading' | 'done' | 'failed', error }],
       progress: 'bar' | 'words',        // bar (default): a file's % bar, a moving bar for the rest; words: no bar. Either way the
                                         //   changing steps stand on the right of the title, where a percentage would
       noun: ['load', 'loads'],          // the header's word — default load / loads
       verb: 'loading',                  // "2 loading"
       progressLabel: function (it) {},  // the bar's accessible name — default 'Loading <title>'
       open, onOpenChange, onDismiss, onRetry: function (it) {},
       docked: true,                     // false: in the flow, not in the window's corner (the states page)
       autoDismiss: false,               // true: a row that is done leaves by itself, the tray with the last one (IK.LoadsTray)
       label: 'Loads'                    // the region's name
     })
     h(IK.LoadWords, { words })   the three changing steps alone

   The Files page still draws its own tray inline (pages/approved/data-sources_files-landing.html); it is
   the same shape and can move onto this one.                                                         */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* verbatim from the Files page's tray (the original's UPL_SPIN / UPL_CHECK / UPL_ALERT); dlt-metric — a metric's glyph */
  IK.defineIcons({
    'dlt-spin': '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    'dlt-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'dlt-alert': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'dlt-file': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    'dlt-table': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>',
    'dlt-metric': '<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>'
  });

  /* what a load is doing, in the place a file's bar was — for every row, a file's too: three steps going round for as
     long as it runs, as the Add Metric moment's status line (the same ink and sheen), each phrase sliding up and crossfading
     into the next, 2.4s each, never stopping (user, 2026-12-14: «поставити текст в те місце, де в файлах стоїть прогрес. І все
     мало змінюватись»; «зміна … дуже блимає. Вона має бути плавнішою») */
  IK.DLT_STEPS = {
    file: ['Uploading the file…', 'Reading the sheet…', 'Checking the columns…'],
    dataset: ['Connecting to the source…', 'Reading the table…', 'Copying the rows…'],
    metric: ['Waiting for its dataset…', 'Running the query…', 'Counting the value…']
  };
  IK.LoadWords = function LoadWords(p) {
    var words = (p.words || []).slice(0, 3);   /* the loop is three steps long (DsLoadTray.css) */
    return h('span', { className: IK.cx('ik-dlt-steps', p.className) }, words.map(function (t, i) {
      return h('span', { key: i, style: { '--i': i } }, t);
    }));
  };

  /* the bar with no end in sight: DevartUI ProgressBar's own track and fill (bg-surface-chips · bg-primary-gradient, h-1,
     round), the fill running along it — ProgressBar has no indeterminate state (a candidate for дизайн DevartUI) */
  function MovingBar(p) {
    return h('span', { role: 'progressbar', 'aria-label': p.label, 'aria-busy': 'true', className: 'relative block h-1 w-full overflow-hidden rounded-full bg-surface-chips' },
      h('span', { className: 'ik-dlt-bar-fill absolute inset-y-0 rounded-full bg-primary-gradient' }));
  }

  IK.DsLoadTray = function DsLoadTray(p) {
    var items = p.items || [];
    /* every load done, none failed: nothing left to watch — the tray goes by itself after a moment (user, 2026-12-07:
       «якщо ж закрилось то нашо тут»); a failure stays until it is retried or dismissed */
    var allDone = items.length > 0 && items.every(function (u) { return u.state === 'done'; });
    R.useEffect(function () {
      if (p.autoDismiss || !allDone || !p.onDismiss) return;
      var t = setTimeout(p.onDismiss, p.autoHide || 4000);
      return function () { clearTimeout(t); };
    }, [allDone, items.length]);
    if (!items.length) return null;
    var noun = p.noun || ['load', 'loads'];
    var running = items.filter(function (u) { return u.state === 'loading'; }).length;
    var failed = items.filter(function (u) { return u.state === 'failed'; }).length;
    var status = running ? 'loading' : failed ? 'failed' : 'complete';
    var title = running ? running + ' ' + (p.verb || 'loading')
      : failed ? failed + ' of ' + items.length + ' ' + (items.length === 1 ? noun[0] : noun[1]) + ' failed'
      : items.length + ' ' + (items.length === 1 ? noun[0] : noun[1]) + ' complete';
    var tray = h(D.ActivityTray, {
      headerTitle: title,
      headerIcon: status === 'loading'
        ? h(D.Spinner, { size: 'xs', color: 'inherit', 'aria-hidden': true })   /* DevartUI Spinner, not a spun glyph */
        : status === 'failed' ? h(D.StatusMark, { variant: 'error' }) : h(IK.Icon, { name: 'dlt-check' }),
      open: p.open, onOpenChange: p.onOpenChange,
      /* autoDismiss — as LinkAI's tray: a row that is done leaves by itself (DevartUI's own exit), and with the last one the
         tray goes (user, 2026-12-14: «одразу після того, як воно завантажилося … як у LinkAI») */
      autoDismiss: !!p.autoDismiss, autoDismissDelay: p.autoDismiss ? 900 : undefined,
      onDismiss: p.onDismiss, dismissLabel: 'Dismiss ' + noun[1],
      toggleLabel: p.open ? 'Hide the ' + noun[1] : 'Show the ' + noun[1],
      'aria-label': p.label || 'Loads', role: 'region'
    }, items.map(function (u) {
      /* the bar stays — a file's own percentage bar, a moving one for the rest; where the percentage stood, on the right of
         the title, what it is doing now in words going round — for every row, a file too (user, 2026-12-14: «є прогрес бар він
         лишається а там де самі відсотки на файлі на сеті і метриках мав змінюватись текст»); progress 'words': no bar */
      var up = u.state === 'loading', bad = u.state === 'failed', known = up && typeof u.pct === 'number' && p.progress !== 'words';
      var label = p.progressLabel ? p.progressLabel(u) : 'Loading ' + u.title;
      var steps = u.steps || IK.DLT_STEPS[u.kind === 'metric' ? 'metric' : u.kind === 'file' ? 'file' : 'dataset'];
      var words = up ? h(IK.LoadWords, { words: steps, className: 'ik-dlt-steps-end' }) : null;
      var moving = up && !known && p.progress !== 'words' ? h(MovingBar, { label: label }) : null;
      return h(D.ActivityTrayItem, {
        /* the steps go in the title's own line, on its right — not in DevartUI's rightSlot, which stands beside the bar and
           cuts it short: the bar runs the row's full length (user, 2026-12-14: «прогрес мав бути в усю довжину») */
        key: u.id || u.title,
        title: words ? h('span', { className: 'flex w-full min-w-0 items-center justify-between gap-3' }, h('span', { className: 'min-w-0 truncate' }, u.title), words) : u.title,
        icon: u.icon || h(IK.Icon, { name: u.kind === 'metric' ? 'dlt-metric' : u.kind === 'file' ? 'dlt-file' : 'dlt-table' }),
        dismissible: !!p.autoDismiss && u.state === 'done',
        hasProgress: known, progress: known ? u.pct : undefined, description: moving || undefined,
        progressLabel: label,
        errorText: bad ? u.error : undefined,
        rightSlot: bad && p.onRetry ? h(D.LinkButton, { asChild: true },
          h('button', { type: 'button', onClick: function (e) { e.stopPropagation(); p.onRetry(u); } }, 'Retry')) : undefined,
        trailingIcon: up ? undefined : bad
          ? h(IK.Icon, { name: 'dlt-alert', label: 'Failed', className: 'text-fb-red-text' })
          : h(IK.Icon, { name: 'dlt-check', label: 'Done', className: 'text-fb-green' })
      });
    }));
    return p.docked === false ? tray : h('div', { className: 'ik-dlt-dock' }, tray);
  };
  /* ── IK.loads · IK.LoadsTray — one tray for the whole app ─────────────────────────────────────────────────
     Every load — a file's upload, a dataset's load and the metrics that read it — goes into one list kept for the tab
     (IK.useShared 'loads', sessionStorage), so the tray is the same on every page and the loads go on while the person
     moves between pages, until they are in and the tray has gone (user, 2026-12-14: «там можуть попадати … і файли, і
     метрики, і датасети, і воно зберігається поміж сторінок, поки не завантажиться і не закриється»; «як у LinkAI»).
     IK.AppShell draws it, so a page only adds to it:
       IK.loads.addDataset(id, connection?)   a dataset's load started (its status in the datasets store is 'loading')
       IK.loads.removeDataset(id)             it was deleted
       IK.loads.addFiles([{ id, name, type, size }])   uploads; a file lands in IK.useShared('files-landed') when it is in
     The ticker lives here too, one for every page: a loading dataset moves on (a failing connection fails it at 40%), an
     upload moves on; a metric counts for a moment after its dataset is in, one after another. A row that is done leaves by
     itself, the tray with the last one; a failure stays until it is retried or the tray is dismissed. */
  var LOADS = function () { return { open: false, items: [] }; };
  var MX_SEED = function () { return (IK.MXR_METRICS || []).map(function (m) { return Object.assign({}, m); }); };
  function loadsSet(fn) { IK.sharedWrite('loads', fn, LOADS); }
  function dsAll() { return IK.sharedRead('datasets', IK.dsSeedDatasets); }
  function dsOf(it, l) { return (l || dsAll()).filter(function (d) { return d.id === it.id && (!it.connection || d.connection === it.connection); })[0]; }
  function metricsOf(d) {
    return IK.sharedRead('metrics', MX_SEED).filter(function (m) { return m.added && m.source === d.connector && (m.tables || []).indexOf(d.tableId || d.id) !== -1; });
  }
  var METRIC_AFTER = 1500, METRIC_EACH = 1000;   /* the first metric counts 1.5s after its dataset is in, each next 1s later */
  IK.loads = {
    addDataset: function (id, connection) {
      loadsSet(function (s) {
        var has = s.items.some(function (x) { return x.kind === 'dataset' && x.id === id && (!connection || x.connection === connection); });
        return has ? s : Object.assign({}, s, { items: s.items.concat([{ kind: 'dataset', id: id, connection: connection }]) });
      });
    },
    removeDataset: function (id) {
      loadsSet(function (s) { return Object.assign({}, s, { items: s.items.filter(function (x) { return !(x.kind === 'dataset' && x.id === id); }) }); });
    },
    addFiles: function (files) {
      loadsSet(function (s) {
        return Object.assign({}, s, { items: s.items.concat(files.map(function (f, i) {
          var ext = (f.name.split('.').pop() || '').toLowerCase(), ok = ['csv', 'xls', 'xlsx'].indexOf(ext) !== -1;
          return { kind: 'file', key: 'f' + Date.now().toString(36) + i, name: f.name, pct: 0, state: 'uploading', ok: ok,
            err: ok ? '' : 'Unsupported format — upload a .csv, .xls or .xlsx file', file: f };
        })) });
      });
    },
    clear: function () { loadsSet(function (s) { return Object.assign({}, s, { items: [] }); }); }
  };
  /* one step of every load in the list */
  function tick() {
    var s = IK.sharedRead('loads', LOADS);
    if (!s.items.length) return;
    var ids = s.items.filter(function (x) { return x.kind === 'dataset'; });
    function mine(d) { return ids.some(function (x) { return x.id === d.id && (!x.connection || x.connection === d.connection); }); }
    if (dsAll().some(function (d) { return d.status === 'loading' && mine(d); })) {
      IK.sharedWrite('datasets', function (l) {
        return l.map(function (d) {
          if (d.status !== 'loading' || !mine(d)) return d;
          /* a small table lands in a few ticks, a large one crawls; a connection whose last check failed fails it at 40% */
          var pct = Math.min(100, (d.pct || 0) + Math.max(3, Math.min(25, Math.round(300000 / Math.max(d.rows, 1)))));
          var c = IK.ownConnectionByLabel(d.connection);
          if (c && c.status === 'error' && pct >= 40) {
            var msg = d.connector + ' rejected the request: ' + (c.error || 'the connection failed');
            return Object.assign({}, d, { pct: 40, status: 'failed', lastAt: Date.now(), last: 'Just now', error: msg, errors: [{ at: 'Just now', msg: msg }].concat(d.errors || []) });
          }
          return pct >= 100 ? Object.assign({}, d, { pct: 100, status: 'ready', last: 'just now', lastAt: Date.now() }) : Object.assign({}, d, { pct: pct });
        });
      }, IK.dsSeedDatasets);
    }
    var landed = [], now = Date.now(), l = dsAll();
    loadsSet(function (st) {
      var items = st.items.map(function (u) {
        if (u.kind !== 'file' || u.state !== 'uploading') return u;
        var pct = Math.min(100, u.pct + 12 + Math.floor(u.name.length % 7));
        if (pct < 100) return Object.assign({}, u, { pct: pct });
        if (!u.ok) return Object.assign({}, u, { pct: pct, state: 'failed' });
        landed.push(u.file);
        return Object.assign({}, u, { pct: pct, state: 'done', doneAt: now });
      }).filter(function (u) {
        /* off the list once its row has left (DevartUI's exit: 900ms, then its fade) — a dataset when its metrics have too */
        if (u.kind === 'file') return !(u.state === 'done' && now - u.doneAt > 2000);
        var d = dsOf(u, l); if (!d) return false;
        return !(d.status === 'ready' && now - (d.lastAt || 0) > METRIC_AFTER + metricsOf(d).length * METRIC_EACH + 2000);
      });
      return Object.assign({}, st, { items: items });
    });
    if (landed.length) IK.sharedWrite('files-landed', function (f) { return f.concat(landed); }, function () { return []; });
  }
  /* the rows the tray shows for one item of the list: a file; a dataset and, under it, its metrics */
  IK.loadsRows = function (u, l) {
    if (u.kind === 'file') return [{ id: u.key, kind: 'file', title: u.name, pct: u.state === 'uploading' ? u.pct : undefined,
      state: u.state === 'uploading' ? 'loading' : u.state, error: u.err, src: u }];
    var d = u.status ? u : dsOf(u, l); if (!d) return [];
    var st = d.status === 'loading' || d.status === 'queued' ? 'loading' : d.status === 'failed' ? 'failed' : 'done';
    var after = Date.now() - (d.lastAt || 0);
    return [{ id: 'd:' + d.connection + ':' + d.id, kind: 'dataset', title: d.id, state: st, error: d.error, src: d }].concat(metricsOf(d).map(function (m, i) {
      return { id: 'm:' + d.connection + ':' + d.id + ':' + m.id, kind: 'metric', title: m.name,
        state: st === 'failed' ? 'failed' : st === 'loading' || after < METRIC_AFTER + i * METRIC_EACH ? 'loading' : 'done',
        error: st === 'failed' ? 'Its dataset did not load' : undefined };
    }));
  };
  /* extra — datasets a page shows as loading that are not real loads (a review state: Metrics' First load); hidden — no tray here */
  IK.LoadsTray = function LoadsTray(p) {
    var st = IK.useShared('loads', LOADS)[0];
    var l = IK.useShared('datasets', IK.dsSeedDatasets)[0];
    IK.useShared('metrics', MX_SEED);
    var bump = R.useState(0)[1];
    var live = st.items.length > 0;
    R.useEffect(function () {
      if (!live) return;
      var t = setInterval(function () { tick(); bump(function (n) { return n + 1; }); }, 300);
      return function () { clearInterval(t); };
    }, [live]);
    /* hidden: a page that shows its loads itself (the Datasets tab) — the ticker still runs, the corner stays empty */
    if (p.hidden) return null;
    var rows = [];
    st.items.concat(p.extra || []).forEach(function (u) { rows = rows.concat(IK.loadsRows(u, l)); });
    var files = rows.length > 0 && rows.every(function (r) { return r.kind === 'file'; });
    return h(IK.DsLoadTray, {
      items: rows, autoDismiss: true, progress: p.progress,
      noun: files ? ['upload', 'uploads'] : ['load', 'loads'], verb: files ? 'uploading' : 'loading',
      progressLabel: function (r) { return (r.kind === 'file' ? 'Uploading ' : 'Loading ') + r.title; },
      open: st.open, onOpenChange: function (o) { loadsSet(function (x) { return Object.assign({}, x, { open: o }); }); },
      onDismiss: function () { loadsSet(function () { return { open: false, items: [] }; }); if (p.onDismissExtra) p.onDismissExtra(); },
      onRetry: function (r) {
        if (r.kind === 'file') loadsSet(function (x) { return Object.assign({}, x, { items: x.items.map(function (u) { return u.key === r.id ? Object.assign({}, u, { state: 'uploading', pct: 0, ok: true, err: '' }) : u; }) }); });
        else if (r.kind === 'dataset') IK.sharedWrite('datasets', function (ds) { return ds.map(function (d) { return d.id === r.src.id && d.connection === r.src.connection ? Object.assign({}, d, { status: 'loading', pct: 0, error: null }) : d; }); }, IK.dsSeedDatasets);
      },
      label: 'Loads'
    });
  };
})();
