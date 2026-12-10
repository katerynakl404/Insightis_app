/* DatasetDetails — Dataset details: IK.DetailsPanel (the one anatomy of every details panel) filled from a dataset —
   its connection's mark, its id, where it comes from; what went wrong when it did (an Alert on top); Last load,
   Connection (a link that opens Connection details), Table, Rows, Columns, Load data for, Refresh rate, Created
   (Auto / Manual), Metrics (their names, each a link), Queried as; Refresh Now · Delete. Concept, 2026-12-06 — the
   mockup's DatasetSheet / DatasetAbout on the kit's panel instead of a sheet of its own.

     h(IK.DatasetDetails, { dataset, onOpenChange, onConnection(name), onMetric(name), onRefresh(d), onDelete(d),
       onEdit(d), onOpenData(d), onErrors(d), onAddMetric(d) })
     IK.DsRefreshErrors({ dataset, onOpenChange }) · IK.DsDataView({ dataset, page?, onClose, onDetails(d) }) · IK.dsDataHead(d, onBack, onDetails)
       dataset null → closed (it keeps the last one while it slides out)                                          */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function k(n) { return function () { return IK.detailsKit[n].apply(null, arguments); }; }
  var act = k('act');

  IK.datasetDetails = function (d, o) {
    o = o || {};
    var link = function (text, fn) { return h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); fn(); } }, text); };
    var notice = d.status === 'failed' ? h(D.Alert, { variant: 'error', size: 'sm', title: 'Last load failed', description: d.error })
      : d.status === 'stale' ? h(D.Alert, { variant: 'warning', size: 'sm', title: 'The source changed', description: d.note })
      : d.status === 'disconnected' ? h(D.Alert, { variant: 'neutral', size: 'sm', title: 'Connection removed', description: 'Its datasets keep their last data and do not update' })
      : null;
    /* the metrics that read it as the kit's drill-in chips (IK.MxMetricChip — the provider cards' own): they wrap into a
       compact block however many there are, each opens its Metric details (user, 2026-12-08: «метрики … чіпсами
       клікабельними?») */
    /* "N metrics" as the connection's panel and the tables say it: the secondary link (their names in its tooltip) to
       them in My metrics — not chips (user, 2026-12-09: «ти не доунфіковував відображення метрик і датасету») */
    var metrics = (d.metrics || []).length ? h(IK.DsDatasetMetrics, { d: d, noAdd: true })
      : h('span', { className: 'text-ink-secondary' }, 'No metrics');
    return {
      title: 'Dataset details',
      mark: h(IK.ConnectorMark, { connector: d.connector, size: 'md' }), name: d.id,
      /* where it comes from, once: the table here, the connection in its own row (a link) — not both twice */
      meta: 'from ' + d.origin,
      notice: notice,
      /* no Access: the redesign has no workspaces, so a dataset is shared with no one (user, 2026-12-10) — the row and
         Share via Workspace are parked for the workspace task (_local/workspaces-on-redesign-2026-12-10/) */
      rows: [
        /* Refresh Now is the last load's own action (a row action, as Metrics' Add Metric): the footer keeps one primary
           (user, 2026-12-07: «ти думаєш це ок?» — two filled buttons that wrapped under Delete) */
        { label: 'Last load', value: h(IK.DsDatasetStatus, { d: d }),
          action: o.onRefresh && d.status !== 'loading' && d.status !== 'disconnected' ? { icon: 'dsd-refresh', label: 'Refresh Now', onClick: function () { o.onRefresh(d); } } : null },
        /* the connection: a secondary LinkButton, as Metric details' Linked to */
        { label: 'Connection', value: o.onConnection && d.status !== 'disconnected' ? h(D.LinkButton, { href: '#', variant: 'secondary', onClick: function (e) { e.preventDefault(); o.onConnection(d.connection); } }, d.connection) : d.connection },
        /* two short values share a line (half): Size · Created, Load data for · Refresh rate */
        /* the longest values decide the panel's length (user, 2026-12-08: «оптимізуй … дуже довгим»): rows and columns one
           line, Created one word with its why in the hint, Refresh errors only when there are some */
        { label: 'Size', value: d.rows.toLocaleString('en-US') + ' rows · ' + d.cols + ' columns', half: true },
        { label: 'Created', value: d.mode === 'auto' ? 'Auto' : 'Manual', hint: d.mode === 'auto' ? 'Made by Insightis for the built-in metrics of its source' : 'Added by hand', half: true },
        { label: 'Load data for', value: IK.dsHistLabel(d.hist), half: true },
        { label: 'Refresh rate', value: IK.dsRateLabel(d.rate), half: true },
        (d.errors || []).length ? { label: 'Refresh errors', value: link('View refresh errors (' + d.errors.length + ')', function () { if (o.onErrors) o.onErrors(d); }) } : null,
        { label: 'Metrics', value: metrics, action: o.onAddMetric ? { icon: 'plus', label: 'Add Metric', menu: IK.mxAddItems(function () { o.onAddMetric(d, 'library'); }, function () { o.onAddMetric(d, 'custom'); }, false, d.connector) } : null },
        { label: 'Queried as', value: 'prep.' + d.id }
      ].filter(Boolean),
      acts: {
        main: [act('Open Data', 'dsd-table-open', { onClick: function () { if (o.onOpenData) o.onOpenData(d); } })],
        more: o.onEdit && d.status !== 'loading' && d.status !== 'stale' && d.status !== 'disconnected' ? [act('Edit', 'rename', { onClick: function () { o.onEdit(d); } })] : [],
        /* no onDelete (one shared with the person, a workspace's tab): nothing to delete here, so no Delete */
        danger: o.onDelete ? [act('Delete', 'delete', { onClick: function () { o.onDelete(d); } })] : [],
        specific: o.onRemoveHere ? [act('Remove from Workspace', 'ws-remove', { danger: true, onClick: function () { o.onRemoveHere(d); } })] : []
      }
    };
  };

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
  IK.dsDataHead = function (d, onBack, onDetails, backLabel) {
    return { title: d.id, onBack: onBack, backLabel: backLabel || 'Back to the datasets', fixedHead: true,
      badge: d.connection, badgeIcon: h(IK.ConnectorMark, { connector: d.connector, size: 'xs' }),
      actions: h(D.Button, { variant: 'secondary', size: 'sm', rounded: 'full', onClick: function () { onDetails(d); } }, 'Details') };
  };
  IK.DsDataView = function DsDataView(p) {
    var d = p.dataset;
    if (p.page && !d) return null;
    if (!d) return h(IK.FullScreenLayer, { open: false, title: '', onClose: p.onClose });
    var cols = IK.mxeColumnsOf ? IK.mxeColumnsOf(d) : [];
    var first = d.status === 'queued' || (d.status === 'loading' && d.last === 'Never');
    var shownCols = cols.slice(0, 8), more = cols.length - shownCols.length;
    var body = h(p.page ? 'div' : 'main', { className: p.page ? 'flex flex-col gap-4' : 'ik-dsb-main' },
        h('div', { className: 'flex flex-wrap items-center gap-3' }, h(IK.DsDatasetStatus, { d: d }),
          first ? null : h(D.MetaRowCount, { className: 'tabular-nums' }, 'Showing 16 of ' + d.rows.toLocaleString('en-US') + ' rows' + (more > 0 ? ' · ' + more + ' more columns' : ''))),
        d.status === 'failed' ? h(D.Alert, { variant: 'error', size: 'sm', title: 'Last load failed', description: (d.error ? d.error + '. ' : '') + 'These rows are from ' + IK.dsLast(d) }) : null,
        d.status === 'stale' ? h(D.Alert, { variant: 'warning', size: 'sm', title: 'The source changed', description: d.note }) : null,
        d.status === 'disconnected' ? h(D.Alert, { variant: 'neutral', size: 'sm', title: 'Connection removed', description: 'These rows are from ' + IK.dsLast(d) + ' and do not update' }) : null,
        first ? h(D.StatusView, { surface: 'embedded', size: 'lg', title: 'No data yet', description: 'The rows appear when the first load finishes' })
          : h(IK.DataPreviewGrid, { label: 'Rows of ' + d.id, columns: shownCols, rows: 16 }));
    if (p.page) return body;
    var head = IK.dsDataHead(d, p.onClose, p.onDetails);
    return h(IK.FullScreenLayer, { open: true, onClose: p.onClose, backLabel: head.backLabel, title: d.id,
      mark: h(IK.ConnectorMark, { connector: d.connector, size: 'sm' }), badge: d.connection, actions: head.actions }, body);
  };

  IK.DatasetDetails = function DatasetDetails(p) {
    var last = R.useRef(null);
    var o = Object.assign({}, p);
    ['dataset', 'onOpenChange', 'inline', 'style', 'className'].forEach(function (x) { delete o[x]; });
    if (p.dataset) last.current = { it: p.dataset, o: o };
    if (!last.current) return null;
    var props = IK.datasetDetails(last.current.it, p.dataset ? o : last.current.o);
    if (p.inline) return h(IK.DetailsPanel, Object.assign({ inline: true, style: p.style, className: p.className }, props));
    return h(IK.DetailsPanel, Object.assign({ open: !!p.dataset, onOpenChange: p.onOpenChange }, props));
  };
})();
