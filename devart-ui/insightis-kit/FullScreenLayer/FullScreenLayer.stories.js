(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  IK.story('FullScreenLayer', { title: 'Open — header (Back · mark · title · badge · commit · Close), the body below', render: function () {
    var s = R.useState(false), open = s[0], setOpen = s[1];
    return h('div', null,
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { setOpen(true); } }, 'Open the layer'),
      h(IK.FullScreenLayer, {
        open: open, onClose: function () { setOpen(false); },
        title: 'Choose data for your dataset',
        mark: h(IK.ConnectorMark, { connector: 'HubSpot', size: 'sm' }),
        badge: 'HubSpot · Marketing Hub',
        actions: h(D.Button, { variant: 'primary', size: 'sm' }, 'Use This Data')
      }, h('div', { className: 'flex flex-1 items-center justify-center p-6 text-sm text-ink-secondary' }, 'The body is the caller\'s.')));
  } });
  /* the subject as the title, the step under it — the metric check */
  IK.story('FullScreenLayer', { title: 'Open — title with a subtitle (the check: the metric, then what to do)', render: function () {
    var s = R.useState(false), open = s[0], setOpen = s[1];
    return h('div', null,
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { setOpen(true); } }, 'Open the layer'),
      h(IK.FullScreenLayer, {
        open: open, onClose: function () { setOpen(false); },
        title: 'Contacts created', subtitle: 'Check the numbers against yours before you save',
        actions: [h(D.Button, { key: 'c', variant: 'secondary', size: 'sm' }, 'Save Without Verifying'), h(D.Button, { key: 'p', variant: 'primary', size: 'sm' }, 'Verify and Save')]
      }, h('div', { className: 'flex flex-1 items-center justify-center p-6 text-sm text-ink-secondary' }, 'The body is the caller\'s.')));
  } });
})();
