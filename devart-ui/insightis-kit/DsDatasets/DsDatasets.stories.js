(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  var CONNS = [{ name: 'HubSpot', label: 'Marketing Hub' }, { name: 'Stripe', label: 'Stripe Payments' }, { name: 'PostgreSQL', label: 'Production DB' }];
  function of(c) { return IK.DS_SEED_DATASETS.filter(function (d) { return d.connection === c.label; }); }
  function toast(t) { return function (d) { D.toast.info(t + (d && d.id ? ' ' + d.id : '')); }; }
  IK.story('DsDatasets', { title: 'Cards — one card per connection, its datasets under its head (Create Dataset only where there are tables)', render: function () {
    return h(IK.DsDatasetGroups, { connections: CONNS, datasetsOf: of, onAdd: toast('Create Dataset to'), onOpen: toast('Open'),
      onRefresh: toast('Refresh'), onDelete: toast('Delete'),
      menu: function (c) { return h(IK.DsConnectionMenu, { name: c.name, onEdit: function () {}, onTest: function () {}, onDisconnect: function () {} }); } });
  } });
  IK.story('DsDatasets', { title: 'One list, a table — every dataset of the person and the ones shared with them, the shared ones marked', wide: true, render: function () {
    return h(IK.DsDatasetList, { datasets: IK.DS_SEED_DATASETS.slice(0, 5), onOpen: toast('Open'), onRefresh: toast('Refresh'), onDelete: toast('Delete') });
  } });
  IK.story('DsDatasets', { title: 'The same list as cards — the ReviewBar’s Lists switch; one card a row, the same columns the table shows', wide: true, render: function () {
    return h(IK.DsDatasetList, { cards: true, datasets: IK.DS_SEED_DATASETS.slice(0, 5), onOpen: toast('Open'), onRefresh: toast('Refresh'), onDelete: toast('Delete') });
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
  IK.story('DsDatasets', { title: 'Connection removed / its check failed — an Alert under the head says so, the way back (Reconnect / Reauthorize) in its actions; a removed one’s row has Delete as its one button', render: function () {
    return h(IK.DsDatasetGroups, { connections: [{ name: 'Google Ads', label: 'Ads Account', removed: true }, { name: 'Stripe', label: 'Stripe Payments', status: 'error', error: 'API key expired or revoked (HTTP 401)' }],
      datasetsOf: of, onOpen: toast('Open'), onEdit: toast('Edit'), onRefresh: toast('Refresh'), onDelete: toast('Delete'),
      onReconnect: toast('Reconnect'), onReauth: toast('Reauthorize') });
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
  IK.story('DsDatasets', { title: 'Skeleton — the groups while the datasets load (IK.DsDatasetsSkeleton, what IK.DsDatasetGroups { loading } renders): the band, the real column heads, ghost rows; the ⋮ shows on hover, so its cell stays empty', render: function () {
    return h(IK.DsDatasetsSkeleton, null);
  } });
})();
