(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function World(p) { var ws = IK.useWorkspaces({ data: p.data || 'filled', names: p.names, others: p.others }); return p.render(ws); }
  function List(p) {
    var s = R.useState([]);
    return h(IK.WsList, Object.assign({ selected: s[0], onSelect: s[1], onEdit: function () {}, onDelete: function () {}, onConnection: function () {},
      onAct: function () {}, onRenew: function () {},
      createButton: h(D.Button, { variant: 'primary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'plus' }) }, 'Create Workspace') }, p));
  }
  IK.story('WsList', { title: 'Own and invited in one list — own rows tick, invited ones can’t (the owner deletes)', render: function () {
    return h(World, { render: function (ws) { return h(List, { workspaces: ws.owned.concat(ws.shared) }); } });
  } });
  IK.story('WsList', { title: 'Long names — truncate, the whole name in a tooltip', render: function () {
    return h(World, { names: 'long', render: function (ws) { return h(List, { workspaces: ws.owned.concat(ws.shared) }); } });
  } });
  IK.story('WsList', { title: 'Invited Blocked — the mark + Ask … to Renew in the ⋮', render: function () {
    return h(World, { others: 'blocked', render: function (ws) { return h(List, { workspaces: ws.owned.concat(ws.shared) }); } });
  } });
  /* the phone form — the same list, as cards (the storybook frame stands in for the viewport) */
  function Narrow(p) { return h('div', { style: { maxWidth: '22rem' } }, p.children); }
  IK.story('WsList', { title: 'Phone (< 768px) — the card stack: the name, who owns it and how many people, then the Datasets cell itself and the last activity, ⋮ always shown', render: function () {
    return h(Narrow, null, h(World, { render: function (ws) { return h(List, { layout: 'cards', workspaces: ws.owned.concat(ws.shared) }); } }));
  } });
  IK.story('WsList', { title: 'Phone — one card picked (the tick and the card’s own tint)', render: function () {
    return h(Narrow, null, h(World, { render: function (ws) { return h(IK.WsList, { layout: 'cards', workspaces: ws.owned.concat(ws.shared), selected: [ws.owned[0].id],
      onSelect: function () {}, onEdit: function () {}, onDelete: function () {}, onConnection: function () {}, onAct: function () {}, onRenew: function () {} }); } }));
  } });
  IK.story('WsList', { title: 'Phone — an invited Blocked one: the warning mark beside the name, its tick disabled', render: function () {
    return h(Narrow, null, h(World, { others: 'blocked', render: function (ws) { return h(List, { layout: 'cards', workspaces: ws.shared.concat(ws.owned) }); } }));
  } });

  IK.story('WsList', { title: 'Empty — a welcome (what a workspace gives) + Create Workspace; no match — "No matches found"', render: function () {
    return h('div', { className: 'flex flex-col gap-6' }, h(List, { workspaces: [] }),
      h(World, { render: function (ws) { return h(List, { workspaces: ws.owned, query: 'zzz' }); } }));
  } });
})();
