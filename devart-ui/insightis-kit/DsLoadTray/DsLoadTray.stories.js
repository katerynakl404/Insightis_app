(function () {
  var IK = window.InsightisKit, R = window.React, h = IK.h;
  function Tray(p) {
    var s = R.useState(true);
    /* the corner of this frame (strategy absolute), as the product's is the window's */
    return h('div', { className: 'relative h-72' },
      h(IK.DsLoadTray, { items: p.items, progress: p.progress, open: s[0], onOpenChange: s[1], onDismiss: function () {}, onRetry: function () {}, label: 'Dataset loads', strategy: 'absolute' }));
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
  IK.story('DsLoadTray', { title: 'Time unknown — a dataset and its metrics: words that change, the indeterminate bar', render: function () {
    return h(Tray, { items: [{ id: 'deals', title: 'deals', kind: 'dataset', state: 'loading' }, { id: 'pv', title: 'Pipeline value', kind: 'metric', state: 'loading' }] });
  } });
  IK.story('DsLoadTray', { title: 'Time unknown — the words alone (progress: words)', render: function () {
    return h(Tray, { progress: 'words', items: [{ id: 'deals', title: 'deals', kind: 'dataset', state: 'loading' }, { id: 'pv', title: 'Pipeline value', kind: 'metric', state: 'loading' }] });
  } });
  IK.story('DsLoadTray', { title: 'Mixed — a file with its percentage, a dataset, a metric', render: function () {
    return h(Tray, { items: [{ id: 'f', title: 'q4-pipeline.csv', kind: 'file', pct: 46, state: 'loading' }, { id: 'deals', title: 'deals', kind: 'dataset', state: 'done' }, { id: 'pv', title: 'Pipeline value', kind: 'metric', state: 'loading' }] });
  } });
})();
(function () {
  var IK = window.InsightisKit, h = IK.h;
  IK.story('DsLoadTray', { title: 'placement inline — in the flow (the states page)', render: function () {
    return h('div', { className: 'w-[26rem]' }, h(IK.DsLoadTray, { placement: 'inline', open: true, onOpenChange: function () {}, label: 'Loads',
      items: [{ id: 'deals', title: 'deals', kind: 'dataset', state: 'loading' }, { id: 'f', title: 'q4-pipeline.csv', kind: 'file', pct: 46, state: 'loading' }] }));
  } });
})();
