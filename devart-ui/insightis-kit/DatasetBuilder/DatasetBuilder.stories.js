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
  /* Edit is the same screen, opened with the dataset's answers already in it (user, 2026-12-21: «кнопка Edit
     датасету мала би відкривати таке саме, як при створенні датасету»): the table ticked, its columns, how far
     back it loads, how often it refreshes — all of them changeable, and Save Changes writes them back. */
  function EditDemo() {
    var s = R.useState(false), open = s[0], setOpen = s[1];
    var d = (IK.dsSeedDatasets || []).filter(function (x) { return !x.shared; })[0] ||
      { id: 'contacts', connection: 'Marketing Hub', connector: 'HubSpot', cols: 6, hist: '12', rate: '24h', rows: 12400 };
    return h('div', null,
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { setOpen(true); } }, 'Edit ' + d.id),
      h(IK.DatasetBuilder, {
        open: open, variant: 'list', connector: d.connector, connection: d.connection, dataset: d,
        onClose: function () { setOpen(false); },
        onSaveEdit: function (x, next) { setOpen(false); D.toast.success('Changes saved', { description: x.id + ' now loads ' + next.columns.length + ' columns' }); }
      }));
  }
  IK.story('DatasetBuilder', { title: 'List — as the mockup: the Table field, then the columns grouped by role', render: function () { return h(Demo, { variant: 'list' }); } });
  IK.story('DatasetBuilder', {
    title: 'Edit — the same screen, filled with the dataset',
    description: 'Edit opens what Create opens, with the dataset\'s own table, columns, range and refresh rate in it; the button says Save Changes. Pressing Save with the table or every column cleared rings that section, scrolls to it and says so in a toast.',
    render: function () { return h(EditDemo); }
  });
  IK.story('DatasetBuilder', { title: 'Tree — tables → columns in a split pane, search and All · Included', render: function () { return h(Demo, { variant: 'tree' }); } });
})();
