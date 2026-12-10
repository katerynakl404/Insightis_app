(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  function Demo(p) {
    var s = R.useState(true), on = s[0], set = s[1];
    return h('div', { className: 'flex flex-col items-start gap-4 p-4' },
      h(D.Card, { className: 'relative w-72 p-4' + (p.cls || '') },
        h(D.Typography, { element: 'p', textStyle: 'label14', textColor: 'primary', className: 'm-0' }, 'Revenue growth'),
        h(D.Typography, { element: 'p', textStyle: 'body12', textColor: 'secondary', className: 'm-0 mt-1' }, 'Adding to My metrics…'),
        h(IK.GlowEdge, { active: on })),
      h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { set(!on); } }, on ? 'Turn Off' : 'Turn On'));
  }
  IK.story('GlowEdge', { title: 'On a card — working · off', description: 'Brand ring turning on the border, a soft light just outside it, a 1px light along the top. Nothing inside the card.', render: function () { return h(Demo); } });
  IK.story('GlowEdge', { title: 'Any radius — takes the card’s own', render: function () { return h(Demo, { cls: ' rounded-2xl' }); } });
})();
