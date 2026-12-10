/* SplitButton — a combo button: the main action, and a chevron joined to it that opens the other ways (DevartUI Button +
   IconButton + DropdownMenu, the same variant and size). Where a footer is too narrow for every action side by side, the
   secondary one goes into the chevron's menu so the footer never wraps (user, 2026-12-09: «в респонсиві … комбо-кнопка, яка
   забезпечить можливість Save without verification сховати в комбо-баттон»). Neither дизайн DevartUI nor ds-bundle has one
   (checked 2026-12-09) — a candidate for it.

     h(IK.SplitButton, { variant: 'primary', size: 'sm', leftSlot, onClick, menuLabel: 'More ways to save',
                         items: [{ label, icon?, onSelect }] }, 'Verify Metric')                                       */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;
  IK.SplitButton = function SplitButton(p) {
    var variant = p.variant || 'primary', size = p.size || 'sm';
    return h('span', { className: IK.cx('ik-split', p.className), role: 'group' },
      /* the two halves meet: their inner corners square, a hairline in the button's own ink between them */
      h(D.Button, { variant: variant, size: size, leftSlot: p.leftSlot, onClick: p.onClick, disabled: p.disabled, className: 'rounded-r-none' }, p.children),
      h(D.DropdownMenu, null,
        h(D.DropdownMenuTrigger, { asChild: true },
          h(D.IconButton, { variant: variant, size: size, disabled: p.disabled, 'aria-label': p.menuLabel || 'More options', className: 'ik-split-more rounded-l-none' },
            h(IK.Icon, { name: 'chevron-down' }))),
        h(D.DropdownMenuContent, { align: 'end' }, (p.items || []).map(function (it) {
          return h(D.DropdownMenuItem, { key: it.label, onSelect: it.onSelect }, it.icon ? h(IK.Icon, { name: it.icon, size: 16 }) : null, it.label);
        }))));
  };
})();
