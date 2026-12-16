(function () {
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;
  var LINKS = { Sales: '#', Support: '#', Marketing: '#', Brand: '#' };
  var frame = { height: 560, maxWidth: 420 };
  IK.story('DetailsPanel', { title: 'One’s own — hero, rows with the action at the line’s end, Access (Workspaces + Share via Workspace), Disconnect · Edit', render: function () {
    return h(IK.DetailsPanel, { inline: true, style: frame, title: 'Connection details',
      mark: h(IK.ConnectorMark, { connector: 'Salesforce', size: 'md' }), name: 'Main CRM', meta: 'Salesforce',
      rows: [{ label: 'Metrics', value: '12 metrics', action: { label: 'Add Metric' } },
             { label: 'Last check', value: h(IK.DsLastCheck, { lastSync: Date.now() - 32 * 60e3, status: 'active' }) }],
      access: { names: ['Sales', 'Support'], links: LINKS, action: h(window.DevartUI.Button, { variant: 'secondary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'ws-share' }) }, 'Share via Workspace') },
      foot: { start: h(D.Button, { variant: 'destructiveOutline', size: 'sm', type: 'button' }, 'Disconnect'),
              end: h(D.Button, { variant: 'primary', size: 'sm', type: 'button' }, 'Edit') } });
  } });
  IK.story('DetailsPanel', { title: 'Shared with you, unavailable — the warning by the name (its popover says why and the way back), Owner + Workspaces, no foot', render: function () {
    return h(IK.DetailsPanel, { inline: true, style: frame, title: 'Metric details',
      mark: h(IK.ConnectorMark, { connector: 'HubSpot', size: 'md' }), name: 'Revenue', meta: '@revenue__a3f9c1 · Custom',
      /* one mark, the merged one: the warning that also says who shared it and where (IK.WsSharedMark) */
      after: h(IK.WsSharedMark, { name: 'Revenue', by: 'Olena Petrenko', ws: ['Marketing', 'Brand'], muted: true, noun: 'metrics',
        renewal: { blocked: true, owners: ['Olena Petrenko'], request: function () {} } }),
      rows: [{ label: 'Linked to', value: 'Campaigns HubSpot · HubSpot' }],
      access: { owner: 'Olena Petrenko', names: ['Marketing', 'Brand'], links: LINKS } });
  } });
  IK.story('DetailsPanel', { title: 'Sections, not tabs — a dataset’s details read as one list: About, then what reads it, then where it is read', render: function () {
    return h(IK.DetailsPanel, { inline: true, style: frame, title: 'Dataset details', sections: true,
      mark: h(IK.ConnectorMark, { connector: 'Salesforce', size: 'md' }), name: 'opportunities', meta: 'from Opportunity',
      rows: [{ label: 'Last load', value: '37 min ago' }, { label: 'Size', value: '2,904 rows · 18 columns' }],
      tabs: [{ value: 'about', label: 'About', content: null },
             { value: 'metrics', label: 'Metrics', content: h('div', { className: 'flex flex-col gap-3' },
               h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0' }, 'Metrics that read this dataset'),
               h(D.Card, { variant: 'row', fullWidth: true }, h('span', { className: 'flex min-w-0 flex-1 items-center gap-2' },
                 h(IK.Icon, { name: 'onb-chart-pie', size: 16, className: 'flex-none text-ink-secondary' }),
                 h('span', { className: 'flex min-w-0 flex-1 flex-col' },
                   h(D.Typography, { element: 'span', textStyle: 'title14', textColor: 'primary' }, 'Win rate'),
                   h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, '@win_rate')),
                 h(D.Typography, { element: 'span', textStyle: 'title14', textColor: 'primary', className: 'flex-none tabular-nums' }, '27%')))) }],
      access: { names: ['Sales', 'Support'], links: LINKS, listLabel: 'Where it is read' } });
  } });
})();
