(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function Opener(p) {
    var s = R.useState(false), open = s[0], setOpen = s[1];
    var ws = IK.useWorkspaces({ data: 'filled' });
    return h(IK.Fragment, null,
      h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', onClick: function () { setOpen(true); } }, p.label),
      p.render(open, setOpen, ws));
  }
  function close(set) { return function () { set(false); }; }
  IK.story('WsDialogs', { title: 'Create workspace — a name is required; a duplicate among yours is refused', render: function () {
    return h(Opener, { label: 'Create Workspace', render: function (o, set, ws) {
      return h(IK.WsCreateDialog, { open: o, onOpenChange: set, taken: function (n) { return IK.wsNameTaken(ws.list, n); }, onCreate: close(set) });
    } });
  } });
  IK.story('WsDialogs', { title: 'Invite members — email only, always a Member', render: function () {
    return h(Opener, { label: 'Invite Members', render: function (o, set, ws) {
      return h(IK.WsInviteDialog, { open: o, onOpenChange: set, ws: ws.owned[0], check: function () { return null; }, onInvite: close(set) });
    } });
  } });
  IK.story('WsDialogs', { title: 'Add connections — where each is already shared, then "N metric definitions will become visible"', render: function () {
    return h(Opener, { label: 'Add Connection', render: function (o, set, ws) {
      var w = ws.owned[0];
      return h(IK.WsAddConnectionsDialog, { open: o, onOpenChange: set, ws: w, connections: IK.WS_CONNECTIONS, onAdd: close(set),
        where: function (cid) { return IK.wsWhereShared(ws.list, cid).filter(function (x) { return x.id !== w.id; }).map(function (x) { return x.name; }); } });
    } });
  } });
  /* the redesign: a connection carries its tables, and the Owner may leave some out — unticking one
     makes it an exception, so tables made later still come */
  IK.story('WsDialogs', { title: 'Add connections, the redesign — which of its tables go: all of them (later ones too), or all but the unticked', render: function () {
    return h(Opener, { label: 'Add Connection', render: function (o, set, ws) {
      var w = ws.owned[0], ds = IK.DS_SEED_DATASETS || [];
      return h(IK.WsAddConnectionsDialog, { open: o, onOpenChange: set, ws: w, connections: IK.WS_CONNECTIONS, onAdd: close(set),
        datasetsOf: function (c) { return ds.filter(function (d) { return d.connection === (c.label || c.name); }); },
        where: function (cid) { return IK.wsWhereShared(ws.list, cid).filter(function (x) { return x.id !== w.id; }).map(function (x) { return x.name; }); } });
    } });
  } });
  IK.story('WsDialogs', { title: 'Add datasets — the tables grouped under their connection; one whose connection the workspace lacks says it comes too', render: function () {
    return h(Opener, { label: 'Add Datasets', render: function (o, set, ws) {
      var w = ws.owned[0], ds = IK.DS_SEED_DATASETS || [];
      return h(IK.WsAddDatasetsDialog, { open: o, onOpenChange: set, ws: w, datasets: ds, inWs: ['accounts', 'opportunities'],
        hasConnection: function (k) { return w.connections.some(function (c) { return (c.label || c.name) === k; }); },
        onCreate: function () {}, onAdd: close(set) });
    } });
  } });
  IK.story('WsDialogs', { title: 'Add datasets — nothing left: every table is already there, and the way to make one', render: function () {
    return h(Opener, { label: 'Add Datasets', render: function (o, set, ws) {
      var w = ws.owned[0], ds = IK.DS_SEED_DATASETS || [];
      return h(IK.WsAddDatasetsDialog, { open: o, onOpenChange: set, ws: w, datasets: ds, inWs: ds.map(function (d) { return d.id; }),
        onCreate: function () {}, onAdd: close(set) });
    } });
  } });
  /* the metrics the Owner can give from inside the workspace — each under the connection it reads through */
  function myMx(only) {
    var ds = IK.DS_SEED_DATASETS || [], cs = IK.WS_CONNECTIONS || [];
    return (IK.MXR_METRICS || []).filter(function (m) { return m.added; }).map(function (m) {
      var k = IK.ownConnectionOf(m, cs, ds);
      return Object.assign({}, m, { connection: k,
        tables: (m.tables || []).filter(function (t) { return ds.some(function (d) { return IK.mxrTableOf(d) === t && d.connection === k; }); }) });
    }).filter(function (m) { return m.tables.length && (!only || m.connection === only); });
  }
  IK.story('WsDialogs', { title: 'Add metrics — one’s own, under the connection each reads through; what it reads comes too', render: function () {
    return h(Opener, { label: 'Add Metrics', render: function (o, set, ws) {
      var w = ws.owned[0], mx = myMx();
      return h(IK.WsAddMetricsDialog, { open: o, onOpenChange: set, ws: w, metrics: mx,
        /* two already there, so the list shows what adding one more looks like */
        inWs: mx.slice(0, 2).map(function (m) { return m.connection + '|' + m.alias; }),
        hasConnection: function (k) { return w.connections.some(function (c) { return (c.label || c.name) === k; }); },
        onCreate: function () {}, onAdd: close(set) });
    } });
  } });
  IK.story('WsDialogs', { title: 'Add metrics — nothing left: every metric is already in this workspace, and the way to make one', render: function () {
    return h(Opener, { label: 'Add Metrics', render: function (o, set, ws) {
      var w = ws.owned[0], mx = myMx();
      return h(IK.WsAddMetricsDialog, { open: o, onOpenChange: set, ws: w, metrics: mx,
        inWs: mx.map(function (m) { return m.connection + '|' + m.alias; }), onCreate: function () {}, onAdd: close(set) });
    } });
  } });
  IK.story('WsDialogs', { title: 'Share a table, and share a metric — the two the Add-to-Workspaces dialog learnt: what goes with each', render: function () {
    var ds = (IK.DS_SEED_DATASETS || []).filter(function (d) { return d.connection === 'Marketing Hub'; });
    return h('div', { className: 'flex flex-wrap gap-2' },
      h(Opener, { label: 'Share a table', render: function (o, set, ws) {
        return h(IK.WsAddToWorkspacesDialog, { open: o, onOpenChange: set, dataset: ds[0] || null,
          tables: ds.map(function (d) { return d.id; }), workspaces: ws.owned, onAdd: close(set),
          taken: function (n) { return IK.wsNameTaken(ws.list, n); }, onCreate: function (n) { return ws.create(n); } });
      } }),
      h(Opener, { label: 'Share a metric', render: function (o, set, ws) {
        return h(IK.WsAddToWorkspacesDialog, { open: o, onOpenChange: set,
          metric: { id: 'contacts_created', name: 'Contacts created', alias: 'contacts_created', connection: 'Marketing Hub' },
          tables: ['contacts'], workspaces: ws.owned, onAdd: close(set),
          taken: function (n) { return IK.wsNameTaken(ws.list, n); }, onCreate: function (n) { return ws.create(n); } });
      } }));
  } });
  IK.story('WsDialogs', { title: 'Share files with a workspace', render: function () {
    return h(Opener, { label: 'Add Files', render: function (o, set, ws) {
      return h(IK.WsShareFilesDialog, { open: o, onOpenChange: set, ws: ws.owned[0], files: IK.WS_FILES, onShare: close(set) });
    } });
  } });
  IK.story('WsDialogs', { title: 'Share a file with workspaces (from Files) — + Create Workspace in place', render: function () {
    return h(Opener, { label: 'Share via Workspace', render: function (o, set, ws) {
      return h(IK.WsShareFileDialog, { open: o, onOpenChange: set, files: [IK.WS_FILES[0]], workspaces: ws.owned, onShare: close(set),
        taken: function (n) { return IK.wsNameTaken(ws.list, n); }, onCreate: function (n) { return ws.create(n); } });
    } });
  } });
})();
