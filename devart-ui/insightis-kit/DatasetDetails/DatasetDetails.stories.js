(function () {
  var IK = window.InsightisKit, h = IK.h;
  function ds(id) { return IK.DS_SEED_DATASETS.filter(function (d) { return d.id === id; })[0]; }
  function noop() {}
  function panel(id) { return h(IK.DatasetDetails, { dataset: ds(id), inline: true, style: { width: '28rem' }, onConnection: noop, onMetric: noop, onRefresh: noop, onDelete: noop, onEdit: noop }); }
  IK.story('DatasetDetails', { title: 'Loaded — the properties, the metrics that use it, Refresh Now · Delete', render: function () { return panel('contacts'); } });
  IK.story('DatasetDetails', { title: 'Failed — why, in an Alert on top', render: function () { return panel('charges'); } });
  IK.story('DatasetDetails', { title: 'The source changed — a full reload is queued', render: function () { return panel('deals'); } });
  IK.story('DatasetDetails', { title: 'Loading — the percentage in Last load; no metrics use it yet', render: function () { return panel('companies'); } });
  /* a table is shared from where it is read — its details and its preview — never from the form that makes one
     (user, 2026-12-16: «Ми не шерили в connection формі») */
  IK.story('DatasetDetails', { title: 'One’s own — the Workspaces tab, in two and in none', description: 'The workspaces are a tab of their own, with their count on it. In one or more: what the list is on the left (its connection travels with it), Share via Workspace on the right, the workspaces under them. In none: an empty state with that button in the middle. On Free the button carries a padlock', render: function () {
    return h('div', { className: 'flex flex-wrap items-start gap-4' },
      h(IK.DatasetDetails, { dataset: ds('contacts'), inline: true, style: { width: '28rem' }, onConnection: noop, onMetric: noop, onRefresh: noop,
        onOpenData: noop, wsNames: ['Sales'], onAddToWorkspace: noop }),
      h(IK.DatasetDetails, { dataset: ds('companies'), inline: true, style: { width: '28rem' }, onConnection: noop, onMetric: noop, onRefresh: noop,
        onOpenData: noop, wsNames: [], onAddToWorkspace: noop, wsLocked: true }));
  } });
  IK.story('DatasetDetails', { title: 'The preview’s head — Share via Workspace', description: 'What IK.dsDataHead puts in the corner of Open Data. The full-screen view carries its own Details strip, so it passes no onDetails and no button is drawn; a caller that keeps the details elsewhere (the data in the page) still passes one and gets Details beside Share.', render: function () {
    var row = function (label, o, det) {
      return h('div', { className: 'flex items-center justify-between gap-6 rounded-xl border border-stroke px-4 py-3' },
        h(window.DevartUI.Typography, { element: 'span', textStyle: 'body14', textColor: 'secondary' }, label),
        IK.dsDataHead(ds('contacts'), noop, det, null, o).actions);
    };
    return h('div', { className: 'flex flex-col gap-3' },
      row('Full screen — one’s own', { onShare: noop }, null),
      row('Full screen — on Free', { onShare: noop, wsLocked: true }, null),
      row('Full screen — shared with you', {}, null),
      row('In the page — the details are a panel', { onShare: noop }, noop));
  } });
  /* the details are not swapped for the data: the same panel, docked on the edge of Open Data, folded by Details in
     the head (user, 2026-12-16: «не треба деталі пхати на прев'ю даних. Вона має бути збоку і схлопуєма») */
  IK.story('DatasetDetails', { title: 'Open Data — the panel docked on the edge', description: 'The very panel the list opens, inline, at the trailing edge of the full-screen view (.ik-dp-dock, 28rem): the same head, the same About · Metrics · Workspaces, the same actions. Details in the head folds it away and brings it back; under 900px it goes under the data.', render: function () {
    return h('div', { className: 'flex overflow-hidden rounded-xl border border-stroke', style: { height: '26rem' } },
      h('div', { className: 'ik-dsb-main' }, h(IK.DataPreviewGrid, { label: 'Rows of contacts', columns: IK.mxeColumnsOf(ds('contacts')).slice(0, 4), rows: 8 })),
      h(IK.DatasetDetails, { dataset: ds('contacts'), inline: true, className: 'ik-dp-dock', onClose: noop,
        onConnection: noop, onMetric: noop, wsNames: ['Sales', 'Support'], onAddToWorkspace: noop }));
  } });
  /* shared with the person (IK.DS_SHARED_DATASETS): the owner's — no Refresh Now, no Edit, no Delete; Open Data stays */
  IK.story('DatasetDetails', { title: 'Shared with you — read-only: Open Data alone', render: function () {
    return h(IK.DatasetDetails, { dataset: IK.DS_SHARED_DATASETS[0], inline: true, style: { width: '28rem' }, onMetric: noop, onOpenData: noop });
  } });
})();
