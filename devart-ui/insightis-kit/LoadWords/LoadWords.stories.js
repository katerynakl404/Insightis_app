(function () {
  var IK = window.InsightisKit, h = IK.h;
  function Line(p) { return h('div', { className: 'flex w-80 items-center justify-between gap-3 rounded-md border border-stroke bg-surface-card px-3 py-2 text-sm text-ink-primary' }, p.children); }
  IK.story('LoadWords', { title: 'A dataset — the steps going round, the sheen over them', render: function () {
    return h(Line, null, h(IK.LoadWords, { words: IK.LOAD_STEPS.dataset }));
  } });
  IK.story('LoadWords', { title: 'align end — on the right of a title, where a percentage would stand (the loads tray)', render: function () {
    return h(Line, null, h('span', { className: 'min-w-0 truncate' }, 'Pipeline value'), h(IK.LoadWords, { words: IK.LOAD_STEPS.metric, align: 'end' }));
  } });
  IK.story('LoadWords', { title: 'A file', render: function () {
    return h(Line, null, h(IK.LoadWords, { words: IK.LOAD_STEPS.file }));
  } });
})();
