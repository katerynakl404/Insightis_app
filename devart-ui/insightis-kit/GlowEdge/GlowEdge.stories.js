(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function Demo(p) {
    var s = R.useState(true), on = s[0], set = s[1];
    return h('div', { className: 'flex flex-col items-start gap-4 p-4' },
      h(D.Card, { className: 'relative w-72 p-4' + (p.cls || '') },
        h(D.Typography, { element: 'p', textStyle: 'label14', textColor: 'primary', className: 'm-0' }, 'Revenue growth'),
        h(D.Typography, { element: 'p', textStyle: 'body12', textColor: 'secondary', className: 'm-0 mt-1' }, 'Adding to My metrics…'),
        h(IK.GlowEdge, { active: on, tone: p.tone })),
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { set(!on); } }, on ? 'Turn Off' : 'Turn On'));
  }
  IK.story('GlowEdge', { title: 'On a card — working · off', description: 'A still brand rim on the border, a soft glow behind the card that now and then dips, tiny glints in the brand colours twinkling round the rim. Nothing inside the card.', render: function () { return h(Demo); } });
  IK.story('GlowEdge', { title: 'Tones — light · base · deep', render: function () { return h('div', { className: 'flex flex-wrap gap-2' }, ['light', 'base', 'deep'].map(function (t) { return h(Demo, { key: t, tone: t }); })); } });
  IK.story('GlowEdge', { title: 'Any radius — takes the card’s own', render: function () { return h(Demo, { cls: ' rounded-2xl' }); } });
})();
