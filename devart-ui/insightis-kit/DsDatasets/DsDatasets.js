/* DsDatasets — a connection's datasets on My Connections (concept, 2026-12-06: "одна вкладка на дата-сорси і датасети").
   A dataset is one table of one connection, loaded into Insightis (IK.Datasets has the data). Two layouts, the page's
   review switch "Datasets":

     rows    the Connections table as it is (IK.DsConnections), a connection's row unfolding into its datasets as
             DevartUI nested rows (TableRow nested) — IK.dsDatasetRows builds them for DsConnections' `sub`
     cards   one card per connection (IK.DsDatasetGroups): the connection's head (chevron · mark · name · connector ·
             count · Create Dataset · ⋮) as the first row of a DevartUI Table, its datasets under it

   Shared by both:
     IK.DsDatasetName({ d })      the id, "from <table>"; loading: the id with a ProgressBar under it (Files' upload row)
     IK.DsDatasetCreated({ d })   Auto / Manual — a Badge (secondary sm)
     IK.DsDatasetStatus({ d })    the Last load cell, plain text (no badges — locked): the time in the connections' Last
                                  check words · N% while loading · Not loaded yet (no glyph); failed / reload queued: IK.StatusMark first
     IK.DsDatasetMenu({ d, onRefresh, onDelete })   ⋮ — Refresh Now · Delete
     metrics — "3 metrics", a DevartUI LinkButton (secondary) to Metrics narrowed to them, the names in its tooltip; "—" for none

   Built from DevartUI only (Table — its frame is the card, as on Metrics; nested TableRow, Badge, ProgressBar,
   RowMenuButton, DropdownMenu, LinkButton, IconButton, Button); IK.ConnectorMark. No hand-built rows or cards.                          */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  IK.defineIcons({
    /* a dataset — lucide database: the dataset's own mark. not on a Create BUTTON any more — every Create button leads with +; inside a popup (a menu's items, a dialog) the object's
       own glyph stays, where a + on every item would say nothing (user, 2026-12-15: «там, де це попапи, … плюси … не має жодного значення») (user, 2026-12-15: «create датасет завжди … однаково, і create connection теж має бути просто плюсом»);
       it replaced (user,
       2026-12-08: «чому на create connection стоїть лінка … а на add dataset стоїть плюсик, а не іконка датасету?») */
    'dsd-dataset': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',
    'dsd-chev': '<path d="m9 18 6-6-6-6"/>',
    'dsd-warn': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    'dsd-refresh': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'
  });

  function stop(e) { e.stopPropagation(); }

  IK.DsDatasetName = function DsDatasetName(p) {
    var d = p.d;
    /* the first column's one shape — DevartUI TableRowName (§213) */
    /* "from <table>" only when it says something: a dataset named as its table ("orders" from orders) has one line (user,
       2026-12-08: «подивись може можна спростити») */
    var same = String(d.origin || '').toLowerCase().replace(/[^a-z0-9]/g, '') === String(d.id).toLowerCase().replace(/[^a-z0-9]/g, '');
    /* loading too: no bar under the name — the Rows figure runs up and Last load says Loading… (user, 2026-12-10:
       «прогреса не видно», «в статусі просто лоадінг з лоадером») */
    /* nothing about sharing on the row: a shared connection shares all of its datasets, so its group head says it
       once for all of them, and the panel says it again when one is opened (user, 2026-12-17: «в чому сенс тут на
       кожному датасеті в коннекшені давати іконку? … можна винести на верхній рівень … в деталях треба давати іконку») */
    /* in one list (no band to say it), a shared table carries the mark beside its name (user, 2026-12-17:
       «просто біля пошарених, біля тайтлу мала з'явитись іконка»); where a band names the sharer the row
       stays bare, as before — p.mark false */
    var mark = p.mark && (d.shared || d.by)
      ? h(IK.WsSharedMark, { name: d.id, by: d.by || (d.shared && d.shared.by),
          ws: d.wsNames || (d.shared && d.shared.ws) || (IK.wsNamesOfDataset && IK._wsList ? IK.wsNamesOfDataset(IK._wsList, d) : null),
          muted: !!d.muted, noun: 'datasets' }) : null;
    var ic = p.icon && d.connector ? h(IK.ConnectorMark, { connector: d.connector, size: 'xs' }) : null;
    if (p.card) return h('span', { className: 'flex min-w-0 flex-1 items-center gap-2' }, ic,
      h('span', { className: 'flex min-w-0 flex-col' },
        h('span', { className: 'flex min-w-0 items-center gap-2' },
          h(IK.ItemTitle, null, d.id), mark),
        same ? null : h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' }, 'from ' + d.origin)));
    var line = h(D.TableRowName, { name: d.id, second: same ? undefined : 'from ' + d.origin }, mark);
    return ic ? h('span', { className: 'flex min-w-0 items-center gap-2' }, ic, line) : line;
  };
  /* Rows — the mockup's column (user, 2026-12-08: «чому ти не забрав ці данні?»): the row count, its columns under it;
     right-aligned, figures in tabular numbers */
  IK.DsDatasetSize = function DsDatasetSize(p) {
    var d = p.d;
    return h('div', { className: IK.cx('flex flex-col tabular-nums', p.start ? 'items-start' : 'items-end') },
      h(IK.MxLoadAnim, { kind: 'rows', loading: d.status === 'loading', pct: d.pct, total: d.rows },   /* C: the figure runs up with the load (concept) */
        h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'primary' }, d.rows.toLocaleString('en-US'))),
      /* the columns come in with the load too (user, 2026-12-10: «кількість колонок теж вантажаться») */
      (function () { var n = d.status === 'loading' ? Math.round(d.cols * Math.min(100, d.pct || 0) / 100) : d.cols;
        return h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'tabular-nums' }, n === 1 ? '1 column' : n + ' columns'); })());
  };

  /* how it came: Auto (made for the source's built-in metrics) or Manual — a column of its own, not a badge by the name
     (user, 2026-12-07: «чому не окремою колонкою»); a kind badge, as Files' Uploaded and Metrics' Built-in
     (DevartUI Badge secondary sm — user, 2026-12-08: «міг бути бейдж») */
  IK.DsDatasetCreated = function DsDatasetCreated(p) {
    var auto = p.d.mode === 'auto';
    /* two colours, so the column reads at a glance (user, 2026-12-08: «можна різним кольором»): Manual — the person's own — in the brand's
       (Badge brand), as custom metrics are marked; Auto quiet (secondary) */
    return h(D.Badge, { variant: auto ? 'secondary' : 'brand', size: 'sm', tooltip: auto ? 'Made by Insightis for built-in metrics' : 'Added by hand' },   /* one line in the tooltip \u2014 no lone word (user, 2026-12-08) */
      auto ? 'Auto' : 'Manual');
  };

  /* Last load — the connections' Last check pill (IK.DsLastCheck, noun load) wherever there is a time (user, 2026-12-08:
     «чому досі не беджи??», reversing the earlier «чому є якісь беджи в колонці останнє оновлення»). Loading: the percent, as the Files tray's right slot (the bar is under the name).
     Something wrong: the time stays, and the kit's IK.StatusMark beside it — the glyph in its tone, why in its popover —
     as the approved lists mark a problem (Workspaces, WsList) */
  /* when it last loaded, in the connections' Last check words (IK.dsRelTime: '32 min ago', '2 hours ago', 'Nov 22'):
     d.lastAt when the time is known, else its text ('Never') */
  /* one wording whatever the record carries: a stored one with only words ('32 minutes ago') reads as the rest (user,
     2026-12-08: «чому все ще по різному??») */
  /* when it last loaded as a time stamp, or null (Never); a stored record with only words: 'Today, 03:21' is a time too
     (user, 2026-12-08: «Today, 03:21» beside «2 hours ago») */
  IK.dsLastAt = function (d) {
    if (!d) return null;
    if (d.lastAt) return d.lastAt;
    var w = String(d.last || ''), t = /^Today, (\d{1,2}):(\d{2})$/.exec(w);
    if (t) { var at = new Date(); at.setHours(+t[1], +t[2], 0, 0); return at.getTime(); }
    if (w === 'just now') return Date.now();
    /* a date ('Nov 22', 'Nov 22, 2026') is a time too — this year when it names none */
    var dm = /^([A-Z][a-z]{2}) (d{1,2})(?:, (d{4}))?$/.exec(w);
    if (dm) { var dt = new Date(dm[1] + ' ' + dm[2] + ', ' + (dm[3] || new Date().getFullYear())); if (!isNaN(dt)) return dt.getTime(); }
    /* '40 min ago', '2 hours ago', '1 day ago' — words a stored record kept from before lastAt */
    var ago = /^(\d+) (min|minutes?|hours?|days?) ago$/.exec(w);
    if (ago) return Date.now() - (+ago[1]) * (/^min/.test(ago[2]) ? 6e4 : /^hour/.test(ago[2]) ? 36e5 : 864e5);
    return null;
  };
  IK.dsLast = function (d) {
    var at = IK.dsLastAt(d);
    return at ? IK.dsRelTime(at) : String(d.last || '').replace(/ minutes? ago$/, ' min ago');
  };
  /* a dataset's Last load — the kit's one pill for it (IK.DsLoadPill), every state */
  IK.dsLoadState = function (d) {
    return d.status === 'loading' ? 'loading' : d.status === 'queued' ? 'queued' : d.status === 'failed' ? 'failed'
      : d.status === 'stale' ? 'stale' : d.status === 'disconnected' ? 'removed' : null;
  };
  IK.DsDatasetStatus = function DsDatasetStatus(p) {
    var d = p.d, last = IK.dsLast(d);
    var pill = h(IK.DsLoadPill, { at: IK.dsLastAt(d), state: IK.dsLoadState(d), text: last,   /* no percent: Loading… with its spinner, the figure in Rows shows how far */ error: d.error, note: d.note,
      tip: d.status === 'disconnected' ? 'Connection removed. Its datasets keep their last data and do not update'
        /* not loaded yet: a manual one waits for you, an auto one for its schedule — either can load now (user, 2026-12-09: «а примусово не можна?») */
        : d.status === 'queued' ? (d.mode === 'manual' ? 'Loads when you refresh it' : 'The first load starts on the next scheduled run. Refresh to load it now') : undefined });
    /* Refresh Now beside its Last load, as a connection's re-test beside its Last check (IK.DsLastCheck: the same ↻, the
       same 2xs tertiary IconButton, the same row) — kept in its place while a load runs, so the column does not jump
       (user, 2026-12-09: «дай іконку рефреш на датасет»); not for a removed connection's datasets */
    if (!p.onRefresh || d.status === 'disconnected' || d.blocked) return pill;
    var busy = d.status === 'loading';   /* not loaded yet is no reason to wait: ↻ loads it now */
    return h('div', { className: 'ik-dslc' }, pill,
      h(IK.Tip, { tip: 'Refresh now' }, h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Refresh ' + d.id + ' now',
        disabled: busy, className: busy ? 'invisible' : undefined, onClick: function (e) { e.stopPropagation(); p.onRefresh(d); } }, h(IK.Icon, { name: 'test-conn' }))));
  };

  /* the metrics that read a dataset: their count as a link to Metrics, narrowed to them (My metrics searched for the
     dataset), their names in its tooltip (the mockup's Metrics column) — the approved connections' "12 metrics" link,
     not a menu (user, 2026-12-07: «мав бути лінк і кількість») */
  /* ONE way to the metrics of anything (user, 2026-12-08: «в тебе досі лінки на метрики в різних місцях різними лінками»):
     My metrics with its search filled — a dataset's id, a connection's source, a metric's name; the workspace params kept */
  /* inside a workspace the metrics are its own: its Metrics tab, searched (user, 2026-12-09: «чому лінк на метрики з
     датасету воркспейса не відкриває метрики з воркспейса?») */
  IK.inWorkspace = function () { return /workspaces\.html$/.test(location.pathname) && !!new URLSearchParams(location.search).get('w'); };
  IK.mxMetricsHref = function (term) {
    if (IK.inWorkspace()) { var u = new URL(location.href); u.searchParams.set('tab', 'metrics'); u.searchParams.set('mxfind', term); return u.href; }
    return IK.wsHref('approved/metrics-landing.html', { mxfind: term, w: null, tab: null });
  };
  IK.dsMetricsHref = function (d) { return IK.mxMetricsHref(d.id); };
  /* a connection's metrics: its own label, not its source — the count is per connection, so is the list it opens */
  /* the one builder for a connection's "N metrics" — every page and panel calls this; IK.wsMetricsHref adds the approved
     Version's Provider filter when it knows the connection */
  IK.connMetricsHref = function (c) { return c ? (IK.wsMetricsHref && IK.wsMetricsHref(c)) || IK.mxMetricsHref(c.label || c.name) : null; };
  /* Metrics' library narrowed to this dataset: its ready metrics, and Create Metric on it */
  /* the dataset's own editor, wherever the window was opened from (user, 2026-12-18: «вікно датасету,
     неважливо з якого місця відкривається, завжди однакове») */
  IK.dsEditHref = function (d) { return IK.wsHref('approved/data-sources_connections-landing.html', { dstab: 'datasets', dsedit: d.id, w: null, tab: null }); };
  IK.dsAddMetricHref = function (d, how) { return IK.wsHref('approved/metrics-landing.html', how === 'custom' ? { mxnew: 1, mxsource: d.connector || '', mxds: d.id, w: null, tab: null } : { mxtable: d.id, mxsource: d.connector || '', w: null, tab: null }); };
  IK.DsDatasetMetrics = function DsDatasetMetrics(p) {
    var m = p.d.metrics || [];
    /* none yet: the way to make one, not a dash (user, 2026-12-08: «чому не дати опцію зразу додати метрику»); a dataset
       that cannot load (disconnected) or is not yours (shared) keeps the dash */
    if (!m.length) return p.d.status === 'disconnected' || p.noAdd ? h('span', { className: 'text-ink-inactive' }, '—')
      /* while it loads there is nothing to count yet: Add Metric waits, said in its tooltip — it comes back when the load
         finishes, as Edit does (user, 2026-12-10: «під час провантаження не можна ж метрики додавати») */
      : p.d.status === 'loading' ? h(IK.Tip, { tip: 'Available when the load finishes' }, h('span', { className: 'flex', onClick: function (e) { e.stopPropagation(); } },
          /* the same shape as the menu it waits to be — its label and a chevron, no + — so a loading row matches its
             neighbours (user, 2026-12-15: «Create Metric … справа, а Add Metric … зліва. Воно … конфліктує в одній таблиці») */
          h(D.Button, { variant: 'primaryTertiary', size: 'xs', type: 'button', flush: true, disabled: true, rightSlot: h(IK.Icon, { name: 'chevron-down', size: 14 }), 'aria-label': 'Add a metric on ' + p.d.id }, IK.mxHasLibrary && !IK.mxHasLibrary(p.d.connector) ? 'Create Metric' : 'Add Metric')))
      /* the connections list's Add Metric cell: primaryTertiary xs, a button; metrics are a Starter feature, so on
         Free it is locked here as it is on Metrics (user, 2026-12-17: «чому ти не зробив таке саме блокування на
         створення датасетів, метрик, як в нас вже було заапровано») */
      : h('span', { className: 'flex', onClick: function (e) { e.stopPropagation(); } }, h(IK.Locked, { feature: 'metrics', surface: 'modal' }, function (lock) {
          var btn = h(D.Button, Object.assign({ variant: 'primaryTertiary', size: 'xs', type: 'button', flush: true,
            leftSlot: lock.locked ? lock.glyph : h(IK.Icon, { name: 'plus', size: 14 }), 'aria-label': 'Add a metric on ' + p.d.id }, lock.locked ? lock.props : null), 'Add Metric');
          /* locked: the button alone, the press opens the upgrade window — no menu of things the plan cannot do */
          return lock.locked ? btn : h(IK.MxAddMenu, { menu: true, source: p.d.connector,
            onLibrary: function () { location.href = IK.dsAddMetricHref(p.d); }, onCustom: function () { location.href = IK.dsAddMetricHref(p.d, 'custom'); } }, btn);
        }));
    var label = m.length === 1 ? '1 metric' : m.length + ' metrics';
    return h(IK.Tip, { tip: m.join(', ') },
      /* an in-row link: the secondary LinkButton, as Metric details' Linked to (user, 2026-12-08: «чому не секондарі??») */
      /* it opens the dataset's own panel on its Metrics tab — the page it used to jump to is a page away from what
         the person was reading (user, 2026-12-16: «лінк звідси може відкривати просто бокову панель з відкритою
         табу метрик, замість того, щоб перекидати на окрему сторінку»); the href stays for a middle-click */
      h(D.LinkButton, { href: p.href || IK.dsMetricsHref(p.d), variant: 'secondary', className: 'tabular-nums', 'aria-label': label + ' use ' + p.d.id + ': ' + m.join(', '),
        onClick: function (e) { e.stopPropagation(); if (p.onMetrics) { e.preventDefault(); p.onMetrics(p.d); } } }, label));
  };

  IK.DsDatasetMenu = function DsDatasetMenu(p) {
    var d = p.d;
    /* nothing it may do (a dataset shared with the person — its owner's): no ⋮ at all */
    if (!p.onEdit && !p.onRefresh && !p.onDelete) return null;
    /* its connection was removed: Delete is the one thing left to do here, so it is a visible button, not a ⋮
       (user, 2026-12-08: «і що з ним робити?»); getting it updating again is the group head's Reconnect */
    if (d.status === 'disconnected') {
      var tip = 'Delete ' + d.id;
      /* the ⋮'s size (RowMenuButton's IconButton is 2xs), so it sits where the other rows' ⋮ do */
      return h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': tip, tooltip: true,
        onClick: function () { if (p.onDelete) p.onDelete(d); } }, h(IK.Icon, { name: 'delete', size: 14 }));
    }
    /* Edit changes how it refreshes; not while it loads or waits for a full reload (the mockup's rule) */
    var noEdit = d.status === 'loading' ? 'Available when the load finishes' : d.status === 'stale' ? 'Available after the full reload' : null;
    var edit = h(D.DropdownMenuItem, { disabled: !!noEdit, onSelect: function () { if (p.onEdit) p.onEdit(d); } }, h(IK.Icon, { name: 'rename', size: 16 }), 'Edit');
    return h(D.RowMenuButton, { reveal: false }   /* its tooltip is its label: just «More actions» (user, 2026-12-15: «не треба вказувати, для якого датасету») */,
      p.onEdit ? (noEdit ? h(IK.Tip, { tip: noEdit }, h('div', null, edit)) : edit) : null,
      h(D.DropdownMenuItem, { disabled: d.status === 'loading', onSelect: function () { if (p.onRefresh) p.onRefresh(d); } },
        h(IK.Icon, { name: 'dsd-refresh', size: 16 }), 'Refresh Now'),
      /* a table of one's own into a workspace — its connection goes with it, carrying this table (user, 2026-12-16);
         the connection's ⋮ words the action the same way (rule 22) */
      p.onAddToWorkspace ? h(IK.Locked, { feature: 'workspaces', locked: !!p.wsLocked, surface: 'modal', tip: 'Available on Pro' },
        h(D.DropdownMenuItem, { onSelect: function () { p.onAddToWorkspace(d); } }, h(IK.Icon, { name: 'ws-share', size: 16 }), 'Share via Workspace')) : null,
      h(D.DropdownMenuSeparator, null),
      h(D.DropdownMenuItem, { variant: 'danger', onSelect: function () { if (p.onDelete) p.onDelete(d); } },
        h(IK.Icon, { name: 'delete', size: 16 }), 'Delete'));
  };

  /* what is wrong with a connection — removed, or its check failed — said once under it, in both layouts: a DevartUI
     Alert (sm), the way back in its actions (user, 2026-12-08: «може треба було просто алерт дати з кнопкою під
     плашкою»); the words are Dataset details' own notice. o: { onReauth(c), onReconnect(c) } */
  function connNotice(c, o) {
    if (c.removed) return h(IK.Alert, { variant: 'neutral', size: 'sm', title: 'Connection removed',
      description: 'Its datasets keep their last data and do not update',
      actions: o.onReconnect ? h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { o.onReconnect(c); } }, 'Reconnect') : undefined });
    /* o.bleed: a strip across the group card, edge to edge, one line (DevartUI Alert bleed — as a file preview's
       "Preview truncated"; user, 2026-12-08: «чому не впритик від краю до краю … міг бути в одну строку») */
    /* error, as the red Last check beside it says (user, 2026-12-09: «алерт не вірно виглядає» — a warning under an error pill) */
    if (c.status === 'error') return h(o.bleed ? IK.AlertBand : IK.Alert, { variant: 'error', size: 'sm',
      icon: h(IK.Icon, { name: 'ds-err' }) /* DevartUI Alert draws a glyph only when given one: the error pill's */,
      title: o.bleed ? undefined : 'Last check failed',
      description: o.bleed ? 'Last check failed' + (c.error ? ': ' + c.error : '') + '. Its datasets do not update until it is reauthorized'
        : c.error ? c.error + '. Its datasets do not update until it is reauthorized' : 'Its datasets do not update until it is reauthorized',
      actions: o.onReauth ? h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { o.onReauth(c); } }, 'Reauthorize') : undefined,
      /* the strip's one line level with Reauthorize's label: the glyph and the words 8px down to the 32px button's centre,
         the button at the top — a wrapped line keeps the glyph on its first line (user, 2026-12-08: «вирівняй текст з кнопкою») —
         through Alert's own part props, in this call only */
      iconClassName: o.bleed && o.onReauth ? 'mt-2' : undefined, descriptionClassName: o.bleed && o.onReauth ? 'mt-2' : undefined,
      actionsClassName: o.bleed && o.onReauth ? 'self-start' : undefined,
      /* the strip's glyph under the group head's chevron glyph: 20px in, not Alert's 12 (user, 2026-12-09: «чому не вирівняно») */
      className: o.bleed ? 'pl-5' : undefined });
    return null;
  }
  /* Create Dataset (+, as Add Metric): loading a table is part of connecting a source — a Starter feature, locked on Free as
     Create Connection is; a connection whose check failed cannot be read, so it waits, with why in its tooltip */
  /* in a group head it is xs as My metrics' Add Metric there — the head is the button's height, no pulled margin (user,
     2026-12-08: «від'ємні відступи — це теж оверрайди») */
  function addDatasetBtn(c, onAdd, cls, inHead, phone) {
    /* on a phone the head keeps one line: the + alone, as the approved Metrics' group head (MxMetricsTable AddMetric:
       secondary xs IconButton) — the name truncates before it (user, 2026-12-11: «взяти їх принцип з кнопкою в правому куті») */
    if (inHead && phone) return h(IK.Locked, { feature: 'connections', surface: 'modal', marker: 'none' },
      h(D.IconButton, { variant: 'secondary', size: 'xs', type: 'button', 'aria-label': c.status === 'error' ? 'Create Dataset — reauthorize the connection first' : 'Create Dataset', tooltip: true,
        disabled: c.status === 'error', onClick: function (e) { stop(e); onAdd(c.name, c.label || c.name); } }, h(IK.Icon, { name: 'plus', size: 12 })));
    /* in a group head: the tertiary xs button with its +, flush end (user, 2026-12-09: «зроби такі кнопки тертіарі»), as My metrics' Add Metric in the same place (user, 2026-12-09:
       «чому додати метрику секондарі кнопка а додати сет тертіарі хоча і то і то стоїть в одному місці»); under the rows: the
       quiet primaryTertiary, flush with the names */
    var props = inHead ? { variant: 'primaryTertiary', size: 'xs', type: 'button', flush: 'end', className: cls, leftSlot: h(IK.Icon, { name: 'plus', size: 14 }) }
      : { variant: 'primaryTertiary', size: 'xs', type: 'button', flush: true, className: cls, leftSlot: h(IK.Icon, { name: 'plus', size: 14 }) };   /* + here too: one create glyph (user, 2026-12-15) */
    return h(IK.Locked, { feature: 'connections', surface: 'modal', marker: 'none' }, c.status === 'error'
      ? h(IK.Tip, { tip: 'Reauthorize the connection first' }, h('span', { className: cls }, h(D.Button, Object.assign({}, props, { className: undefined, disabled: true }), 'Create Dataset')))
      : h(D.Button, Object.assign({}, props, { onClick: function (e) { stop(e); onAdd(c.name, c.label || c.name); } }), 'Create Dataset'));
  }
  /* a dataset's cells under a connection's columns (name · source · metrics · last load), the same in Data Sources' rows
     layout and a workspace's Connections tab; o.noAdd: no Add Metric in an empty Metrics cell (a Member's) */
  function datasetCells(d, o) {
    return [
      h(D.TableCell, { key: 'n' }, h('div', { className: 'ik-dsd-indent' }, h(IK.DsDatasetName, { d: d }))),
      /* under the connections' Data Source: left, as that column reads */
      h(D.TableCell, { key: 's' }, h(IK.DsDatasetSize, { d: d, start: true })),
      h(D.TableCell, { key: 'm' }, h(IK.DsDatasetMetrics, { d: d, onMetric: o.onMetric, onMetrics: o.onMetrics, noAdd: o.noAdd })),
      h(D.TableCell, { key: 'l' }, h(IK.DsDatasetStatus, { d: d, onRefresh: o.onRefresh }))];
  }

  /* rows — the nested rows under a connection's row in IK.DsConnections (5 columns: name · source · metrics ·
     last load · ⋮): the connection's notice when something is wrong with it, its datasets, then its Create Dataset when
     its connector has tables to offer */
  /* a state is good or it is not (user, 2026-12-09: «або все добре або ж не добре»): under a connection whose check
     failed nothing updates, so none of its datasets wears the tick — each is "not updating", red, why in its tooltip,
     and gets no Refresh (Reauthorize is the way back, in the notice above them) */
  IK.dsUnderConn = function (c, list) {
    if (!c || c.status !== 'error') return list;
    var why = 'Its connection' + String.fromCharCode(8217) + 's check failed. Reauthorize ' + (c.label || c.name) + ' to load again';
    return list.map(function (d) { return d.status === 'disconnected' ? d : d.status === 'failed' ? Object.assign({}, d, { blocked: true })
      : Object.assign({}, d, { status: 'failed', blocked: true, error: why,
        /* failed when its connection's check did: that time on the red pill, as every failed load (user, 2026-12-09: «дата, коли це сталося») */
        lastAt: c.lastSync || IK.dsLastAt(d) || d.lastAt }); });
  };
  IK.dsDatasetRows = function (c, list, o) {
    list = IK.dsUnderConn(c, list);
    var notice = connNotice(c, o);
    var rows = (notice ? [h(D.TableRow, { key: 'ds-notice', nested: true }, h(D.TableCell, { colSpan: 5, className: 'whitespace-normal' }, h('div', { className: 'ik-dsd-indent' }, notice)))] : [])
      .concat(list.map(function (d) {
        return h(D.TableRow, { key: 'ds-' + d.id, nested: true, 'data-interactive': '', className: o.selected === d.id ? 'is-selected' : undefined,
          onClick: function () { if (o.onOpen) o.onOpen(d); } },
          datasetCells(d, o),
          h(D.TableActionsCell, { onClick: stop }, h(IK.DsDatasetMenu, { d: d, onEdit: o.onEdit, onRefresh: o.onRefresh, onDelete: o.onDelete, onAddToWorkspace: o.onAddToWorkspace, wsLocked: o.wsLocked })));
      }));
    /* no "No datasets yet": a connection gets its datasets when it connects (user, 2026-12-08: «не може такого бути») */
    if (o.onAdd && IK.dsCatalogOf(c.name).length) rows.push(h(D.TableRow, { key: 'ds-add', nested: true },
      h(D.TableCell, { colSpan: 5 }, h('div', { className: 'ik-dsd-indent' }, addDatasetBtn(c, o.onAdd)))));
    return rows;
  };

  /* lines — the same datasets inside a connection's card, where the connections are cards (a phone): the notice, each
     dataset a line with its name, its last load and ⋮ (a tap opens its details), then Create Dataset — the rows layout's
     nested rows, unfolded */
  IK.dsDatasetCardLines = function (c, list, o) {
    list = IK.dsUnderConn(c, list);
    var notice = connNotice(c, o);
    return h('div', { className: 'ik-dsd-lines', role: 'list', 'aria-label': 'Datasets of ' + (c.label || c.name), onClick: stop },
      notice,
      list.length ? list.map(function (d) {
        return h('div', { key: d.id, role: 'listitem', tabIndex: 0, className: IK.cx('ik-dsd-line', o.selected === d.id && 'is-selected'),
          onClick: function () { if (o.onOpen) o.onOpen(d); }, onKeyDown: function (e) { if (e.key === 'Enter' && o.onOpen) o.onOpen(d); } },
          h('div', { className: 'flex min-w-0 flex-1 flex-col gap-1' }, h(IK.DsDatasetName, { d: d }), h('span', null, h(IK.DsDatasetStatus, { d: d, small: true }))),
          h('span', { className: 'shrink-0', onClick: stop }, h(IK.DsDatasetMenu, { d: d, onEdit: o.onEdit, onRefresh: o.onRefresh, onDelete: o.onDelete, onAddToWorkspace: o.onAddToWorkspace, wsLocked: o.wsLocked })));
      }) : null,
      o.onAdd && IK.dsCatalogOf(c.name).length ? addDatasetBtn(c, o.onAdd, 'self-start') : null);
  };

  /* read-only rows under a connection in a workspace's Connections tab: the rows layout's cells under the same columns
     (name · source · metrics · last load), no ⋮ — the datasets are the connection's, managed where the connection is
     (its owner's Data Sources) — no line saying so (user, 2026-12-08: «що це і звідки взялось»); span: the table's columns (an empty Actions cell fills
     the rest); o.noAdd: a Member's — no Add Metric. A connection with nothing to show has no toggle (the page's sub) */
  IK.dsDatasetLines = function (c, list, span, o) {
    o = o || {}; list = IK.dsUnderConn(c, list);
    var rest = span - 4;
    return list.map(function (d) {
      /* o.onOpen: a row opens the dataset's details, as on Data Sources */
      return h(D.TableRow, { key: 'ds-' + d.id, nested: true, 'data-interactive': o.onOpen ? '' : undefined, 'data-state': o.selected === d.id ? 'selected' : undefined,
          onClick: o.onOpen ? function () { o.onOpen(d); } : undefined }, datasetCells(d, o),
        /* in a workspace (o.onRemoveHere): Remove from Workspace in the Actions column, as the Datasets tab's rows */
        o.onRemoveHere && rest > 0 ? [rest > 1 ? h(D.TableCell, { key: 'a', colSpan: rest - 1 }) : null,
          h(D.TableActionsCell, { key: 'x', onClick: stop }, h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Remove from Workspace', tooltip: true, onClick: function () { o.onRemoveHere(d); } }, h(IK.Icon, { name: 'ws-remove', size: 14 })))]
        : rest > 0 ? h(D.TableCell, { key: 'a', colSpan: rest }) : null);
    });

  };

  /* Connection details' datasets on a page other than Data Sources (a workspace, Metrics) — the same row as there
     (user: «панелі ідентичні»): its datasets (the stored ones, IK.useShared('datasets')), the count opening them on Data
     Sources, and — one's own, with tables to offer and a check that passed — Create Dataset there.
       h(IK.ConnectionDetails, Object.assign({ connection: c, … }, IK.dsConnectionOpts(datasets, c, { own: true }))) */
  IK.dsConnectionOpts = function (datasets, c, o) {
    if (!c) return {};
    o = o || {};
    var label = c.label || c.name, name = c.connector || c.name;
    function go(k) { return function () { var q = {}; q[k] = label; q.w = null; q.tab = null; location.assign(IK.wsHref('approved/data-sources_connections-landing.html', q)); }; }
    return { datasets: (datasets || []).filter(function (d) { return d.connection === label; }), onDatasets: go('dsof'),
      onAddDataset: o.own && IK.dsCatalogOf(name).length && c.status !== 'error' ? go('dsadd') : undefined };
  };

  /* the disclosure before a connection's name in the rows layout */
  IK.DsDatasetToggle = function DsDatasetToggle(p) {
    /* 3xs (20px): DevartUI's expand toggle of a tree row */
    return h(D.IconButton, { variant: 'tertiary', size: '3xs', type: 'button', 'aria-expanded': !!p.open,
      'aria-label': (p.open ? 'Hide' : 'Show') + ' the ' + (p.noun || 'datasets') + ' of ' + p.name,
      className: IK.cx('ik-dsd-toggle', p.open && 'is-open'), onClick: function (e) { stop(e); p.onToggle(); } },
      h(IK.Icon, { name: 'dsd-chev', size: 12 }));
  };

  /* cards — one card per connection: the DevartUI Table's own frame is the card, as on Metrics (IK.MxMetricsTable):
     its first row is the connection's head (the chevron folds the datasets under it), its column heads, then the
     datasets — as My metrics' group cards */
  function Group(p) {
    /* flat: the band is a title, not a connection — the tables shared with the person and a workspace's own
       (a connection is never shared, so there is nothing to group them under; user, 2026-12-17). Each row then
       carries its Source, and a shared one who shares it. */
    var flat = !!p.flat, srcCol = flat && !p.noSource;   /* rows of mixed sources: the mark by the name says which (no Source column) */
    var c = p.c, list = flat ? (p.datasets || []) : IK.dsUnderConn(p.c, p.datasets), s = R.useState(true), open = s[0] && list.length > 0, setOpen = s[1];
    /* one list and nothing to fold it against: no band at all, the table alone (user, 2026-12-17: «взагалі
       не треба акордеон!») */
    var banded = !flat || !!p.title;
    if (!banded) open = true;
    /* nothing to hover with on a phone: the ⋮ at rest there, as the approved lists (WsList, WsMembers) */
    var phone = D.useMaxWidth(768);
    /* shared with the person: its datasets are its owner's — read here, changed there */
    var shared = flat ? !!p.by : !!(c.shared || c.by), name = flat ? p.title : (c.label || c.name);
    var canAdd = !flat && !shared && !c.removed && p.onAdd && IK.dsCatalogOf(c.name).length;
    /* no row action to offer (shared, or a list that only reads — a workspace's tab): no ⋮ and no Actions column */
    var acts = !!p.onRemoveHere || (!shared && !!(p.onEdit || p.onRefresh || p.onDelete || p.onAddToWorkspace));
    var span = 6;   /* in a workspace the Owner's Remove */
    /* the groups are stacked tables: each keeps the Actions column's room even with nothing in it, so a shared group's
       columns line up with the person's own (user, 2026-12-10: «що це за зміщення») — no header word, no cell content */
    var head = !banded ? null : h(D.TableRow, null,
      /* the group band: DevartUI's table-header fill, as the approved MxMetricsTable's GroupRow */
      h(D.TableCell, { colSpan: span, className: 'bg-table-header-bg' },
        /* DevartUI TableGroupTitle: the connection's name links to its details (user, 2026-12-08), its count is the
           tabs' Counter (count / countLabel — «різні каунтери»); on a phone the actions wrap under the name. Nothing to
           show under it (one shared with none of its datasets here): no toggle, no count — no "No datasets yet" */
        h(D.TableGroupTitle, { name: flat ? name : (c.label && c.label !== c.name ? c.name + ' · ' + c.label : name),   /* Source · Connection, as Metrics' groups (user, 2026-12-09) */
          toggle: list.length ? h(IK.DsDatasetToggle, { open: open, name: name, onToggle: function () { setOpen(!open); } }) : undefined,
          icon: flat ? (p.mark ? h(IK.ConnectorMark, { connector: p.mark, size: 'xs' }) : null) : h(IK.ConnectorMark, { connector: c.name, size: 'xs' }),
          className: phone ? 'flex-nowrap' : undefined,   /* one line on a phone: the name truncates, the + stays in the corner */
          onNameClick: !flat && p.onConnection && !shared && !c.removed ? function () { p.onConnection(c); } : undefined,
          count: list.length || undefined, countLabel: list.length === 1 ? '1 dataset' : list.length + ' datasets',
          actions: h(R.Fragment, null,
            /* its owner's plan lapsed: the warning every other list carries */
            shared && !flat && c.muted ? h(IK.WsSharedMark, { name: c.label || c.name, by: (c.shared && c.shared.by) || c.by,
              ws: c.wsNames || (c.shared && c.shared.ws), muted: true, noun: 'datasets' }) : null,
            canAdd ? addDatasetBtn(c, p.onAdd, null, !shared && !c.removed && p.menu ? true : 'end', phone) : null,
            !shared && !c.removed && p.menu ? p.menu(c) : null) })));
    /* what is wrong with the connection, said once under its head (connNotice — the rows layout's too); a shared one's
       check is its owner's to fix */
    var notice = flat || (shared && !c.removed) ? null : connNotice(c, Object.assign({}, p, { bleed: true }));
    /* a connection always has datasets: they are made when it connects (Auto), so there is no empty group
       (user, 2026-12-08: «не може такого бути») */
    var body = !open ? [] : list.map(function (d) {
      return h(D.TableRow, { key: d.id, 'data-interactive': '', className: p.selected === d.id ? 'is-selected' : undefined,
        onClick: function () { if (p.onOpen) p.onOpen(d); } },
        h(D.TableCell, null, h(IK.DsDatasetName, { d: d, mark: true, icon: srcCol })),
        /* flat: what it reads is its source, never its connection — a connection is not shared (user, 2026-12-17:
           «з поширених датасетів повністю забираємо коннекшени … лишаємо тільки source»); the mark by the
           name is where it is said (user, 2026-12-18) */
        h(D.TableCell, null, h(IK.DsDatasetCreated, { d: d })),
        /* Metrics before Rows (user, 2026-12-10: «поміняй місцями») */
        /* the cell is part of the row (its click opens the dataset); only its own button or link keeps the click (user,
           2026-12-15: «клік на весь рядок, окрім місць, де є інші екшени, мав би відкривати панель датасета») */
        h(D.TableCell, null, h(IK.DsDatasetMetrics, { d: d, onMetric: p.onMetric, onMetrics: p.onMetrics, noAdd: p.noAdd })),
        h(D.TableCell, { className: 'text-right' }, h(IK.DsDatasetSize, { d: d })),
        /* Last load — one cell (IK.DsDatasetStatus): the time as quiet text, the badge only when something is wrong */
        h(D.TableCell, null, h(IK.DsDatasetStatus, { d: d, onRefresh: shared || d.shared ? undefined : p.onRefresh })),
        acts ? h(D.TableActionsCell, { reveal: !phone, onClick: stop }, p.onRemoveHere
          /* in a workspace its one action: a visible button (the ⋮'s size, as a disconnected row's Delete) */
          ? h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Remove from Workspace', tooltip: true, onClick: function () { p.onRemoveHere(d); } }, h(IK.Icon, { name: 'ws-remove', size: 14 }))
          : h(IK.DsDatasetMenu, { d: d, onEdit: p.onEdit, onRefresh: p.onRefresh, onDelete: p.onDelete, onAddToWorkspace: p.onAddToWorkspace, wsLocked: p.wsLocked })) : h(D.TableCell, { 'aria-hidden': 'true' }));
    });
    /* the strip fills its row: the cell gives it no inset of its own */
    /* the notice is about the connection: right under its band, above the column heads */
    var noticeRow = (open || !list.length) && notice ? h(D.TableRow, { className: 'hover:bg-transparent' }, h(D.TableCell, { colSpan: span, className: 'p-0' }, h('div', { className: 'whitespace-normal' }, notice))) : null;   /* the cell keeps the table's nowrap: the strip wraps on a narrow screen */
    /* the column heads under the band, as My metrics' (user, 2026-12-08: «чому на метриках є а на датасеті ні») */
    var cols = open ? h(D.TableRow, null, h(D.TableHead, null, 'Dataset'),
      h(D.TableHead, null, 'Created'), h(D.TableHead, null, 'Metrics'),
      h(D.TableHead, { className: 'text-right' }, 'Rows'), h(D.TableHead, null, 'Last load'),
      acts ? h(D.TableHead, { className: 'text-right' }, phone ? h('span', { className: 'sr-only' }, 'Actions') : 'Actions') : h(D.TableHead, { 'aria-hidden': 'true' })) : null;
    /* the alternative concept: every row a card of its own, the metrics list's recipe and the same data
       (user, 2026-12-17: «зроби для датасета вигляд такий самий, як для метрик, альтернативний. Щоб воно
       все було на картках») */
    if (!banded && p.cards) return h('ul', { className: 'ik-dsd-cards m-0 flex list-none flex-col gap-2 p-0', 'aria-label': 'Datasets' },
      list.map(function (d) {
        return h('li', { key: d.id, className: 'min-w-0' },
          h('div', { className: IK.cx('ik-dsd-rowcard group/row', p.selected === d.id && 'is-selected'), 'data-interactive': '',
            role: 'button', tabIndex: 0, onClick: function () { if (p.onOpen) p.onOpen(d); },
            onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (p.onOpen) p.onOpen(d); } } },
            h('span', { className: 'flex min-w-0 flex-1' }, h(IK.DsDatasetName, { d: d, mark: true, card: true, icon: srcCol })),

            h('span', { className: 'ik-dsd-rc-created' }, h(IK.DsDatasetCreated, { d: d })),
            h('span', { className: 'ik-dsd-rc-mx' }, h(IK.DsDatasetMetrics, { d: d, onMetric: p.onMetric, onMetrics: p.onMetrics, noAdd: p.noAdd })),
            h('span', { className: 'ik-dsd-rc-rows text-right' }, h(IK.DsDatasetSize, { d: d })),
            h('span', { className: 'ik-dsd-rc-last' }, h(IK.DsDatasetStatus, { d: d, onRefresh: shared || d.shared ? undefined : p.onRefresh })),
            acts ? h('span', { className: 'flex flex-none', onClick: stop }, p.onRemoveHere
              ? h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Remove from Workspace', tooltip: true, onClick: function () { p.onRemoveHere(d); } }, h(IK.Icon, { name: 'ws-remove', size: 14 }))
              : h(IK.DsDatasetMenu, { d: d, onEdit: p.onEdit, onRefresh: p.onRefresh, onDelete: p.onDelete, onAddToWorkspace: p.onAddToWorkspace, wsLocked: p.wsLocked })) : null));
      }));
    /* the widths are classes: on a phone Created, Rows and Metrics fold away (visibility: collapse) — the details panel has them */
    return h(D.Table, { layout: 'fixed', className: 'ik-dsd-card', 'aria-label': flat ? name : 'Datasets of ' + name },
      h('colgroup', null, h('col', { className: 'ik-dsd-c-name' }),
        h('col', { className: 'ik-dsd-c-made ik-dsd-c-opt' }), h('col', { className: 'ik-dsd-c-met ik-dsd-c-opt' }),
        h('col', { className: 'ik-dsd-c-cols ik-dsd-c-opt' }), h('col', { className: 'ik-dsd-c-last' }), h('col', { className: 'ik-dsd-c-act' })),
      h(D.TableHeader, null, head, noticeRow, cols), h(D.TableBody, null, body));
  }

  /* one band over tables of several connections (or none of one's own): what others shared, and a
     workspace's own tab. h(IK.DsDatasetList, { title, datasets, by — who shares them, said on the band, …Group's props }) */
  IK.DsDatasetList = function DsDatasetList(p) {
    if (p.loading) return h(IK.DsDatasetsSkeleton, null);
    return h('div', { className: 'flex flex-col gap-4' }, h(Group, Object.assign({ flat: true, c: {} }, p)));
  };
  IK.DsDatasetGroups = function DsDatasetGroups(p) {
    /* the list loads as one: every group ghosts together (IK.DsDatasetsSkeleton) */
    if (p.loading) return h(IK.DsDatasetsSkeleton, null);
    return h('div', { className: 'flex flex-col gap-4' }, p.connections.map(function (c) {
      return h(Group, Object.assign({ key: c.label || c.name, c: c, datasets: p.datasetsOf(c) }, p));
    }));
  };

  /* ── Skeleton ──────────────────────────────────────────────────────────────────────────
     The groups while the datasets load. Geometry is the loaded table's — the same colgroup,
     the same cells, the real column heads — so Loaded ↔ Skeleton shifts nothing. The ⋮ is
     revealed on hover, so its cell stays empty, as in the connections' and files' skeletons. */
  IK.DS_DATASETS_SKELETON = { groups: 3, rows: 3 };   /* enough to fill the page: fewer and the scrollbar leaves, and the table jumps 9px wider */
  function dbar(w, ht, round) {
    return h(D.Skeleton, { rounded: round || 'sm', className: 'block', style: { width: w, height: ht } });
  }
  /* a bar on its text's line: the ghost keeps the font's height (14px bar on a 20px line), so a
     cell measures what the loaded one measures — the Rows cell's two lines set the row at 57px */
  function dline(cls, bar) { return h('div', { className: 'flex items-center ' + cls }, bar); }
  IK.DsDatasetsSkeleton = function DsDatasetsSkeleton(p) {
    var gn = (p && p.groups) || IK.DS_DATASETS_SKELETON.groups;
    var rn = (p && p.rows) || IK.DS_DATASETS_SKELETON.rows;
    var cards = [];
    for (var i = 0; i < gn; i++) {
      var body = [];
      for (var j = 0; j < rn; j++) {
        body.push(h(D.TableRow, { key: j },
          /* Dataset — TableRowName: the name, and under it the table it comes from */
          h(D.TableCell, null, h('div', { className: 'flex flex-col' },
            dline('h-5', dbar('60%', '.875rem')), dline('h-4', dbar('40%', '.75rem')))),
          /* Created — a Badge sm (Auto · Manual) */
          h(D.TableCell, null, dline('h-5', dbar('3.5rem', '1.25rem', 'full'))),
          /* Metrics — the count link or Add Metric, both xs buttons */
          h(D.TableCell, null, dline('h-7', dbar('5rem', '1rem'))),
          /* Rows — the figure, and the columns under it */
          h(D.TableCell, null, h('div', { className: 'flex flex-col items-end' },
            dline('h-5', dbar('3rem', '.875rem')), dline('h-4', dbar('4.5rem', '.75rem')))),
          /* Last load — the load pill */
          h(D.TableCell, null, dline('h-6', dbar('7rem', '1.25rem', 'full'))),
          h(D.TableCell, { 'aria-hidden': 'true' })));
      }
      cards.push(h(D.Table, { key: i, layout: 'fixed', className: 'ik-dsd-card' },
        h('colgroup', null, h('col', { className: 'ik-dsd-c-name' }), h('col', { className: 'ik-dsd-c-made ik-dsd-c-opt' }),
          h('col', { className: 'ik-dsd-c-met ik-dsd-c-opt' }), h('col', { className: 'ik-dsd-c-cols ik-dsd-c-opt' }),
          h('col', { className: 'ik-dsd-c-last' }), h('col', { className: 'ik-dsd-c-act' })),
        h(D.TableHeader, null,
          /* the band: the chevron, the connector's mark, its name, its count — the head's buttons
             are not drawn, so h-7 holds the line they set */
          h(D.TableRow, null, h(D.TableCell, { colSpan: 6, className: 'bg-table-header-bg' },
            h('div', { className: 'flex h-7 items-center gap-2' },
              dbar('.75rem', '.75rem'),
              h(D.Skeleton, { rounded: 'md', className: 'size-6 flex-none' }),
              dbar('11rem', '1rem'),
              dbar('4.5rem', '1rem')))),
          h(D.TableRow, null, h(D.TableHead, null, 'Dataset'), h(D.TableHead, null, 'Created'), h(D.TableHead, null, 'Metrics'),
            h(D.TableHead, { className: 'text-right' }, 'Rows'), h(D.TableHead, null, 'Last load'),
            h(D.TableHead, { className: 'text-right' }, 'Actions'))),
        h(D.TableBody, null, body)));
    }
    return h('div', { className: IK.cx('flex flex-col gap-4', p && p.className), 'aria-hidden': 'true' }, cards);
  };
})();
