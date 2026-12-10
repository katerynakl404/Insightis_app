(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function data() { return IK.dsSeedDatasets(); }
  function Demo(p) {
    var s = R.useState(false), open = s[0], set = s[1];
    return h('div', null,
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { set(true); } }, p.label),
      h(IK.MxMetricEditor, { open: open, metric: p.metric || null, connections: p.conns || IK.DS_DEMO_CONNECTIONS, datasets: data(), metrics: IK.MXR_METRICS,
        onClose: function () { set(false); }, onSave: function (m) { set(false); D.toast.success(m.name + ' saved'); },
        onNewDataset: function (c) { D.toast.info('The dataset builder opens for ' + c.label); } }));
  }
  IK.story('MxMetricEditor', { title: 'New metric — About and Data on the right, the preview on the left; Save waits for a name, a table and a measure', render: function () { return h(Demo, { label: 'Create Metric' }); } });
  IK.story('MxMetricEditor', { title: 'Edit — opens on what the metric reads (Pipeline value: deals · Amount)', render: function () {
    return h(Demo, { label: 'Edit Pipeline value', metric: IK.MXR_METRICS.filter(function (m) { return m.id === 'pipeline_value'; })[0] });
  } });
  IK.story('MxMetricEditor', { title: 'Nothing connected — the editor says where to start', render: function () { return h(Demo, { label: 'Create With No Connections', conns: [] }); } });
  IK.story('MxMetricEditor', { title: 'Add a metric — Create your own first, then the library', render: function () {
    var s = R.useState(false), open = s[0], set = s[1];
    return h('div', null, h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { set(true); } }, 'Add a Metric'),
      h(IK.MxMetricPicker, { open: open, onOpenChange: set, metrics: IK.MXR_METRICS, connections: IK.DS_DEMO_CONNECTIONS,
        mine: function (id) { return IK.MXR_METRICS.some(function (m) { return m.id === id && m.added; }); },
        onAdd: function (m) { D.toast.success(m.name + ' added'); }, onCreateOwn: function () { set(false); D.toast.info('The editor opens'); } }));
  } });
})();
