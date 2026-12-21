(function () {
  var IK = window.InsightisKit, R = window.React, h = IK.h;
  var SEED = [
    { id: 'c1', title: 'Q1 revenue commentary', time: '2h ago', pinned: true },
    { id: 'c2', title: 'Churn drivers — enterprise', time: 'yesterday', pinned: true },
    { id: 'c3', title: 'Top movers — weekly', time: '3d ago' },
    { id: 'c4', title: 'Activation funnel hypotheses with a title long enough to be truncated at the row edge', time: 'last week' }
  ];
  function log(a) { return function (x) { console.log('[story]', a, x); }; }
  function Live(p) {
    var s = R.useState(p.rows || SEED), rows = s[0], setRows = s[1];
    var e = R.useState(!!p.selecting), selecting = e[0], setSelecting = e[1];
    function patch(id, ch) { setRows(rows.map(function (r) { return r.id === id ? Object.assign({}, r, ch) : r; })); }
    return h(IK.ChatRowList, { 'aria-label': 'Chats', selecting: selecting }, rows.map(function (r) {
      return h(IK.ChatRow, {
        key: r.id, title: r.title, time: r.time, pinned: r.pinned, selected: r.selected, preview: r.preview, selecting: selecting,
        onOpen: log('open ' + r.id),
        onToggleSelect: function () { patch(r.id, { selected: !r.selected }); setSelecting(true); },
        onTogglePin: function () { patch(r.id, { pinned: !r.pinned }); },
        onRename: function (t) { patch(r.id, { title: t }); },
        onDelete: function () { setRows(rows.filter(function (x) { return x.id !== r.id; })); }
      });
    }));
  }
  IK.story('ChatRow', { title: 'List — rest, pinned rows (hover a row: its pin and its ⋮ come up; the pin pins and unpins, and pops as the star does)', wide: true, render: function () { return h(Live); } });
  IK.story('ChatRow', { title: 'Selecting — every row shows its checkbox; a row click toggles it', wide: true,
    render: function () { return h(Live, { selecting: true, rows: SEED.map(function (r, i) { return i === 1 ? Object.assign({}, r, { selected: true }) : r; }) }); } });
  IK.story('ChatRow', { title: 'Selected — State/Pressed + Brand border (wins over hover)', wide: true,
    render: function () { return h(IK.ChatRow, { title: 'Q1 revenue commentary', time: '2h ago', selected: true, selecting: true }); } });
  IK.story('ChatRow', { title: 'Preview — the open chat, name in Text/Highlight', wide: true,
    render: function () { return h(IK.ChatRow, { title: 'Q1 revenue commentary', time: '2h ago', preview: true }); } });
  /* The menu's state is RowMenuButton's own: the story opens it the way a keyboard does. */
  function MenuOpen(p) {
    var ref = R.useRef(null);
    R.useEffect(function () {
      var b = ref.current && ref.current.querySelector('[data-slot="row-menu-button"]');
      if (b) b.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    }, []);
    return h('div', { ref: ref, style: { minHeight: '12rem' } }, h(IK.ChatRow, p));
  }
  IK.story('ChatRow', { title: 'Menu open (unpinned row)', wide: true, render: function () {
    return h(MenuOpen, { title: 'Top movers — weekly', time: '3d ago' });
  } });
  IK.story('ChatRow', { title: 'Menu open (pinned row — Unpin first)', wide: true, render: function () {
    return h(MenuOpen, { title: 'Churn drivers — enterprise', time: 'yesterday', pinned: true });
  } });
  IK.story('ChatRow', { title: 'Renaming inline — Enter / blur commits, Esc cancels', wide: true,
    render: function () { return h(IK.ChatRow, { title: 'Top movers — weekly', time: '3d ago', defaultRenaming: true, onRename: log('rename') }); } });
  IK.story('ChatRow', { title: 'Narrow column — below 768px of window width (and on touch) the ⋮ shows at rest; the row stays 44px', render: function () {
    return h('div', { style: { maxWidth: '351px' } }, h(IK.ChatRowList, { 'aria-label': 'Chats' },
      h(IK.ChatRow, { title: 'Q1 revenue commentary draft', time: '2h ago', pinned: true }),
      h(IK.ChatRow, { title: 'Top movers — weekly', time: '3d ago' })));
  } });
  IK.story('ChatRow', { title: 'No time, no menu', wide: true,
    render: function () { return h(IK.ChatRow, { title: 'A bare row', menu: false }); } });
  IK.story('ChatRow', { title: 'Loading — the row as a ghost: name, time, ⋮', wide: true,
    description: 'IK.ChatRowSkeleton — the real Card row, so it measures 44px like the row it stands for. The chats list draws ten of them while the conversations load.',
    render: function () {
      return h(IK.ChatRowList, { 'aria-label': 'Conversations' },
        h(IK.ChatRowSkeleton), h(IK.ChatRowSkeleton), h(IK.ChatRowSkeleton));
    } });
})();
