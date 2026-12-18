(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function of(c) { return IK.DS_SEED_DATASETS.filter(function (d) { return d.connection === c.label; }); }
  function toast(t) { return function (d) { D.toast.info(t + (d && d.id ? ' ' + d.id : '')); }; }
  IK.story('DsDatasets', { title: 'The list — every dataset of the person and the ones shared with them, each a card of its own (the only layout: датасети показуються лише картками)', wide: true, render: function () {
    return h(IK.DsDatasetList, { datasets: IK.DS_SEED_DATASETS.slice(0, 5), onOpen: toast('Open'), onRefresh: toast('Refresh'), onDelete: toast('Delete') });
  } });
  IK.story('DsDatasets', { title: 'Shared with the person — the owner’s to change, so no ⋮; the mark beside each name says who shares it', wide: true, render: function () {
    return h(IK.DsDatasetList, { by: 'Anna Kovalenko', datasets: IK.DS_SEED_DATASETS.slice(0, 3).map(function (d) {
      return Object.assign({}, d, { shared: { by: 'Anna Kovalenko', ws: 'Sales' } }); }), onOpen: toast('Open') });
  } });
  IK.story('DsDatasets', { title: 'Every Last load state — loaded · loading · not loaded yet · failed · full reload queued · connection removed', render: function () {
    return h('div', { className: 'flex flex-wrap items-center gap-3' }, IK.DS_SEED_DATASETS.filter(function (d, i, a) {
      return a.findIndex(function (x) { return x.status === d.status; }) === i;
    }).map(function (d) { return h(IK.DsDatasetStatus, { key: d.id, d: d }); }));
  } });
  IK.story('DsDatasets', { title: 'A name — the id, Auto / Manual, where it comes from; the metrics that use it (a link with their names in its tooltip)', render: function () {
    return h('div', { className: 'flex flex-col gap-4' }, IK.DS_SEED_DATASETS.slice(2, 5).map(function (d) {
      return h('div', { key: d.id, className: 'flex items-center gap-6' }, h('div', { className: 'w-72' }, h(IK.DsDatasetName, { d: d })), h(IK.DsDatasetMetrics, { d: d }));
    }));
  } });
  IK.story('DsDatasets', { title: 'Connection removed / its check failed — under the connection’s rows an Alert says so, the way back (Reconnect / Reauthorize) in its actions; a removed one’s datasets keep their last data', render: function () {
    var s = R.useState({ 'Ads Account': true, 'Stripe Payments': true }), open = s[0], set = s[1];
    var list = [{ name: 'Google Ads', label: 'Ads Account', metrics: 2, removed: true },
      { name: 'Stripe', label: 'Stripe Payments', metrics: 8, lastSync: Date.now() - 26 * 3600e3, status: 'error', error: 'API key expired or revoked (HTTP 401)' }];
    return h(IK.DsConnections, { connections: list, layout: 'table', locked: false, onEdit: function () {}, onTest: function () {}, onDisconnect: function () {},
      sub: function (c) {
        var key = c.label;
        return { open: !!open[key], onToggle: function () { var n = Object.assign({}, open); n[key] = !n[key]; set(n); },
          rows: IK.dsDatasetRows(c, of(c), { onOpen: toast('Open'), onEdit: toast('Edit'), onRefresh: toast('Refresh'), onDelete: toast('Delete'),
            onReconnect: toast('Reconnect'), onReauth: toast('Reauthorize') }) };
      } });
  } });
  IK.story('DsDatasets', { title: 'Phone — the connections are cards; a card unfolds into its datasets (dsDatasetCardLines), then Create Dataset', wide: false, render: function () {
    var s = R.useState({ 'Marketing Hub': true }), open = s[0], set = s[1];
    var list = [{ name: 'HubSpot', label: 'Marketing Hub', metrics: 3, lastSync: Date.now() - 5 * 3600e3, status: 'active' },
      { name: 'Stripe', label: 'Stripe Payments', metrics: 8, lastSync: Date.now() - 26 * 3600e3, status: 'error', error: 'API key expired' }];
    return h('div', { style: { maxWidth: '23.4375rem' } }, h(IK.DsConnections, { connections: list, layout: 'cards', locked: false, onEdit: function () {}, onTest: function () {}, onDisconnect: function () {},
      sub: function (c) {
        var key = c.label;
        return { open: !!open[key], onToggle: function () { set(function (o) { var n = Object.assign({}, o); n[key] = !n[key]; return n; }); },
          lines: IK.dsDatasetCardLines(c, of(c), { onOpen: toast('Open'), onEdit: toast('Edit'), onRefresh: toast('Refresh'), onDelete: toast('Delete'), onAdd: toast('Create Dataset to') }) };
      } }));
  } });
  IK.story('DsDatasets', { title: 'Rows — a connection in the Connections table unfolds into its datasets (nested rows)', render: function () {
    var s = R.useState({ 'Marketing Hub': true }), open = s[0], set = s[1];
    var list = [{ name: 'HubSpot', label: 'Marketing Hub', metrics: 3, lastSync: Date.now() - 5 * 3600e3, status: 'active' },
      { name: 'Stripe', label: 'Stripe Payments', metrics: 8, lastSync: Date.now() - 26 * 3600e3, status: 'error', error: 'API key expired' }];
    return h(IK.DsConnections, { connections: list, layout: 'table', locked: false, onEdit: function () {}, onTest: function () {}, onDisconnect: function () {},
      sub: function (c) {
        var key = c.label;
        return { open: !!open[key], onToggle: function () { var n = Object.assign({}, open); n[key] = !n[key]; set(n); },
          rows: IK.dsDatasetRows(c, of(c), { onAdd: function () {}, onOpen: function () {} }) };
      } });
  } });
  IK.story('DsDatasets', { title: 'Skeleton — the list while the datasets load (IK.DsDatasetsSkeleton, what IK.DsDatasetList { loading } renders): the band, the real column heads, ghost rows; the ⋮ shows on hover, so its cell stays empty', render: function () {
    return h(IK.DsDatasetsSkeleton, null);
  } });
})();
