(function () {
  var IK = window.InsightisKit, h = IK.h;
  function log(c) { console.log('[story] open', c.id); }
  function Lib(p) { return h(IK.ChatLibrary, Object.assign({ initial: IK.CHATLIB_DEMO, onOpen: log }, p)); }

  IK.story('ChatLibrary', { title: 'Default — count + Select all, pinned rows first', wide: true,
    description: 'Hover a row for its ⋮ and the hover lift; the pin unpins; type in the search to filter live. The pin button beside the search leaves only the pinned chats.',
    render: function () { return h(Lib); } });
  IK.story('ChatLibrary', { title: 'Pinned only — the pin button pressed', wide: true,
    description: 'The filter turns primary with the pin filled, and the list keeps only the pinned chats. Press it again for "Show all".',
    render: function () { return h(Lib, { defaultPinnedOnly: true }); } });
  IK.story('ChatLibrary', { title: 'Pinned only, none pinned — the filter’s empty state', wide: true,
    description: 'The filter stays on so it can be turned off; the meta row goes, as it does for a search with no match.',
    render: function () { return h(IK.ChatLibrary, { initial: IK.CHATLIB_DEMO.map(function (c) { return Object.assign({}, c, { pinned: false }); }), defaultPinnedOnly: true, onOpen: log }); } });
  IK.story('ChatLibrary', { title: 'Selecting, nothing picked — Delete inactive', wide: true,
    render: function () { return h(Lib, { defaultSelecting: true }); } });
  IK.story('ChatLibrary', { title: 'Selecting, some picked — row click / checkbox toggles', wide: true,
    render: function () { return h(Lib, { defaultSelected: ['c2', 'c5'] }); } });
  IK.story('ChatLibrary', { title: 'Selecting, all picked — Deselect all', wide: true,
    render: function () { return h(Lib, { defaultSelected: IK.CHATLIB_DEMO.map(function (c) { return c.id; }) }); } });
  IK.story('ChatLibrary', { title: 'Search with results — the ✕ clears it', wide: true,
    render: function () { return h(Lib, { defaultQuery: 'q' }); } });
  IK.story('ChatLibrary', { title: 'Search, no matches — meta row hidden, no CTA', wide: true,
    render: function () { return h(Lib, { defaultQuery: 'zzz' }); } });
  IK.story('ChatLibrary', { title: 'No chats — search and meta row hidden; New Chat adds a row', wide: true,
    render: function () { return h(Lib, { initial: [] }); } });
  IK.story('ChatLibrary', { title: 'One chat — "1 conversation"', wide: true,
    render: function () { return h(Lib, { initial: [{ id: 'n1', title: 'New conversation', time: 'Just now' }] }); } });
  IK.story('ChatLibrary', { title: 'Narrow column (phone width)', wide: true,
    description: 'Below 768px of WINDOW width (and on touch) every row shows its ⋮ at rest (DevartUI RowMenuButton); narrow the window to see it.',
    render: function () { return h('div', { style: { maxWidth: '351px' } }, h(Lib)); } });
  IK.story('ChatLibrary', { title: 'Loading — the search field, a count ghost, ten row ghosts', wide: true,
    description: 'IK.ChatLibrarySkeleton. The page shows it on ReviewBar “Page state → Skeleton”; the product keeps its search live too and reads only the count and the rows as ghosts.',
    render: function () { return h(IK.ChatLibrarySkeleton); } });
})();
