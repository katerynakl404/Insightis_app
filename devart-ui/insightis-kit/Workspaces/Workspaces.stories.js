(function () {
  var IK = window.InsightisKit, R = window.React, h = IK.h;
  function Col(p) { return h('div', { className: 'flex max-w-3xl flex-col gap-3' }, p.children); }
  function World(p) { var ws = IK.useWorkspaces({ data: p.data || 'filled', names: p.names, others: p.others }); return p.render(ws); }

  IK.story('Workspaces', { title: 'WsNotice — the Owner: Blocked (the upgrade in the sentence) · the trial heads-up', render: function () {
    return h(World, { render: function (ws) {
      var w = ws.owned[0];
      return h(Col, null,
        h(IK.WsNotice, { kind: 'blocked-owner', ws: w, onDismiss: function () {} }),
        h(IK.WsNotice, { kind: 'trial', owned: [w.name], sharedFrom: ['Marketing'], counts: { connections: 2, metrics: 6, files: 2 }, onDismiss: function () {} }));
    } });
  } });
  IK.story('Workspaces', { title: 'WsNotice — a Member: Blocked (Ask … to Renew → Request Sent; grouped at 2 and at 3+, one owner or several) · unavailable on the plan', render: function () {
    return h(World, { render: function (ws) {
      var w = ws.shared[0];
      return h(Col, null,
        h(IK.WsNotice, { kind: 'blocked-member', ws: w, onRequest: function () {} }),
        h(IK.WsNotice, { kind: 'blocked-member', ws: Object.assign({}, w, { requested: true }), onDismiss: function () {} }),
        /* grouped: two of one owner's, then three across two owners */
        h(IK.WsNotice, { kind: 'blocked-member', ws: w, list: [w, Object.assign({}, w, { id: 'b2', name: 'Brand' })], onRequest: function () {}, onDismiss: function () {} }),
        h(IK.WsNotice, { kind: 'blocked-member', ws: w, onRequest: function () {}, onDismiss: function () {}, list: [w, Object.assign({}, w, { id: 'b2', name: 'Brand' }),
          Object.assign({}, w, { id: 'b3', name: 'Finance', owner: { name: 'Mark Shevchenko', email: 'mark@example.com' } })] }),
        h(IK.WsNotice, { kind: 'shared-plan', module: 'Connectors', feature: 'connections', onDismiss: function () {} }));
    } });
  } });
  IK.story('Workspaces', { title: 'WsSharedBy · WsNames — the workspace(s), each a link; long names truncate (the whole text in a tooltip)', render: function () {
    return h('div', { className: 'flex w-64 flex-col gap-2' },
      h(IK.WsSharedBy, { by: 'Olena Petrenko', ws: 'Marketing' }),
      h(IK.WsSharedBy, { ws: 'Marketing analytics and campaign performance — EMEA regional team' }),
      h(IK.WsNames, { names: ['Marketing', 'Brand'], links: { Marketing: '#', Brand: '#' }, className: 'text-sm' }));
  } });
/* the shared-items parts added 2026-10-20 — every state */
  IK.story('Workspaces', { title: 'wsOwnerOptions — the Owner filter (DevartUI FilterMenu): Anyone · Me · Shared with me, each with its count, (0) too', render: function () {
    var D = window.DevartUI;
    function noop() {}
    return h('div', { className: 'flex flex-col gap-6' },
      h('div', { className: 'flex flex-wrap items-center gap-2' },
        h(D.FilterMenu, { label: 'Owner', value: 'any', onValueChange: noop, options: IK.wsOwnerOptions({ me: 4, shared: 4 }) }),
        h(D.FilterMenu, { label: 'Owner', value: 'shared', onValueChange: noop, options: IK.wsOwnerOptions({ me: 4, shared: 4 }) })),
      h('div', { className: 'min-h-40' }, h(D.FilterMenu, { label: 'Owner', value: 'any', onValueChange: noop, options: IK.wsOwnerOptions({ me: 6, shared: 0 }), defaultOpen: true })));
  } });
  IK.story('Workspaces', { title: 'wsAlertStack — the notices in DevartUI AlertStack: a deck (the edges open it) · opened: Show Less', render: function () {
    return h(World, { others: 'blocked', render: function (ws) {
      var w = ws.owned[0];
      var a = [h(IK.WsNotice, { key: 'b', kind: 'blocked-owner', ws: w, onDismiss: function () {} }), h(IK.WsNotice, { key: 't', kind: 'trial', owned: [w.name], sharedFrom: ['Marketing'], onDismiss: function () {} })];
      var b = a.concat([h(IK.WsNotice, { key: 'p', kind: 'shared-plan', module: 'Connectors', feature: 'connections', onDismiss: function () {} })]);
      return h(Col, null, IK.wsAlertStack(a), IK.wsAlertStack(b));
    } });
  } });
  IK.story('Workspaces', { title: 'WsUnavailableMark — a shared item that can’t be used: the warning after its name, its popover says why and the way back', render: function () {
    return h('div', { className: 'flex max-w-sm flex-col gap-4' },
      h('div', { className: 'flex items-center gap-2 text-sm font-medium' }, 'Campaigns HubSpot', h(IK.WsUnavailableMark, { name: 'Campaigns HubSpot', by: 'Olena Petrenko', noun: 'connections', withAction: true,
        renewal: { blocked: true, owners: ['Olena Petrenko'], request: function () {} } })),
      /* both: the owner's plan lapsed and the person's own is Free */
      h(IK.WsUnavailableMark, { name: 'Website analytics', by: 'Olena Petrenko', noun: 'connections', withAction: true, free: true, feature: 'connections', renewal: { blocked: true, owners: ['Olena Petrenko'], request: function () {} } }));
  } });
  IK.story('Workspaces', { title: 'WsSharedMark — one mark for a shared thing: the people glyph while it can be read, the warning when it can’t, and that one popover tells the whole story', render: function () {
    var ws = ['Marketing analytics — EMEA regional team', 'Brand'];
    var row = function (label, mark) {
      return h('div', { className: 'flex items-center gap-2 text-sm' },
        h('span', { className: 'w-44 shrink-0 text-ink-secondary' }, label),
        h('span', { className: 'font-medium' }, 'Campaigns HubSpot'), mark);
    };
    return h('div', { className: 'flex max-w-xl flex-col gap-4' },
      /* it can be read: the glyph, who shared it and where in its tooltip */
      row('Shared, readable', h(IK.WsSharedMark, { name: 'Campaigns HubSpot', by: 'Olena Petrenko', ws: ws, noun: 'metrics' })),
      /* it can’t: the warning takes the glyph’s place and says everything the glyph said, then why and the ask */
      row('Shared, blocked', h(IK.WsSharedMark, { name: 'Campaigns HubSpot', by: 'Olena Petrenko', ws: ws, muted: true, noun: 'metrics',
        renewal: { blocked: true, owners: ['Olena Petrenko'], request: function () {} } })),
      /* only part of the connection came: the pick in the same popover */
      row('Blocked, part of it', h(IK.WsSharedMark, { name: 'Campaigns HubSpot', by: 'Olena Petrenko', ws: ws, muted: true, noun: 'metrics',
        pick: '2 of 5 datasets', renewal: { blocked: true, owners: ['Olena Petrenko'], request: function () {} } })));
  } });
  IK.story('Workspaces', { title: 'WsPickMark — how much of a shared connection a workspace has: all of it (new tables go too), all but the named ones, or just the named ones. The Owner is told the extent, a Member only what he has', render: function () {
    var all = ['contacts', 'companies', 'deals', 'tickets', 'calls'];
    /* the three forms of dsPick, and what each says on the row */
    var cases = [
      ['All of it, new tables included', { dsPick: {} }],
      ['One table taken out — still "all", so later ones go', { dsPick: { 'Marketing Hub': { not: ['deals'] } } }],
      ['Several taken out — the names live in the tooltip', { dsPick: { 'Marketing Hub': { not: ['deals', 'calls', 'tickets'] } } }],
      ['Joined because one table was shared', { dsPick: { 'Marketing Hub': ['contacts'] } }],
      ['Every table excepted — a new one brings it back', { dsPick: { 'Marketing Hub': { not: all } } }]
    ];
    var row = function (label, w, member) {
      return h('div', { key: label + !!member, className: 'flex items-center gap-2' },
        h(IK.ConnectorMark, { connector: 'HubSpot', size: 'xs' }),
        h('span', { className: 'text-sm font-medium text-ink-primary' }, 'Marketing Hub'),
        h(IK.WsPickMark, { ws: w, conn: 'Marketing Hub', datasets: all, member: member }),
        h('span', { className: 'ms-auto text-xs text-ink-inactive' }, label));
    };
    return h('div', { className: 'flex flex-col gap-6' },
      h('div', { className: 'flex flex-col gap-2' },
        h('div', { className: 'text-xs font-semibold uppercase text-ink-secondary' }, 'Owner'),
        cases.map(function (c) { return row(c[0], c[1]); })),
      h('div', { className: 'flex flex-col gap-2' },
        h('div', { className: 'text-xs font-semibold uppercase text-ink-secondary' }, 'Member — never how much is kept back'),
        cases.slice(0, 4).map(function (c) { return row(c[0], c[1], true); })));
  } });
})();
