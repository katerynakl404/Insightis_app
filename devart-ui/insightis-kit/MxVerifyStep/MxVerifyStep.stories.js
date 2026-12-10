(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  /* the editor itself: Continue goes to the check page (pages/concept/metric-verify.html) — the only way it is verified */
  function Demo(p) {
    var s = R.useState(false), open = s[0], set = s[1];
    return h('div', null,
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { set(true); } }, p.label),
      h(IK.MxMetricEditor, { open: open, metric: p.metric || null, connections: IK.DS_DEMO_CONNECTIONS, datasets: IK.dsSeedDatasets(), metrics: IK.MXR_METRICS,
        onClose: function () { set(false); }, onSave: function () { set(false); } }));
  }
  function verified() { return Object.assign({}, IK.MXR_METRICS.filter(function (m) { return m.id === 'pipeline_value'; })[0], { verified: { by: 'Olena P.', at: 'Dec 2' } }); }
  IK.story('MxVerifyStep', { title: 'Create a metric — Continue opens the check page', render: function () { return h(Demo, { label: 'Create Metric' }); } });
  IK.story('MxVerifyStep', { title: 'Edit a verified metric — change its measure to see the warning on the check page', render: function () { return h(Demo, { label: 'Edit Verified', metric: verified() }); } });
})();
