(function () {
  var IK = window.InsightisKit, h = IK.h;
  function deals() { return IK.dsTable('deals').cols; }
  IK.story('DataPreviewGrid', { title: 'Preview — the first 10 rows of Deals', render: function () {
    return h(IK.DataPreviewGrid, { label: 'Preview of Deals', columns: deals(), rows: 10 });
  } });
  IK.story('DataPreviewGrid', { title: 'Out of date — faded behind the warning that says so', render: function () {
    return h(IK.DataPreviewGrid, { label: 'Preview of Deals', columns: deals().slice(0, 4), rows: 4, dimmed: true });
  } });
  IK.story('DataPreviewGrid', { title: 'No data yet — the columns, and one row that says so', render: function () {
    return h(IK.DataPreviewGrid, { label: 'Deals', columns: deals().slice(0, 5), emptyText: 'No data yet. It appears after the first load.' });
  } });
})();
