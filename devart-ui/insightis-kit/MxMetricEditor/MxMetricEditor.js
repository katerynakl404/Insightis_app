/* MxMetricEditor — making a metric from a dataset, the heart of the Datasets + Metrics concept (Pavel Shytkov's mockup:
   metrics/create — CreateMetric, MetricPicker, AboutPanel, DataPanel, MetricPreview, create-model). Two parts:

     IK.MxMetricPicker   "Add a metric" (DevartUI Modal): Create your own metric first (IK.MxBrowseCard — the kit's
                         dashed card), then the library — search, the sources (FilterChips), each metric Add (what is already added is not offered),
                         or "Not connected" where its source is not
     IK.MxMetricEditor   the full screen (IK.FullScreenLayer): the preview on the left — the value
                         (DevartUI StatTile), the rows the metric reads (IK.DataPreviewGrid); on the right About and Data:
                           About  Name · Alias (follows the name until edited; Latin letters, digits, underscores; unique)
                                  · Definition (1500 max, counted; Generate Definition with AI) — the fields as the
                                  approved metric dialog (IK.MxMetricDialog) draws them, each with its own label
                           Data   Connection (none chosen at first; one whose last check failed can't be) · Dataset —
                                  the connection's datasets (none → says so; they are made on Data Sources) · Measure (a number column, or Number of
                                  rows) · Dimensions (the text columns, each on or off) · Date and Time
                         Cancel · Save Metric in a divided footer, as a page or over it; Save Metric waits for a name, a
                         table, a measure and a valid alias. Closing with changes asks
                         first. A table still loading or whose last load failed says so over the preview.

     h(IK.MxMetricPicker, { open, onOpenChange, metrics, connections, source, mine(id), onAdd(m), onCreateOwn() })
     h(IK.MxMetricEditor, { open, metric (edit) | null (new), source, connection (the one it starts on), connections, datasets, metrics,
                           onSave(metric), onClose })                                      */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  var ROWS = '__rows';
  /* a dataset's columns: the catalog table's, or what the builder chose, or — for a source with no catalog here — a
     plain set so the editor still has something to offer */
  IK.mxeColumnsOf = function (d) {
    if (!d) return [];
    if (d.colList && d.colList.length) return d.colList;
    var t = IK.dsTable(d.tableId || d.id);
    if (t) return t.cols;
    return [{ n: 'Id', t: 'bigint', k: 'key' }, { n: 'Name', t: 'text' }, { n: 'Stage', t: 'text' }, { n: 'Amount', t: 'numeric' },
      { n: 'CreatedAt', t: 'timestamp' }, { n: 'UpdatedAt', t: 'timestamp', k: 'change' }];
  };
  function measures(cols) { return cols.filter(function (c) { return IK.dsRoleOf(c) === 'value'; }); }
  function dims(cols) { return cols.filter(function (c) { return IK.dsRoleOf(c) === 'dim' && c.t === 'text'; }); }
  function dates(cols) { return cols.filter(function (c) { return IK.dsRoleOf(c) === 'time'; }); }
  function slug(s) { return String(s).trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); }
  function uniqueAlias(name, metrics, own) {
    var base = slug(name) || 'metric', a = base, n = 2;
    while (metrics.some(function (m) { return m.alias === a && m.alias !== own; })) a = base + '_' + n++;
    return a;
  }
  IK.mxeAliasProblem = function (alias, own, metrics) {
    if (!alias.trim()) return 'Alias is required';
    if (alias.length > 100) return 'Alias must be 100 characters or fewer';
    if (!/^[A-Za-z0-9_]+$/.test(alias)) return 'Use only Latin letters, digits and underscores';
    if (alias !== own && metrics.some(function (m) { return m.alias === alias; })) return 'This alias is already in use';
    return null;
  };

  function Section(p) {
    return h('section', { className: 'flex flex-col gap-2' },
      /* one form, one label and one field size: a FieldLabel's look (md — not exported by the bundle: Typography label14 + RequiredMark), as Name, Alias and Definition above, its
         required mark on what Save needs (user, 2026-12-08: «обов'язкові поля тепер позначай астеріксом», «перевір розміри
         полів - в рамках форми мали бути однакові») */
      h(D.Typography, { element: 'label', textStyle: 'label14', textColor: 'body', htmlFor: p.htmlFor }, p.title, p.required ? h(D.RequiredMark) : null), p.children);
  }

  var ADD_DS = '__add-dataset';
  /* ── Add a metric ── */
  /* the own-metric row's mark: a connector mark's box (sm), a plus in it — the rows' marks stay one column */
  var OWN_MARK = D.connectorLogoVariants({ size: 'sm' });
  IK.MxMetricPicker = function MxMetricPicker(p) {
    IK.mxAdding.use();   /* concept: the add's moment (IK.MxLoadAnim) */
    var q = R.useState(''), query = q[0], setQuery = q[1];
    var f = R.useState('all'), src = f[0], setSrc = f[1];
    R.useEffect(function () { if (p.open) { setQuery(''); setSrc(p.source || 'all'); } }, [p.open, p.source]);
    /* only what can still be added: a metric already in My metrics is not offered again (user, 2026-12-08: «в чому сенс тут
       показувати додані?» — an action never available is not shown) */
    /* p.onlySource: one connection's window (Create Dataset's What is it for?) — its source's metrics only, no source chips */
    var all = (p.metrics || []).filter(function (m) { return !m.custom && !p.mine(m.id) && (!p.onlySource || m.source === p.source); });
    var sources = []; all.forEach(function (m) { if (sources.indexOf(m.source) === -1) sources.push(m.source); });
    var shown = all.filter(function (m) {
      var t = query.trim().toLowerCase();
      return (src === 'all' || m.source === src) && (!t || (m.name + ' ' + m.desc).toLowerCase().indexOf(t) !== -1);
    });
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'lg' },
        /* p.own: the first card as another way in (Create Dataset: a custom dataset — user, 2026-12-09: «пошук, можливість створити
           кастомний просто датасет, або … підключити конкретну метрику, і датасет ми створимо за тебе»), with p.title / p.description */
        h(D.ModalHeader, null, h(D.ModalTitle, null, p.title || 'Add metric'),
          h(D.ModalDescription, null, p.description || (p.libraryOnly ? 'Take one from the library' : 'Take one from the library, or make your own from a dataset'))),
        /* p.progress: a step of a longer flow (Create Dataset's Step 2 of 2) under the title */
        p.progress || null,
        h(D.ModalBody, null,
          h('div', { className: 'flex flex-col gap-4' },
            h(D.SearchInput, { size: 'md', placeholder: p.searchPlaceholder || 'Search metrics…', value: query, onValueChange: setQuery, onClear: function () { setQuery(''); }, 'aria-label': 'Search metrics' }),
            sources.length < 2 ? null : h(D.FilterChips, { value: src, onValueChange: function (v) { if (v) setSrc(v); },
              items: [{ value: 'all', label: 'All', count: all.length }].concat(sources.map(function (s) { return { value: s, label: s, count: all.filter(function (m) { return m.source === s; }).length }; })) }),
            /* making one's own is an option of its own, the first row of the list in the library rows' shape — not the
               footer's primary, which read as "go on" (user, 2026-12-08: «права кнопка наче перехід далі, а створення
               кастомної метрики це окремий варіант») */
            /* the whole card is the way in (user, 2026-12-08: «зроби її очевидною, клікабельно повністю карткою»): DevartUI's
               clickable Card (elevated), the illustration's square slot first (p.ownArt — the illustration comes later; till
               then a small drawing in the brand tint: a metric card with its line and a plus — the bare plus read as a button, user 2026-12-09: «виглядає жахливо»), then the title and what it does, a chevron at the end — the template
               galleries' "start from scratch" tile, laid out as a row */
            /* p.own (What is it for?): the custom dataset is one more row of the list, in the library rows' own shape — an
               outline Card row, a small neutral mark, the name and what it does, a chevron; no illustration, no tinted tile
               (user, 2026-12-09: «іконка виглядає жахливо … бракує мінімалістичного дизайну») */
            p.own ? h(D.Card, { variant: 'outline', role: 'button', tabIndex: 0, 'aria-label': p.own.title + ' — ' + p.own.description, className: IK.cx('ik-mxe-row cursor-pointer', D.focusRing),
                onClick: p.onCreateOwn, onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (p.onCreateOwn) p.onCreateOwn(); } } },
              h('span', { className: IK.cx(OWN_MARK, 'border border-stroke bg-surface-page text-ink-secondary'), 'aria-hidden': 'true' }, h(IK.Icon, { name: 'plus', size: 14 })),
              h('div', { className: 'flex min-w-0 flex-1' }, h(D.TableRowName, { name: p.own.title, second: p.own.description })),
              h(IK.Icon, { name: 'chevron-right', size: 16, className: 'shrink-0 text-ink-secondary' }))
            : p.libraryOnly || p.onSkip ? null : h(IK.Locked,   /* p.onSkip (a dataset's flow): the library's metrics or Skip to the dataset, no metric of one's own (user, 2026-12-10: «в датасеті ми керуємося тільки датасетом. Забери звідти можливість перейти на створення метрики») */ { feature: 'metrics', surface: 'modal', marker: 'none' },
              h(D.Card, { variant: 'elevated', role: 'button', tabIndex: 0, 'aria-label': p.own ? p.own.title + ' — ' + p.own.description : 'Create Metric — your own metric from a dataset', className: IK.cx('cursor-pointer', D.focusRing),
                  onClick: p.onCreateOwn, onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (p.onCreateOwn) p.onCreateOwn(); } } },
                /* the row inside the card's own padding — the Card itself is not re-laid out */
                h('div', { className: 'flex items-center gap-4' },
                h('span', { className: 'ik-mxe-own-art', 'aria-hidden': 'true' }, p.ownArt || OWN_ART),
                h('div', { className: 'flex min-w-0 flex-1 flex-col gap-0.5' },
                  h(D.Typography, { element: 'span', textStyle: 'title16', textColor: 'primary' }, p.own ? p.own.title : 'Create your own metric'),
                  h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, p.own ? p.own.description : 'From a dataset — its measure, dimensions and time')),
                h(IK.Icon, { name: 'chevron-right', size: 16, className: 'shrink-0 text-ink-secondary' })))),
            shown.length ? h('div', { className: 'flex flex-col gap-2' }, shown.map(function (m) {
              var connected = (p.connections || []).some(function (c) { return c.name === m.source; });
              return h(D.Card, { key: m.id, variant: 'outline', className: 'ik-mxe-row' },
                h(IK.ConnectorMark, { connector: m.source, size: 'sm' }),
                h('div', { className: 'flex min-w-0 flex-1' }, h(D.TableRowName, { name: m.name, second: m.source + (m.desc ? ' · ' + m.desc : '') })),
                /* not connected: grey dot + Body/12, as the provider card says it (IK.MxProviderCard) */
                !connected ? h('div', { className: 'inline-flex shrink-0 items-center gap-1' },
                    h('span', { className: 'size-1.5 flex-none rounded-full bg-ink-inactive', 'aria-hidden': 'true' }),
                    h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Not connected'))
                  : IK.mxAdding.is(m.id) ? h(IK.MxAddMoment, { id: m.id })   /* concept: the add's moment (IK.MxLoadAnim) */
                  : h(IK.Locked, { feature: 'metrics', surface: 'modal', marker: 'none' },
                    h(D.Button, { variant: 'secondary', size: 'xs', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }), onClick: function () { p.onAdd(m); } }, 'Add Metric')));
            })) : all.length ? h(D.StatusView, IK.mxrNoMatch({ size: 'md' }))
              : p.onlySource && !(p.metrics || []).some(function (m) { return !m.custom && m.source === p.source; }) ? h(D.StatusView, { surface: 'embedded', size: 'md', title: 'No library metrics for ' + p.source, description: p.onSkip ? 'Skip to choose the tables yourself' : 'Make a custom dataset above' })
              : h(D.StatusView, { surface: 'embedded', size: 'md', title: 'Every library metric is added', description: p.onSkip ? 'Skip to choose the tables yourself' : p.libraryOnly ? 'Make your own from the Add Metric menu' : 'Make your own from a dataset above' }))),
        h(D.ModalFooter, null,
          p.onBack ? h(D.Button, { variant: 'secondary', size: 'sm', className: 'me-auto', onClick: p.onBack }, 'Back') : null,
          /* p.onSkip: go on without a metric — the custom dataset (user, 2026-12-09: «замість опції Custom Dataset … опцію Skip. Вниз») */
          /* the footer's order: Cancel, then the way forward — Skip, primary, last (user, 2026-12-10: «скіп праймарі — чому кенсел на
             другому місці раптом») */
          h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { p.onOpenChange(false); } }, p.onBack ? 'Cancel' : 'Close'),
          /* named for where it lands, not for the step it leaves (user, 2026-12-17: «недостатньо очевидно, що
             пропустити цей крок приведе тебе одразу на створення датасету») */
          p.onSkip ? h(D.Button, { variant: 'primary', size: 'sm', onClick: p.onSkip }, 'Skip to Create Dataset') : null)));
  };

  /* ── the editor ── */
  function draftOf(m, conns, datasets) {
    if (!m) {
      /* a new one starts blank: nothing chosen for the person (user, 2026-12-08: «чому предзаповнене») */
      return { conn: null, table: null, measure: null, dimOff: [], date: '', name: '', alias: '', aliasEdited: false, desc: '', verified: false };
    }
    var c = conns.filter(function (x) { return x.name === m.source; }).map(function (x) { return x.label || x.name; });
    var d = datasets.filter(function (x) { return (m.tables.indexOf(x.id) !== -1 || m.tables.indexOf(x.tableId) !== -1) && c.indexOf(x.connection) !== -1; })[0];
    var cols = IK.mxeColumnsOf(d), ms = measures(cols), ds = dates(cols);
    return { conn: d ? d.connection : c[0] || null, table: d ? d.id : null, measure: m.def ? m.def.measure : ms[0] ? ms[0].n : ROWS,
      dimOff: m.def ? m.def.dimOff : [], date: m.def ? m.def.date : ds[0] ? ds[0].n : '', name: m.name, alias: m.alias, aliasEdited: true, desc: m.desc || '', verified: !!m.verified };
  }

  /* the own-metric card's placeholder drawing (56px slot): a card, its value line, a plus badge — tokens only */
  var OWN_ART = h('svg', { viewBox: '0 0 56 56', fill: 'none' },
    h('rect', { x: 9, y: 13, width: 32, height: 26, rx: 5, style: { fill: 'hsl(var(--surface-card))', stroke: 'color-mix(in srgb, hsl(var(--brand-primary)) 30%, transparent)' }, strokeWidth: 1.5 }),
    h('rect', { x: 14, y: 18, width: 10, height: 2.5, rx: 1.25, style: { fill: 'color-mix(in srgb, hsl(var(--brand-primary)) 35%, transparent)' } }),
    h('polyline', { points: '14,33 20,27.5 25,30 31,23.5 36,26', style: { stroke: 'hsl(var(--brand-primary))' }, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
    h('circle', { cx: 41, cy: 39, r: 8, style: { fill: 'hsl(var(--brand-primary))', stroke: 'hsl(var(--surface-card))' }, strokeWidth: 2 }),
    h('path', { d: 'M41 35.5v7M37.5 39h7', style: { stroke: 'hsl(var(--surface-card))' }, strokeWidth: 1.75, strokeLinecap: 'round' }));

  /* review: a new metric's form Empty or Filled (user, 2026-12-10: «зроби порожню та заповнену форму») — app state the
     ReviewBar sets (IK.setMxEditorFill), as the theme store; Filled = a whole draft on the first ready dataset */
  var FILL = 'empty', fillSubs = [];
  IK.setMxEditorFill = function (v) { if (v === FILL) return; FILL = v; fillSubs.slice().forEach(function (fn) { fn(v); }); };
  function useFill() {
    var s = R.useState(FILL), v = s[0], setV = s[1];
    R.useEffect(function () { fillSubs.push(setV); setV(FILL); return function () { fillSubs = fillSubs.filter(function (f) { return f !== setV; }); }; }, []);
    return v;
  }
  function filledDraft(conns, datasets, metrics) {
    var ok = conns.filter(function (c) { return c.status !== 'error'; }).map(function (c) { return c.label || c.name; });
    var ready = datasets.filter(function (d) { return ok.indexOf(d.connection) !== -1 && d.status !== 'disconnected' && IK.mxeColumnsOf(d).length; });
    var d = ready.filter(function (x) { return x.id === 'app_users'; })[0] || ready[0];
    if (!d) return null;
    var cols = IK.mxeColumnsOf(d), ds = dates(cols), name = 'New users';
    return { conn: d.connection, table: d.id, measure: ROWS, dimOff: [], date: ds[0] ? ds[0].n : '', name: name, alias: uniqueAlias(name, metrics),
      aliasEdited: false, desc: 'People who signed up, by day', verified: false };
  }

  IK.MxMetricEditor = function MxMetricEditor(p) {
    var fill = useFill();
    var conns = p.connections || [], datasets = p.datasets || [], metrics = p.metrics || [], existing = p.metric || null;
    var s = R.useState(function () { return draftOf(existing, conns, datasets); }), dr = s[0], setDr = s[1];
    var init = R.useRef(null);
    /* the filled form is kept (user, 2026-12-10: «зберігай заповнений стан»): a reload, a flip of the ReviewBar, the check's
       page and back bring the draft back; it goes on save or on a confirmed Cancel */
    var DKEY = 'insightis.mxdraft:' + (existing ? existing.id : 'new');
    function forget() { try { sessionStorage.removeItem(DKEY); } catch (e) {} }
    R.useEffect(function () { if (p.open && init.current) { try { sessionStorage.setItem(DKEY, JSON.stringify(dr)); } catch (e) {} } }, [dr]);
    R.useEffect(function () {
      if (!p.open) return;
      var d0 = draftOf(existing, conns, datasets);
      if (!existing && p.source) { var c = conns.filter(function (x) { return x.name === p.source && x.status !== 'error'; })[0]; if (c) d0.conn = c.label || c.name; }
      /* made for one connection (its group head's or its details' Add Metric): on it, unless its last check failed */
      if (!existing && p.connection) { var pc = conns.filter(function (x) { return (x.label || x.name) === p.connection && x.status !== 'error'; })[0]; if (pc) d0.conn = p.connection; }
      /* opened from a dataset (the Library's "Data: <table>"): on the connection that has it, the table chosen */
      if (!existing && p.table) { var dt = datasets.filter(function (x) { return x.id === p.table && (!p.source || x.connector === p.source); })[0]; if (dt) { d0.conn = dt.connection; d0.table = dt.id; } }
      init.current = JSON.stringify(d0);
      var kept = null; try { kept = JSON.parse(sessionStorage.getItem(DKEY) || 'null'); } catch (e) {}
      if (kept && JSON.stringify(kept) === init.current) kept = null;   /* an untouched form is not a draft to bring back */
      /* nor is the review's Filled draft — on Empty it goes (user, 2026-12-10: «емпті не емпті») */
      if (kept && !existing && fill !== 'filled') { var fd = filledDraft(conns, datasets, metrics); if (fd && JSON.stringify(kept) === JSON.stringify(fd)) kept = null; }
      setDr(kept || (!existing && fill === 'filled' && filledDraft(conns, datasets, metrics)) || d0);
    }, [p.open, existing && existing.id]);
    /* the ReviewBar's Form flipped while it is open: that state, now */
    var fillSeen = R.useRef(fill), fn = R.useState(0), fillN = fn[0], setFillN = fn[1];
    R.useEffect(function () {
      if (fillSeen.current === fill) return; fillSeen.current = fill;
      if (!p.open || existing) return;
      forget(); var d0 = JSON.parse(init.current || 'null') || draftOf(null, conns, datasets);
      setDr(fill === 'filled' ? filledDraft(conns, datasets, metrics) || d0 : d0); setFillN(function (n) { return n + 1; });
    }, [fill]);
    /* a dataset made from here (New Dataset) is chosen as it arrives */
    var prevIds = R.useRef(null);
    R.useEffect(function () {
      var ids = datasets.map(function (d) { return d.connection + '/' + d.id; });
      if (prevIds.current && p.open) {
        var fresh = datasets.filter(function (d) { return prevIds.current.indexOf(d.connection + '/' + d.id) === -1 && d.connection === dr.conn; })[0];
        if (fresh) setDr(function (x) { return Object.assign({}, x, { table: fresh.id, measure: null, dimOff: [], date: '' }); });
      }
      prevIds.current = ids;
    }, [datasets.length]);

    function patch(o) {
      setDr(function (x) {
        var n = Object.assign({}, x, o);
        if (!existing && o.name !== undefined && !n.aliasEdited) n.alias = o.name.trim() ? uniqueAlias(o.name, metrics) : '';
        return n;
      });
    }
    var connObj = conns.filter(function (c) { return (c.label || c.name) === dr.conn; })[0];
    var mine = datasets.filter(function (d) { return d.connection === dr.conn; });
    var ds = mine.filter(function (d) { return d.id === dr.table; })[0];
    var sh = R.useState(false), shareOn = sh[0], setShareOn = sh[1];   /* send it where its dataset is shared */
    var cols = IK.mxeColumnsOf(ds);
    /* a field with ONE possible answer fills itself once the field above it is chosen — the only dataset of the connection,
       the only measure of the dataset (user, 2026-12-09: «чому б якщо лише один варіант не ставити його?»); a new metric
       still starts with nothing chosen (Connection is the person's first pick, 2026-12-08: «чому предзаповнене») */
    R.useEffect(function () {
      if (dr.conn && !dr.table && mine.length === 1) patch({ table: mine[0].id });
      else if (ds && !dr.measure && measures(cols).length === 0) patch({ measure: ROWS });
    }, [dr.conn, dr.table, dr.measure, mine.length]);
    var aliasErr = dr.alias || existing ? IK.mxeAliasProblem(dr.alias, existing ? existing.alias : null, metrics) : null;
    var complete = !!dr.name.trim() && !!String(dr.alias || '').trim() && !!ds && !!dr.measure;
    var canSave = complete && !aliasErr;
    /* Save Metric is never disabled (user, 2026-12-08: «не дізейбли … щоб … ерором його підсвітити»): pressed with a
       required field empty, each one says so in its own error (DevartUI isInvalid + errorText) */
    var tr = R.useState(false), tried = tr[0], setTried = tr[1];
    var miss = tried ? { name: !dr.name.trim(), alias: !String(dr.alias || '').trim(), conn: !dr.conn, table: !!dr.conn && !ds, measure: !!ds && !dr.measure } : {};
    var dirty = init.current !== JSON.stringify(dr);
    var guard = IK.useUnsavedGuard(!!p.open && dirty, { title: existing ? 'Discard your changes?' : 'Discard this metric?' });
    function close() { guard.ask(function () { forget(); p.onClose(); }); }
    var vstep = IK.useMxVerifyStep({ existing: existing, onSave: function (m) { forget(); p.onSave(m, shareOn ? dsWsNames : null); } });   /* MxVerifyStep: the verification variants under review */
    /* the value the preview shows is the value the saved metric carries (none yet while its table's first load runs) */
    var waiting = !!ds && (ds.status === 'queued' || (ds.status === 'loading' && ds.last === 'Never'));
    var pts = [], shown = null;
    if (ds && dr.measure) {
      var seed = (ds.id + dr.measure).length;
      /* a smooth twelve months seeded by the table and the measure (the Metrics concept's own generator) */
      for (var i = 0; i < 24; i++) pts.push(Math.max(2, (20 + seed) * (1 + .035 * i) + Math.sin(i * .9 + seed) * (20 + seed) * .09 + Math.cos(i * 2.3 + seed * 1.7) * (20 + seed) * .04));
      shown = dr.measure === ROWS ? ds.rows.toLocaleString('en-US') : '$' + (Math.round(pts[pts.length - 1] * 1.37 * 10) / 10) + 'K';
    }
    /* an edited metric that still reads the same table and measure keeps its own value */
    var same = existing && existing.value && existing.trend && init.current && (function (i) { return i.table === dr.table && i.measure === dr.measure; })(JSON.parse(init.current));
    if (same) { shown = existing.value; pts = existing.trend; }
    /* the date the chart is counted by: the one chosen, else the table's first date column; a table with none is charted by its loads */
    function dateOf() { return dr.date || (dates(cols)[0] || {}).n || ''; }
    function verifyCtx() { return { preview: preview, dataset: ds && ds.id, measure: dr.measure === ROWS ? 'Number of rows' : dr.measure, dims: dims(cols).filter(function (c) { return dr.dimOff.indexOf(c.n) === -1; }).map(function (c) { return c.n; }), date: dateOf(), cols: shownCols || [] }; }
    function save(how) {
      /* a field it still needs: say so where it is — scrolled to and focused, the page scrolls now and it may be out of sight (user, 2026-12-09: «кнопка превью не працює») */
      if (!canSave) { setTried(true); setTimeout(function () { var first = !dr.conn ? 'ik-mxe-conn' : !ds ? 'ik-mxe-ds' : !dr.name.trim() ? 'ik-mxe-name' : 'ik-mxe-alias';   /* the form's own order: the data first */
        var el = document.getElementById(first) || document.querySelector('[aria-invalid="true"]'); if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (el.focus) el.focus({ preventScroll: true }); } }, 0); return; }
      (vstep.active ? function (m) { if (typeof how === 'string') vstep.decide(m, how); else vstep.open(m, verifyCtx()); } : p.onSave)({
        id: existing ? existing.id : 'custom_' + slug(dr.name) + '_' + Date.now().toString(36),
        name: dr.name.trim(), alias: dr.alias || uniqueAlias(dr.name, metrics), desc: dr.desc.trim() /* optional: none written, none shown (user, 2026-12-09) */,
        source: connObj ? connObj.name : existing && existing.source, connection: dr.conn, tables: [ds.id], custom: existing ? !!existing.custom : true,
        category: existing ? existing.category : 'Custom', kind: dr.measure === ROWS ? 'Count' : 'Value',
        def: { measure: dr.measure, dimOff: dr.dimOff, date: dateOf() },
        /* the switch in the form: kept as it was when unchanged, today's mark when turned on here */
        verified: dr.verified ? (existing && existing.verified) || { by: 'Kateryna K.', at: 'Today' } : null,
        value: waiting ? '—' : shown, trend: pts
      });
    }

    /* ── the preview ── */
    var preview;
    if (!ds || !dr.measure) {
      preview = h(D.StatusView, { surface: 'embedded', size: 'lg', title: 'Preview',
        description: !conns.length ? 'Connect a data source to make a metric from its data'
          : !ds ? 'Choose a connection and a table to see the metric' : 'Choose a measure to see the metric' });
    } else {
      var shownCols = cols.filter(function (c) { return c.n === dateOf(); })
        .concat(dims(cols).filter(function (c) { return dr.dimOff.indexOf(c.n) === -1; }))
        .concat(dr.measure === ROWS ? [] : cols.filter(function (c) { return c.n === dr.measure; }));
      /* the value and the rows it reads — nothing else (user, 2026-12-08: «превью метрики виглядає дуже складно»): the
         value with its chart (IK.MxValue), the rows the Create Dataset preview's grid; a table still loading or failed says so in
         one status line */
      preview = h('div', { className: 'flex flex-col gap-4' },
        waiting ? h(D.StatusLine, { variant: 'neutral' }, ds.id + ' is still loading. The metric gets its values when the first load finishes — you can save it now.')
          : ds.status === 'failed' ? h(D.StatusLine, { variant: 'error' }, 'The last load of ' + ds.id + ' failed. ' + (ds.error ? ds.error.replace(/\.?$/, '. ') : '') + 'The values are from ' + IK.mxrWhen(ds) + '.')
          /* the value over time as Metric details shows it (IK.MxValue: the value, its change, 3M · 6M · 12M, the chart) —
             the chart was dropped with the rest and came back (user, 2026-12-09: «де дівається графік на сторінці») */
          /* the view as tabs over the card (user, 2026-12-09: «таби … над секцію») — the rule under them runs the whole width,
             the tabs hug their labels, as on Data Sources and Metrics (user, 2026-12-09: «полоска нижня мала бути на всю ширину,
             але таби – hug content») — Chart · Chart & Table · SQL */
          /* the value as Metric details shows it, its switches included — one look wherever a metric is charted (user, 2026-12-10: «уніфікуй») */
          : h(IK.MxValue, { metric: { id: existing ? existing.id : 'new', name: dr.name.trim() || 'Untitled metric', value: shown, trend: pts, def: { date: dateOf() } }, big: !p.asPage /* full screen: the switches the check shows next (md), one size through the flow (user, 2026-12-15: «чому не консистентні розміри») */ }),
        shownCols.length ? h(IK.DataPreviewGrid, { label: 'Rows the metric reads', columns: shownCols, rows: 8, emptyText: waiting ? 'No data yet — it appears after the first load' : undefined }) : null);
    }

    /* ── Data ── */
    var connOptions = conns.map(function (c) {
      /* as the approved metric dialog lists connections: "Marketing Hub (HubSpot)" */
      return { id: c.label || c.name, label: (c.label || c.name) + (c.label && c.label !== c.name ? ' (' + c.name + ')' : '') /* no 'PostgreSQL (PostgreSQL)' */ + (c.status === 'error' ? ' — Last check failed' : ''), disabled: c.status === 'error' };
    });
    /* the form in three parts — where the data is · how it is counted · what it is called — parted by rules alone, with a
       step more air round each (user, 2026-12-15: «з тайтлами і дивайдерами виглядає дуже складно … можемо чисто дивайдером
       залишити … по спейсу погратися»; headings Data · Calculation · About were tried the same day) */
    var PART = h(D.Separator, { className: 'my-1' });
    var data = h('div', { className: 'flex flex-col gap-5' },
      h(Section, { title: 'Connection', required: true },
        /* one dropdown with a search (user, 2026-12-09: «дай просто дроп з пошуком») of the connections one HAS; a new one is
           made from Create New Connection under it (user, 2026-12-09: «мав показувати тільки коннекшени, які вже створені. І
           кнопку Create New Connection») — the connection form, the dataset made for the metric by itself */
        (function () {
          /* the list the approved Create Metric dialog already has (IK.MxMetricDialog): one line, 'Marketing Hub (HubSpot)' — no marks,
             no second line (user, 2026-12-09: «просто дай список коннекшенів … чого ти придумуєш велосипед»); a new connection is the
             list's LAST option, and the only one when a search finds nothing (user, 2026-12-09: «створення нового коннекшену має бути
             в списку коннекшенів … а не окремою кнопкою під дропом») — it opens the New connection page */
          /* the action row in DevartUI's accent recipe — link ink, a leading plus (user, 2026-12-09: «кольору лінка хайлайтом …
             паттерном перевикористовуваним»): option.variant 'accent' + icon, D.actionOptions until the bundle reads them */
          var CREATE = { id: '__create', label: 'Create New Connection', create: true, variant: 'accent', icon: h(IK.Icon, { name: 'plus', size: 16 }) };
          var opts = connOptions.concat([CREATE]);
          var current = opts.filter(function (o) { return o.id === dr.conn; })[0] || null;
          /* keyed by the Form switch: a flip starts the field afresh — its typed text goes too */
          return h(IK.Fragment, { key: 'conn-' + fillN }, h(D.Autocomplete, { id: 'ik-mxe-conn', size: 'md', 'aria-label': 'Connection', placeholder: conns.length ? 'Select a connection' : 'No connections yet',
            options: opts, value: current, disableClearable: true, openOnFocus: true, noOptionsText: 'No connections found',
            isInvalid: !!miss.conn, errorText: 'Select a connection',   /* DevartUI Autocomplete's error, as an input's: red border, the line under it */
            getOptionLabel: function (o) { return o.label; }, isOptionEqualToValue: function (a, b) { return a.id === b.id; },
            getOptionDisabled: function (o) { return !!o.disabled; },
            filterOptions: function (list, st) { var q = (st.inputValue || '').trim().toLowerCase();
              return list.filter(function (o) { return o.create || !q || o.label.toLowerCase().indexOf(q) !== -1; }); },
            onChange: function (e, v) {
              if (!v) return;
              if (v.create) { location.href = IK.wsHref('approved/data-sources_connections-landing.html', { connect: 1, w: null, tab: null }); return; }
              patch({ conn: v.id, table: null, measure: null, dimOff: [], date: '' });
            } }));
        })()),
      /* a metric reads a DATASET — named so, as Metric details' row (user, 2026-12-08: «тейбл ?», «що це таке?») */
      dr.conn ? h(Section, { title: 'Dataset', required: true },
        /* each by its table's name, as the dataset builder lists tables; a second dataset of one table adds its own name */
        /* the Connection field's own shape (user, 2026-12-09: «перевір, що в датасеті так само»): a search, the datasets one
           line each, Create New Dataset the last row in the accent recipe — kept when a search finds nothing */
        (function () {
          var opts = mine.map(function (d) {
            /* by its own name, as its row on Data Sources (audit, 2026-12-08: one name for a dataset everywhere); the table
               it comes from after it when the two differ */
            var from = d.origin && d.origin.toLowerCase().replace(/[^a-z0-9]/g, '') !== String(d.id).toLowerCase().replace(/[^a-z0-9]/g, '') ? ' (from ' + d.origin + ')' : '';
            return { id: d.id, label: d.id + from + (d.status === 'failed' ? ' — Last load failed' : d.status === 'queued' ? ' — Not loaded yet' : d.status === 'loading' && d.last === 'Never' ? ' — Loading…' : '') }; })
            .concat(p.onNewDataset ? [{ id: ADD_DS, label: 'Create New Dataset', variant: 'accent', icon: h(IK.Icon, { name: 'plus', size: 16 }) }] : []);
          /* the error right under its field, as Connection's (user, 2026-12-10: «чому Select a dataset так далеко від свого поля?») */
          return h(D.Autocomplete, { id: 'ik-mxe-ds', size: 'md', 'aria-label': 'Dataset', placeholder: mine.length ? 'Select a dataset' : 'No datasets yet',
            options: opts, value: opts.filter(function (o) { return o.id === dr.table; })[0] || null, disableClearable: true, openOnFocus: true, noOptionsText: 'No datasets found',
            isInvalid: !!miss.table, errorText: 'Select a dataset',
            getOptionLabel: function (o) { return o.label; }, isOptionEqualToValue: function (a, b) { return a.id === b.id; },
            filterOptions: function (list, st) { var q = (st.inputValue || '').trim().toLowerCase();
              return list.filter(function (o) { return o.variant === 'accent' || !q || o.label.toLowerCase().indexOf(q) !== -1; }); },
            onChange: function (e, v) {
              if (!v) return;
              if (v.id === ADD_DS) { var c = conns.filter(function (x) { return (x.label || x.name) === dr.conn; })[0]; if (c) p.onNewDataset(c); return; }
              patch({ table: v.id, measure: null, dimOff: [], date: '' }); } });
        })(),
        /* a table not loaded yet: the list's last item makes its dataset — the builder, then back here (user, 2026-12-08:
           «тут має бути спосіб створити новий датасет»; a button beside the field was too much, «в Павла такого не було») */
        null) : null,
      ds ? PART : null,
      ds ? h(Section, { title: 'Measure', required: true },
        h(D.Select, { size: 'md', 'aria-label': 'Measure', placeholder: 'Select a column', required: true, isInvalid: !!miss.measure, errorText: miss.measure ? 'Select a measure' : undefined,
          options: measures(cols).map(function (c) { return { id: c.n, label: c.n }; }).concat([{ id: ROWS, label: 'Number of rows' }]),
          value: dr.measure, onValueChange: function (v) { if (v) patch({ measure: v }); } })) : null,
      ds ? h(Section, { title: 'Dimensions' },
        dims(cols).length ? h(IK.Fragment, null,
          /* the count and Select all — DevartUI ListSelectionBar, the same as the dataset builder's columns and Files */
          (function () {
            var all = dims(cols), on = all.length - dr.dimOff.length;
            return h(D.ListSelectionBar, { selectAllLabel: 'Select all', deselectAllLabel: 'Deselect all',  /* link-style: Sentence case (user, 2026-12-07) */
      title: all.length + (all.length === 1 ? ' dimension' : ' dimensions'), selectedText: on + ' selected',
              selectedCount: on, allSelected: on === all.length, isPending: false, exitSelectionLabel: 'Clear selection',
              onSelectAll: function () { patch({ dimOff: [] }); }, onClearSelection: function () { patch({ dimOff: all.map(function (c) { return c.n; }) }); } });
          })(),
          h('div', { className: 'flex flex-col gap-2' }, dims(cols).map(function (c) {
            return h('label', { key: c.n, className: 'flex items-center gap-2 text-sm text-ink-body' },
              h(IK.Checkbox, { checked: dr.dimOff.indexOf(c.n) === -1, onCheckedChange: function (v) {
                patch({ dimOff: v === true ? dr.dimOff.filter(function (n) { return n !== c.n; }) : dr.dimOff.concat([c.n]) }); } }),
              h(IK.DataTypeMark, { type: 'text' }), c.n);
          })))
          : h(D.StatusLine, { variant: 'neutral' }, 'This table has no text columns.')) : null,
      /* the date the value is counted over time by. Every metric has its chart (user, 2026-12-10: «всі метрики мають
         мати графіки»): no Not over time; the first date column unless another is chosen; one date: said, not asked */
      ds && dates(cols).length ? h(Section, { title: 'Over time' },
        dates(cols).length === 1
          ? h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'body', className: 'm-0' }, 'Counted by ' + dates(cols)[0].n)
          : h(D.Select, { size: 'md', 'aria-label': 'Count by', options: dates(cols).map(function (c) { return { id: c.n, label: 'Count by ' + c.n }; }),
              value: dateOf(), onValueChange: function (v) { if (v) patch({ date: v }); } })) : null);

    /* a built-in metric: editing it makes it the person's own (user, 2026-12-07) — said once over the whole form, above the
       card, not inside its left column; with its glyph, as every Alert of the kit (user, 2026-12-08: «оцей меседж виведи
       над таблицею, над взагалі білою частиною і верни іконку») */
    var ownNotice = existing && !existing.custom && !existing.edited ? h(IK.Alert, { variant: 'info', size: 'sm', icon: h(IK.Icon, { name: 'info' }),
      title: 'Saving makes it your custom metric', description: 'Delete it later to get the built-in one back from the Library' }) : null;
    /* the dataset it reads is already shared: a metric written on it stays the author's until they say
       otherwise, and the switch here says it with them (user, 2026-12-17: «коли ти на поширеному датасеті
       створюєш метрику, в тебе зверху має бути alert, що датасет цей поширено в певних workspaces.
       якщо хочеш поширити, то включи … тогл») */
    var dsWsNames = (p.wsNamesOf && ds ? p.wsNamesOf(ds) : (ds && ds.wsNames) || []) || [];
    var sn = R.useState(true), noticeOpen = sn[0], setNoticeOpen = sn[1];
    var sharePropsBase = p.shareNotice && noticeOpen && !existing && dsWsNames.length ? { variant: 'info', size: 'sm', icon: h(IK.Icon, { name: 'info' }),
      title: ds.id + ' is shared in ' + (dsWsNames.length === 1 ? dsWsNames[0] : dsWsNames.length + ' workspaces'),
      description: 'This metric stays yours unless you send it there too',
      actions: h('span', { className: 'flex items-center gap-3' },
        h(D.Switch, { checked: !!shareOn, onCheckedChange: setShareOn, label: 'Share it there' }),
        h(IK.Tip, { tip: 'Dismiss' }, h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Dismiss',
          onClick: function () { setNoticeOpen(false); } }, h(IK.Icon, { name: 'ws-x' })))) } : null;
    var shareNotice = sharePropsBase ? h(IK.Alert, sharePropsBase) : null;
    var shareBand = sharePropsBase ? h(IK.AlertBand, sharePropsBase) : null;

    /* ── About ── */
    var GEN_BTN = h(IK.Tip, { tip: ds ? undefined : 'Choose a dataset first' }, h('span', { className: 'inline-flex', tabIndex: ds ? undefined : 0 },
          h(D.Button, { variant: 'primaryTertiary', size: 'xs', flush: 'end', leftSlot: h(IK.Icon, { name: 'sparkles', size: 14 }),
            disabled: !ds, onClick: function () { patch({ desc: (dr.measure === ROWS ? 'How many rows' : 'The ' + String(dr.measure || 'value').toLowerCase()) + ' of ' + ds.id + (dr.date ? ', by ' + dr.date : '') + (dims(cols).filter(function (c) { return dr.dimOff.indexOf(c.n) === -1; }).length ? ', split by ' + dims(cols).filter(function (c) { return dr.dimOff.indexOf(c.n) === -1; }).map(function (c) { return c.n; }).join(', ') : '') + '.' }); } },
            'Generate with AI')));   /* beside the Definition label: «Definition» is already said */
    var about = h('div', { className: 'flex flex-col gap-5' },
      /* the approved metric dialog's fields (IK.MxMetricDialog): DevartUI's own labels, the @ addon, Definition counted to 1500 */
      h(D.InputGroup, { size: 'md', label: 'Name', required: true, inputId: 'ik-mxe-name', isInvalid: !!miss.name, errorText: miss.name ? 'Enter a name' : undefined }, h(D.InputGroupInput, { id: 'ik-mxe-name', required: true, type: 'text', placeholder: 'Net revenue', value: dr.name, onChange: function (e) { patch({ name: e.target.value }); } })),
      h(D.InputGroup, { size: 'md', label: 'Alias', required: true /* it fills itself from the name (user, 2026-12-08) */, inputId: 'ik-mxe-alias', isInvalid: !!aliasErr || !!miss.alias, errorText: aliasErr || (miss.alias ? 'Enter an alias' : undefined) },
        h(D.InputGroupAddon, { align: 'inline-start', 'aria-hidden': 'true' }, '@'),
        h(D.InputGroupInput, { id: 'ik-mxe-alias', type: 'text', placeholder: 'net_revenue', value: dr.alias, onChange: function (e) { patch({ alias: e.target.value, aliasEdited: true }); } })),
      /* Generate writes the definition, so it sits on the Definition label's line, at its end (user, 2026-12-08: «може є сенс
         вирівняти його з лейблом») — xs, flush to the field's end edge */
      h('div', { className: 'flex flex-col gap-2' },
        h('div', { className: 'flex items-center justify-between gap-2' },
          h(D.Typography, { element: 'label', textStyle: 'label14', textColor: 'body', htmlFor: 'ik-mxe-def' }, 'Definition'),
          GEN_BTN),
        h(D.TextArea, { id: 'ik-mxe-def', rows: 4, maxLength: 1500, showCount: true, placeholder: 'Describe how to compute this metric…', value: dr.desc, onChange: function (e) { patch({ desc: e.target.value }); } })));
      /* no Verified switch: a metric is verified on save, by the step that shows its data again (IK.MxVerifyStep; user, 2026-12-09: «позабирай тогли верифікації») */

    /* as a page: the title, Not saved, Back and Save Metric belong to the page's own head — handed up through onHead
       (the callbacks read the latest draft from a ref, so the head is set again only when what it shows changes) */
    var live = R.useRef(null); live.current = { save: save, close: close };
    var headKey = existing ? 'Edit metric' : 'Create metric';
    R.useEffect(function () {
      if (!p.asPage || !p.onHead) return;
      p.onHead({ title: existing ? 'Edit metric' : 'Create metric', fixedHead: true /* pinned, condensing on scroll, as New dataset's */, onBack: function () { live.current.close(); } });
    }, [p.asPage, headKey]);
    R.useEffect(function () { return function () { if (p.asPage && p.onHead) p.onHead(null); }; }, [p.asPage]);
    var confirm = h(IK.Fragment, null, guard.dialog, vstep.dialog);
    /* as a page: the inline dataset builder's card (LinkAI's Permissions card) — DevartUI SplitPane, the form as the left
       panel and the preview beside it from md up (user, 2026-12-08: «чому превью метрики внизу а не збоку?»), the commit
       as the card's sticky divided footer, Cancel · Save Metric, not in the page head (user: «чому зверху а не в футері?») */
    if (p.asPage) return h(IK.Fragment, null,
      shareNotice ? h('div', { className: 'mb-4' }, shareNotice) : null,
      ownNotice ? h('div', { className: 'mb-4' }, ownNotice) : null,
      h(D.Card, { variant: 'outline', className: 'ik-dsb-inline-card' },
        vstep.stage(D.splitPane({ pin: 'content' /* the PAGE scrolls with the form, the preview pinned beside it — no form scrolling in its own box, cut under the footer (user, 2026-12-09: «проаналізуй цю скролабл поведінку - вона мені виглядає підозрілою» → page scroll) */, ruled: false /* the card's edge is the line (user: «зайве задвоєння») */, list: h('div', { className: 'ik-dsb-inline' }, h('section', { className: 'ik-dsb-band' }, data), h('section', { className: 'ik-dsb-band' }, about)   /* the data first: the preview waits on it, the name follows (user, 2026-12-09: Connection first) */),
          listWidth: '23.75rem', stackBelow: D.BREAKPOINTS.lg, /* the same form column as the dataset builder's and the full-screen panel (380px, stacked below lg) (user, 2026-12-09: «чому в метриках і в датасеті по-різному ширини колонок») */ stickyBottom: '4.375rem' /* the card's sticky footer (py-4 + a sm button + its rule): the form's end scrolls into view above it (user, 2026-12-09: «форма не доскролюється») */, stickyTop: 'var(--list-header-height, 5.5rem)' /* the page scrolls below the review bar: its height is not counted again (user, 2026-12-09: «величезний білий шматок під час скролу») */, stickyBottom: '4.5rem' },
          h('div', { className: 'ik-dsb-inline-preview ik-dsb-band' }, preview)), verifyCtx),
        h(D.CardFooter, { sticky: true, divided: true, className: 'justify-end px-6 py-4' },
          vstep.footer(close, save, [h(D.Button, { key: 'c', variant: 'secondary', size: 'sm', onClick: close }, 'Cancel'),
          h(D.Button, { key: 's', variant: 'primary', size: 'sm', onClick: save }, 'Save Metric')]))),
      confirm);

    var fsFoot = vstep.footer(close, save, [h(D.Button, { key: 'c', variant: 'secondary', size: 'sm', onClick: close }, 'Cancel'),
      h(D.Button, { key: 's', variant: 'primary', size: 'sm', onClick: save }, 'Save Metric')]);
    /* the head carries Cancel and the commit, square (user, 2026-12-15: «прямокутні кнопки»; «бракує кнопки cancel») */
    var fsCommit = [].concat(fsFoot).filter(Boolean);
    /* over the page: the same commit as the page's — Cancel · Save Metric in the divided footer, not in the head */
    return h(IK.Fragment, null,
      h(IK.FullScreenLayer, { open: !!p.open, onClose: close, title: existing ? 'Edit metric' : 'Create metric',
        /* full screen: the commit in the layer's head, before Close, as the dataset builder's Use This Data / Save Dataset —
           Close is the cancel (user, 2026-12-15: «по дефолту … full page view … датасет, метрика і верифікація через full page; «кнопки … всі в хедері»») */
        actions: fsCommit },
        h('div', { className: 'flex min-h-0 min-w-0 flex-1 flex-col' },
          /* full screen: the notice is a band flush under the head, edge to edge — DevartUI Alert bleed, no frame or padding around it (user, 2026-12-09: «alert приблизно під хедером, а не оце зайвий якийсь простір навколо нього») */
          shareBand, ownNotice ? h(IK.AlertBand, { variant: 'info', size: 'sm', icon: h(IK.Icon, { name: 'info' }), description: 'Saving makes it your custom metric. Delete it later to get the built-in one back from the Library' }) : null,
          vstep.stage(h('div', { className: 'ik-mxe-body' },
            h('main', { className: 'ik-dsb-main' }, preview),
            h('aside', { className: 'ik-mxe-side' }, data, PART, about)), verifyCtx),
          null)),
      confirm);
  };
})();
