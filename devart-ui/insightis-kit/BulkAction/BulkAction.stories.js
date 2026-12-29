(function () {
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;
  /* the line the act lives in, so a story shows it where it belongs */
  function Bar(p) {
    return h(D.ListSelectionBar, { title: '6 workspaces', selectedText: (p.count || 6) + ' selected', selectedCount: p.count || 6,
      allSelected: true, exitSelectionLabel: 'Exit selection', onSelectAll: function () {}, onClearSelection: function () {},
      rightSlot: h('div', { className: 'flex items-center gap-1' }, p.children) });
  }
  /* the frame AND the prop: the hook reads the window, which the storybook does not narrow */
  function Narrow(p) { return h('div', { style: { maxWidth: '22rem' } }, p.children); }

  IK.story('BulkAction', { title: 'In the line, above 768px — the word with its glyph', wide: true, render: function () {
    return h(Bar, null,
      h(IK.BulkAction, { label: 'Leave', icon: 'ws-leave', count: 6, onClick: function () {} }),
      h(IK.BulkAction, { label: 'Delete', icon: 'delete', variant: 'destructiveTertiary', count: 6, onClick: function () {} }));
  } });
  IK.story('BulkAction', { title: 'Below 768px — the glyph alone; the word goes to the tooltip and the accessible name ("Delete 6 selected"), so the line stays one line', render: function () {
    return h(Narrow, null, h(Bar, null,
      h(IK.BulkAction, { label: 'Leave', icon: 'ws-leave', count: 6, narrow: true, onClick: function () {} }),
      h(IK.BulkAction, { label: 'Delete', icon: 'delete', variant: 'destructiveTertiary', count: 6, narrow: true, onClick: function () {} })));
  } });
  IK.story('BulkAction', { title: 'Impossible for this pick — disabled, the reason in the tooltip (the pick changes, the act comes back)', wide: true, render: function () {
    return h(Bar, null,
      h(IK.BulkAction, { label: 'Leave', icon: 'ws-leave', count: 6, disabled: true,
        why: 'You can’t leave a workspace you own — deselect it, or delete it', onClick: function () {} }),
      h(IK.BulkAction, { label: 'Delete', icon: 'delete', variant: 'destructiveTertiary', count: 6, onClick: function () {} }));
  } });
  IK.story('BulkAction', { title: 'Three of them (Files: Share via Workspace · Download · Delete) — narrow, still one line', render: function () {
    return h(Narrow, null, h(Bar, { count: 24 },
      h(IK.BulkAction, { label: 'Share via Workspace', icon: 'ws-share', count: 24, narrow: true, onClick: function () {} }),
      h(IK.BulkAction, { label: 'Download', icon: 'pg-download', count: 24, narrow: true, onClick: function () {} }),
      h(IK.BulkAction, { label: 'Delete', icon: 'pg-trash', variant: 'destructiveTertiary', count: 24, narrow: true, onClick: function () {} })));
  } });
})();
