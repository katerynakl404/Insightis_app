/* Workspaces — the shared-workspaces feature's data, store, and the parts every surface of it repeats.
   Source: Claude Doc «Дизайн: Shared workspaces, фаза 1» (AIINS-1852); rules: pages/approved/workspace.rules.md.

   A workspace is an Owner's set of connections, metrics and files, shared READ-ONLY with Members
   invited by email. Roles are Owner (the creator, one, never changes) and Member. Status follows
   the Owner's plan: active | blocked (members lose access, nothing is deleted). Back to active is said nowhere
   (user, 2026-10-23: "… is available again — не потрібен").

   ── Store ─────────────────────────────────────────────────────────────────────────────────────
   One person, one world: they own some workspaces and were invited to others — the role belongs to
   the workspace, never to the person (user, 2026-10-19).
   var ws = IK.useWorkspaces({ others, data, plan? })
     others  'active' | 'blocked' — the invited workspaces' Owners' plan (Olena's and Mark's lapse together).
             The person's OWN workspaces follow their own plan: Free → Blocked (the brief: status follows
             the Owner's plan; plan defaults to IK.usePlan()).
     data    'filled' | 'many' (every list past one page: Load more) | 'empty' (workspaces with nothing
             in them — each tab's empty state) | 'none' (no workspace at all)
     (no names option: some sample names are always their long twin, side by side with typical ones)
   → { list, owned, shared, me, find(id), create(name, desc) → id, edit(id, name, desc), remove(id), leave(id),
       addConnections(id, conns), removeConnection(id, cid), invite(id, email), resend, revoke, removeMember,
       shareFile(id, file), unshareFile(id, fid), requestRenewal(id),
       and, in every workspace an item is in: updateConnection(cid, patch), addMetric(cid, metric) (a metric made
       on one's connection goes with it), disconnect(cid), deleteFile(fid) }
   One stored world per data state (sessionStorage): a workspace made on one page is there on the
   next, and plan / Invited are a view over it (wsView) — flipping them never drops an edit.
   IK.wsResetData() drops every stored world (the review's Reset Data).

   Data and helpers
     IK.WS_CONNECTIONS · IK.WS_FILES     the person's own connections (the Data Sources seed) and files (Files' first ten)
     IK.WS_METRIC_DEFS · IK.wsOwnMetricRows(w) · IK.wsMyMetricRows()   the metrics the connections carry — built-in
                                ones on their source, never a connection (user, 2026-12-02) · IK.wsMySources()
     IK.WS_NAME_MAX                      50 — a workspace name stops there (user, 2026-10-19)
     IK.wsNameTaken(list, name, exceptId)   duplicate among the person's OWN workspaces
     IK.wsWhereShared(list, connId)         owned workspaces a connection is in
     IK.wsSharedItems(list, kind)           'connections' | 'metrics' | 'files' from invited workspaces, each with { ws, by }
     IK.wsMetricRows(list, o)   invited workspaces' metrics as IK.MxMetricsTable rows (below)
     IK.wsSharedConnections(list, o) · IK.wsSharedFiles(list, o)   shared rows, one per item whatever number of
                                workspaces bring it
     IK.wsHref(rel, patch)      a page URL that keeps the review params (KEEP); patch { key: value | null }
     IK.wsHrefFor(ws) · IK.wsLinks(list) · IK.wsGoLink(ws, ids) · IK.wsMetricsHref(c)   the ways to a workspace
                                (approved/workspaces.html?w=), to Metrics on a connection
     IK.wsJoin(names)           "Sales", "Sales and Support", "Sales, Support and Finance"
     IK.wsFmtDate(t) · IK.wsAgo(t)   "Oct 19, 2026" · "1 minute ago", "4 hours ago"
     IK.wsInvitation(o)         the workspace an invitation is for (Olena's Analytics guild) — the invitation email's; the app
                                shows no invitation (user, 2026-10-23: "запрошення не показуєм")

   Actions, one behaviour and one wording wherever they are done (user, 2026-10-22)
     IK.useWsPanelActions(ws, { free, seeMetrics })   what a page gives Connection details / File details opened
                                from a workspace, so they are the very panels Data Sources and Files open; plus
                                askRemove, createMetric, shareFiles, deleteFiles and pa.dialogs
     IK.useWsRemoveConfirm()    Remove from Workspace asks first — a row's ⋮ or a panel's ×
     IK.wsToast.{added, removed, disconnected, deleted, metricCreated, checked, checkFailed, invited}
     IK.wsConnItem(ws, w, c, o) · IK.wsTestOutcome(c) · IK.wsInviteCheck(w) · IK.wsMetricDuplicates(ws) ·
     IK.wsSharedAlias(ws)       the item, a test, the Invite and Create metric checks, as the own pages do them

   Marks, names, notices
     IK.WsOwnerMark({ by, ws })        the people glyph after a shared item's name — who and where in its tooltip
     IK.wsOwnerOptions(counts) · IK.wsOwnerPass(v, by) · IK.WsClearFilters   the Owner filter (DevartUI FilterMenu)
     IK.WsNames({ names, links, by })  workspace names, each a link, "+N" when they don't fit
     IK.WsWorkspaceList({ names, links, items })   the workspaces an item is in, as a details panel lists them
     IK.WsUnavailableMark · IK.wsUnavailableTip / Reason / Action · IK.wsMarks · IK.wsRenewal(ws, ids)
                                       a shared item that can't be used: the warning (IK.StatusMark), why, the way back
     IK.SharedBadge · IK.InfoHint      the Shared tag (unused by the pages since 2026-10-20) · an info glyph
     IK.wsAlertStack(list) · IK.WsSharedNotices(…)   notices as one DevartUI AlertStack; the shared lists' notices

   ── IK.WsSharedBy ─────────────────────────────────────────────────────────────────────────────
   h(IK.WsSharedBy, { ws: 'Marketing and Finance', by, withBy, size: 'body12' })
   The caption a shared item carries: the workspace(s) it comes from — the author is not shown by
   default (user, 2026-10-19: "автор воркспейса по дефолту не цікавить"; the details panel names
   them); withBy → "Olena Petrenko · Marketing". One line, truncated → the whole caption in a
   tooltip (DevartUI TruncatedTitleTooltip).

   ── IK.WsNotice ───────────────────────────────────────────────────────────────────────────────
   h(IK.WsNotice, { kind, ws, … })  — the feature's Alert family, one place for its copy. Every
   "unavailable" reads as "a plan fixes it", never as lost data.
     blocked-owner   warning · "<ws> is unavailable to its members", "Upgrade to Pro" as a link in the
                     sentence (IK.Locked → upgrade), dismissible — the Insightis warning's shape
     blocked-member  warning · "<ws> is unavailable" + Ask Owner to Renew → onRequest
                     (an email to the Owner); requested → Request Sent (disabled). { list: [ws, …] } groups
                     several into ONE notice (user, 2026-10-19: one per workspace looks bad at 3+)
     blocked-items   warning · on a list page: "N shared connections are unavailable", from where, Ask Owner to Renew
     trial           info · "Your trial ends in 3 days": members lose access to one's own workspaces ({ owned }),
                     what's shared ({ sharedFrom }) needs a paid plan — short, "See plans", dismissible
     shared-plan     warning · "Shared … need Starter" — the person's plan lacks the module, Upgrade to Starter
*/
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* lucide "layers" — the workspace glyph, as in the LinkAI workspaces prototype */
  IK.defineIcons({
    'ws-layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
    'ws-users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'ws-send': '<path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/>',
    'ws-share': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    'ws-x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    /* lucide share-2 — sharing one's own dataset, metric or file with a workspace */
    'ws-share': '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>',
    /* lucide circle-minus: taken out of a workspace, nothing deleted (Remove from Workspace) */
    'ws-remove': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/>',
    /* lucide "log-out" — leaving a workspace one was invited to */
    'ws-leave': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    /* lucide mail-x: an invitation taken back */
    'ws-mail-x': '<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="m17 17 4 4"/><path d="m21 17-4 4"/>'
  });

  /* ── sample data ─────────────────────────────────────────────────────────────────────────── */
  var DAY = 864e5, NOW = Date.now();
  function N(typical, long) { return { t: typical, l: long }; }
  /* a workspace name is at most 50 characters (user, 2026-10-19) — the create / rename field stops there */
  IK.WS_NAME_MAX = 50;
  var NAMES = {
    me: N('Kateryna K.', 'Kateryna Kovalenko-Shevchuk'),
    olena: N('Olena Petrenko', 'Oleksandra Petrenko-Vasylenko'),
    mark: N('Mark Shevchenko', 'Markiian Shevchenko-Hrytsenko'),
    andrii: N('Andrii Melnyk', 'Andrii-Bohdan Melnychenko-Kovalchuk'),
    iryna: N('Iryna Bondar', 'Iryna-Solomiia Bondarenko-Tkachuk'),
    oksana: N('Oksana Lysenko', 'Oksana Lysenko-Zakharchenko'),
    sales: N('Sales', 'Sales operations — Central & Eastern Europe'),
    support: N('Support', 'Customer support quality and weekly SLA reviews'),
    marketing: N('Marketing', 'Marketing analytics — EMEA regional team'),
    finance: N('Finance', 'Finance, budgeting and board reporting'),
    product: N('Product', 'Product discovery and feature adoption'),
    brand: N('Brand', 'Brand and creative — campaigns and launch assets'),
    guild: N('Analytics guild', 'Analytics guild — definitions and dashboards'),
    f1: N('quarterly-report.csv', 'quarterly-report-q3-2026-enterprise-accounts-final-version-for-the-board.csv'),
    f2: N('revenue-forecast.xlsx', 'revenue-forecast-by-region-and-segment-trailing-twelve-months-with-scenarios.xlsx'),
    f3: N('Campaign brief — autumn launch.pdf', 'Campaign brief — autumn launch across paid social, search and partner newsletters.pdf'),
    f4: N('Leads by channel.csv', 'Leads by channel and campaign, weekly, last two quarters, deduplicated.csv')
  };
  function nm(key) { return NAMES[key].t; }
  function person(key, email) { var name = nm(key); return { name: name, email: email, initial: name.charAt(0) }; }

  /* The person's own connections, as a workspace sees them: not a list of its own any more but the stored ones
     Data Sources writes (IK.ownConnections) — so a connection the person has is one a workspace can be given, the
     Many world's included, and Support Hub stops being missing from Add Connection (user, 2026-12-17: «Якщо вони є
     в workspaces, вони мали б бути і в дата-сервісах»). The four seeded ones keep their short ids, since the sample
     workspaces and IK.WS_METRIC_DEFS name them; every other takes one from its label.
     `metrics` = how many metric definitions sharing the connection makes visible — the stored metrics' count. */
  var WS_IDS = { 'Production DB': 'c-pg', 'Main CRM': 'c-sf', 'Stripe Payments': 'c-st', 'Marketing Hub': 'c-hs' };
  IK.wsConnId = function (label) { return WS_IDS[label] || 'c-' + String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-'); };
  function wsConnOf(c) {
    var label = c.label || c.name;
    return { id: IK.wsConnId(label), name: c.name, label: label, desc: c.desc, lastSync: c.lastSync,
      status: c.status, error: c.error, willFail: c.willFail,
      get metrics() { return IK.ownMetricCount ? IK.ownMetricCount(label) : 0; } };
  }
  Object.defineProperty(IK, 'WS_CONNECTIONS', { enumerable: true, configurable: true,
    get: function () { return (IK.ownConnections ? IK.ownConnections() : []).map(wsConnOf); } });
  function myConn(id) { return IK.WS_CONNECTIONS.filter(function (c) { return c.id === id; })[0]; }
  /* the built-in metrics each of the person's connections brings — its source's, shown under the source — what a
     workspace they share it into shows on its Metrics tab ([name, alias, definition]; counts match WS_CONNECTIONS) */
  IK.WS_METRIC_DEFS = {
    'c-sf': [['Pipeline value', '@pipeline_value', 'Open opportunity amount'], ['Deals won', '@deals_won', 'Closed-won deals in the period'],
             ['Win rate', '@win_rate', 'Won deals as a share of closed deals'], ['Average deal size', '@avg_deal_size', 'Mean amount of won deals'],
             ['Sales cycle length', '@sales_cycle', 'Days from created to closed-won'], ['New leads', '@new_leads', 'Leads created in the period'],
             ['Lead conversion rate', '@lead_conversion', 'Leads converted to opportunities'], ['Open opportunities', '@open_opps', 'Opportunities not yet closed'],
             ['Closed-lost deals', '@deals_lost', 'Deals marked lost in the period'], ['Quota attainment', '@quota_attainment', 'Bookings against the quota'],
             ['Activities logged', '@activities', 'Calls, emails and meetings logged'], ['Forecast amount', '@forecast', 'Committed forecast for the quarter']],
    'c-st': [['MRR', '@mrr', 'Monthly recurring revenue'], ['ARR', '@arr', 'Annual recurring revenue'], ['Churn rate', '@churn_rate', 'Subscriptions cancelled in the period'],
             ['New subscriptions', '@new_subs', 'Subscriptions started in the period'], ['Failed payments', '@failed_payments', 'Charges that did not go through'],
             ['Refunds', '@refunds', 'Amount refunded in the period'], ['Net revenue', '@net_revenue', 'Gross revenue minus refunds and fees'], ['ARPU', '@arpu', 'Average revenue per paying customer']],
    'c-hs': [['New contacts', '@new_contacts', 'Contacts created in the period'], ['Email open rate', '@email_open_rate', 'Opened emails as a share of sent'],
             ['MQLs', '@mqls', 'Marketing-qualified leads in the period']]
  };
  /* a workspace of the person's own: the metrics its connections share with it, as IK.MxMetricsTable
     rows — read-only here (they are managed on the Metrics page), no Add Metric */
  /* the Owner's metrics on a workspace page, in the Metrics page's own hierarchy — the source, its connections as
     sub-headers, their metrics (user, 2026-10-21: "а де тут ділась ієрархія?"); switched on and off as on Metrics */
  /* Built-in metrics are only ever on a source (user, 2026-12-02: "built-in метрики можуть бути тільки на сорсі"; the
     locked ownership model, legacy-html/page-changes/metrics-landing.md rule 3): one set per source, under the source's
     heading — `via` names the connections that bring them (the Provider filter and "12 metrics" find them by it) — and
     a connection's sub-header holds only the custom metrics made on it (Create metric — off until switched on). With
     none, the list does not show the sub-header (IK.mxFilterMetrics); the row stays here for the pickers and filters. */
  function madeOf(c) { return (c.made || []).map(function (m) { return [m.name, m.alias, m.desc]; }); }
  /* a connection shared whole has every metric its source brings (IK.WS_METRIC_DEFS); one that joined for a
     table or a metric carries only what was given with it — its metrics are an array (user, 2026-12-16) */
  function defsOf(c) {
    if (!Array.isArray(c.metrics)) return IK.WS_METRIC_DEFS[c.id] || [];
    return c.metrics.map(function (m) { return [m.name, m.alias && m.alias.charAt(0) === '@' ? m.alias : '@' + (m.alias || ''), m.desc || '']; });
  }
  IK.wsOwnMetricRows = function (w) {
    var rows = [], bySrc = {}, order = [];
    w.connections.forEach(function (c) {
      if (!defsOf(c).length && !madeOf(c).length) return;
      if (!bySrc[c.name]) { bySrc[c.name] = []; order.push(c.name); }
      bySrc[c.name].push(c);
    });
    order.forEach(function (src) {
      var cs = bySrc[src], prov = 'own-' + cs[0].id, at = {};
      rows.push({ kind: 'group', prov: prov, name: src, connector: src, readOnly: true });
      cs.forEach(function (c) {
        var cid = 'own-' + c.id;
        defsOf(c).forEach(function (d, i) {
          var k = norm(d[1]);
          if (at[k]) { at[k].via.push(cid); return; }
          rows.push(at[k] = { kind: 'metric', id: cid + '-' + i, prov: prov, via: [cid], name: d[0], alias: d[1], desc: d[2], summary: d[2],
                              readOnly: true, active: i % 4 !== 3, provider: c.name, connector: c.label });
        });
      });
      cs.forEach(function (c) {
        var cid = 'own-' + c.id, n = defsOf(c).length;
        rows.push({ kind: 'conn', id: cid, prov: prov, name: c.label, wsConn: c.id });
        madeOf(c).forEach(function (d, i) {
          rows.push({ kind: 'metric', id: cid + '-' + (n + i), prov: prov, conn: cid, name: d[0], alias: d[1], desc: d[2], summary: d[2],
                      readOnly: true, active: false, custom: true, provider: c.name, connector: c.label });
        });
      });
    });
    return rows;
  };


  /* the person's own connections on the Metrics page (the Data Sources seed that brings metrics): a group per
     source, its built-in metrics, the person's own (switch, ⋮), then the connection a sub-header — wsConn: the page
     looks up which workspaces it is in */
  IK.wsMyMetricRows = function () {
    var rows = [];
    IK.WS_CONNECTIONS.forEach(function (c) {
      var defs = IK.WS_METRIC_DEFS[c.id] || [], cid = 'own-' + c.id;
      if (!defs.length) return;
      rows.push({ kind: 'group', prov: cid, name: c.name, connector: c.name });
      defs.forEach(function (d, i) {
        rows.push({ kind: 'metric', id: cid + '-' + i, prov: cid, via: [cid], wsConn: c.id, name: d[0], alias: d[1], desc: d[2], summary: d[2],
                    active: i % 4 !== 3, provider: c.name, connector: c.label });
      });
      rows.push({ kind: 'conn', id: cid, prov: cid, name: c.label, wsConn: c.id });
    });
    return rows;
  };
  /* the sources the person has built-in metrics of — a shared built-in of one of them is the very metric they have */
  IK.wsMySources = function () {
    var out = [];
    IK.MY_LIB_METRICS.map(function (m) { return m[2]; })
      .concat(IK.WS_CONNECTIONS.filter(function (c) { return (IK.WS_METRIC_DEFS[c.id] || []).length; }).map(function (c) { return c.name; }))
      .forEach(function (s) { if (out.indexOf(s) < 0) out.push(s); });
    return out;
  };

  /* The person's own files — the Files page's first ten (same ids), what they can share */
  IK.WS_FILES = [
    ['f1', 'quarterly-report.csv', 'csv', 'artifact', '2.4 MB', 3], ['f2', 'customer-data.xlsx', 'xlsx', 'uploaded', '890 KB', 7],
    ['f3', 'sales-metrics.xls', 'xls', 'uploaded', '1.1 MB', 14], ['f4', 'revenue-forecast.xlsx', 'xlsx', 'artifact', '1.6 MB', 21],
    ['f5', 'churn-analysis.csv', 'csv', 'artifact', '512 KB', 30], ['f6', 'marketing-spend.xlsx', 'xlsx', 'uploaded', '2.1 MB', 32],
    ['f7', 'user-signups.csv', 'csv', 'uploaded', '340 KB', 35], ['f8', 'cohort-retention.xls', 'xls', 'artifact', '780 KB', 60],
    ['f9', 'nps-survey.csv', 'csv', 'uploaded', '220 KB', 62], ['f10', 'support-tickets.xlsx', 'xlsx', 'uploaded', '1.9 MB', 64]
  ].map(function (r) { return { id: r[0], name: r[1], type: r[2], kind: r[3], size: r[4], date: NOW - r[5] * DAY }; });
  function myFile(id) { return Object.assign({}, IK.WS_FILES.filter(function (f) { return f.id === id; })[0]); }

  /* One person, one world: they own some workspaces and were invited to others — a role is a
     workspace's, never the person's (user, 2026-10-19). The seed is the TYPICAL world, all Active;
     Long names and the statuses are a VIEW over it (wsView), so flipping them never drops an edit.
       filled  own: Sales (full), Support (one connection, no files), Product (just made — nothing
               shared yet) · invited: Marketing (Olena), Brand (Olena — the same HubSpot connection and
               brief as Marketing: one item shared from two workspaces), Finance (Mark — no files)
       many    the same + 22 more (own and invited), 34 people and 6 invitations in Sales, 30 files in
               Sales and Marketing — every list past one page (Load more)
       empty   the same workspaces with nothing in them (every tab's empty state)
       none    no workspace at all (the list's empty state) */
  function seed(data) {
    if (data === 'none') return [];
    var me = person('me', 'kateryna.k@northwind.io');
    function owned(id, key, conns, members, invites, files, created) {
      return { id: id, name: nm(key), role: 'owner', owner: me, status: 'active', created: created || NOW - 40 * DAY,
               connections: conns.map(myConn), members: [me].concat(members), invites: invites, files: files };
    }
    var sales = owned('sales', 'sales', ['c-sf', 'c-st'],
      [person('andrii', 'andrii.melnyk@northwind.io'), person('iryna', 'iryna.bondar@northwind.io')],
      [{ email: 'taras.koval@northwind.io', sent: NOW - 2 * DAY }, { email: 'd.sokolova@partner-agency.com', sent: NOW - 9 * DAY }],
      [myFile('f1'), myFile('f4')]);
    sales.desc = 'Pipeline, deals and revenue for the weekly sales review';
    var support = owned('support', 'support', ['c-sf'], [person('oksana', 'oksana.lysenko@northwind.io')], [], []);
    var product = owned('product', 'product', [], [], [], [], NOW - DAY);
    var olena = person('olena', 'olena.petrenko@northwind.io');
    var marketing = {
      id: 'marketing', name: nm('marketing'), role: 'member', owner: olena, status: 'active',
      desc: 'Campaign results and website traffic across EMEA',
      members: [olena, me, person('andrii', 'andrii.melnyk@northwind.io')],
      invites: [{ email: 'roman.hnatiuk@northwind.io', sent: NOW - DAY }],
      connections: [
        /* lastSync: each its own check time, read the same on Data Sources, a workspace and the details panel */
        { id: 'a3f9c1', name: 'HubSpot', label: 'Campaigns HubSpot', desc: 'Campaign performance and leads for the EMEA team', lastSync: NOW - 40 * 60e3, metrics: [
          /* HubSpot's built-in set is the one the person's Marketing Hub brings (one set per source) */
          { name: 'Email open rate', alias: '@email_open_rate', desc: 'Opened emails as a share of sent' },
          { name: 'New contacts', alias: '@new_contacts', desc: 'Contacts created in the period', active: false },
          { name: 'Revenue', alias: '@revenue', custom: true, desc: 'Closed-won amount, net of refunds' },
          { name: 'MRR growth', alias: '@mrr_growth', custom: true, desc: 'Month-over-month change in MRR' }] },
        { id: '7b21e0', name: 'Google Analytics', label: 'Website analytics', desc: 'Traffic and sign-ups on the marketing site', lastSync: NOW - 3 * 3600e3, metrics: [
          { name: 'Sessions', alias: '@sessions', desc: 'Visits to the website' },
          { name: 'Conversion rate', alias: '@conversion_rate', desc: 'Sessions that ended in a sign-up' }] },
        /* a source the person has too: on Metrics it sits in their own Jira group, under their connections */
        { id: 'e19b04', name: 'Jira Software Cloud', label: 'Campaign tasks', desc: 'Launch tasks for every campaign', lastSync: NOW - 20 * 60e3, metrics: [
          { name: 'Sprint velocity', alias: '@sprint_velocity', desc: 'Story points done per sprint' },
          { name: 'Overdue tasks', alias: '@overdue_tasks', custom: true, desc: 'Open tasks past their due date' }] }],
      files: [
        { id: 'mf-1', name: nm('f3'), type: 'pdf', kind: 'uploaded', size: '1.1 MB', date: NOW - 4 * DAY },
        { id: 'mf-2', name: nm('f4'), type: 'csv', kind: 'artifact', size: '62 KB', date: NOW - 8 * DAY }]
    };
    var brand = {
      id: 'brand', name: nm('brand'), role: 'member', owner: olena, status: 'active',
      members: [olena, me], invites: [],
      /* the same connection as Marketing has, shared for one table only — the narrow pick, as a member sees it
         (user, 2026-12-16). Its metrics are the ones that table carries. */
      connections: [Object.assign({}, marketing.connections[0], { metrics: [
        { name: 'New contacts', alias: '@new_contacts', desc: 'Contacts created in the period' }] })],
      dsPick: { 'Campaigns HubSpot': ['campaign_contacts'] },
      files: [marketing.files[0]]
    };
    var mark = person('mark', 'mark.shevchenko@northwind.io');
    var finance = {
      id: 'finance', name: nm('finance'), role: 'member', owner: mark, status: 'active',
      members: [mark, me], invites: [],
      connections: [
        { id: 'c4d812', name: 'QuickBooks', label: 'Company books', desc: 'Invoices and receivables for the finance team', lastSync: NOW - 9 * 3600e3, metrics: [
          { name: 'Invoices paid', alias: '@invoices_paid', desc: 'Invoices marked paid in the period' },
          { name: 'Accounts receivable', alias: '@ar_balance', desc: 'Open receivables at the end of the period' }] }],
      /* shared whole with one table held back: tables made later still come (user, 2026-12-16) */
      dsPick: { 'Company books': { not: ['qb_payments'] } },
      files: []
    };
    /* last activity, as the LinkAI list shows it */
    sales.active = NOW - 60e3; support.active = NOW - 35 * 60e3; product.active = NOW - 4 * 3600e3;
    marketing.active = NOW - 3600e3; brand.active = NOW - 5 * 3600e3; finance.active = NOW - DAY;
    var list = [sales, support, product, marketing, brand, finance];
    /* empty: the same workspaces with nothing in them — every tab shows its own empty state */
    if (data === 'empty') return list.map(function (w) {
      return Object.assign({}, w, { connections: [], files: [], invites: [], members: w.role === 'owner' ? [me] : [w.owner, me] });
    });
    return data === 'many' ? many(list, me) : list;
  }

  var TEAMS = ['Sales EMEA', 'Sales APAC', 'Sales Americas', 'Finance Ops', 'Board reporting', 'Customer success', 'Support tier 2',
    'Product analytics', 'Growth', 'Partnerships', 'Pricing', 'Revenue ops', 'Marketing EMEA', 'Brand', 'Content', 'Events',
    'People ops', 'Recruiting', 'Procurement', 'Legal', 'IT', 'Security'];
  var FIRST = ['Taras', 'Oksana', 'Dmytro', 'Kateryna', 'Bohdan', 'Iryna', 'Mykola', 'Yulia', 'Andrii', 'Sofiia', 'Roman', 'Nadiia',
    'Petro', 'Halyna', 'Serhii', 'Olha', 'Vasyl', 'Mariia', 'Ihor', 'Tetiana'];
  var LAST = ['Koval', 'Bondar', 'Shevchuk', 'Tkachenko', 'Kravets', 'Melnyk', 'Moroz', 'Savchenko', 'Rudenko', 'Lysenko', 'Marchenko'];
  var DOCS = ['Pipeline review', 'Churn by cohort', 'Board deck notes', 'Pricing test results', 'Quarterly forecast', 'Win-loss interviews',
    'Campaign results', 'Support SLA report', 'Renewals list', 'Territory plan'];
  /* the connections a Many world adds to an opened workspace. They are NOT the workspace's own: the ones the
     person owns are their own connections on Data Sources (IK.DS_MANY_CONNECTIONS, in the same stored world), the
     ones in someone else's workspace are what its owner shared (IK.DS_MANY_SHARED_CONNECTIONS, whose tables are in
     the shared pool) — user, 2026-12-17: «Якщо вони є в workspaces, вони мали б бути і в дата-сервісах». */
  function manyConns(shared) {
    if (shared) return (IK.DS_MANY_SHARED_CONNECTIONS || []).map(function (c) { return Object.assign({}, c); });
    /* the very objects IK.WS_CONNECTIONS holds, as myConn gives the seeded ones: their metric count is the
       person's stored metrics, so a workspace's Connections tab and its Metrics tab say the same number */
    var labels = (IK.DS_MANY_CONNECTIONS || []).map(function (c) { return c.label; });
    return IK.WS_CONNECTIONS.filter(function (c) { return labels.indexOf(c.label) !== -1; });
  }
  function many(list, me) {
    var ppl = [], inv = [], docs = [], i;
    for (i = 0; i < 32; i++) {
      var f = FIRST[i % FIRST.length], l = LAST[(i * 7) % LAST.length], n = f + ' ' + l;
      ppl.push({ name: n, email: (f + '.' + l + (i > 19 ? i : '')).toLowerCase() + '@northwind.io', initial: n.charAt(0) });
    }
    for (i = 0; i < 6; i++) inv.push({ email: 'guest' + (i + 1) + '@partner-agency.com', sent: NOW - (i * 2 + 1) * DAY });
    for (i = 0; i < 28; i++) {
      var ext = ['pdf', 'xlsx', 'csv', 'docx'][i % 4];
      docs.push({ id: 'gf-' + i, name: DOCS[i % DOCS.length] + ' ' + (Math.floor(i / DOCS.length) + 1) + '.' + ext, type: ext,
                  kind: i % 3 ? 'uploaded' : 'artifact', size: (120 + i * 37) + ' KB', date: NOW - (i + 9) * DAY });
    }
    var out = list.map(function (w) {
      /* Connections and Datasets past one page too — the switch said Many and those two tabs stayed as they were
         (user, 2026-12-17: «Many в воркспейсі»). Each extra connection brings its own tables, so the Datasets tab
         grows with it; a Member's workspace gets the ones its owner shared. */
      if (w.id === 'sales') return Object.assign({}, w, { members: w.members.concat(ppl), invites: w.invites.concat(inv),
        files: w.files.concat(docs), connections: w.connections.concat(manyConns(false)) });
      if (w.id === 'marketing') return Object.assign({}, w, { files: w.files.concat(docs.map(function (d) { return Object.assign({}, d, { id: 'm' + d.id }); })),
        connections: w.connections.concat(manyConns(true)) });
      return w;
    });
    var owners = [person('olena', 'olena.petrenko@northwind.io'), person('mark', 'mark.shevchenko@northwind.io')];
    TEAMS.forEach(function (t, j) {
      var mine = j % 2 === 0, o = mine ? me : owners[(j >> 1) % 2];
      out.push({ id: 'gen-' + j, name: t, role: mine ? 'owner' : 'member', owner: o, status: 'active', created: NOW - (60 + j) * DAY, active: NOW - (j * 5 + 2) * 3600e3,
                 connections: [], members: mine ? [me] : [o, me], invites: [], files: [] });
    });
    return out;
  }

  /* The view. Some sample names are always their long twin (a workspace up to the 50-character cap) — two workspaces (Product, one's
     own; Marketing, an invited one), a member, two files — so long and typical sit side by side with no
     switch (user, 2026-10-19); a name someone typed stays as typed. Status follows each Owner's plan (the brief): the person's OWN workspaces are
     Blocked while their plan has no Workspaces module (Free); the workspaces they were invited to
     follow the "Invited" switch — Blocked, Olena's and Mark's plans lapse together (Marketing, Brand, Finance),
     so the notices meet several owners. */
  var LONG = {};
  ['product', 'marketing', 'iryna', 'f2', 'f4'].forEach(function (k) { LONG[NAMES[k].t] = NAMES[k].l; });
  function wsView(list, o) {
    function L(s) { return LONG[s] || s; }
    function P(x) { var n = L(x.name); return Object.assign({}, x, { name: n, initial: n.charAt(0) }); }
    function status(w) {
      if (w.role === 'owner') return o.plan === 'free' ? 'blocked' : 'active';
      /* Blocked: two owners' plans lapsed — Olena's and Mark's — so the notices show several owners (user,
         2026-10-19: 'а якщо овнерів кілька'; no switch for it, the sample has it) */
      var lapsed = o.others === 'blocked' ? ['olena.petrenko@northwind.io', 'mark.shevchenko@northwind.io'] : [];
      return lapsed.indexOf(w.owner.email) >= 0 ? 'blocked' : 'active';
    }
    return list.map(function (w) {
      return Object.assign({}, w, {
        name: L(w.name), owner: P(w.owner), members: w.members.map(P),
        files: w.files.map(function (f) { return Object.assign({}, f, { name: L(f.name) }); }),
        status: status(w)
      });
    });
  }

  /* ── store ─────────────────────────────────────────────────────────────────────────────────── */
  /* One stored world per data state (sessionStorage); plan, Invited and Names never touch it. */
  var KEY = 'insightis.wsw11.';
  var subs = [], cache = {};
  /* back to the sample data: every stored world dropped (created, renamed, deleted, left workspaces) */
  IK.wsResetData = function () {
    try { Object.keys(sessionStorage).forEach(function (k) { if (k.indexOf(KEY) === 0) sessionStorage.removeItem(k); }); } catch (e) {}
    cache = {};
  };
  function worldOf(o) { return ['many', 'empty', 'none'].indexOf(o.data) >= 0 ? o.data : 'filled'; }
  function load(world) {
    if (cache[world]) return cache[world];
    try { var s = JSON.parse(sessionStorage.getItem(KEY + world) || 'null'); if (s && s.list) return (cache[world] = s); } catch (e) {}
    return (cache[world] = { list: seed(world), n: 1 });
  }
  function write(world, next) {
    cache[world] = next;
    try { sessionStorage.setItem(KEY + world, JSON.stringify(next)); } catch (e) {}
    subs.slice().forEach(function (fn) { fn(Date.now()); });
  }
  function norm(s) { return String(s || '').trim().replace(/\s+/g, ' ').toLowerCase(); }

  IK.wsNameTaken = function (list, name, exceptId) {
    var n = norm(name);
    return !!n && list.some(function (w) { return w.role === 'owner' && w.id !== exceptId && norm(w.name) === n; });
  };
  IK.wsWhereShared = function (list, connId) {
    return list.filter(function (w) { return w.role === 'owner' && w.connections.some(function (c) { return c.id === connId; }); });
  };
  /* the workspaces that read one metric: those holding its connection — whole, so every metric it brings, or with
     a pick that names this one (user, 2026-12-16: the Workspaces section of a metric's details) */
  IK.wsWhereMetric = function (list, conn, alias) {
    if (!conn) return [];
    var want = normName(alias || '');
    return (list || []).filter(function (w) {
      var c = (w.connections || []).filter(function (x) { return (x.label || x.name) === conn; })[0];
      if (!c) return false;
      if (!Array.isArray(c.metrics)) return true;   /* shared whole: every metric of it, those made later too */
      return c.metrics.some(function (m) { return normName(m.alias || m.name) === want; });
    }).map(function (w) { return w.name; });
  };
  IK.wsJoin = function (names) {
    if (names.length < 2) return names[0] || '';
    return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
  };
  /* the person's own metrics as the Metrics library holds them (metrics-landing.html ROWS — keep the two in step): their
     Jira and GitHub connections' metrics; with IK.wsMyMetricRows (Salesforce, Stripe, HubSpot) it is everything they own.
     [name, alias, source, on, summary] */
  IK.MY_LIB_METRICS = [
    ['MRR growth', '@mrr_growth', 'Jira Software Cloud', true, 'Month-over-month growth rate of MRR derived from Jira billing data.'],
    ['Issues created', '@issues_created', 'Jira Software Cloud', true, 'Number of issues created in the selected period.'],
    ['Issues resolved', '@issues_resolved', 'Jira Software Cloud', true, 'Number of issues resolved (closed) in the selected period.'],
    ['Sprint velocity', '@sprint_velocity', 'Jira Software Cloud', true, 'Average number of story points completed per sprint.'],
    ['Bug count', '@bug_count', 'Jira Software Cloud', false, 'Number of open bugs at the end of the selected period.'],
    ['Story points completed', '@story_pts_completed', 'Jira Software Cloud', true, 'Total story points completed across all sprints in the selected period.'],
    ['Jira ticket sync lag', '@jira_sync_lag', 'Jira Software Cloud', true, 'Average delay between a Jira issue update and its appearance in Insightis.'],
    ['Pull requests opened', '@prs_opened', 'GitHub', true, 'Number of pull requests opened in the selected period.'],
    ['Pull requests merged', '@prs_merged', 'GitHub', true, 'Number of pull requests merged into the main branch in the selected period.'],
    ['Commits per day', '@commits_per_day', 'GitHub', false, 'Average number of commits pushed per calendar day in the selected period.'],
    ['Code review time', '@code_review_time', 'GitHub', true, 'Average time from pull request creation to first review comment.'],
    ['Issues closed', '@issues_closed', 'GitHub', false, 'Number of GitHub issues closed in the selected period.']
  ];
  /* every alias the person owns (on or off) — the ONE set a shared alias is namespaced against, on Metrics, a workspace
     and in the chat, so a shared metric has the same name everywhere (user, 2026-10-28: 'метрики тут і в списках мали б
     мати однакові назви і бути консистентними') */
  IK.wsMyAliases = function () {
    return IK.MY_LIB_METRICS.map(function (m) { return m[1]; })
      .concat(IK.wsMyMetricRows().filter(function (r) { return r.kind === 'metric'; }).map(function (r) { return r.alias; }));
  };
  /* the chat's @-list: the person's own metrics that are on — the same names, aliases and sources as on Metrics — then
     those shared with them from workspaces, named as everywhere else (a Blocked workspace's left out); each shared one
     carries { shared: { by, ws, links } } for IK.ChatPrompt. Used by every chat (user, 2026-10-28) */
  /* IK.wsWhereDataset(list, d, all) — the workspaces that read this table: those holding its connection whose
     pick keeps it (all: every dataset of the world it belongs to). One implementation for every page. */
  IK.wsWhereDataset = function (list, d, all) {
    if (!d) return [];
    var every = (all || []).filter(function (x) { return x.connection === d.connection; }).map(function (x) { return x.id; });
    return (list || []).filter(function (w) {
      if (!w.connections.some(function (c) { return (c.label || c.name) === d.connection; })) return false;
      return IK.wsPickIds(w, d.connection, every).indexOf(d.id) >= 0;
    }).map(function (w) { return w.name; });
  };
  IK.wsChatMetrics = function (list) {
    var own = IK.MY_LIB_METRICS.filter(function (m) { return m[3]; }).map(function (m) { return { name: m[0], alias: m[1].slice(1), source: m[2], desc: m[4] }; })
      .concat(IK.wsMyMetricRows().filter(function (r) { return r.kind === 'metric' && r.active; }).map(function (r) {
        return { name: r.name, alias: r.alias.replace(/^@/, ''), source: r.provider, desc: r.desc };
      }));
    /* a shared built-in of a source the person has is the one they list already (one set per source) */
    var mine = IK.wsMySources();
    return own.concat(IK.wsMetricRows(list, { own: IK.wsMyAliases() })
      .filter(function (r) { return r.kind === 'metric' && !r.muted && (r.custom || mine.indexOf(r.provider) < 0); })
      .map(function (r) { return { name: r.name, alias: r.alias.replace(/^@/, ''), source: r.provider, desc: r.desc, shared: { by: r.by, ws: r.wsNames, links: r.links } }; }));
  };
  IK.wsSharedItems = function (list, kind) {
    var out = [];
    list.forEach(function (w) {
      if (w.role !== 'member') return;
      var by = w.owner.name;
      if (kind === 'files') w.files.forEach(function (f) { out.push(Object.assign({ ws: w, by: by }, f)); });
      else w.connections.forEach(function (c) {
        if (kind === 'connections') out.push(Object.assign({ ws: w, by: by }, c));
        else c.metrics.forEach(function (mt) { out.push(Object.assign({ ws: w, by: by, conn: c }, mt)); });
      });
    });
    return out;
  };

  /* A Member's shared metrics as IK.MxMetricsTable rows, grouped as the person's own are: one group per
     source, each shared connection a sub-header in it (its name, who shared it, from which workspaces),
     every row read-only. What is shared is a connection, so one source can hold the person's own connections
     and shared ones (user, 2026-10-19): IK.mxMergeShared puts these into the person's own groups. Built-in
     metrics are the source's, never a connection's (user, 2026-12-02): one set per source under its heading,
     `via` the shared connections that bring them; a sub-header holds that connection's custom metrics only.
     An alias the person already uses — or another shared connection uses too — is namespaced: alias + "__" +
     the connection's 6-character id (@revenue → @revenue__a3f9c1); the person's own keeps the short form, and
     so does a built-in of a source the person has (it is the very metric they have; `aliasKey` the short form).
     own: the person's aliases ['@mrr_growth', …] · ownSources: the sources the person has (IK.wsMySources()
     by default) · locked: unavailable on their plan (greyed + the plan's badge) · a Blocked workspace's rows
     are muted: greyed, no badge — the plan is the Owner's */
  IK.wsMetricRows = function (list, o) {
    o = o || {};
    var seen = {}, once = {}, mine = {};
    (o.ownSources || IK.wsMySources()).forEach(function (s) { mine[s] = true; });
    (o.own || []).forEach(function (a) { seen[norm(a)] = (seen[norm(a)] || 0) + 2; });
    var conns = [], at = {};
    list.forEach(function (w) {
      if (w.role !== 'member' || (o.only && w.id !== o.only)) return;
      w.connections.forEach(function (c) {
        var k = w.owner.email + '/' + c.id;
        if (at[k]) { at[k].names.push(w.name); at[k].links[w.name] = IK.wsHrefFor(w); at[k].muted = at[k].muted && w.status === 'blocked'; return; }
        var lk = {}; lk[w.name] = IK.wsHrefFor(w);
        conns.push(at[k] = { w: w, c: c, names: [w.name], links: lk, muted: w.status === 'blocked' });
        c.metrics.forEach(function (m) {
          var a = norm(m.alias), b = m.custom ? null : c.name + '/' + a;
          if (b && once[b]) return;   /* a source's built-in counts once, however many connections bring it */
          if (b) once[b] = true;
          seen[a] = (seen[a] || 0) + 1;
        });
      });
    });
    var rows = [], groups = [], bySrc = {}, locked = !!o.locked;
    conns.forEach(function (x) {
      var g = bySrc[x.c.name];
      if (!g) groups.push(g = bySrc[x.c.name] = { name: x.c.name, conns: [] });
      g.conns.push(x);
    });
    groups.forEach(function (g) {
      var prov = 'ws-' + g.conns[0].c.id, bi = {};
      rows.push({ kind: 'group', prov: prov, name: g.name, connector: g.name, readOnly: true, locked: locked,
                  muted: g.conns.every(function (x) { return x.muted; }) });
      function row(x, m, i, conn) {
        var w = x.w, c = x.c, cid = 'ws-' + c.id;
        var alias = seen[norm(m.alias)] > 1 && (m.custom || !mine[c.name]) ? m.alias + '__' + c.id : m.alias;
        return { kind: 'metric', id: cid + '-' + i, prov: prov, conn: conn, via: conn ? undefined : [cid], aliasKey: norm(m.alias),
                 name: m.name, alias: alias, summary: m.desc, desc: m.desc,
                 custom: !!m.custom, readOnly: true, locked: locked, muted: x.muted, active: m.active !== false, provider: c.name, connector: c.label, ws: w,
                 by: w.owner.name, wsNames: x.names.slice(), links: Object.assign({}, x.links) };
      }
      /* the source's built-in metrics first, one set: a second connection that brings one only adds itself and its workspaces */
      g.conns.forEach(function (x) {
        x.c.metrics.forEach(function (m, i) {
          if (m.custom) return;
          var k = norm(m.alias), r = bi[k];
          if (!r) { rows.push(bi[k] = row(x, m, i)); return; }
          r.via.push('ws-' + x.c.id); r.muted = r.muted && x.muted;
          x.names.forEach(function (n) { if (r.wsNames.indexOf(n) < 0) { r.wsNames.push(n); r.links[n] = x.links[n]; } });
        });
      });
      g.conns.forEach(function (x) {
        var w = x.w, c = x.c, cid = 'ws-' + c.id;
        rows.push({ kind: 'conn', id: cid, prov: prov, name: c.label, by: w.owner.name,
                    shared: { by: w.owner.name, ws: IK.wsJoin(x.names), names: x.names, links: x.links }, locked: locked, muted: x.muted });
        c.metrics.forEach(function (m, i) { if (m.custom) rows.push(row(x, m, i, cid)); });
      });
    });
    return rows;
  };

  IK.useWorkspaces = function (o) {
    o = Object.assign({}, o || {});
    o.plan = o.plan || IK.usePlan()[0];
    var world = worldOf(o);
    var tick = R.useState(0)[1];
    R.useEffect(function () {
      subs.push(tick);
      return function () { subs = subs.filter(function (f) { return f !== tick; }); };
    }, []);
    var list = wsView(load(world).list, o);
    IK._wsList = list;
    function find(id) { return list.filter(function (w) { return w.id === id; })[0] || null; }
    function patch(id, fn) {
      var s = load(world);
      write(world, Object.assign({}, s, { list: s.list.map(function (w) { return w.id === id ? Object.assign({}, w, fn(w)) : w; }) }));
    }
    function everywhere(fn) {
      var s = load(world);
      write(world, Object.assign({}, s, { list: s.list.map(function (w) { return Object.assign({}, w, fn(w)); }) }));
    }
    var meStored = person('me', 'kateryna.k@northwind.io');
    var me = wsView([{ name: '', role: 'owner', owner: meStored, members: [], files: [] }], o)[0].owner;
    return {
      list: list, layout: o.layout || 'a', me: me, find: find,
      owned: list.filter(function (w) { return w.role === 'owner'; }),
      shared: list.filter(function (w) { return w.role === 'member'; }),
      create: function (name, desc) {
        var s = load(world), id = 'ws-' + (s.n || 1);
        var w = { id: id, name: String(name).trim().replace(/\s+/g, ' '), desc: String(desc || '').trim() || undefined, role: 'owner', owner: meStored, status: 'active', created: Date.now(),
                  connections: [], members: [meStored], invites: [], files: [] };
        write(world, Object.assign({}, s, { n: (s.n || 1) + 1, list: s.list.concat([w]) }));
        return id;
      },
      /* Edit workspace: the name and the description (an empty one clears it) */
      edit: function (id, name, desc) { patch(id, function () { return { name: name, desc: String(desc || '').trim() || undefined }; }); },
      remove: function (id) { var s = load(world); write(world, Object.assign({}, s, { list: s.list.filter(function (w) { return w.id !== id; }) })); },
      /* a Member leaves a workspace they were invited to: it is gone from their list (the Owner's stays) */
      leave: function (id) { var s = load(world); write(world, Object.assign({}, s, { list: s.list.filter(function (w) { return w.id !== id; }) })); },
      /* a dataset shared on its own (user, 2026-12-09: «датасети можна шерити напряму»): its connection comes with
         it, carrying this table alone — nothing floats free of a connection (user, 2026-12-16) */
      shareDatasets: function (id, conn, ids, c, metrics) {
        patch(id, function (w) {
          var has = w.connections.some(function (x) { return (x.label || x.name) === conn; });
          var k = IK.wsPick(w, conn), p = Object.assign({}, w.dsPick), out = {};
          if (!has) {
            /* joining for these tables only: it brings the metrics that read them, not every metric it has */
            var join = c ? Object.assign({}, c, { metrics: (metrics || []).slice() }) : null;
            out.connections = w.connections.concat(join ? [join] : []); p[conn] = ids.slice();
          }
          /* already shared whole: the table is simply no longer an exception */
          else if (k.all) p[conn] = { not: k.not.filter(function (x) { return ids.indexOf(x) < 0; }) };
          else p[conn] = k.ids.concat(ids.filter(function (x) { return k.ids.indexOf(x) < 0; }));
          out.dsPick = p;
          return out;
        });
      },
      /* one table out of a shared connection (user, 2026-12-09: «якщо можна додавати напряму то і видаляти теж»).
         Out of a connection shared WHOLE it becomes an exception, not the end of "all" (user, 2026-12-16: «усі,
         крім цієї») — tables made later still go there. Out of a list it just leaves the list, and when the list
         empties the connection goes with it: sharing tables and sharing a connection are different intents. */
      dropFromPick: function (id, conn, had, did) {
        patch(id, function (w) {
          var k = IK.wsPick(w, conn), p = Object.assign({}, w.dsPick), out = {};
          if (k.all) p[conn] = { not: k.not.indexOf(did) < 0 ? k.not.concat([did]) : k.not };
          else {
            var left = (k.ids || had || []).filter(function (x) { return x !== did; });
            p[conn] = left;
            if (!left.length) {
              delete p[conn];
              out.connections = w.connections.filter(function (x) { return (x.label || x.name) !== conn; });
            }
          }
          out.dsPick = p;
          return out;
        });
      },
      /* the whole connection, now and later: no pick at all */
      shareWhole: function (id, conn) { patch(id, function (w) { var p = Object.assign({}, w.dsPick); delete p[conn]; return { dsPick: p }; }); },
      /* the owner's metrics given with the pick: their ids, read-only for a member */
      /* metrics ride on the workspace's connection, where its members already read them. A connection shared
         whole counts them itself (a number), and has them all — nothing to add there. */
      shareMetrics: function (id, conn, list) {
        patch(id, function (w) {
          return { connections: w.connections.map(function (c) {
            if ((c.label || c.name) !== conn || !Array.isArray(c.metrics)) return c;
            var have = c.metrics.map(function (m) { return m.alias || m.name; });
            return Object.assign({}, c, { metrics: c.metrics.concat((list || []).filter(function (m) { return have.indexOf(m.alias || m.name) < 0; })) });
          }) };
        });
      },
      unshareMetric: function (id, conn, alias) {
        patch(id, function (w) {
          return { connections: w.connections.map(function (c) {
            if ((c.label || c.name) !== conn || !Array.isArray(c.metrics)) return c;
            return Object.assign({}, c, { metrics: c.metrics.filter(function (m) { return (m.alias || m.name) !== alias; }) });
          }) };
        });
      },
      /* pick: { <connection label>: [dataset ids] | { not: [dataset ids] } } — the named tables, or every table but
         the named ones (user, 2026-12-09: «при додаванні з'єднання можна буде обирати які датасети з ним ідуть»);
         a connection with no pick carries them all, those made later included (user, 2026-12-16) */
      addConnections: function (id, conns, pick) { patch(id, function (w) { return { connections: w.connections.concat(conns), dsPick: Object.assign({}, w.dsPick, pick || {}) }; }); },
      /* out of the workspace: its pick goes with it, so adding it again starts whole */
      removeConnection: function (id, cid) { patch(id, function (w) {
        var c = w.connections.filter(function (x) { return x.id === cid; })[0], p = Object.assign({}, w.dsPick);
        if (c) delete p[c.label || c.name];
        return { connections: w.connections.filter(function (x) { return x.id !== cid; }), dsPick: p };
      }); },
      invite: function (id, email) { patch(id, function (w) { return { invites: [{ email: email, sent: Date.now() }].concat(w.invites) }; }); },
      resend: function (id, email) { patch(id, function (w) { return { invites: w.invites.map(function (i) { return i.email === email ? { email: email, sent: Date.now() } : i; }) }; }); },
      revoke: function (id, email) { patch(id, function (w) { return { invites: w.invites.filter(function (i) { return i.email !== email; }) }; }); },
      removeMember: function (id, email) { patch(id, function (w) { return { members: w.members.filter(function (m) { return m.email !== email; }) }; }); },
      shareFile: function (id, file) { patch(id, function (w) { return { files: w.files.concat([file]) }; }); },
      unshareFile: function (id, fid) { patch(id, function (w) { return { files: w.files.filter(function (f) { return f.id !== fid; }) }; }); },
      /* one connection / file in every workspace it is in: edited (its name, description, last check), disconnected, deleted */
      updateConnection: function (cid, o) { everywhere(function (w) { return { connections: w.connections.map(function (c) { return c.id === cid ? Object.assign({}, c, o) : c; }) }; }); },
      /* a metric made on one's connection (Create metric) goes with it into every workspace it is in */
      addMetric: function (cid, m) { everywhere(function (w) { return { connections: w.connections.map(function (c) {
        return c.id !== cid ? c : Object.assign({}, c, Array.isArray(c.metrics) ? { metrics: c.metrics.concat([m]) } : { metrics: (c.metrics || 0) + 1, made: (c.made || []).concat([m]) });
      }) }; }); },
      disconnect: function (cid) { everywhere(function (w) {
        var c = w.connections.filter(function (x) { return x.id === cid; })[0], p = Object.assign({}, w.dsPick);
        if (c) delete p[c.label || c.name];
        return { connections: w.connections.filter(function (x) { return x.id !== cid; }), dsPick: p };
      }); },
      deleteFile: function (fid) { everywhere(function (w) { return { files: w.files.filter(function (f) { return f.id !== fid; }) }; }); },
      requestRenewal: function (id) { patch(id, function () { return { requested: true }; }); }
    };
  };
  /* IK.useWsPanelActions(ws, { free }) — what a page gives Connection details and File details opened from a workspace,
     so they are the very panels Data Sources and Files open (user, 2026-10-22: "всі панелі не залежно від місця мали
     виглядати однаково!"): no "Remove from Workspace" of their own — a workspace is left from the panel's Workspaces
     list (its ×), as everywhere; Edit · Test Connection · Disconnect · Share via Workspace · Add Metric for a connection,
     Download · Add to Chat · Share · Delete for a file, through the same dialogs.
       var pa = IK.useWsPanelActions(ws, { free });
       var x = pa.connection(c, close); h(IK.ConnectionDetails, Object.assign({ connection: x.item, onOpenChange }, x.opts))
       var y = pa.file(f, close);       h(IK.FileDetails, Object.assign({ file: y.item, onClose }, y.opts))
       c: { id, label, name, … } as the store keeps it; the item gains where it is (sharedWith, links)
       pa.createMetric(c | null, w?)                       Create metric in place — c: "Create metric for <c.label>", nothing
                                                           to pick; null: no Link to, the Connection picker alone — w's
                                                           connections only (all the person's without w)
       pa.shareFiles(files) · pa.deleteFiles(files, close)  a selection, as Files' bulk bar
       pa.askRemove({ kind, name, count, metrics, wsName, run })   a row's ⋮ Remove from Workspace — the panel's × confirm
       { seeMetrics() → fn | null }                        "See it in Metrics" after a metric is made (null: none)
       pa.dialogs                                          rendered once by the page */
  /* ── IK.wsToast — one wording for one action, wherever it is done (user, 2026-10-22: "консистентність … тости"):
       added(ws, ids, o)       a connection or files added to workspaces: what members can do now, and Open <it>
                               (o.link: false where the page already is that workspace)
       removed(o)              taken out of a workspace: what members lose, what stays the person's
       disconnected(label, n)  · deleted([names]) · metricCreated(name, connection, see: { href } | { onClick })
       checked(c, ok) · checkFailed(c)   a connection's test and its failed check's Details — Data Sources' words
     o: { kind: 'connection' | 'file', name, count (several), metrics, wsName } ── */
  function severalOf(o) { return (o.count || 1) > 1; }
  function itemOf(o) { return severalOf(o) ? o.count + (o.kind === 'connection' ? ' connections' : o.kind === 'dataset' ? ' datasets' : o.kind === 'metric' ? ' metrics' : ' files') : h('strong', null, o.name); }
  function metricsN(n) { return n + (n === 1 ? ' metric' : ' metrics'); }
  function datasetsN(n) { return n + (n === 1 ? ' dataset' : ' datasets'); }
  /* the tables and metrics a connection takes with it, named when their number is known */
  function withIt(x) {
    var p = [];
    if (x.datasets) p.push(datasetsN(x.datasets));
    if (x.metrics) p.push(metricsN(x.metrics));
    return p.length ? p.join(' and ') : 'datasets and the metrics on them';
  }
  IK.wsToast = {
    added: function (ws, ids, o) {
      var it = severalOf(o) ? 'them' : 'it';
      /* a metric goes with its connection and the tables it reads — the toast says what members can do with it */
      var line = o.kind === 'metric' ? 'Members can use ' + it + ' in their chats — they cannot edit it'
        : o.kind === 'connection' || o.kind === 'dataset'
        ? 'Members can use ' + it + (o.metrics ? ' and ' + (severalOf(o) ? '' : 'its ') + metricsN(o.metrics) : '') + ' in their chats now'
        : 'Members can view, download and add ' + it + ' to their chats';
      var names = IK.wsJoin(ids.map(function (id) { var w = ws.find(id); return w ? w.name : ''; }));
      D.toast.success(h(IK.Fragment, null, itemOf(o), ' added to ', h('span', { className: 'font-medium' }, names)),
        { description: o.link === false ? line : h('span', { className: 'flex flex-col items-start gap-1' }, h('span', null, line), IK.wsGoLink(ws, ids)) });
    },
    removed: function (o) {
      var them = severalOf(o);
      D.toast.success(h(IK.Fragment, null, itemOf(o), ' removed from ', h('span', { className: 'font-medium' }, o.wsName)),
        { description: o.kind === 'metric' || o.kind === 'dataset' ? 'Members can no longer use it in their chats — it stays yours' : o.kind === 'connection' ? 'Members can no longer use ' + (them ? 'them or their' : 'it or its') + ' metrics' : (them ? 'They stay' : 'It stays') + ' in your Files' });
    },
    disconnected: function (label, metrics) {
      D.toast.success(h(IK.Fragment, null, h('span', { className: 'font-medium' }, label), ' disconnected'), { description: metrics ? 'Its ' + metricsN(metrics) + ' left the library' : undefined });
    },
    deleted: function (names) {
      if (!names.length) return;
      D.toast.success(names.length === 1 ? h(IK.Fragment, null, h('span', { className: 'font-medium' }, names[0]), ' deleted') : names.length + ' files deleted');
    },
    metricCreated: function (name, conn, see) {
      D.toast.success(h(IK.Fragment, null, h('span', { className: 'font-medium' }, name), ' added to ', h('span', { className: 'font-medium' }, conn)), see ? {
        description: h(D.LinkButton, { href: see.href || '#', onClick: see.onClick ? function (e) { e.preventDefault(); see.onClick(); } : undefined }, 'See it in Metrics') } : undefined);
    },
    checked: function (c, ok) {
      var label = c.label || c.name;
      if (ok) D.toast.success(h(IK.Fragment, null, h('span', { className: 'font-medium' }, label), ' checked successfully'), { description: 'Last check just now', id: c.id || c.name });
      else D.toast.error(h(IK.Fragment, null, 'Check failed for ', h('span', { className: 'font-medium' }, label)), { description: 'Check failed: ' + IK.dsFailReason(c), id: c.id || c.name });
    },
    checkFailed: function (c) {
      D.toast.error(h(IK.Fragment, null, 'Last check failed — ', h('span', { className: 'font-medium' }, c.label || c.name)), { description: 'Check failed: ' + IK.dsFailReason(c), id: c.id || c.name });
    }
  };
  /* an invitation sent (the Invite dialog, from the list or the workspace page) */
  IK.wsToast.invited = function (email) {
    D.toast.success(h(IK.Fragment, null, 'Invitation sent to ', h('span', { className: 'font-medium' }, email)), { description: 'They get an email with a link to join' });
  };
  /* IK.wsInviteCheck(w) — the Invite dialog's check: an address already a member or already invited */
  IK.wsInviteCheck = function (w) {
    return function (e) {
      if (w.members.some(function (m) { return m.email === e; })) return 'member';
      if (w.invites.some(function (i) { return i.email === e; })) return 'invited';
      return null;
    };
  };
  /* IK.wsConnItem(ws, w, c, o) — a workspace's connection as Connection details shows it, from the list or its page:
     o.owner (the person's own workspace), o.free (their plan), o.blocked (the workspace's) */
  IK.wsConnItem = function (ws, w, c, o) {
    if (!c) return null;
    var own = !!o.owner, where = IK.wsWhereShared(ws.list, c.id);
    return { id: c.id, name: c.name, label: c.label, desc: c.desc, metrics: IK.connMetricN(c, own),
             lastSync: c.lastSync, status: c.status, error: c.error, busy: c.busy, willFail: c.willFail,
             locked: !own && !!o.free, muted: !own && !!o.blocked, by: w.owner.name, wsName: w.name, wsNames: [w.name],
             also: own ? where.filter(function (x) { return x.id !== w.id; }).map(function (x) { return x.name; }) : null, links: IK.wsLinks(where) };
  };
  /* IK.wsTestOutcome(c) — a connection's test, as Data Sources runs it: one that will fail (willFail) fails, with its reason */
  IK.wsTestOutcome = function (c) {
    var ok = !c.willFail;
    return { busy: false, status: ok ? 'active' : 'error', lastSync: Date.now(),
             error: !ok && !c.error ? 'Connection test failed — check credentials and try again' : c.error };
  };
  /* IK.useWsRemoveConfirm() — Remove from Workspace asks first, the same wherever it is done, a row's ⋮ or a panel's ×
     (user, 2026-10-22): what members lose and what stays the person's, then IK.wsToast.removed.
       var rm = IK.useWsRemoveConfirm();  rm.ask({ kind, name, count, metrics, wsName, run });  …  rm.dialog */
  IK.useWsRemoveConfirm = function () {
    var s = R.useState(null), q = s[0], set = s[1];
    var x = q || {}, them = severalOf(x);
    return { ask: set, dialog: h(D.ConfirmationDialog, {
      open: !!q, variant: 'destructive', cancelLabel: 'Cancel', confirmLabel: 'Remove from Workspace',
      title: q ? 'Remove ' + (them ? x.count + (x.kind === 'connection' ? ' connections' : ' files') : x.name) + ' from ' + x.wsName + '?' : '',
      description: !q ? '' : x.kind === 'metric'
        ? 'Members lose this metric in their chats. The dataset it reads stays shared, and the metric stays yours.'
        : x.kind === 'dataset'
        ? 'Members lose this dataset' + (x.metrics ? ' and ' + metricsN(x.metrics) : '') + ' in their chats. The dataset stays yours — nothing is deleted.'
        : x.kind === 'connection'
        /* what goes with it, said in full: a connection carries its tables and the metrics on them, and a person
           deciding needs to see that (user, 2026-12-17: «бракує інформації про те, що втратить і доступ до
           датасетів і метрик») */
        ? 'Members lose ' + (them ? 'them' : 'this connection') + ' in their chats, with ' + (them ? 'their ' : 'its ')
          + withIt(x) + '. ' + (them ? 'The connections stay' : 'The connection stays') + ' yours — nothing is deleted.'
        : 'Members of ' + x.wsName + ' lose access to ' + (them ? 'them' : 'it') + '. ' + (them ? 'The files stay' : 'The file stays') + ' in your Files.',
      onOpenChange: function (o) { if (!o) set(null); },
      onConfirm: function () { set(null); x.run(); IK.wsToast.removed(x); } }) };
  };
  /* Create metric outside Metrics (Data Sources, a workspace) checks what Metrics checks: a name or an alias the person's
     library already has (IK.wsMetricDuplicates(ws)), and an alias that is shared with them already (IK.wsSharedAlias(ws)) */
  function normName(v) { return String(v || '').trim().toLowerCase().replace(/^@/, ''); }
  IK.wsMetricDuplicates = function (ws) {
    return function (name, alias) {
      var nm = normName(name), al = normName(alias), hit = { name: null, alias: null };
      var mine = IK.wsMyMetricRows().filter(function (r) { return r.kind === 'metric'; });
      ((ws && ws.owned) || []).forEach(function (w) { w.connections.forEach(function (c) { (c.made || []).forEach(function (m) { mine.push(m); }); }); });
      mine.forEach(function (r) { if (nm && normName(r.name) === nm) hit.name = r.name; if (al && normName(r.alias) === al) hit.alias = r.alias; });
      return hit;
    };
  };
  IK.wsSharedAlias = function (ws) {
    return function (a) {
      var n = normName(a); if (!n || !ws) return null;
      var hit = IK.wsSharedItems(ws.list, 'metrics').filter(function (m) { return normName(m.alias) === n; })[0];
      return hit ? { alias: '@' + n, long: '@' + n + '__' + hit.conn.id, ws: hit.ws.name } : null;
    };
  };

  IK.useWsPanelActions = function (ws, o) {
    var free = !!(o && o.free);
    var rm = IK.useWsRemoveConfirm();
    function count(c) { return Array.isArray(c.metrics) ? c.metrics.length : (c.metrics || 0); }
    var es = R.useState(null), editC = es[0], setEditC = es[1];
    var ds = R.useState(null), discC = ds[0], setDiscC = ds[1];
    var ss = R.useState(null), shareC = ss[0], setShareC = ss[1];
    var fs = R.useState(null), shareF = fs[0], setShareF = fs[1];
    var xs = R.useState(null), delF = xs[0], setDelF = xs[1];
    var ms = R.useState(null), mxFor = ms[0], setMxFor = ms[1];
    var closeRef = R.useRef(null);
    /* a file as the store keeps it (a list shows it reformatted) */
    function stored(f) { var k = null; ws.list.some(function (w) { return w.files.some(function (x) { if (x.id === f.id) k = x; return !!k; }); }); return k || f; }
    function where(pred) { return ws.list.filter(function (w) { return w.role === 'owner' && pred(w); }); }
    function connIn(cid) { return where(function (w) { return w.connections.some(function (x) { return x.id === cid; }); }); }
    function fileIn(fid) { return where(function (w) { return w.files.some(function (x) { return x.id === fid; }); }); }
    function names(ids) { return IK.wsJoin(ids.map(function (id) { var w = ws.find(id); return w ? w.name : ''; })); }
    function bold(t) { return h('strong', null, t); }
    return {
      /* Connection details' options for one's own connection, as Data Sources gives them */
      connection: function (c, close) {
        var inWs = connIn(c.id);
        return { item: Object.assign({}, c, { sharedWith: inWs.map(function (w) { return w.name; }), links: IK.wsLinks(inWs) }), opts: {
          free: free, wsLocked: free, metricsHref: IK.connMetricsHref,
          onEdit: function () { setEditC(c); },
          /* the test and the failed check's Details as on Data Sources: one that will fail fails */
          onTest: function () {
            ws.updateConnection(c.id, { busy: true });
            setTimeout(function () {
              var next = IK.wsTestOutcome(c);
              ws.updateConnection(c.id, next);
              IK.wsToast.checked(Object.assign({}, c, next), next.status === 'active');
            }, 1500);
          },
          onDetails: function () { IK.wsToast.checkFailed(c); },
          onDisconnect: function () { closeRef.current = close; setDiscC(c); },
          /* Create metric in place, as on Data Sources */
          /* Add Metric: the Metrics library on this source, as from Data Sources — the old MxMetricDialog is gone */
          onAddMetric: function (x, how) { location.href = IK.wsHref('approved/metrics-landing.html', how === 'custom' ? { mxnew: 1, mxsource: c.name, w: null, tab: null } : { mxsource: c.name, w: null, tab: null }); },
          /* the count, whatever form the store keeps its metrics in (a list on a workspace) */
          onAddToWorkspace: function () { setShareC(Object.assign({}, c, { metrics: Array.isArray(c.metrics) ? c.metrics.length : c.metrics })); },
          /* out of a workspace from its Workspaces list (×): asks first, as the row's ⋮ does */
          onRemoveFromWorkspace: function (it) {
            rm.ask({ kind: 'connection', name: c.label, metrics: count(c), wsName: it.name, run: function () { ws.removeConnection(it.id, c.id); } });
          } } };
      },
      /* File details' options for one's own file, as Files gives them */
      file: function (f, close) {
        var inWs = fileIn(f.id);
        return { item: Object.assign({}, f, { sharedWith: inWs.map(function (w) { return w.name; }), links: IK.wsLinks(inWs) }), opts: {
          onDownload: function () { D.toast('Download started'); },
          /* a new chat with the file in it, as Files' Add to Chat */
          onAddToChat: function () { location.assign(IK.wsHref('approved/chat-landing.html', { attach: f.name, w: null, tab: null })); },
          onDelete: function () { closeRef.current = close; setDelF([f]); },
          onShare: function () { setShareF([stored(f)]); }, shareLocked: free,
          onRemoveFromWorkspace: function (it) {
            rm.ask({ kind: 'file', name: f.name, wsName: it.name, run: function () { ws.unshareFile(it.id, f.id); } });
          } } };
      },
      shareFiles: function (list) { setShareF(list.map(stored)); },
      deleteFiles: function (list, close) { closeRef.current = close || null; setDelF(list); },
      /* Create Metric: the Metrics page's own editor (?mxnew), as its title action opens it */
      createMetric: function (c) { location.href = IK.wsHref('approved/metrics-landing.html', { mxnew: 1, mxsource: c ? c.name : null, w: null, tab: null }); },
      /* a row's ⋮ Remove from Workspace on the workspace page: the same confirm as the panel's × */
      askRemove: rm.ask,
      dialogs: h(IK.Fragment, null,
        rm.dialog,
        /* a connection's Add Metric: "Create metric for <it>", nothing to pick; the Metrics tab's Create Metric: no Link to
           (a workspace shares connections, never a data source) — the Connection picker alone, that workspace's
           connections; none yet, and it says so (user, 2026-11-09) */
        h(IK.MxMetricDialog, {
          open: !!mxFor, mode: 'create', connectionOnly: true,
          target: mxFor && mxFor.c ? { kind: 'connection', name: mxFor.c.label } : null,
          options: (mxFor && mxFor.w ? mxFor.w.connections : IK.WS_CONNECTIONS).map(function (x) { return { id: x.label, label: x.label + ' (' + x.name + ')' }; }),
          findDuplicates: IK.wsMetricDuplicates(ws), sharedAlias: IK.wsSharedAlias(ws),
          onOpenChange: function (v) { if (!v) setMxFor(null); },
          onSave: function (v) {
            var k = (mxFor && mxFor.w ? mxFor.w.connections : IK.WS_CONNECTIONS).filter(function (x) { return x.label === v.connector; })[0] || (mxFor && mxFor.c);
            setMxFor(null);
            if (k) ws.addMetric(k.id, { name: v.name, alias: v.alias, desc: v.def });
            var see = o && o.seeMetrics ? o.seeMetrics() : null;
            IK.wsToast.metricCreated(v.name, k ? k.label : 'Metrics', see ? { onClick: see } : null);
          }
        }),
        h(IK.DsEditConnectionDialog, {
          open: !!editC, label: editC && editC.label, desc: editC && (editC.desc || ''),
          onOpenChange: function (v) { if (!v) setEditC(null); },
          onSave: function (v) { var c = editC; setEditC(null); ws.updateConnection(c.id, { label: v.label, desc: v.desc }); }
        }),
        h(IK.DsDisconnectDialog, {
          open: !!discC, label: discC && discC.label,
          sharedIn: discC ? connIn(discC.id).map(function (w) { return w.name; }) : [],
          onOpenChange: function (v) { if (!v) setDiscC(null); },
          onConfirm: function () {
            var c = discC; setDiscC(null); ws.disconnect(c.id); if (closeRef.current) closeRef.current();
            IK.wsToast.disconnected(c.label, count(c));
          }
        }),
        h(IK.WsAddToWorkspacesDialog, {
          open: !!shareC, onOpenChange: function (v) { if (!v) setShareC(null); }, connection: shareC, workspaces: ws.owned, createLocked: free,
          taken: function (n) { return IK.wsNameTaken(ws.list, n); }, onCreate: function (n, d) { return ws.create(n, d); },
          onAdd: function (ids) {
            var c = shareC; ids.forEach(function (id) { ws.addConnections(id, [c]); }); setShareC(null);
            IK.wsToast.added(ws, ids, { kind: 'connection', name: c.label, metrics: count(c) });
          }
        }),
        h(IK.WsShareFileDialog, {
          open: !!shareF, onOpenChange: function (v) { if (!v) setShareF(null); }, files: shareF || [], workspaces: ws.owned, createLocked: free,
          taken: function (n) { return IK.wsNameTaken(ws.list, n); }, onCreate: function (n, d) { return ws.create(n, d); },
          onShare: function (ids) {
            var list = shareF; setShareF(null);
            ids.forEach(function (id) { var w = ws.find(id); list.forEach(function (f) { if (!w || !w.files.some(function (x) { return x.id === f.id; })) ws.shareFile(id, f); }); });
            IK.wsToast.added(ws, ids, { kind: 'file', name: list[0].name, count: list.length });
          }
        }),
        h(IK.DsDeleteFilesDialog, {
          open: !!delF, count: delF ? delF.length : 1, onOpenChange: function (v) { if (!v) setDelF(null); },
          onConfirm: function () {
            var list = delF; setDelF(null); list.forEach(function (f) { ws.deleteFile(f.id); }); if (closeRef.current) closeRef.current();
            IK.wsToast.deleted(list.map(function (f) { return f.name; }));
          }
        }))
    };
  };

  IK.wsInvitation = function (o) {
    var olena = person('olena', 'olena.petrenko@northwind.io'), me = person('me', 'kateryna.k@northwind.io');
    var inv = { id: 'guild', name: nm('guild'), role: 'member', owner: olena, status: 'active', members: [olena, me], invites: [],
                connections: [], files: [] };
    return wsView([inv], Object.assign({ plan: IK.getPlan() }, o || {}))[0];
  };

  /* ── hrefs ─────────────────────────────────────────────────────────────────────────────────── */
  /* 'version' travels too: a link out of a redesigned page landed on the approved one, so half the links led
     somewhere else than they said (user, 2026-12-17: «обов'язково перевір, щоб всі лінки працювали») */
  var KEEP = ['ws', 'wothers', 'names', 'shared', 'trial', 'wdata', 'wshare', 'wowner', 'list', 'fav', 'version'];
  IK.wsHref = function (rel, p) {
    var u = new URL(IK.pageHref(rel)), q = new URLSearchParams(location.search);
    KEEP.forEach(function (k) { if (q.get(k) && !u.searchParams.has(k)) u.searchParams.set(k, q.get(k)); });
    Object.keys(p || {}).forEach(function (k) { if (p[k] == null) u.searchParams.delete(k); else u.searchParams.set(k, p[k]); });
    return u.href;
  };
  IK.wsHrefFor = function (w) { return IK.wsHref('approved/workspaces.html', { w: w.id }); };
  /* "12 metrics" as a way in (user, 2026-10-20: "має бути лінками з предвибраним фільтром"): Metrics with its
     Provider filter on this connection — one's own (by id or the name the person gave it) or a shared one */
  /* IK.wsGoLink(ws, ids) — the toast's way to what was just added to: "Open Support" for one workspace, "Open
     Workspaces" (the list) for several (user, 2026-10-20: "бракує можливості перейти на воркспейс") */
  IK.wsGoLink = function (ws, ids) {
    var list = (ids || []).map(function (id) { return ws.find(id); }).filter(Boolean);
    if (!list.length) return null;
    var one = list.length === 1;
    return h(D.LinkButton, { href: one ? IK.wsHrefFor(list[0]) : IK.wsHref('approved/workspaces.html', { w: null, tab: null }) },
      one ? 'Open ' + list[0].name : 'Open Workspaces');
  };
  IK.wsMetricsHref = function (c) {
    if (!c) return null;
    if (IK.inWorkspace && IK.inWorkspace()) return IK.mxMetricsHref(c.label || c.name);
    var mine = (IK.WS_CONNECTIONS || []).filter(function (x) { return x.id === c.id || x.label === (c.label || c.name); })[0];
    var key = c.cid ? 'ws-' + c.cid : mine ? 'own-' + mine.id : c.id ? 'ws-' + c.id : null;
    /* the approved page's Provider filter (provider) and the redesign's search (mxfind, IK.mxMetricsHref) — one link */
    return key ? IK.wsHref('approved/metrics-landing.html', { state: 'filled', provider: 'c:' + key, mxfind: c.label || c.name, w: null, tab: null }) : null;
  };
  /* { name: href } for the panel's workspace links */
  IK.wsLinks = function (ws) { var o = {}; ws.forEach(function (w) { o[w.name] = IK.wsHrefFor(w); }); return o; };
  /* the lists' search and "No matches found" are DevartUI's own: D.SearchInput and D.StatusView (user, 2026-10-22:
     "треба по максимуму з деварт юа") */


  /* ── WsNames ── workspace names wherever they are mentioned, each a link to its page (user,
     2026-10-19: "воркспейси з місць згадок мають вести на воркспейс"); one line, "A · B · C" — every one its own link,
     truncated with the whole list in a tooltip; a click on a link never reaches the row under it.
     h(IK.WsNames, { names: ['Marketing', 'Brand'], links: { Marketing: href }, by, className })
     by — who shared it, before the workspaces: "Olena Petrenko · Marketing · Brand"               */
  /* IK.SharedBadge — the "Shared" mark of the Tag mode (user 2026-10-19; unused by the pages since Tag was removed,
     2026-10-20 — the Owner glyph, IK.WsOwnerMark, took its place):
     a connection's tag, a file's Type, a metric's type (beside Built-in / Custom). DevartUI Badge sm,
     neutral, with the people glyph so it never reads as Uploaded or Built-in (both neutral too).
     { by } → its tooltip says who shared it: "Shared by Olena Petrenko" (user, 2026-10-19: who shared it
     lives in the tag's tooltip, not in a column; the workspace is NOT repeated there — the Workspaces column,
     or a metric group's caption, already names it). { ws } is used only when there is no { by }. */
  IK.SharedBadge = function SharedBadge(p) {
    p = p || {};
    var badge = h(D.Badge, { variant: 'secondary', size: 'sm', leftSlot: h(IK.Icon, { name: 'ws-users', size: 12 }) }, 'Shared');
    /* who and where, on two lines — as the owner mark's tooltip (user, 2026-10-20) */
    var ws = (Array.isArray(p.ws) ? p.ws : p.ws ? String(p.ws).split(/ · | and |, /) : []).filter(Boolean);
    return h(IK.Tip, { tip: IK.wsSharedTip(p), wrap: true },
      h('span', { tabIndex: 0, className: IK.cx('inline-flex shrink-0 rounded-full', D.focusRing, p.className) }, badge));
  };

  /* an unavailable shared item reads like any other — its text is not greyed (user, 2026-10-19: "не фарбувати все
     і не робити сторінку неживою") — and says why in a tooltip: the sharer's plan lapsed (muted), or the person's
     own plan doesn't include shared items (locked, { locked: true, noun: 'connections' }) */
  /* both at once — the owner's plan lapsed AND the person's own plan has no shared items (Free): both are said, and that
     they need to upgrade too, or a renewal alone would not bring it back (user, 2026-10-21: "якщо накладається і
     відсутність плану і плану в користувача треба текстом прописати що користувачу потрібно і свій план оновити") */
  function alsoMine(p) { return !p.locked && (p.free != null ? !!p.free : IK.getPlan() === 'free'); }
  /* the person's own half, said whole: why and which plan (user, 2026-10-21: 'занадто скорочено не ясно що чому і на який план') */
  /* short and said as a person would (user, 2026-10-22: 'задовгий текст і не людиночитний') */
  function ownPlan() { return 'You’re on Free, so you’ll also need Starter'; }
  IK.wsUnavailableTip = function (p) {
    p = p || {};
    if (p.locked) return 'Your plan doesn’t include shared ' + (p.noun || 'items');
    var lapsed = (p.by || 'Its owner') + '’s plan no longer includes Workspaces, so you can’t use this data in chats';
    return alsoMine(p) ? lapsed + '. ' + ownPlan(p) : lapsed;
  };
  /* IK.WsUnavailableMark({ by, locked, noun }) — the one sign of a shared row that can't be used, the same on
     Connections, Files and Metrics (user, 2026-10-19: "чому тільки на метриках а не на всіх"): a warning glyph
     right after the name, always shown, as the Workspaces list marks a Blocked workspace ("консистентність"),
     the reason in its tooltip; the row itself reads and opens as usual */
  /* the row mark's popover is IK.StatusMark (its own kit component since 2026-10-22) */
  /* a shared item that can't be used: its row mark, the Problem saying why */
  /* IK.wsMarks — how every row's mark reads, set by the page: { popover, renewal(by) }. popover (every page sets it):
     the rows' marks open the panels' Problem popover with the way back (user, 2026-10-21: "якщо нова панель, то
     має бути і новий ворнінг-поповер на іконку ворнінга"); renewal(by) finds the renewal for that owner's workspaces */
  IK.wsMarks = { popover: false, renewal: null };
  IK.WsUnavailableMark = function WsUnavailableMark(p) {
    /* the person's own plan includes none of them (Free): every shared one is the same, the page's plan alert says it —
       no mark on each (user, 2026-10-21: "в цьому кейсі коли фрі взагалі зайва позначка"); a mark is for the one that
       differs — its owner's plan lapsed */
    if (p.locked) return null;
    var opt = IK.wsMarks || {};
    if (!p.withAction && opt.popover) p = Object.assign({ withAction: true, renewal: !p.locked && opt.renewal ? opt.renewal(p.by) : undefined }, p);
    /* on a row: the warning glyph with a plain tooltip saying why — the Problem popover was too big for a row (user,
       2026-10-20: "на макетах верни тут тултіп поки що") */
    if (!p.withAction) return h(IK.Tip, { tip: IK.wsUnavailableTip(p), wrap: true },
      h('span', { tabIndex: 0, role: 'img', 'aria-label': IK.wsUnavailableTip(p), className: IK.cx('inline-flex flex-none rounded-sm align-middle', IK.statusTone.warning.ink, D.focusRing) },
        h(IK.Icon, { name: 'warning', size: 14 })));
    /* withAction — a details panel's name: the Problem popover with the way back under it */
    return h(IK.StatusMark, { name: p.name, description: p.description, descLabel: p.descLabel, problems: [{ kind: 'warning', text: IK.wsUnavailableReason(p) }],
      action: p.withAction ? IK.wsUnavailableAction(Object.assign({ size: 'sm' }, p)) : null });
  };
  /* IK.InfoHint({ text }) — the info glyph (14px, secondary) whose tooltip says the why of the line it sits on */
  IK.InfoHint = function InfoHint(p) {
    return h(IK.Tip, { tip: p.text, wrap: true },
      h('span', { tabIndex: 0, role: 'img', 'aria-label': p.text, className: IK.cx('inline-flex shrink-0 rounded-sm text-ink-secondary', D.focusRing) },
        h(IK.Icon, { name: 'info', size: 14 })));
  };
  /* IK.WsWorkspaceList({ names, links, items }) — the workspaces an item is in, each as a row (user, 2026-10-20:
     "куди пропала інформація про власника воркспейсу" · "воркспейс можна цікавіше обіграти"): its mark (the
     layers glyph in an outlined square — a workspace is not a person, so not a round avatar), its name as
     a link to it, and under it whose it is and how many are in it ("Olena Petrenko · 3 members", "You · 3
     members"). items: [{ name, href, owner, members }] — or names, looked up in the current world */
  /* one block per workspace — the shape the approved panel has; wsGroup heads a kind of them */
  function wsBlocks(items, p) {
    return h('ul', { className: 'm-0 flex list-none flex-col gap-2 p-0' }, items.map(function (it) {
        var meta = [it.owner, it.members != null ? it.members + (it.members === 1 ? ' member' : ' members') : null].filter(Boolean).join(' \u00b7 ');
        function go() { if (it.href) location.assign(it.href); }
        return h('li', { key: it.name, className: 'flex min-w-0' },
          h(D.Card, { variant: 'row', role: it.href ? 'link' : undefined, tabIndex: it.href ? 0 : undefined, 'aria-label': it.href ? 'Open ' + it.name : undefined,
            className: 'w-full min-w-0', onClick: it.href ? go : undefined,
            onKeyDown: it.href ? function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } } : undefined },
            h('span', { className: 'flex size-8 shrink-0 items-center justify-center rounded-md border border-stroke text-ink-secondary', 'aria-hidden': 'true' },
              h(IK.Icon, { name: 'ws-layers', size: 16 })),
            h('span', { className: 'flex min-w-0 flex-1 flex-col' },
              h(D.TruncatedTitleTooltip, { title: it.name, getTruncationTarget: function (t) { return t; } },
                h(IK.ItemTitle, null, it.name)),
              meta ? h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' }, meta) : null),
            /* onRemove (one's own item): Remove from Workspace on hover, as a row's ⋮ reveals — at rest on a phone or a
               touch screen; it never opens the workspace (user, 2026-10-21: "в воркспейсах дати опцію видалення на ховер") */
            /* the action's own name, as the ⋮ and the confirm say it (user, 2026-10-23: 'назва мала бути дженерал'); which workspace stays in the aria-label */
            p.onRemove ? h(IK.RowRemove, { size: 'xs', label: 'Remove from ' + it.name,
              onClick: function () { p.onRemove(it); } }) : null));
    }));
  }
  IK.WsWorkspaceList = function WsWorkspaceList(p) {
    var world = IK._wsList || [], L = p.links || {};
    var items = p.items || (p.names || []).map(function (n) {
      var w = world.filter(function (x) { return x.name === n; })[0];
      return { id: w ? w.id : null, name: n, href: L[n] || (w ? IK.wsHrefFor(w) : null), owner: w ? (w.role === 'owner' ? 'You' : w.owner.name) : p.by, members: w ? w.members.length : null };
    });
    /* blocks — each workspace a DevartUI Card "row" across the full width: the whole block opens it (its own rest
       border, hover, focus, press), the name in plain ink, no arrow — the block itself is the way in (user, 2026-10-21) (the details-panels concept —
       user, 2026-10-20: "попробуй на сторінці з панелями — не лінками, а блочками") */
    /* one list, never split into "yours" and "shared": these are the workspaces this one item is in, and an
     item cannot be in one's own and in other people's at the same time (user, 2026-12-17: «як взагалі якийсь
     коннекшн може одночасно бути в твоїх коннекшенах і в поширених? це неможливо апріорі») — whose each
     workspace is stands on its own row */
    if (p.blocks) return wsBlocks(items, p);

    /* no plaque — the mark, the name as the link (DevartUI LinkButton, at the text's 14px), its owner and members
       under it (user, 2026-10-20: "плашки забери фон — верни свою ідею з лінком") */
    return h('ul', { className: 'm-0 flex list-none flex-col gap-3 p-0' }, items.map(function (it) {
      var meta = [it.owner, it.members != null ? it.members + (it.members === 1 ? ' member' : ' members') : null].filter(Boolean).join(' \u00b7 ');
      var body = [
        /* an outlined square, no fill (user, 2026-10-20: "забери все ж заливку") */
        h('span', { key: 'm', className: 'flex size-8 shrink-0 items-center justify-center rounded-md border border-stroke text-ink-secondary', 'aria-hidden': 'true' },
          h(IK.Icon, { name: 'ws-layers', size: 16 })),
        h('span', { key: 't', className: 'flex min-w-0 flex-1 flex-col items-start text-sm' },
          h(D.TruncatedTitleTooltip, { title: it.name, getTruncationTarget: function (t) { return t; } },
            it.href ? h(D.LinkButton, { href: it.href, variant: 'secondary', className: 'min-w-0 max-w-full truncate font-medium' }, it.name)
              : h('span', { className: 'min-w-0 max-w-full truncate font-medium text-ink-primary' }, it.name)),
          meta ? h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 max-w-full truncate' }, meta) : null)];
      return h('li', { key: it.name, className: 'flex min-w-0 items-center gap-3' }, body);
    }));
  };


  /* IK.wsRenewal(ws, ids) — asking the Owners of these (Blocked) workspaces to renew: who, whether they were
     asked already, and the ask itself (a toast says the email went) */
  IK.wsRenewal = function (ws, ids) {
    var list = (ids || []).map(function (id) { return ws.find(id); }).filter(function (w) { return w && w.status === 'blocked'; });
    var owners = []; list.forEach(function (w) { if (owners.indexOf(w.owner.name) < 0) owners.push(w.owner.name); });
    return {
      blocked: list.length > 0, owners: owners, requested: list.length > 0 && list.every(function (w) { return w.requested; }),
      request: function () {
        list.forEach(function (w) { if (!w.requested) ws.requestRenewal(w.id); });
        D.toast.success(h(IK.Fragment, null, owners.length > 1 ? 'Emails sent to ' : 'Email sent to ', h('span', { className: 'font-medium text-ink-primary' }, IK.wsJoin(owners))),
          { description: owners.length > 1 ? 'You’ll get access back as each plan is renewed' : 'You’ll get access back once the plan is renewed' });
      }
    };
  };

  /* what brings an unavailable shared item back: Ask <owner> to Renew (Request Sent once asked) when its owner's plan
     lapsed, Upgrade to Starter when one's own plan has no shared items — the Note's button and the mark's popover */
  /* the way back follows the reason the tip gives (user, 2026-10-21: "якщо твій план не включає, то чому просити Олену
     про ренью — треба апгрейднути план"): one's own plan without the module → Upgrade; the owner's plan lapsed → ask them */
  /* IK.wsUnavailableReason(p) — the reason alone, where IK.wsUnavailableAction follows it and says the person's own
     half itself (a popover, a panel's note, the file preview) */
  IK.wsUnavailableReason = function (p) {
    p = p || {};
    if (p.locked) return 'Your plan doesn’t include shared ' + (p.noun || 'items');
    return 'The owner’s plan no longer includes Workspaces, so you can’t use this data in chats';
  };
  /* both at once: Ask Owner to Renew is the action; one's own plan a quieter line under it, its link the way — a
     second button read odd (user, 2026-10-21: "виглядає дивно - потрібно було б просто дати це інфо меседжем менш
     контрастним") */
  IK.wsUnavailableAction = function (p) {
    var r = p.renewal || {}, lapsed = !p.locked;
    var owner = (r.owners && r.owners[0]) || p.by || 'Its owner';
    var up = h(IK.Locked, { key: 'up', feature: p.feature || 'connections', clickOnly: true, marker: 'none', locked: true },
      h(D.Button, { variant: 'secondary', size: p.size || 'sm', type: 'button' }, 'Upgrade to Starter'));
    if (!lapsed) return up;
    var ask = r.requested
      ? h(D.Button, { key: 'ask', variant: 'secondary', size: p.size || 'sm', type: 'button', disabled: true, leftSlot: h(IK.Icon, { name: 'check' }) }, 'Request Sent')
      : r.request ? h(D.Button, { key: 'ask', variant: 'secondary', size: p.size || 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'ws-send' }), onClick: r.request },
          askLabel(r.owners && r.owners.length ? r.owners : [owner])) : null;
    if (!alsoMine(p)) return ask;
    /* information, not a way: upgrading alone brings nothing back while the owner's plan is lapsed — short, no link
       (user, 2026-10-21: "треба коротше - це інформативне") */
    return h('div', { className: 'flex flex-col items-start gap-2' }, ask,
      h(D.Typography, { element: 'p', textStyle: 'body12', textColor: 'secondary', className: 'm-0 text-pretty' }, ownPlan(p)));
  };


  /* Shared: Owner (the third way, user 2026-10-19: "варіант з кращим юх") — whose an item is, shown the same on
     Connections, Files and Metrics: a people glyph right after the name of what was shared (one's own carries
     none), and one Owner filter on every page instead of a Shared tag or type.
     IK.WsOwnerMark({ by, ws }) — the ws-users glyph, 14px, secondary ink; its tooltip says who and where, on two
     lines: "Shared by Olena Petrenko" / "In Marketing · Brand" (user, 2026-10-20: who and in which workspace) */
  /* IK.WsLine({ name, href?, className? }) — one workspace on its own line: the workspace glyph centred on the name's
     FIRST line (a 1lh box), the whole name (wraps, never cut); with href the line is a link that opens it, a chevron
     after. The shared mark's tooltip and the chat's token card list workspaces with it (user, 2026-10-28) */
  IK.WsLine = function WsLine(p) {
    function glyph(name) { return h('span', { className: 'ik-ws-line-glyph', 'aria-hidden': 'true' }, h(IK.Icon, { name: name, size: 14 })); }
    var onLight = p.tone === 'ink';   /* in a popover, not in the inverse tooltip */
    return h(p.href ? 'a' : 'span', { href: p.href, className: IK.cx('ik-ws-line', onLight && 'ik-ws-line-ink', p.className), 'aria-label': p.href ? 'Open ' + p.name : undefined },
      glyph('ws-layers'), h('span', { className: 'min-w-0 flex-1' }, p.name), p.href ? glyph('chevron-right') : null);
  };
  /* ── What part of a connection a workspace has ─────────────────────────────────────────────────
     dsPick[<connection label>]:
       undefined      every table, those made later included
       { not: [ids] } every table but these — a table taken out of a connection shared whole is an
                      exception, so later ones still go (user, 2026-12-16: «усі, крім цієї»)
       [ids]          exactly these — the connection joined because a table or a metric was shared  */
  IK.wsPick = function (w, conn) {
    var v = ((w && w.dsPick) || {})[conn];
    if (v === undefined || v === null) return { all: true, not: [], ids: null };
    if (Array.isArray(v)) return { all: false, not: [], ids: v.slice() };
    return { all: true, not: (v.not || []).slice(), ids: null };
  };
  /* which of the connection's tables the workspace actually sees now (a deleted one is simply gone) */
  IK.wsPickIds = function (w, conn, all) {
    var k = IK.wsPick(w, conn), list = all || [];
    return k.all ? list.filter(function (x) { return k.not.indexOf(x) < 0; })
      : k.ids.filter(function (x) { return list.indexOf(x) !== -1; });
  };
  IK.wsNamesOfDataset = function (list, d) {
    if (!d) return [];
    return (list || []).filter(function (w) {
      if (!(w.connections || []).some(function (c) { return (c.label || c.name) === d.connection; })) return false;
      var pool = d.shared && IK.dsSharedPool ? IK.dsSharedPool() : (IK.sharedRead ? IK.sharedRead('datasets', IK.dsSeedDatasets) : []);
      var every = pool.filter(function (x) { return x.connection === d.connection; }).map(function (x) { return x.id; });
      return IK.wsPickIds(w, d.connection, every).indexOf(d.id) >= 0;
    }).map(function (w) { return w.name; });
  };

  /* a metric someone shared, by name: what the workspaces the person is a member of carry — its alias
     and description live there, not in the person's own store (user, 2026-12-17: «куди ділася еліас») */
  IK.wsSharedMetric = function (name) {
    var list = IK._wsList || [];
    var found = null;
    list.forEach(function (w) {
      (w.connections || []).forEach(function (c) {
        (Array.isArray(c.metrics) ? c.metrics : []).forEach(function (m) { if (!found && m && m.name === name) found = m; });
      });
    });
    return found;
  };
  /* every table a workspace holds — what it is made of now that a connection is never shared
     (user, 2026-12-17). The Owner's own tables, a Member's the ones shared with him. */
  IK.wsDatasets = function (w) {
    if (!w) return [];
    var pool = w.role === 'member' && IK.dsSharedPool ? IK.dsSharedPool()
      : (IK.sharedRead && IK.dsSeedDatasets ? IK.sharedRead('datasets', IK.dsSeedDatasets) : []);
    var out = [];
    (w.connections || []).forEach(function (c) {
      var key = c.label || c.name;
      var all = pool.filter(function (d) { return d.connection === key; });
      var ids = IK.wsPickIds(w, key, all.map(function (d) { return d.id; }));
      out = out.concat(all.filter(function (d) { return ids.indexOf(d.id) !== -1; }));
    });
    return out;
  };
  /* the words on the row. The Owner is told how much of it he gave; a Member only what he has —
     how many tables the Owner keeps back is not his business (user, 2026-12-16) */
  IK.wsPickText = function (w, conn, all, o) {
    var k = IK.wsPick(w, conn), ids = IK.wsPickIds(w, conn, all), n = ids.length, tot = (all || []).length;
    if (o && o.member) return n === 1 ? '1 dataset' : n + ' datasets';
    if (!n) return 'Nothing shared yet';          /* every table excepted: a new one brings it back */
    if (k.all && !k.not.length) return 'All datasets';
    if (k.all) return k.not.length === 1 ? 'All but ' + k.not[0] : 'All but ' + k.not.length + ' of ' + tot;
    return n + ' of ' + tot + ' datasets';
  };
  /* all of it, part of it, or none — the one word a list's own column says (user, 2026-12-17: «Всі чи не всі
     датасети розмісти … в окремій колонці. Типу all чи partial») */
  IK.wsPickScope = function (w, conn, all) {
    var k = IK.wsPick(w, conn), n = IK.wsPickIds(w, conn, all).length;
    return !n ? 'none' : k.all && !k.not.length ? 'all' : 'partial';
  };
  /* beside the connection's name, as quiet as the shared mark next to it: the word "connection"
     promises the whole account, so wherever a shared one shows, this says how much of it is there.
     short: the table column — "All" / "Partial", the whole sentence in Partial's tooltip */
  IK.WsPickMark = function WsPickMark(p) {
    var text = p.text || IK.wsPickText(p.ws, p.conn, p.datasets, p);
    var k = p.ws ? IK.wsPick(p.ws, p.conn) : { all: true, not: [] };
    if (p.short) {
      var sc = IK.wsPickScope(p.ws, p.conn, p.datasets);
      if (sc === 'none') return h('span', { className: 'text-ink-inactive' }, '\u2014');
      var word = h('span', { className: 'text-ink-secondary' }, sc === 'all' ? 'All' : 'Partial');
      if (sc === 'all') return word;
      var full = k.not.length === 1 ? 'Every table but ' + k.not[0]
        : k.not.length > 1 ? 'Every table but ' + k.not.slice(0, -1).join(', ') + ' and ' + k.not[k.not.length - 1] : text;
      return h(IK.Tip, { tip: full }, h('span', { tabIndex: 0, className: IK.cx('inline-flex rounded-sm', D.focusRing) }, word));
    }
    /* the exceptions by name, where there are too many to spell on the row */
    var tip = !p.member && k.all && k.not.length > 1
      ? 'Every table but ' + k.not.slice(0, -1).join(', ') + ' and ' + k.not[k.not.length - 1] : null;
    /* the row's own quiet voice — the same body12 secondary as "N columns" under a dataset's rows */
    var mark = h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 shrink-0 truncate' }, text);
    return tip ? h(IK.Tip, { tip: tip }, h('span', { tabIndex: 0, className: IK.cx('inline-flex min-w-0 rounded-sm', D.focusRing) }, mark)) : mark;
  };

  /* IK.WsSharedMark({ by, ws, pick, mine, muted, name, noun, renewal }) — ONE mark for a shared thing, not two
     beside each other (user, 2026-12-17: «розглянь перспективу об'єднання іконки шейру і іконки ворнінгу. Тому
     що якщо доступно, значить іконка шейру. Якщо недоступно, значить іконка ворнінгу»): the people glyph with
     its tooltip while it can be used; the amber warning with the Problem popover — who shared it, where, what
     is wrong, and Ask Owner to Renew — when the owner's plan lapsed. */
  IK.wsTipList = function (ws) { return (Array.isArray(ws) ? ws : ws ? String(ws).split(/ · | and |, /) : []).filter(Boolean); };
  IK.wsSharedTip = function (p) {
    p = p || {};
    var ws = IK.wsTipList(p.ws), by = p.by || '';
    if (!by && !ws.length) return 'Shared with you';
    return by ? by + (ws.length ? ' shared this with you in ' + IK.wsJoin(ws) : ' shared this with you')
      : 'Shared with you in ' + IK.wsJoin(ws);
  };
  IK.WsSharedMark = function WsSharedMark(p) {
    var ws = IK.wsTipList(p.ws), by = p.by || 'Its owner';
    var bad = !!(p.muted || p.locked);
    /* who shared it and where, in one sentence — and, when it cannot be used, the problem under it
       with the way back (user, 2026-12-18) */
    var desc = by + (ws.length ? ' shared this with you in ' + IK.wsJoin(ws) : ' shared this with you');
    var opt = IK.wsMarks || {};
    var renewal = p.renewal || (opt.renewal ? opt.renewal(by) : null);
    return h(IK.StatusMark, {
      name: p.name, description: desc, descLabel: 'Shared with you',
      icon: 'ws-users', inert: p.inert, defaultOpen: p.defaultOpen,
      problems: bad ? [{ kind: 'warning', text: IK.wsUnavailableReason(p) }] : [],
      action: bad ? IK.wsUnavailableAction(Object.assign({ size: 'sm' }, p, { renewal: renewal })) : null
    });
  };
  IK.WsOwnerMark = function WsOwnerMark(p) {
    return h(IK.WsSharedMark, Object.assign({}, p, { muted: false, locked: false }));
  };
  IK.WsOwnerMarkTip = function WsOwnerMarkTip(p) {
    var by = p.by || '';
    var ws = (Array.isArray(p.ws) ? p.ws : p.ws ? String(p.ws).split(/ · | and |, /) : []).filter(Boolean);
    /* who, then each workspace on its own line with the workspace glyph, centred on its first line \u2014 the same list the
       chat's token card shows (user, 2026-10-28: '\u0442\u0438 \u043f\u043e-\u0440\u0456\u0437\u043d\u043e\u043c\u0443 \u043f\u0435\u0440\u0435\u043b\u0456\u0447\u0443\u0454\u0448 \u0432\u043e\u0440\u043a\u0441\u043f\u0435\u0439\u0441\u0438, \u0431\u0440\u0430\u043a\u0443\u0454 \u0456\u043a\u043e\u043d\u043a\u0438 \u0432\u043e\u0440\u043a\u0441\u043f\u0435\u0439\u0441\u0456\u0432',
       '\u0446\u0435\u043d\u0442\u0440\u0443\u0432\u0430\u043d\u043d\u044f \u0456\u043a\u043e\u043d\u043a\u0438 \u043c\u0430\u043b\u043e \u0431\u0443\u0442\u0438 \u043f\u043e \u0432\u0435\u0440\u0445\u043d\u044c\u043e\u043c\u0443 \u0440\u044f\u0434\u043a\u0443'); a long name wraps, nothing is cut */
    var tip = IK.wsSharedTip(p);
    return h(IK.Tip, { tip: tip, wrap: true },
      /* the people glyph after the name (Drive's and Dropbox's shared mark), secondary ink — seen at a glance,
         quieter than an avatar (user, 2026-10-19: the initial bubble read wrong; the filter alone hid it) */
      /* inert: inside a row that takes the keys itself (the chat's @-list) — the tooltip on hover, no tab stop */
      h('span', { tabIndex: p.inert ? undefined : 0, role: 'img', className: IK.cx('inline-flex shrink-0 rounded-sm text-ink-secondary', !p.inert && D.focusRing), 'aria-label': 'Shared by ' + by + (ws.length ? ' in ' + ws.join(', ') : '') },
        h(IK.Icon, { name: 'ws-users', size: 14 })));
  };
  /* the filters are DevartUI FilterMenu pills — "Type: All ▾", "Owner: Anyone ▾", "Provider: Main CRM ✕ ▾" — each choice
     with its count, ✕ to undo one (user, 2026-10-20: "фільтри мають легко скидатись"); several set → IK.WsClearFilters
     after them. IK.wsOwnerOptions(counts) — the Owner filter's choices: Anyone · Me · Shared with me (no list of people) */
  IK.WsClearFilters = function WsClearFilters(p) {
    return p.show ? h('span', { className: 'text-sm' }, h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); p.onClear(); } }, 'Clear Filters')) : null;
  };
  IK.wsOwnerOptions = function (c) {
    return [{ value: 'any', label: 'Anyone', count: c ? c.me + c.shared : undefined }, { value: 'me', label: 'Me', count: c ? c.me : undefined },
            { value: 'shared', label: 'Shared with me', count: c ? c.shared : undefined }];
  };
  /* does an item pass the Owner filter? by = who shared it (null for one's own) */
  IK.wsOwnerPass = function (v, by) { return !v || v === 'any' || (v === 'me' ? !by : v === 'shared' ? !!by : by === v); };

  IK.WsNames = function WsNames(p) {
    var L = p.links || {}, names = p.names || [];
    function link(n, i) {
      /* the link as plain inline text (not LinkButton's inline-flex box): an atomic box is clipped at the
         cell's edge with no ellipsis; inline, the line truncates with … like any name (user, 2026-10-19) */
      return L[n] ? h(D.LinkButton, { key: n + i, href: L[n], className: 'inline', onClick: function (e) { e.stopPropagation(); } }, n) : n;
    }
    /* the ellipsis takes the colour of the line that cuts, not of the link inside it: when the names are links
       the line is the link colour, and the author and the dots between stay secondary (user, 2026-10-19) */
    var linked = names.some(function (n) { return !!L[n]; }), quiet = linked ? 'text-ink-secondary' : undefined;
    var by = p.by ? [h('span', { key: 'by', className: quiet }, p.by), h('span', { key: 'sb', className: IK.cx('px-1', quiet), 'aria-hidden': 'true' }, '\u00b7')] : [];
    var out = by.slice();
    names.forEach(function (n, i) {
      /* a middle dot between them: "Marketing and Brand" read as one name (user, 2026-10-19) */
      if (i) out.push(h('span', { key: 's' + i, className: IK.cx('px-1', quiet), 'aria-hidden': 'true' }, '\u00b7'));
      out.push(link(n, i));
    });
    /* several that don't fit the cell: the first, and the rest as "+N" — every name in its tooltip
       (user, 2026-10-19: "якщо кілька воркспейсів не поміщаються треба групувати"). The full line is
       measured off-screen, so the group only appears when the names really overflow, and goes away
       again when the cell grows. */
    var box = R.useRef(null), full = R.useRef(null), gs = R.useState(false), grouped = gs[0], setGrouped = gs[1];
    R.useLayoutEffect(function () {
      var el = box.current, m = full.current;
      if (!el || !m || names.length < 2) { if (grouped) setGrouped(false); return; }
      function check() { var g = m.scrollWidth > el.clientWidth + 1; setGrouped(function (v) { return v === g ? v : g; }); }
      check();
      if (!window.ResizeObserver) return;
      var ro = new ResizeObserver(check); ro.observe(el);
      return function () { ro.disconnect(); };
    }, [names.join('|'), p.by]);
    var all = (p.by ? [p.by] : []).concat(names).join(' \u00b7 ');
    var measurer = names.length > 1 ? h('span', { ref: full, 'aria-hidden': 'true', className: 'pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap' }, out) : null;
    if (grouped) return h('span', { ref: box, className: IK.cx('relative flex min-w-0 items-center gap-1.5', p.className) },
      measurer,
      h('span', { className: IK.cx('min-w-0 truncate', linked && 'text-ink-highlight') }, by.concat([link(names[0], 0)])),
      /* +N opens the hidden ones (user, 2026-10-19: "мав бути клікабельним"): a DevartUI DropdownMenu, each workspace
         a row with its glyph that opens the workspace; the click never reaches the table row underneath */
      /* its tooltip names every hidden one, each on its own line (user, 2026-10-20: "а якщо 2??"); the menu
         trigger sits OUTSIDE the tooltip trigger, so both get the button (the LinkAI cell's order) */
      h(D.DropdownMenu, null,
        h(D.Tooltip, null,
          h(D.DropdownMenuTrigger, { asChild: true },
            h(D.TooltipTrigger, { asChild: true },
              h('button', { type: 'button', className: IK.cx('inline-flex shrink-0 cursor-pointer rounded-full border-0 bg-transparent p-0', D.focusRing),
                'aria-label': 'And ' + (names.length - 1) + (names.length === 2 ? ' more workspace: ' : ' more workspaces: ') + names.slice(1).join(', '),
                onClick: function (e) { e.stopPropagation(); } },
                h(D.Badge, { variant: 'secondary', size: 'sm', rounded: 'full' }, '+' + (names.length - 1))))),
          h(D.TooltipContent, { side: 'top' },
            h('span', { className: 'flex flex-col gap-0.5' }, names.slice(1).map(function (n) { return h('span', { key: n }, n); })))),
        h(D.DropdownMenuContent, { align: 'start', onClick: function (e) { e.stopPropagation(); } },
          names.slice(1).map(function (n) {
            return h(D.DropdownMenuItem, { key: n, onSelect: L[n] ? function () { location.assign(L[n]); } : undefined },
              h(IK.Icon, { name: 'ws-layers', size: 16 }), h('span', { className: 'min-w-0 truncate' }, n));
          }))));
    /* the measuring box wraps the tooltip (TruncatedTitleTooltip takes its child's ref for itself) */
    return h('span', { ref: box, className: IK.cx('relative block min-w-0', p.className) }, measurer,
      h(D.TruncatedTitleTooltip, { title: all, getTruncationTarget: function (t) { return t; } },
        h('span', { className: IK.cx('block min-w-0 truncate', linked && 'text-ink-highlight') }, out)));
  };

  /* ── WsSharedBy ────────────────────────────────────────────────────────────────────────────── */
  IK.WsSharedBy = function WsSharedBy(p) {
    var by = p.withBy && p.by;
    return h(D.TruncatedTitleTooltip, {
      title: by ? p.by + ' · ' + p.ws : p.ws, className: p.tipClassName,
      getTruncationTarget: function (t) { return t; }
    },
      h('span', {
        className: IK.cx('flex min-w-0 items-baseline overflow-hidden whitespace-nowrap', p.className),
        'aria-label': (by ? 'Shared by ' + p.by + ' from ' : 'From ') + p.ws
      },
        by ? h(D.Typography, { element: 'span', textStyle: p.size || 'body12', textColor: 'secondary', className: 'min-w-0 shrink truncate' }, p.by) : null,
        by ? h(D.Typography, { element: 'span', textStyle: p.size || 'body12', textColor: 'secondary', className: 'shrink-0 px-1', 'aria-hidden': 'true' }, '·') : null,
        h(D.Typography, { element: 'span', textStyle: p.size || 'body12', textColor: 'secondary', className: 'min-w-0 flex-1 truncate' }, p.ws)));
  };

  /* ── WsNotice ──────────────────────────────────────────────────────────────────────────────── */
  function first(name) { return String(name || '').split(' ')[0]; }
  /* whose plan lapsed: one owner by name, two by name ("Olena Petrenko’s and Mark Shevchenko’s plans"), more as
     "their owners'" — and the ask: "Ask Owner to Renew", one owner or several (one click
     asks them all; the toast names who got the email) */
  function whosePlan(owners) {
    return owners.length === 1 ? owners[0] + '’s plan no longer includes Workspaces'
      : owners.length === 2 ? owners[0] + '’s and ' + owners[1] + '’s plans no longer include Workspaces'
      : 'Their owners’ plans no longer include Workspaces';
  }
  function askLabel(owners) {
    /* names can be long: with several owners the button says 'Owners', the sentence above names them (user, 2026-10-19) */
    /* by role, not by name (user, 2026-10-21: "овнера — не Олену"): the sentence above names who */
    /* one generic text everywhere, one owner or several (user, 2026-10-21: 'всюди кнопка мала мати дженерал текст') */
    return 'Ask Owner to Renew';
  }
  function dismiss(fn) {
    return fn ? h(IK.Tip, { tip: 'Dismiss' },
      h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Dismiss', onClick: fn }, h(IK.Icon, { name: 'ws-x' }))) : null;
  }
  function act(label, onClick, o) {
    return h(D.Button, Object.assign({ variant: 'secondary', size: 'sm', type: 'button', onClick: onClick }, o || {}), label);
  }
  /* an upgrade link inside a notice's sentence: locked → the UpgradeModal → Manage plan, as Data Sources' "Upgrade to Starter" */
  function upgradeLink(label, feature) {
    var link = h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); if (!feature) IK.goUpgrade(); } }, label);
    return feature ? h(IK.Locked, { feature: feature, clickOnly: true, marker: 'none', locked: true }, link) : link;
  }
  function fmtDate(t) { return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }); }
  IK.wsFmtDate = fmtDate;
  /* "1 minute ago", "4 hours ago", "1 day ago" — the LinkAI list's Last activity */
  IK.wsAgo = function (t) {
    var m = Math.max(0, Math.round((Date.now() - t) / 60e3));
    if (m < 1) return 'Just now';
    if (m < 60) return m + (m === 1 ? ' minute ago' : ' minutes ago');
    var hr = Math.round(m / 60); if (hr < 24) return hr + (hr === 1 ? ' hour ago' : ' hours ago');
    var d = Math.round(hr / 24); return d + (d === 1 ? ' day ago' : ' days ago');
  };

  IK.WsNotice = function WsNotice(p) {
    var phone = D.useMaxWidth(640);
    var w = p.ws || {}, k = p.kind, a;
    /* the upgrade is a link in the sentence and the notice can be dismissed — the Insightis warning
       (Data Sources' and Metrics' "Your subscription ended …": Nothing was deleted. Upgrade to …) */
    if (k === 'blocked-owner') a = {
      variant: 'warning', icon: 'warning', title: (p.inPage ? 'This workspace' : w.name) + ' is unavailable to its members',
      description: h(IK.Fragment, null, 'Your plan no longer includes Workspaces. Nothing was deleted. ',
        upgradeLink('Upgrade to Pro', 'workspaces'), ', and members get their access back within 30 minutes.'),
      actions: dismiss(p.onDismiss)
    };
    else if (k === 'blocked-member') {
      /* one workspace, or several grouped into one notice (p.list) */
      var list = p.list && p.list.length ? p.list : [w], n = list.length;
      var names = list.map(function (x) { return x.name; }), owners = [];
      list.forEach(function (x) { if (owners.indexOf(x.owner.name) < 0) owners.push(x.owner.name); });
      var oneOwner = owners.length === 1, sent = list.every(function (x) { return x.requested; });
      var plan = whosePlan(owners) + '.';
      var back = oneOwner ? 'Access returns when ' + first(owners[0]) + ' renews' : 'Access returns when ' + (owners.length === 2 ? 'they renew' : 'their owners renew');
      a = {
        variant: 'warning', icon: 'warning',
        /* on the workspace's own page (inPage) its name is the title right above: not repeated (user, 2026-10-19) */
        title: n === 1 ? (p.inPage ? 'This workspace' : names[0]) + ' is unavailable' : n === 2 ? IK.wsJoin(names) + ' are unavailable' : n + ' workspaces are unavailable',
        description: (n > 2 ? IK.wsJoin(names) + '. ' : '') + plan + ' ' + back,
        /* on the workspace's own page asking the Owner is the only way back to its data: primary, and the notice
           stays (user, 2026-10-19); on a list it is one notice among others — secondary, dismissible */
        actions: h(IK.Fragment, null,
          sent
            ? act('Request Sent', null, { disabled: true, leftSlot: h(IK.Icon, { name: 'check' }) })
            : act(askLabel(owners), p.onRequest, { variant: p.inPage ? 'primary' : 'secondary', leftSlot: h(IK.Icon, { name: 'ws-send' }) }),
          p.inPage ? null : dismiss(p.onDismiss))
      };
    }
    /* on a list page (Connections, Metrics, Files): what of THIS page can't be used, counted, and from where
       (user, 2026-10-19: the notice is about connections here, not a list of workspaces) */
    else if (k === 'blocked-items') {
      var bl = p.list || [], bn = p.count || 0, bnames = bl.map(function (x) { return x.name; }), bowners = [];
      bl.forEach(function (x) { if (bowners.indexOf(x.owner.name) < 0) bowners.push(x.owner.name); });
      var bone = bowners.length === 1, bsent = bl.every(function (x) { return x.requested; });
      var bfrom = bnames.length <= 3 ? IK.wsJoin(bnames) : bnames.slice(0, 2).join(', ') + ' and ' + (bnames.length - 2) + ' more workspaces';
      a = {
        variant: 'warning', icon: 'warning',
        title: bn === 1 ? 'A shared ' + p.noun[0] + ' is unavailable' : bn + ' shared ' + p.noun[1] + ' are unavailable',
        /* on Free the person's own plan is the other half: said here too (user, 2026-10-21) */
        description: 'From ' + bfrom + '. ' + whosePlan(bowners) + (p.free ? '. ' + ownPlan({ noun: p.noun[1] }) : ''),
        actions: h(IK.Fragment, null,
          bsent
            ? act('Request Sent', null, { disabled: true, leftSlot: h(IK.Icon, { name: 'check' }) })
            : act(askLabel(bowners), p.onRequest, { leftSlot: h(IK.Icon, { name: 'ws-send' }) }),
          dismiss(p.onDismiss))
      };
    }
    /* the trial, said ahead and once for both sides of the person: their own workspaces stop for
       members, what was shared with them needs a plan — a heads-up, never a threat */
    else if (k === 'trial') {
      /* short (user, 2026-10-22: "задовгий текст"): what stops, not every name and count — no list of workspaces */
      var owned = p.owned || [], from = p.sharedFrom || [];
      var mine = owned.length ? 'members lose access to your workspaces' + (from.length ? '' : ' until you choose Pro') : '';
      var theirs = from.length ? 'what’s shared with you needs a paid plan' : '';
      a = {
        variant: 'info', icon: 'info', title: 'Your trial ends in ' + (p.days || 3) + ' days',
        description: h(IK.Fragment, null, 'After that, ' + [mine, theirs].filter(Boolean).join(', and ') + '. Nothing will be deleted. ',
          upgradeLink('See plans')),
        actions: dismiss(p.onDismiss)
      };
    }
    /* a Member whose own plan lacks the module: what was shared stays listed, unusable — the plan fixes it */
    else if (k === 'shared-plan') a = {
      /* the plan's notice: the wallet illustration, as "Your subscription ended" (user, 2026-10-21) */
      variant: 'warning', illu: 'wallet', title: 'Shared ' + ({ Connectors: 'connections', Files: 'files', Metrics: 'metrics', Workspaces: 'workspaces' }[p.module] || 'items') + ' need Starter',
      /* module 'Workspace': one workspace's page, on a tab that holds all three (Overview, Members) */
      description: p.module === 'Workspaces'
        ? h(IK.Fragment, null, 'Your plan doesn’t include what’s shared in them. ', upgradeLink('Upgrade to Starter', p.feature || 'connections'), ' to use it in your chats')
        : p.module === 'Workspace'
        ? h(IK.Fragment, null, 'Your plan doesn’t include the datasets, metrics and files shared here. ', upgradeLink('Upgrade to Starter', p.feature || 'connections'), ' to use them in your chats')
        : h(IK.Fragment, null, 'Your plan doesn’t include ' + (p.module || 'Connectors') + '. ',
            upgradeLink('Upgrade to Starter', p.feature || 'connections'), ' to use them in your chats'),
      actions: dismiss(p.onDismiss)
    };
    if (!a) return null;
    /* the × never leaves the first line (user, 2026-10-22: "хрестик не мав переноситись на інший рядок"): DevartUI's
       Alert lays its actions full width under the copy below 640px — right for a button, wrong for a lone ×. So the ×
       keeps its own width there, and on a phone a button goes under the copy, in it, while the × stays up top */
    var kids = !a.actions ? [] : a.actions.type === IK.Fragment ? R.Children.toArray(a.actions.props.children) : [a.actions];
    var x = kids.filter(function (k) { return k && k.type === IK.Tip; }), btns = kids.filter(function (k) { return k && k.type !== IK.Tip; });
    var below = phone && x.length && btns.length;
    return h(IK.Alert, {
      variant: a.variant, size: p.size || 'md', role: 'note', className: IK.cx('ik-ws-notice', btns.length && !x.length && 'is-wrap', p.className),
      icon: a.illu ? undefined : h(IK.Icon, { name: a.icon }), illustration: a.illu ? h(IK.Icon, { name: a.illu, size: 20 }) : undefined,
      title: a.title,
      description: below ? h(IK.Fragment, null, a.description, h('span', { className: 'mt-3 flex flex-wrap gap-2' }, btns)) : a.description,
      actions: below ? h(IK.Fragment, null, x) : (a.actions || undefined),
      actionsClassName: x.length ? 'max-sm:w-auto' : undefined
    });
  };

  /* ── the Shared parts of Data Sources, Metrics and Files ─────────────────────────────────────────
     IK.wsSharedConnections(list, { locked }) → IK.WsConnections 'shared' rows, every workspace the
       person was invited to (who · which workspace on each); a Blocked workspace's are muted
     IK.wsSharedFiles(list, { locked }) → IK.WsFiles rows, the same way
     IK.WsSharedNotices({ ws, trial, free, module, feature, kind }) — above a Shared list, once each:
       unavailable on the plan (Free) · the Blocked workspaces, grouped into ONE notice (Ask … to
       Renew asks every owner not asked yet) · the trial heads-up; each can be dismissed          */
  /* a connection or a file can be shared into several workspaces the person is in: one row, its
     workspaces joined ("Marketing and Finance"); muted only when every one of them is Blocked */
  function merged(list, kind, make) {
    var out = [], at = {};
    list.forEach(function (w) {
      if (w.role !== 'member') return;
      w[kind].forEach(function (x, i) {
        var k = w.owner.email + '/' + x.id, r = at[k];
        if (r) { r.wsNames.push(w.name); r.wsIds.push(w.id); r.links[w.name] = IK.wsHrefFor(w); r.wsName = IK.wsJoin(r.wsNames); r.muted = r.muted && w.status === 'blocked'; return; }
        r = make(w, x, i); r.id = k; r.wsNames = [w.name]; r.wsIds = [w.id]; r.wsName = w.name; r.by = w.owner.name; r.muted = w.status === 'blocked';
        r.links = {};
        r.links[w.name] = IK.wsHrefFor(w);
        at[k] = r; out.push(r);
      });
    });
    return out;
  }
  IK.wsSharedConnections = function (list, o) {
    o = o || {};
    return merged(list, 'connections', function (w, c, i) {
      /* desc: the owner's description travels with it (user, 2026-10-20: 'буває дескріпшн — куди пропав?') */
      return { cid: c.id, wid: w.id, name: c.name, label: c.label, desc: c.desc, metrics: Array.isArray(c.metrics) ? c.metrics.length : c.metrics,
               status: c.status || 'active', lastSync: c.lastSync || NOW - (i + 1) * 95 * 60e3, locked: !!o.locked };
    });
  };
  /* the datasets shared with me through every workspace I am a member of — the composer's list
     (user, 2026-12-18: «конекшени заміни на датасети»); one row per dataset, its workspaces joined */
  IK.wsSharedDatasets = function (list) {
    var out = [], at = {};
    (list || []).forEach(function (w) {
      if (w.role !== 'member' || w.status === 'blocked') return;
      IK.wsDatasets(w).forEach(function (d) {
        var k = w.owner.email + '/' + d.id, r = at[k];
        if (r) { r.wsNames.push(w.name); r.wsName = IK.wsJoin(r.wsNames); r.wsIds.push(w.id); return; }
        r = { id: k, did: d.id, name: d.id, logo: d.connector, sub: d.connection, on: true,
              by: w.owner.name, wsNames: [w.name], wsIds: [w.id], wsName: w.name };
        at[k] = r; out.push(r);
      });
    });
    return out;
  };
  IK.wsSharedFiles = function (list, o) {
    o = o || {};
    return merged(list, 'files', function (w, f) {
      return { fid: f.id, wid: w.id, name: f.name, type: f.type, origin: f.kind, size: f.size,
               date: fmtDate(f.date), time: f.date, locked: !!o.locked };
    });
  };
  /* IK.wsAlertStack(notices) — several notices as one group (user, 2026-10-19: "потрібне групування алертів"): DevartUI
     AlertStack — the first on top, the others' edges under it in their own colours, the edges open the pile. An edge's
     colour is its notice's variant; a WsNotice's comes from its kind (the invitation is info while it waits for Accept) */
  var KIND_VARIANT = { trial: 'info' };
  function noticeVariant(el) {
    var q = (el && el.props) || {};
    return q.variant || KIND_VARIANT[q.kind] || 'warning';
  }
  IK.wsAlertStack = function (list) {
    return h(D.AlertStack, null, (list || []).filter(Boolean).map(function (el) { return el.props.variant ? el : R.cloneElement(el, { variant: noticeVariant(el) }); }));
  };

  IK.WsSharedNotices = function WsSharedNotices(p) {
    var ws = p.ws, shared = ws.shared;
    /* what of this page's kind can't be used because its workspace is Blocked — counted from the rows */
    var kind = p.module === 'Files' ? 'files' : p.module === 'Metrics' ? 'metrics' : 'connections';
    var noun = { connections: ['connection', 'connections'], files: ['file', 'files'], metrics: ['metric', 'metrics'] }[kind];
    var dead = (kind === 'files' ? IK.wsSharedFiles(ws.list) : IK.wsSharedConnections(ws.list)).filter(function (r) { return r.muted; });
    var deadN = kind === 'metrics' ? dead.reduce(function (a, r) { return a + (r.metrics || 0); }, 0) : dead.length;
    var deadWs = {}; dead.forEach(function (r) { (r.wsIds || []).forEach(function (id) { deadWs[id] = true; }); });
    var blocked = shared.filter(function (w) { return w.status === 'blocked' && deadWs[w.id]; });
    var of = R.useState({}), off = of[0], setOff = of[1];
    function dismiss(k) { return function () { var o = Object.assign({}, off); o[k] = true; setOff(o); }; }
    var counts = { connections: 0, metrics: 0, files: 0 };
    shared.forEach(function (w) {
      counts.connections += w.connections.length; counts.files += w.files.length;
      w.connections.forEach(function (c) { counts.metrics += Array.isArray(c.metrics) ? c.metrics.length : (c.metrics || 0); });
    });
    var out = [
      /* planCovered: the page's own "Your subscription ended … Upgrade to Starter" already says it, shared ones
         included — one upgrade notice, not two (user, 2026-10-19: "можуть об'єднатись") */
      p.free && !p.planCovered && !off.plan ? h(IK.WsNotice, { key: 'plan', kind: 'shared-plan', module: p.module, feature: p.feature, onDismiss: dismiss('plan') }) : null
    /* with the new panels the rows' warning marks say it, each with its way back in the popover — no notice on top
       (user, 2026-10-21: 'з новою панеллю не потрібен алерт про недоступність чужих - це позначено трикутником') */
    ].concat(deadN && blocked.length && !off.b && !(IK.wsMarks && IK.wsMarks.popover) ? [h(IK.WsNotice, { key: 'b', kind: 'blocked-items', count: deadN, noun: noun, list: blocked, free: p.free, onDismiss: dismiss('b'), onRequest: function () {
      IK.wsRenewal(ws, blocked.map(function (w) { return w.id; })).request();
    } })] : []).concat([
      p.trial && !p.free && !off.t ? h(IK.WsNotice, { key: 't', kind: 'trial', sharedFrom: shared.map(function (w) { return w.name; }).slice(0, 3), counts: counts, onDismiss: dismiss('t') }) : null
    ]).filter(Boolean);
    /* the page's own notices (p.before — e.g. "Your subscription ended") lead the stack */
    return IK.wsAlertStack((p.before || []).filter(Boolean).concat(out));
  };
})();
