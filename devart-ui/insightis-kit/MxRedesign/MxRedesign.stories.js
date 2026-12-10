(function () {
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;
  function data() { return IK.DS_SEED_DATASETS.map(function (d) { return Object.assign({}, d); }); }
  IK.story('MxRedesign', { title: 'Filled — My metrics by source (value + sparkline, No data, Out of date), the Library a tab away', render: function () {
    return h(IK.MxRedesign, { mode: 'filled', connections: IK.DS_DEMO_CONNECTIONS, datasets: data() });
  } });
  IK.story('MxRedesign', { title: 'Grouped by connection (the mockup) — Marketing Hub and Support Hub apart', render: function () {
    return h(IK.MxRedesign, { mode: 'filled', groupBy: 'connection', connections: IK.DS_DEMO_CONNECTIONS, datasets: data() });
  } });
  IK.story('MxRedesign', { title: 'First load — the tables are loading for the first time: Loading, no values yet', render: function () {
    return h(IK.MxRedesign, { mode: 'filled', connections: IK.DS_DEMO_CONNECTIONS, datasets: data().map(function (d) { return d.connector === 'HubSpot' ? Object.assign({}, d, { status: 'loading', last: 'Never', pct: 14 }) : d; }) });
  } });
  IK.story('MxRedesign', { title: 'Nothing connected — the way to Data Sources', render: function () {
    return h(IK.MxRedesign, { mode: 'none', connections: [], datasets: [] });
  } });
  IK.story('MxRedesign', { title: 'Metric details rows — a table not loaded (refunds, + Create Dataset), one failing (charges, Refresh Now), the status line under them', render: function () {
    var m = IK.MXR_METRICS.filter(function (x) { return x.id === 'refund_rate'; })[0];
    var x = IK.mxrDetails(m, IK.mxrReadiness(m, data(), IK.DS_DEMO_CONNECTIONS), { connections: IK.DS_DEMO_CONNECTIONS, onNew: function () {}, onRetry: function () {} });
    return h('div', { style: { width: '28rem' } }, h(IK.DetailsPanel, { title: 'Metric details', inline: true, name: m.name, rows: x.rows, extra: x.note }));
  } });
  IK.story('MxAddMetricWindow', { title: 'Add metric window off Metrics — Create Dataset → For a Metric (Stripe)', wide: true,
    render: function () { var o = window.React.useState(false); return h('div', null, h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { o[1](true); } }, 'Open'),
      h(IK.MxAddMetricWindow, { open: o[0], onOpenChange: o[1], source: 'Stripe', connection: 'Stripe Payments', connections: IK.DS_DEMO_CONNECTIONS, datasets: [] })); } });
})();
