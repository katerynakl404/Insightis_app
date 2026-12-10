(function () {
  var IK = window.InsightisKit, h = IK.h;
  function ds(id) { return IK.DS_SEED_DATASETS.filter(function (d) { return d.id === id; })[0]; }
  function noop() {}
  function panel(id) { return h(IK.DatasetDetails, { dataset: ds(id), inline: true, style: { width: '28rem' }, onConnection: noop, onMetric: noop, onRefresh: noop, onDelete: noop, onEdit: noop }); }
  IK.story('DatasetDetails', { title: 'Loaded — the properties, the metrics that use it, Refresh Now · Delete', render: function () { return panel('contacts'); } });
  IK.story('DatasetDetails', { title: 'Failed — why, in an Alert on top', render: function () { return panel('charges'); } });
  IK.story('DatasetDetails', { title: 'The source changed — a full reload is queued', render: function () { return panel('deals'); } });
  IK.story('DatasetDetails', { title: 'Loading — the percentage in Last load; no metrics use it yet', render: function () { return panel('companies'); } });
  /* shared with the person (IK.DS_SHARED_DATASETS): the owner's — no Refresh Now, no Edit, no Delete; Open Data stays */
  IK.story('DatasetDetails', { title: 'Shared with you — read-only: Open Data alone', render: function () {
    return h(IK.DatasetDetails, { dataset: IK.DS_SHARED_DATASETS[0], inline: true, style: { width: '28rem' }, onMetric: noop, onOpenData: noop });
  } });
})();
