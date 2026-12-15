(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  var TREND = [40, 42, 41, 45, 47, 46, 50, 53, 52, 56, 59, 63];
  /* a cell that loads for 2.4s, then arrives — Replay starts it again; the variant is the shared store (Off · A · B · C) */
  function Pick() {
    var v = IK.mxLoadAnim.use();
    return h(D.SegmentedControl, { value: v, onValueChange: function (x) { if (x) IK.mxLoadAnim.set(x); }, size: 'sm' },
      h(D.SegmentedControlList, { 'aria-label': 'Variant' }, IK.mxLoadAnim.values.map(function (x) {
        return h(D.SegmentedControlTrigger, { key: x, value: x }, x === 'off' ? 'Off' : x.toUpperCase()); })));
  }
  function useCycle() {
    var s = R.useState(true), loading = s[0], set = s[1], n = R.useState(0);
    R.useEffect(function () { set(true); var t = setTimeout(function () { set(false); }, 2400); return function () { clearTimeout(t); }; }, [n[0]]);
    return [loading, function () { n[1](n[0] + 1); }];
  }
  function Cell() {
    var c = useCycle();
    return h('div', { className: 'flex flex-col gap-3' }, h('div', { className: 'flex items-center gap-3' }, h(Pick), h(D.Button, { variant: 'secondary', size: 'xs', onClick: c[1] }, 'Replay')),
      h('div', { className: 'w-72 rounded-md border border-stroke p-4' },
        h(IK.MxLoadAnim, { loading: c[0], kind: 'cell', points: TREND },
          h('span', { className: 'flex items-center justify-end gap-3' },
            h(D.Sparkline, { points: TREND, width: 96, height: 24, variant: 'current', area: true, label: 'MRR over the last 12 months' }),
            h('span', { className: 'tabular-nums text-sm text-ink-primary' }, '$48,250')))));
  }
  function Details() {
    var c = useCycle();
    var m = { id: 'mrr', name: 'MRR', value: '$48,250', trend: TREND, def: { date: 'created' } };
    return h('div', { className: 'flex flex-col gap-3' }, h('div', { className: 'flex items-center gap-3' }, h(Pick), h(D.Button, { variant: 'secondary', size: 'xs', onClick: c[1] }, 'Replay')),
      h('div', { className: 'w-[28rem] rounded-md border border-stroke p-4' },
        h(IK.MxLoadAnim, { loading: c[0], kind: 'details' }, c[0] ? null : h(IK.MxValue, { metric: m }))));
  }
  function Rows() {
    var s = R.useState(0), pct = s[0], set = s[1];
    R.useEffect(function () { if (pct >= 100) return; var t = setTimeout(function () { set(Math.min(100, pct + 9)); }, 300); return function () { clearTimeout(t); }; }, [pct]);
    var d = { id: 'deals', rows: 15880, cols: 7, status: pct < 100 ? 'loading' : 'ready', pct: pct };
    return h('div', { className: 'flex flex-col gap-3' }, h('div', { className: 'flex items-center gap-3' }, h(Pick), h(D.Button, { variant: 'secondary', size: 'xs', onClick: function () { set(0); } }, 'Replay')),
      h('div', { className: 'w-40 rounded-md border border-stroke p-4' }, h(IK.DsDatasetSize, { d: d })));
  }
  function PickAdd() {
    var v = IK.mxAddAnim.use();
    return h(D.SegmentedControl, { value: v, onValueChange: function (x) { if (x) IK.mxAddAnim.set(x); }, size: 'sm' },
      h(D.SegmentedControlList, { 'aria-label': 'Add animation' }, IK.mxAddAnim.options.map(function (o) {
        return h(D.SegmentedControlTrigger, { key: o.value, value: o.value }, o.label); })));
  }
  /* the add: Add Metric → the moment (10s) → Added */
  var STORY_M = { id: 'mrr', name: 'MRR (monthly recurring revenue)', source: 'Stripe', kind: 'Value', tables: ['subscriptions'], desc: 'Monthly recurring revenue from active subscriptions', value: '$48.2K', trend: [30, 32, 31, 35, 37, 36, 40, 42, 41, 45, 47, 48] };
  function Add() {
    var s = R.useState(false), added = s[0], set = s[1], k = R.useState(0);
    IK.mxAdding.use();
    var id = 'story-add-' + k[0];
    IK.mxAdding.useDemo(added ? null : id);   /* the switch plays it */
    function add() { if (IK.mxAdding.hold(id, add, [])) return; set(true); }
    return h('div', { className: 'flex flex-col gap-3' }, h('div', { className: 'flex items-center gap-3' }, h(PickAdd), h(D.Button, { variant: 'secondary', size: 'xs', onClick: function () { set(false); k[1](k[0] + 1); } }, 'Reset')),
      h('div', { className: IK.cx('grid w-72', IK.mxAdding.turnOf(id)) }, h(D.Card, { variant: 'elevated', className: 'relative min-h-40' },
        h(D.Typography, { element: 'h3', textStyle: 'title16', textColor: 'primary' }, STORY_M.name),
        h(D.Typography, { element: 'p', textStyle: 'body12', textColor: 'secondary' }, STORY_M.desc),
        h('div', { className: 'mt-auto flex min-h-6 items-center justify-between gap-2' }, h('span', { className: 'text-xs text-ink-secondary' }, 'Value'),
          IK.mxAdding.is(id) ? h(IK.MxAddMoment, { id: id })
            : added || IK.mxAdding.just(id) ? h('span', { className: IK.cx('inline-flex h-7 items-center gap-1 text-xs font-medium text-fb-green', IK.mxAdding.just(id) && 'ik-mla-pop') }, h(IK.Icon, { name: 'check', size: 14 }), 'Added')
            : h(D.Button, { variant: 'secondary', size: 'xs', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }), onClick: add }, 'Add Metric')),
        h(IK.MxAddGlow, { id: id, metric: STORY_M }))));
  }
  IK.story('MxLoadAnim', { title: 'Add Metric — the moment while it is being added, then Added · Glow light on the page, brand and deep kept here', render: function () { return h(Add); } });
  IK.story('MxLoadAnim', { title: 'My metrics Value cell — waiting, then the reveal (A rows → chart · B the chart draws itself · C the dataset forms)', render: function () { return h(Cell); } });
  IK.story('MxLoadAnim', { title: 'Metric details value block — waiting, then the value and its chart', wide: true, render: function () { return h(Details); } });
  IK.story('MxLoadAnim', { title: 'Datasets row, Rows — C only: the figure runs up with the load', render: function () { return h(Rows); } });
})();
