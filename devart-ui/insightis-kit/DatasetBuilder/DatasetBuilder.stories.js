(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function Demo(p) {
    var s = R.useState(false), open = s[0], setOpen = s[1];
    return h('div', null,
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { setOpen(true); } }, 'Create Dataset'),
      h(IK.DatasetBuilder, {
        open: open, variant: p.variant, connector: 'HubSpot', connection: 'Marketing Hub', taken: ['contacts', 'companies'],
        onClose: function () { setOpen(false); },
        onSave: function (d) { setOpen(false); D.toast.success(d.id + ' saved'); }
      }));
  }
  IK.story('DatasetBuilder', { title: 'List — as the mockup: the Table field, then the columns grouped by role', render: function () { return h(Demo, { variant: 'list' }); } });
  IK.story('DatasetBuilder', { title: 'Tree — tables → columns in a split pane, search and All · Included', render: function () { return h(Demo, { variant: 'tree' }); } });
})();
