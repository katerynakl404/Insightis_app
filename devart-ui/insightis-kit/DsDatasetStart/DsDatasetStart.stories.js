(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  var NOW = Date.now();
  var CONNS = [
    { name: 'HubSpot', label: 'Marketing Hub', lastSync: NOW - 5 * 3600e3, status: 'active' },
    { name: 'HubSpot', label: 'Support Hub', lastSync: NOW - 40 * 60e3, status: 'active' },
    { name: 'Stripe', label: 'Stripe Payments', lastSync: NOW - 26 * 3600e3, status: 'error' }
  ];
  function Demo(p) {
    var s = R.useState(false), open = s[0], set = s[1];
    return h('div', null,
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { set(true); } }, p.button || 'Create Dataset'),
      h(IK.DsDatasetStart, { open: open, onOpenChange: set, connections: p.connections, source: p.source,
        onConnect: function () { D.toast.info('The catalog opens; once connected, the builder'); },
        onPick: function (c) { set(false); D.toast.info('The builder opens for ' + c.label); } }));
  }
  IK.story('DsDatasetStart', { title: 'Where is your data? — the connections, one step; a failed check said under the list; Connect a New Source', render: function () {
    return h(Demo, { connections: CONNS });
  } });
  IK.story('DsDatasetStart', { title: 'Which HubSpot account? — a metric’s missing table, its source has two connections', render: function () {
    return h(Demo, { connections: CONNS, source: 'HubSpot', button: 'New Dataset for line_items' });
  } });
  IK.story('DsDatasetStart', { title: 'Nothing to load from yet — an empty state, Connect a New Source', render: function () {
    return h(Demo, { connections: [CONNS[2]] });
  } });
})();
