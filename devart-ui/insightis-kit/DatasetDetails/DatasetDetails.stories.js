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
  IK.story('DatasetDetails', { title: 'The preview’s head — Share via Workspace, then Details', description: 'What IK.dsDataHead puts in the corner of Open Data. Without onShare the Details button stands alone, as before.', render: function () {
    var row = function (label, o) {
      return h('div', { className: 'flex items-center justify-between gap-6 rounded-xl border border-stroke px-4 py-3' },
        h(window.DevartUI.Typography, { element: 'span', textStyle: 'body14', textColor: 'secondary' }, label),
        IK.dsDataHead(ds('contacts'), noop, noop, null, o).actions);
    };
    return h('div', { className: 'flex flex-col gap-3' },
      row('One’s own', { onShare: noop }),
      row('One’s own, on Free', { onShare: noop, wsLocked: true }),
      row('Shared with you', {}));
  } });
  /* shared with the person (IK.DS_SHARED_DATASETS): the owner's — no Refresh Now, no Edit, no Delete; Open Data stays */
  IK.story('DatasetDetails', { title: 'Shared with you — read-only: Open Data alone', render: function () {
    return h(IK.DatasetDetails, { dataset: IK.DS_SHARED_DATASETS[0], inline: true, style: { width: '28rem' }, onMetric: noop, onOpenData: noop });
  } });
})();
