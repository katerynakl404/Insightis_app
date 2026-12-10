(function () {
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;
  function items() { return [{ label: 'Edit', icon: 'rename', onSelect: function () { D.toast.info('The editor opens'); } }]; }
  IK.story('SplitButton', { title: 'Primary, sm — the main action and its menu (Verify metric, narrow footer)', render: function () {
    return h(IK.SplitButton, { variant: 'primary', size: 'sm', leftSlot: h(IK.Icon, { name: 'mxv-check', size: 14 }), menuLabel: 'More actions', items: items(),
      onClick: function () { D.toast.success('Verified'); } }, 'Verify Metric');
  } });
  IK.story('SplitButton', { title: 'Secondary, sm', render: function () {
    return h(IK.SplitButton, { variant: 'secondary', size: 'sm', menuLabel: 'More ways to save', items: items(), onClick: function () {} }, 'Save Metric');
  } });
  IK.story('SplitButton', { title: 'Disabled', render: function () {
    return h(IK.SplitButton, { variant: 'primary', size: 'sm', disabled: true, items: items() }, 'Verify Metric');
  } });
})();
