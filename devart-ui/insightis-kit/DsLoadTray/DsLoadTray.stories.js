(function () {
  var IK = window.InsightisKit, R = window.React, h = IK.h;
  function Tray(p) {
    var s = R.useState(true);
    return h('div', { className: 'relative h-72' },
      h(IK.DsLoadTray, { items: p.items, open: s[0], onOpenChange: s[1], onDismiss: function () {}, onRetry: function () {}, label: 'Dataset loads' }));
  }
  IK.story('DsLoadTray', { title: 'Loading — the percentage and the bar, as the Files uploads', render: function () {
    return h(Tray, { items: [{ id: 'deals', title: 'deals', pct: 46, state: 'loading' }, { id: 'tickets', title: 'tickets', pct: 12, state: 'loading' }] });
  } });
  IK.story('DsLoadTray', { title: 'Done — the tick on every row', render: function () {
    return h(Tray, { items: [{ id: 'deals', title: 'deals', pct: 100, state: 'done' }] });
  } });
  IK.story('DsLoadTray', { title: 'Failed — the reason and Retry', render: function () {
    return h(Tray, { items: [
      { id: 'deals', title: 'deals', pct: 100, state: 'done' },
      { id: 'campaigns_report', title: 'campaigns_report', pct: 40, state: 'failed', error: 'Google rejected the request: the authorization has expired.' }] });
  } });
})();
