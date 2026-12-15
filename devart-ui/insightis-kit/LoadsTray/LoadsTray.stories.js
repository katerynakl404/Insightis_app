(function () {
  var IK = window.InsightisKit, h = IK.h;
  /* the app's tray, fed here by `extra` (rows a page shows as loading) — in the product a page adds real loads through
     IK.loads and IK.AppShell draws it in the window's corner; here the corner of the frame */
  IK.story('LoadsTray', { title: 'A dataset loading and the metrics that read it — the corner of the frame', render: function () {
    return h('div', { className: 'relative h-72' }, h(IK.LoadsTray, { strategy: 'absolute',
      extra: [{ kind: 'dataset', id: 'deals', connection: 'HubSpot', connector: 'HubSpot', status: 'loading', lastAt: Date.now() }] }));
  } });
})();
