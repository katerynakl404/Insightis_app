/* BulkAction — one act on a ticked set, in the line over a list (DevartUI ListSelectionBar's
   rightSlot): Share via Workspace · Download · Delete · Leave.

   Below 768px the act keeps its glyph and gives its words to the tooltip and to the accessible
   name — LinkAI's rule for the same line (its _shared/connections.jsx, README › Widths, md), so
   the bar holds "6 selected · Deselect all · ⟳ 🗑 ✕" on one line at 375 instead of breaking
   "Deselect all" over two (user, 2026-12-29: «воно ж за правилами екшени стають іконками»).
   Same variant, same size either way; only the label moves.

   An act the pick makes impossible is disabled with the reason in its tooltip — a pick changes,
   so the act comes back (user, 2026-10-20: 'правильніше дізейблити з поясненням').

     label     the act, in the button and in the tooltip when it is a glyph ('Delete')
     icon      IK.Icon name
     variant   DevartUI Button / IconButton variant — 'tertiary' (default) | 'destructiveTertiary'
     count     how many are ticked: the glyph's accessible name says it ('Delete 6 selected')
     disabled  + why — the reason, in the tooltip at both widths
     narrow    force the glyph (true) or the word (false); by default the viewport decides
     onClick

   h(IK.BulkAction, { label: 'Delete', icon: 'pg-trash', variant: 'destructiveTertiary', count: n,
     disabled: !n, why: 'Only the owner can delete a workspace', onClick: run }) */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  IK.BulkAction = function BulkAction(p) {
    /* the viewport decides; narrow: true | false forces one (the storybook, whose frame is narrow
       while the window is not — D.useMaxWidth reads the window) */
    var vp = D.useMaxWidth(768), phone = p.narrow === undefined ? vp : !!p.narrow;
    var variant = p.variant || 'tertiary', off = !!p.disabled;
    var name = p.count ? p.label + ' ' + p.count + ' selected' : p.label;
    var el = phone
      ? h(D.IconButton, { variant: variant, size: 'sm', type: 'button', disabled: off,
          /* the reason wins over the act's own word while it cannot be pressed */
          tooltip: off && p.why ? p.why : p.label, 'aria-label': name,
          onClick: off ? undefined : p.onClick }, h(IK.Icon, { name: p.icon, size: 16 }))
      : h(D.Button, { variant: variant, size: 'sm', type: 'button', disabled: off,
          leftSlot: h(IK.Icon, { name: p.icon }), onClick: off ? undefined : p.onClick }, p.label);
    /* a disabled control takes no pointer events, so the tooltip hangs on a wrapper that can focus */
    if (off && p.why && !phone) return h(IK.Tip, { tip: p.why, wrap: true }, h('span', { className: 'inline-flex', tabIndex: 0 }, el));
    return el;
  };
})();
