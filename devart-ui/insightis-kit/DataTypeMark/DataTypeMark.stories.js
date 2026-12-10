(function () {
  var IK = window.InsightisKit, h = IK.h;
  var TYPES = ['number', 'date', 'text', 'boolean', 'json'];
  function Row(p) {
    return h('div', { className: 'flex items-center gap-4' }, TYPES.map(function (t) {
      return h('span', { key: t, className: 'flex items-center gap-2 text-sm text-ink-primary' },
        h(IK.DataTypeMark, { type: t, size: p.size }), IK.DS_TYPE_NAMES[t]);
    }));
  }
  IK.story('DataTypeMark', { title: 'Every type — sm (20px) beside a column name', render: function () { return h(Row, { size: 'sm' }); } });
  IK.story('DataTypeMark', { title: 'md (24px) — over a column of the data grid', render: function () { return h(Row, { size: 'md' }); } });
})();
