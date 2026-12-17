/* DatasetDetails — Dataset details: IK.DetailsPanel (the one anatomy of every details panel) filled from a dataset —
   its connection's mark, its id, where it comes from; what went wrong when it did (an Alert on top); Last load,
   Connection (a link that opens Connection details), Table, Rows, Columns, Load data for, Refresh rate, Created
   (Auto / Manual), Queried as; a Metrics tab beside About (each metric a row opening its Metric details, Add Metric); Refresh Now · Delete. Concept, 2026-12-06 — the
   mockup's DatasetSheet / DatasetAbout on the kit's panel instead of a sheet of its own.

     h(IK.DatasetDetails, { dataset, onOpenChange, onConnection(name), onMetric(name), onRefresh(d), onDelete(d),
       onEdit(d), onOpenData(d), onErrors(d), onAddMetric(d),
       onEditMetric(d, name), onDeleteMetric(d, name) })   the Metrics tab's ⋮; Delete confirms first
     IK.DsRefreshErrors({ dataset, onOpenChange }) · IK.DsDataView({ dataset, page?, onClose, onDetails(d), onShare(d), wsLocked }) · IK.dsDataHead(d, onBack, onDetails, backLabel, { onShare, wsLocked })
       dataset null → closed (it keeps the last one while it slides out)                                          */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function k(n) { return function () { return IK.detailsKit[n].apply(null, arguments); }; }
  var act = k('act'), shareBtn = k('shareBtn');

  IK.datasetDetails = function (d, o) {
    o = o || {};
    var link = function (text, fn) { return h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); fn(); } }, text); };
    var notice = d.status === 'failed' ? h(IK.Alert, { variant: 'error', size: 'sm', title: 'Last load failed', description: d.error })
      : d.status === 'stale' ? h(IK.Alert, { variant: 'warning', size: 'sm', title: 'The source changed', description: d.note })
      : d.status === 'disconnected' ? h(IK.Alert, { variant: 'neutral', size: 'sm', title: 'Connection removed', description: 'Its datasets keep their last data and do not update' })
      : null;
    return {
      title: 'Dataset details',
      mark: h(IK.ConnectorMark, { connector: d.connector, size: 'md' }), name: d.id,
      /* where it comes from, once: the table here, the connection in its own row (a link) — not both twice */
      meta: 'from ' + d.origin,
      /* shared with the person: the same two marks its row carries — who shared it, and the warning when their
         workspace is Blocked (user, 2026-12-17: «до панелі деталей не доїхали дві іконки про шерінг і іконка
         ворнінгу»); in a panel the warning opens the ask to renew, as a connection's panel does */
      after: !d.shared && !o.shared ? null
        : h(IK.WsSharedMark, { name: d.id, by: d.by || o.by, ws: o.wsNames, muted: !!d.muted, noun: 'datasets', renewal: o.renewal }),
      notice: notice,
      /* where it is shared, and the way to share it. The table travels on its own: its connection never does
         (user, 2026-12-17: «всюди забираємо згадки про те, що датасет шериться з коннекшеном»). */
      access: o.shared ? { names: o.wsNames || [], links: o.links,
          listLabel: 'Where you read it', empty: 'Shared with you' + (d.by || o.by ? ' by ' + (d.by || o.by) : '') }
        : o.onAddToWorkspace || (o.wsNames && o.wsNames.length)
          ? { names: o.wsNames || [], links: o.links,
              onRemove: o.onRemoveFromWorkspace ? function (it) { o.onRemoveFromWorkspace(it, d); } : undefined,
              /* one line, one type (user, 2026-12-17: «в емпті станах текст не більше двох рядків») */
              note: { label: 'Members read this table and the metrics you send with it' },
              /* docked, the blocks are banners of one weight: the share is secondary there, primary in the panel */
              action: o.onAddToWorkspace ? shareBtn('Share via Workspace', o.wsLocked, function () { o.onAddToWorkspace(d); }, o.docked ? 'secondary' : 'primary') : null }
          : null,
      rows: [
        /* Refresh Now is the last load's own action (a row action, as Metrics' Add Metric): the footer keeps one primary
           (user, 2026-12-07: «ти думаєш це ок?» — two filled buttons that wrapped under Delete) */
        /* docked beside the data (o.noLastLoad): the strip over the table says when it last loaded and carries
           Refresh — the panel does not say it twice (user, 2026-12-17: «ця інформація також дублюється … логічніше
           було б тоді поставити кнопку рефреш над таблицею, а в панелі з деталями забрати цю інформацію») */
        o.noLastLoad ? null : { label: 'Last load', value: (d.errors || []).length && o.onErrors
            ? h('span', { className: 'flex min-w-0 flex-wrap items-center gap-2' }, h(IK.DsDatasetStatus, { d: d }),
                /* what failed before this one, where the badge says it failed (user, 2026-12-16: «ближче до бейджа») */
                link('View errors (' + d.errors.length + ')', function () { o.onErrors(d); }))
            : h(IK.DsDatasetStatus, { d: d }),
          action: o.onRefresh && d.status !== 'disconnected' ? { icon: 'dsd-refresh', label: 'Refresh Now', busy: d.status === 'loading', onClick: function () { o.onRefresh(d); } } : null },
        /* the connection: a secondary LinkButton, as Metric details' Linked to. Docked it comes back, half a
           line wide beside Created — the head names it but does not lead anywhere, and the three lone rows
           left half the panel empty (user, 2026-12-17: «можна якось більш раціонально використати цей спейс,
           можливо повернути інформацію про connection назад в деталі») */
        /* one shared with the person knows nothing of a connection — only what it reads from (user, 2026-12-17:
           «забрати інформацію про connection з панелі деталей пошареного датасету … тільки про source») */
        d.shared || o.shared
          ? { label: 'Source', half: !!o.docked, value: d.connector || d.source || '—' }
          : { label: 'Connection', half: !!o.docked, value: o.onConnection && d.status !== 'disconnected' ? IK.dpLink(d.connection, function () { o.onConnection(d.connection); }) : d.connection },
        /* two short values share a line (half): Size · Created, Load data for · Refresh rate */
        /* the longest values decide the panel's length (user, 2026-12-08: «оптимізуй … дуже довгим»): rows and columns one
           line, Created one word with its why in the hint, the earlier failures on the Last load line itself */
        /* docked beside the data: the strip over the table already says how many rows, and the columns are in
           front of the person (user, 2026-12-17: «розмір в панелі … просто дублюється, бо ми цю інформацію
           бачимо з лівого боку») */
        o.docked ? null : { label: 'Size', value: d.rows.toLocaleString('en-US') + ' rows · ' + d.cols + ' columns', half: true },
        { label: 'Created', value: h(IK.DsDatasetCreated, { d: d }), half: true },
        { label: 'Load data for', value: IK.dsHistLabel(d.hist), half: true },
        { label: 'Refresh rate', value: IK.dsRateLabel(d.rate), half: true },
        { label: 'Queried as', value: 'prep.' + d.id }
      ].filter(Boolean),
      /* the metrics that read it on a tab of their own, not a row among the details (user, 2026-12-14: «треба додати перелік
         метрик - можливо окремою табою - деталі vs метрики») */
      /* the workspaces are their own tab, after Metrics (user, 2026-12-16: «Workspace додати окрему табою») */
      accessTab: true,
      /* the preview panel keeps its tabs — About · Metrics · Workspaces; only the panel DOCKED beside the open
         data lays the three blocks out one under another, where so little width is left that tabs would split
         three short blocks (user, 2026-12-17: «в preview details будуть таби на датасеті і метриках, а вже в
         деталях, коли в нас ціла сторінка відкрита, то там вже нема сенсу таб») */
      sections: !!o.docked,
      tab: o.tab,
      tabs: [{ value: 'about', label: 'About' },
        { value: 'metrics', label: 'Metrics', count: (d.metrics || []).length, countLabel: (d.metrics || []).length + ((d.metrics || []).length === 1 ? ' metric' : ' metrics'),
          /* docked with nothing in it, the block is one banner, which parts itself from what is above */
          boxed: !!o.docked && !(d.metrics || []).length,
          content: h(DatasetMetricsTab, { d: d, o: o }) }],
      acts: {
        /* no Open Data where the data is already open: the panel docked beside it gets no handler (user, 2026-12-16) */
        main: o.onOpenData ? [act('Open Data', 'dsd-table-open', { onClick: function () { o.onOpenData(d); } })] : [],
        more: o.onEdit && d.status !== 'loading' && d.status !== 'stale' && d.status !== 'disconnected' ? [act('Edit', 'rename', { onClick: function () { o.onEdit(d); } })] : [],
        /* no onDelete (one shared with the person, a workspace's tab): nothing to delete here, so no Delete */
        danger: o.onDelete ? [act('Delete', 'delete', { onClick: function () { o.onDelete(d); } })] : [],
        specific: o.onRemoveHere ? [/* the short word: the long one weighed more than Open Data beside it (user, 2026-12-17:
           «кнопка "видалити з workspace" має бути меншою. просто remove, наприклад») */
        act('Remove', 'ws-remove', { danger: true, onClick: function () { o.onRemoveHere(d); } })] : []
      }
    };
  };

  /* the Metrics tab, as the mockup's (About · Metrics; user, 2026-12-14: «от приклад»): each metric that reads the dataset a
     DevartUI Card row (the metrics list's row — its hover, focus, press) with the metric glyph and its name, opening its
     Metric details; Add Metric (library or your own) over them; none yet →
     StatusView with the same Add Metric */
  function DatasetMetricsTab(p) {
    var d = p.d, o = p.o, names = d.metrics || [];
    /* Delete asks first — the Metrics page's own confirmation (user, 2026-12-14: «видалення треба prevention») */
    var del = IK.useMxDeleteConfirm();
    /* always Delete — the metric goes from the system, not just from a list (user, 2026-12-15: «чому remove? Це ж видалення
       повністю метрики з системи»); a built-in one can be added from the Library again */
    var store = IK.useShared ? IK.useShared('metrics', IK.mxSeedMetrics)[0] : [];
    function metricOf(n) {
      return store.filter(function (x) { return x.name === n && x.added; })[0]
        || (IK.wsSharedMetric && IK.wsSharedMetric(n)) || { name: n, custom: true };
    }
    var add = o.onAddMetric && d.status !== 'disconnected' ? function (variant) {
      return h(IK.MxAddMenu, { menu: true, source: d.connector, onLibrary: function () { o.onAddMetric(d, 'library'); }, onCustom: function () { o.onAddMetric(d, 'custom'); } },
        h(D.Button, { variant: variant, size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }) }, 'Add Metric'));
    } : null;
    /* docked, where the blocks stack: one quiet line and the button beside it, not a second illustration under
       the first (user, 2026-12-17: «на details явно треба зменшити вагу цієї інформації») */
    if (!names.length) return h(R.Fragment, null, del.dialog,
      /* the block keeps its heading when it is empty too, or it reads as the tail of the one above (user,
         2026-12-17: «без заголовків конкретних воно наче злиплось») */
      o.docked ? h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0 min-w-0' }, 'Metrics') : null,
      o.docked ? IK.dpQuietEmpty('No metrics read this dataset yet', add ? add('secondary') : null)
        : h(D.StatusView, { surface: 'embedded', size: 'md', title: 'No metrics yet',
          description: 'Add one from the library or make your own', actions: add ? add('primary') : undefined }));
    return h('div', { className: 'flex flex-col gap-3' }, del.dialog,
      /* primary, here and in the empty state — adding a metric is what this tab is for (user, 2026-12-15: «кнопка додавання
         метрик, що тут, що в Empty State, мала би бути primary»); at the list's right, not a tertiary link-button above it (user, 2026-12-15: «третинна кнопка … виглядає
         … дивно … кнопку з заливкою, або збоку») */
      /* a line of its own over the list: what the list is on the left, Add Metric on the right — a button alone at the right
         hung unbalanced (user, 2026-12-15: «геть незбалансовано … може, додати якийсь текст») */
      /* the Workspaces tab's shape: what the list is, the list, then the action under it (user, 2026-12-17:
         «ось це місце, де у нас текст і кнопка з правого боку, що на метриках, що на workspaces, має бути
         уніфіковано … кнопку Add Metric ставити не справа, а вниз») */
      h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0 min-w-0' }, 'Metrics that read this dataset'),
      h('div', { className: 'flex flex-col gap-2' }, names.map(function (n) {
        var open = function () { if (o.onMetric) o.onMetric(n); };
        return h(D.Card, { key: n, variant: 'row', fullWidth: true, tabIndex: 0, onClick: open,
            onKeyDown: function (e) { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(); } } },
          /* the card says what the Metrics list says about a metric: its name, its alias — how it is called in a
             chat — and what it reads now (user, 2026-12-17: «картку метрики можна було цікавіше візуалізувати …
             додати там оцей еліас або ще якусь інформацію») */
          (function () {
            /* only a metric the store knows has a number to show — a name alone (one made here, not stored yet)
               has none, and mxrValueFor needs an id */
            var m = metricOf(n), v = m.id && IK.mxrValueFor ? IK.mxrValueFor(m) : null, val = (v && v.value) || m.value || null;
            /* the number belongs to the metric, so it stands beside its name — at the card's far edge it read as
               a column of its own and the card became a workspace card with another glyph (user, 2026-12-17:
               «вигляд карток по workspaces і по метрикам не можна було уніфікувати … value там виглядає
               відірваним») */
            return h('span', { className: 'flex min-w-0 flex-1 items-center gap-2' },
              /* the glyph sits in the same outlined square the workspace card gives its own (user, 2026-12-17:
                 «в картці workspace іконка знаходиться в такій ще плашці з рамкою, а в метриках … ти цю плашку
                 забув») */
              h('span', { className: 'flex size-8 shrink-0 items-center justify-center rounded-md border border-stroke text-ink-secondary', 'aria-hidden': 'true' },
                h(IK.Icon, { name: 'onb-chart-pie', size: 16 })),
              h('span', { className: 'flex min-w-0 flex-1 flex-col' },
                h('span', { className: 'flex min-w-0 items-center gap-2' },
                  /* the same type as the workspace card beside it — 14px medium (user, 2026-12-17: «чому в
                     метриках інша типографія, ніж в таких самих картках на workspace?») */
                  h('span', { className: 'min-w-0 truncate text-sm font-medium text-ink-primary' }, n),
                  /* the number in a badge: beside the name it read as part of it (user, 2026-12-17: «абсолютно
                     неочевидно, що це значення 1284 … поклади в бейдж») */
                  val ? h(D.Badge, { variant: 'secondary', size: 'sm', rounded: 'rounded', className: 'flex-none tabular-nums' }, val) : null),
                /* one @ — a shared metric's alias is stored with it already */
                m.alias ? h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' },
                  '@' + String(m.alias).replace(/^@/, '')) : null));
          })(),
          /* a table shared with the person: its metrics are its owner's — nothing to edit or delete here, the
             mark says whose they are (user, 2026-12-17: «поширені метрик в поширеному датасеті ти не можеш
             мати кнопку Edit. Замість цього … мала бути позначка, що це поширений датасет») */
          d.shared || o.shared
            ? h(IK.WsSharedMark, { name: n, by: d.by || o.by, ws: o.wsNames, noun: 'metrics' })
          /* ⋮ Edit · Delete — the metric is changed or deleted from its dataset too (user, 2026-12-14: «додай 3 крапки, її можна
             буде едітати з датасету. Або видалити»); the metrics list's ⋮ (RowMenuButton) */
          : o.onEditMetric || o.onDeleteMetric ? h('span', { className: 'flex flex-none', onClick: function (e) { e.stopPropagation(); }, onKeyDown: function (e) { e.stopPropagation(); } },
            h(D.RowMenuButton, { className: '-my-0.5' },
              o.onEditMetric ? h(D.DropdownMenuItem, { onSelect: function () { o.onEditMetric(d, n); } }, h(IK.Icon, { name: 'rename' }), 'Edit') : null,
              o.onDeleteMetric ? h(D.DropdownMenuItem, { variant: 'danger', onSelect: function () { var mm = metricOf(n); del.ask(mm, function () { o.onDeleteMetric(d, n); }, { remove: false }); } }, h(IK.Icon, { name: 'delete' }), 'Delete') : null)) : null);
      })),
      /* the action under the list, as the Workspaces tab has it */
      add ? h('div', { className: 'flex' }, add('secondary')) : null);
  }

  IK.defineIcons({ 'dsd-table-open': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 21V9"/>' });

  /* "View refresh errors" — the failed loads of a dataset (the mockup's RefreshErrorsDialog): when, what, and the way out
     when it is the authorization. DevartUI Modal; each failure a bordered block, not a card of its own. */
  IK.DsRefreshErrors = function DsRefreshErrors(p) {
    var d = p.dataset, list = (d && d.errors) || [];
    return h(D.Modal, { open: !!d, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md' },
        h(D.ModalHeader, null, h(D.ModalTitle, null, 'Refresh errors'), d ? h(D.ModalDescription, null, d.id) : null),
        h(D.ModalBody, null, list.length ? h('div', { className: 'flex flex-col gap-3' }, list.map(function (e, i) {
          return h('div', { key: i, className: 'ik-dsd-err' },
            /* when it failed — no "Failed" badge: the dialog's title already says what these are */
            h('span', { className: 'text-xs text-ink-secondary' }, e.at),
            h('p', { className: 'text-sm text-ink-body' }, e.msg),
            /authoriz|api key/i.test(e.msg) ? h('p', { className: 'text-xs text-ink-secondary' }, 'Reauthorize the connection to resume refreshes') : null);
        })) : h('p', { className: 'text-sm text-ink-secondary' }, 'No errors')),
        h(D.ModalFooter, null, h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { p.onOpenChange(false); } }, 'Close'))));
  };

  /* "Open data" — the dataset's rows, read-only, on the whole screen (the mockup's DatasetDataView): back to the list,
     the id and its status, Details back to its panel; what went wrong over the grid; a first load says so instead */
  /* In the page (page: true): the same body, its head the page's (IK.dsDataHead) — as Create and Edit dataset in the
     page; one review switch decides for all three (user, 2026-12-08: «якщо все працює модалкою, то все модалкою… якщо в
     рамках сторінки, то все в рамках сторінки») */
  IK.dsDataHead = function (d, onBack, onDetails, backLabel, o) {
    o = o || {};
    /* Share via Workspace stands before Details, as a connection's panel has it (user, 2026-12-16:
       sharing happens from the preview and the details, never from the form that makes a dataset) */
    var share = o.onShare ? h(IK.Locked, { key: 's', feature: 'workspaces', locked: !!o.wsLocked, surface: 'modal', tip: 'Available on Pro' },
      h(D.Button, { variant: 'secondary', size: 'sm', rounded: 'full', leftSlot: h(IK.Icon, { name: 'ws-share', size: 16 }),
        onClick: function () { o.onShare(d); } }, 'Share via Workspace')) : null;
    /* where the details are docked beside the data, the head carries the panel's own fold — a chevron, not a button
       saying Details (user, 2026-12-16: «мала бути не кнопка Details, а іконка схоплення і розгортання»). Where they
       are elsewhere (the data in the page), Details is still the button that opens them. */
    var fold = o.detailsOn != null;
    var det = !onDetails ? null
      : fold ? h(IK.Tip, { key: 'd', tip: o.detailsOn ? 'Hide the details' : 'Show the details' },
          /* the dock's own switch: the panel glyph, as the sidebar's trigger — a chevron says "next", not "a panel
             on the right" (user, 2026-12-17: «мала бути іконка розгортування, згортування») */
          h(D.IconButton, { variant: 'tertiary', size: 'sm', type: 'button', 'aria-pressed': !!o.detailsOn,
            'aria-label': o.detailsOn ? 'Hide the details' : 'Show the details', onClick: function () { onDetails(d); } },
            h(IK.Icon, { name: 'panel-right' })))
      : h(D.Button, { key: 'd', variant: 'secondary', size: 'sm', onClick: function () { onDetails(d); } }, 'Details');
    /* Edit is the screen's own action, as it is in the panel's footer — primary (user, 2026-12-17: «це primary
       кнопка») */
    var edit = !o.onEdit || d.status === 'loading' || d.status === 'disconnected' ? null
      : h(D.Button, { key: 'e', variant: 'primary', size: 'sm', leftSlot: h(IK.Icon, { name: 'rename', size: 16 }),
          onClick: function () { o.onEdit(d); } }, 'Edit');
    var right = [edit, det].filter(Boolean);
    return { title: d.id, onBack: onBack, backLabel: backLabel || 'Back to the datasets', fixedHead: true,
      badge: d.connection, badgeIcon: h(IK.ConnectorMark, { connector: d.connector, size: 'xs' }),
      actions: right.length > 1 ? h('div', { className: 'flex items-center gap-2' }, right) : right[0] || null };
  };
  IK.DsDataView = function DsDataView(p) {
    /* the details are docked beside the data, not swapped for it: the very panel the list opens, inline, on the
       trailing edge; the head's Details folds it away (user, 2026-12-16: «коли ми відкриваємо дані, в нас зникає
       повністю ця панель з деталями» · «дати ці деталі збоку») */
    var dk = R.useState(true), dock = dk[0], setDock = dk[1];
    var d = p.dataset;
    if (p.page && !d) return null;
    if (!d) return h(IK.FullScreenLayer, { open: false, title: '', onClose: p.onClose });
    var cols = IK.mxeColumnsOf ? IK.mxeColumnsOf(d) : [];
    var first = d.status === 'queued' || (d.status === 'loading' && d.last === 'Never');
    var shownCols = cols.slice(0, 8), more = cols.length - shownCols.length;
    var body = h(p.page ? 'div' : 'main', { className: p.page ? 'flex flex-col gap-4' : 'ik-dsb-main' },
        h('div', { className: 'flex flex-wrap items-center gap-3' },
          h('span', { className: 'flex min-w-0 flex-1 flex-wrap items-center gap-3' }, h(IK.DsDatasetStatus, { d: d }),
          first ? null : h(D.MetaRowCount, { className: 'tabular-nums' }, 'Showing 16 of ' + d.rows.toLocaleString('en-US') + ' rows' + (more > 0 ? ' · ' + more + ' more columns' : ''))),
          /* Refresh in the right corner over the table, as the dataset form's preview has it (user, 2026-12-17:
             «ти забув додати кнопку Refresh … в правому куті над таблицею»): the data's own action, not only a
             line in a panel that can be folded away */
          p.onRefresh && d.status !== 'disconnected'
            ? h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', className: 'ml-auto flex-none',
                isLoading: d.status === 'loading', leftSlot: h(IK.Icon, { name: 'dsd-refresh', size: 14 }),
                onClick: function () { p.onRefresh(d); } }, 'Refresh') : null),
        d.status === 'failed' ? h(IK.Alert, { variant: 'error', size: 'sm', title: 'Last load failed', description: (d.error ? d.error + '. ' : '') + 'These rows are from ' + IK.dsLast(d) }) : null,
        d.status === 'stale' ? h(IK.Alert, { variant: 'warning', size: 'sm', title: 'The source changed', description: d.note }) : null,
        d.status === 'disconnected' ? h(IK.Alert, { variant: 'neutral', size: 'sm', title: 'Connection removed', description: 'These rows are from ' + IK.dsLast(d) + ' and do not update' }) : null,
        first ? h(D.StatusView, { surface: 'embedded', size: 'lg', title: 'No data yet', description: 'The rows appear when the first load finishes' })
          : h(IK.DataPreviewGrid, { label: 'Rows of ' + d.id, columns: shownCols, rows: 16 }));
    if (p.page) return !p.dock ? body
      : h('div', { className: 'ik-dsv-page' }, h('div', { className: 'ik-dsv-data' }, body), dockPanel(p, d, p.onDockClose));
    /* Details is the switch of that panel, beside Share via Workspace */
    var head = IK.dsDataHead(d, p.onClose, function () { setDock(!dock); }, null, { onEdit: p.onEdit, wsLocked: p.wsLocked, detailsOn: dock });
    return h(IK.FullScreenLayer, { open: true, onClose: p.onClose, backLabel: head.backLabel, title: d.id,
      mark: h(IK.ConnectorMark, { connector: d.connector, size: 'sm' }), badge: d.connection, actions: head.actions },
      body,
      dock ? dockPanel(p, d, function () { setDock(false); }) : null);
  };
  /* the details docked beside the data — the same panel the list opens, bare and headless */
  function dockPanel(p, d, onClose) {
    return h(IK.DatasetDetails, { dataset: d, bare: true, noHead: true, docked: true, className: 'ik-dp-dock',
        onClose: onClose, onConnection: p.onConnection, onMetric: p.onMetric, onErrors: p.onErrors,
        /* a metric is made from here, where the data is in front of the person (user, 2026-12-16: «чому б одразу не дати
           можливість створити … метрику для цього датасету? В цьому ж і була суть створення цього датасету») */
        onAddMetric: p.onAddMetric, onOpenData: undefined, onEdit: undefined,
        /* the strip over the table says when it last loaded and refreshes it: not a second time here */
        noLastLoad: true, onRefresh: undefined,
        wsNames: p.wsNames, shared: p.shared, links: p.links, free: p.free,
        onAddToWorkspace: p.onShare, onRemoveFromWorkspace: p.onRemoveFromWorkspace, wsLocked: p.wsLocked });
  }

  IK.DatasetDetails = function DatasetDetails(p) {
    var last = R.useRef(null);
    var o = Object.assign({}, p);
    ['dataset', 'onOpenChange', 'inline', 'bare', 'noHead', 'style', 'className'].forEach(function (x) { delete o[x]; });   /* docked stays: it decides tabs vs sections */
    if (p.dataset) last.current = { it: p.dataset, o: o };
    if (!last.current) return null;
    var props = IK.datasetDetails(last.current.it, p.dataset ? o : last.current.o);
    if (p.bare) return h(IK.DetailsPanel, Object.assign({ bare: true, noHead: !!p.noHead, style: p.style, className: p.className }, props));
    if (p.inline) return h(IK.DetailsPanel, Object.assign({ inline: true, style: p.style, className: p.className }, props));
    return h(IK.DetailsPanel, Object.assign({ open: !!p.dataset, onOpenChange: p.onOpenChange }, props));
  };
})();
