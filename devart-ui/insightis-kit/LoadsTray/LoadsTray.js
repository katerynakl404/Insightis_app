/* LoadsTray — one loads tray for the whole app, and the list it shows. Every load — a file's upload, a dataset's load and
   the metrics that read it — goes into one list kept for the tab (IK.useShared 'loads', sessionStorage), so the tray is the
   same on every page and the loads go on while the person moves between pages, until they are in and the tray has gone
   (user, 2026-12-14: «там можуть попадати … і файли, і метрики, і датасети, і воно зберігається поміж сторінок, поки не
   завантажиться і не закриється»; «як у LinkAI»). IK.AppShell draws it, so a page only adds to it:

     IK.loads.addDataset(id, connection?)            a dataset's load started (its status in the datasets store is 'loading')
     IK.loads.removeDataset(id)                      it was deleted
     IK.loads.addFiles([{ id, name, type, size }])   uploads; a file lands in IK.useShared('files-landed') when it is in
     IK.loads.clear()
     IK.loadsRows(item, datasets)                    the tray's rows for one item of the list (a file; a dataset + its metrics)
     h(IK.LoadsTray, { extra, onDismissExtra, hidden, progress, placement, strategy })   drawn by IK.AppShell — extra: rows a page shows as loading
                                                     that are not real loads (Metrics' First load); hidden: the ticker runs,
                                                     the corner stays empty (the Datasets tab shows its loads itself)

   The ticker lives here, one for every page: a loading dataset moves on (a failing connection fails it at 40%), an upload
   moves on; a metric counts for a moment after its dataset is in, one after another. A row that is done leaves by itself,
   the tray with the last one; a failure stays until it is retried or the tray is dismissed. The tray itself is
   IK.DsLoadTray (DevartUI ActivityTray, docked in the corner). Split out of DsLoadTray.js, 2026-12-15. */
(function () {
  'use strict';
  var IK = window.InsightisKit, R = window.React, h = IK.h;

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
      items: rows, autoDismiss: true, progress: p.progress, placement: p.placement, strategy: p.strategy,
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
