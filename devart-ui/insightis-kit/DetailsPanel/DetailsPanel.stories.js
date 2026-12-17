(function () {
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;
  var LINKS = { Sales: '#', Support: '#', Marketing: '#', Brand: '#' };
  var frame = { height: 560, maxWidth: 420 };
  /* the workspaces one item is shared into — one list, whoever owns each of them */
  var WS = [{ name: 'Sales', href: '#', owner: 'You', members: 3 },
    { name: 'Marketing analytics — EMEA', href: '#', owner: 'Olena Petrenko', members: 5 }];
  function metricCard(name, alias, value) {
    return h(D.Card, { variant: 'row', fullWidth: true },
      h('span', { className: 'flex min-w-0 flex-1 items-center gap-2' },
        /* the same outlined square the workspace card gives its glyph */
        h('span', { className: 'flex size-8 shrink-0 items-center justify-center rounded-md border border-stroke text-ink-secondary', 'aria-hidden': 'true' },
          h(IK.Icon, { name: 'onb-chart-pie', size: 16 })),
        h('span', { className: 'flex min-w-0 flex-1 flex-col' },
          /* the value beside the name, in a badge so it reads as a number and not as part of it */
          h('span', { className: 'flex min-w-0 items-center gap-2' },
            h(D.Typography, { element: 'span', textStyle: 'title14', textColor: 'primary', className: 'min-w-0 truncate' }, name),
            h(D.Badge, { variant: 'secondary', size: 'sm', rounded: 'rounded', className: 'flex-none tabular-nums' }, value)),
          h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, '@' + alias))),
      /* the card carries its own ⋮ — a metric is edited and deleted from its dataset too */
      h('span', { className: 'flex flex-none' }, h(D.RowMenuButton, { className: '-my-0.5' },
        h(D.DropdownMenuItem, null, h(IK.Icon, { name: 'rename' }), 'Edit'),
        h(D.DropdownMenuItem, { variant: 'danger' }, h(IK.Icon, { name: 'delete' }), 'Delete'))));
  }
  function metricsTab(empty) {
    return h('div', { className: 'flex flex-col gap-3' },
      h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0' }, 'Metrics that read this dataset'),
      empty ? h(D.StatusView, { surface: 'embedded', size: 'md', title: 'No metrics yet', description: 'Add one from the library or make your own',
          actions: h(D.Button, { variant: 'primary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }) }, 'Add Metric') })
        : metricCard('Win rate', 'win_rate', '27%'),
      empty ? null : h('div', { className: 'flex' }, h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }) }, 'Add Metric')));
  }
  function dsRows() {
    return [{ label: 'Last load', value: h(IK.DsLastCheck, { lastSync: Date.now() - 37 * 60e3, status: 'active' }) },
      { label: 'Connection', value: IK.dpLink('Main CRM', function () {}) },
      { label: 'Size', value: '2,904 rows · 18 columns', half: true },
      { label: 'Created', value: 'Auto', half: true }];
  }
  function shareAct(variant) {
    return h(D.Button, { variant: variant || 'primary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'ws-share', size: 16 }) }, 'Share via Workspace');
  }

  IK.story('DetailsPanel', { title: 'One’s own dataset, in the preview — the tabs right under the name: About · Metrics · Workspaces', render: function () {
    return h(IK.DetailsPanel, { inline: true, style: frame, title: 'Dataset details',
      mark: h(IK.ConnectorMark, { connector: 'Salesforce', size: 'md' }), name: 'opportunities', meta: 'from Opportunity',
      rows: dsRows(), accessTab: true,
      tabs: [{ value: 'about', label: 'About' },
        { value: 'metrics', label: 'Metrics', count: 1, countLabel: '1 metric', content: metricsTab(false) }],
      /* onRemove: every row offers Remove from Workspace on hover, as the shipped panel does */
      access: { items: WS, links: LINKS, listLabel: 'Where it is read', onRemove: function () {},
        note: { label: h(IK.Fragment, null, 'Its connection goes with it, ', h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); } }, 'Main CRM')),
          text: 'The workspace gets this table only — the rest of Main CRM stays yours' },
        action: shareAct() },
      foot: { start: h(D.Button, { variant: 'destructiveOutline', size: 'sm', type: 'button' }, 'Delete'),
        end: h(D.Button, { variant: 'primary', size: 'sm', type: 'button' }, 'Open Data') } });
  } });

  IK.story('DetailsPanel', { title: 'Nothing shared yet — the empty Workspaces tab carries what it travels with, link and ⓘ, as its own description', render: function () {
    return h(IK.DetailsPanel, { inline: true, style: frame, title: 'Metric details', tab: 'workspaces',
      mark: h(IK.ConnectorMark, { connector: 'HubSpot', size: 'md' }), name: 'Contacts created', meta: '@contacts_created · Built-in',
      rows: [{ label: 'Linked to', value: 'Marketing Hub · HubSpot', half: true }, { label: 'Kind', value: 'Count', half: true }],
      accessTab: true, tabs: [{ value: 'about', label: 'About' }],
      access: { names: [], empty: 'In no workspace yet',
        note: { label: h(IK.Fragment, null, 'Goes with its dataset, ', h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); } }, 'contacts')),
          text: 'Every workspace that reads contacts sees this metric — Marketing Hub carries the dataset there' } },
      foot: { start: h(D.Button, { variant: 'destructiveOutline', size: 'sm', type: 'button' }, 'Remove'),
        end: h(D.Button, { variant: 'primary', size: 'sm', type: 'button' }, 'Edit') } });
  } });

  IK.story('DetailsPanel', { title: 'Docked beside the open data — no head, the blocks stacked as sections, each empty one a small banner with its action', render: function () {
    return h(IK.DetailsPanel, { inline: true, style: { height: 420, maxWidth: 420 }, title: 'Dataset details', sections: true, noHead: true,
      name: 'orders', meta: 'from orders',
      rows: [{ label: 'Load data for', value: 'Last 12 months', half: true }, { label: 'Refresh rate', value: 'Every 12 hours', half: true },
        { label: 'Queried as', value: 'prep.orders' }],
      accessTab: true,
      tabs: [{ value: 'about', label: 'About' },
        { value: 'metrics', label: 'Metrics', boxed: true, content: IK.dpQuietEmpty('No metrics read this dataset yet',
          h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', rightSlot: h(IK.Icon, { name: 'chevron-down', size: 14 }) }, 'Create Metric')) }],
      access: { names: [], links: LINKS, listLabel: 'Where it is read',
        note: { label: h(IK.Fragment, null, 'Its connection goes with it, ', h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); } }, 'Production DB')),
          text: 'The workspace gets this table only — the rest of Production DB stays yours' },
        action: shareAct('secondary') } });
  } });

  IK.story('DetailsPanel', { title: 'One’s own connection — no tabs: the rows, then Access with Share via Workspace; Disconnect · Edit', render: function () {
    return h(IK.DetailsPanel, { inline: true, style: frame, title: 'Connection details',
      mark: h(IK.ConnectorMark, { connector: 'Salesforce', size: 'md' }), name: 'Main CRM', meta: 'Salesforce',
      rows: [{ label: 'Datasets', value: '3 datasets', action: { icon: 'plus', label: 'Create Dataset' } },
             { label: 'Metrics', value: '12 metrics', action: { icon: 'plus', label: 'Add Metric' } },
             { label: 'Last check', value: h(IK.DsLastCheck, { lastSync: Date.now() - 32 * 60e3, status: 'active' }) }],
      access: { items: WS, links: LINKS, onRemove: function () {}, action: shareAct() },
      foot: { start: h(D.Button, { variant: 'destructiveOutline', size: 'sm', type: 'button' }, 'Disconnect'),
              end: h(D.Button, { variant: 'primary', size: 'sm', type: 'button' }, 'Edit') } });
  } });

  IK.story('DetailsPanel', { title: 'Shared with you, unavailable — the warning by the name (its popover says why and the way back), tabs, no foot', render: function () {
    return h(IK.DetailsPanel, { inline: true, style: frame, title: 'Metric details',
      mark: h(IK.ConnectorMark, { connector: 'HubSpot', size: 'md' }), name: 'Revenue', meta: '@revenue__a3f9c1 · Custom',
      /* one mark, the merged one: the warning that also says who shared it and where (IK.WsSharedMark) */
      after: h(IK.WsSharedMark, { name: 'Revenue', by: 'Olena Petrenko', ws: ['Marketing', 'Brand'], muted: true, noun: 'metrics',
        renewal: { blocked: true, owners: ['Olena Petrenko'], request: function () {} } }),
      rows: [{ label: 'Linked to', value: 'Campaigns HubSpot · HubSpot' }],
      accessTab: true, tabs: [{ value: 'about', label: 'About' }],
      access: { owner: 'Olena Petrenko', items: [{ name: 'Marketing', href: '#', owner: 'Olena Petrenko', members: 5 },
        { name: 'Brand', href: '#', owner: 'Olena Petrenko', members: 2 }], links: LINKS } });
  } });
})();
