/* FullScreenLayer — a task that takes the whole window: choosing the data for a dataset, editing it.
   A DevartUI Modal (focus trap, Escape, the overlay, the portal) stretched edge to edge, with a header
   bar of its own: Back · the subject's mark · the title · a badge · the actions · Close. The body is
   the caller's (a split of a side panel and a main pane, as a rule).

   Insightis kit, not DevartUI (user, 2026-12-06: the datasets look is not settled). DevartUI's Modal
   has four widths and tops out at 56rem; this stretches it with the layout rules in FullScreenLayer.css
   — the one place it is done, so a page never repaints a Modal itself. If the layer stays, it is a
   `size="full"` for DevartUI's Modal.

     h(IK.FullScreenLayer, {
       open, onClose,                       // Back and Escape call onClose; Close shows only with onBack (a step back)
       title: 'Choose data for your dataset',
       mark: h(IK.ConnectorMark, …),        // optional, before the title
       badge: 'HubSpot · Marketing Hub',    // optional, after the title
       subtitle: 'Verify metric · …',       // optional, a quiet line under the title (the step, what it reads)
       after: h(IK.MxVerifyBadge, …),       // optional, a node after the title (a status of its own)
       actions: h(D.Button, …),             // the commit, before Close — never a Cancel: Back is the cancel
                                            // (user, 2026-12-21: «не треба cancel там, де вона просто дублює кнопку back»)
       backLabel: 'Back'                    // optional
     }, body)                                                                                          */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  IK.defineIcons({
    'fsl-back': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'fsl-close': '<path d="M18 6 6 18M6 6l12 12"/>'
  });

  IK.FullScreenLayer = function FullScreenLayer(p) {
    /* open already when the page loads — the step before handed over to this page (editor → check, check → editor): no fade
       in over the page behind, it showed through for a moment and the hand-off blinked (user, 2026-12-15: «сторінки при
       переході просто блимають»); a layer opened from a button still fades */
    var atLoad = R.useRef(!!p.open).current;
    return h(D.Modal, { open: !!p.open, onOpenChange: function (o) { if (!o && p.onClose) p.onClose(); } },
      /* a layer that fills the screen has no "outside" to click away to: what lies outside it sits above it (the review
         bar), and a press there closed the builder mid-work (user, 2026-12-08: «коли обираєш tree то відвалюється
         макет»). Back, Close and Escape still close it. */
      h(D.ModalContent, { className: 'ik-fsl' + (atLoad ? ' is-instant' : ''), isCloseButtonVisible: false, 'aria-label': p.title,
        onInteractOutside: function (e) { e.preventDefault(); },
        /* opening does not put focus on Back (DevartUI Modal focuses the first control, and Back sat ringed on every open —
           user, 2026-12-15: «постійно в фокусі кнопка назад»); Tab still starts inside the layer */
        onOpenAutoFocus: function (e) { e.preventDefault(); } },
        h('header', { className: 'ik-fsl-head' },
          h(D.IconButton, { tooltip: p.backLabel || 'Back', variant: 'tertiary', size: 'sm', 'aria-label': p.backLabel || 'Back', onClick: p.onBack || p.onClose },
            h(IK.Icon, { name: 'fsl-back' })),
          p.mark || null,
          /* p.subtitle: the subject as the title, the step and what it is under it — not the subject in a badge beside the
             step's name (user, 2026-12-15: «в чому сенс цього бейджа?»; picked «назва + підпис під нею») */
          p.subtitle ? h('div', { className: 'ik-fsl-title' },
            h(D.Typography, { element: 'h1', textStyle: 'title16', textColor: 'primary', className: 'min-w-0 truncate' }, p.title),
            h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' }, p.subtitle))
          : h(D.Typography, { element: 'h1', textStyle: 'title16', textColor: 'primary', className: 'min-w-0 truncate' }, p.title),
          p.after ? h('span', { className: 'flex shrink-0' }, p.after) : null,
          p.badge ? h(D.Badge, { variant: 'secondary', size: 'lg', rounded: 'full', className: 'ik-fsl-badge shrink-0' }, p.badge) : null,
          h('div', { className: 'ik-fsl-actions' },
            p.actions || null,
            /* Close only where Back does something else (a step back): otherwise both leave, and two ways out of one
               layer say nothing (user, 2026-12-15: «в чому сенс кнопки закрити, якщо бек виконує ту саму дію?») */
            p.onBack ? h(D.IconButton, { tooltip: 'Close', variant: 'tertiary', size: 'sm', 'aria-label': 'Close', onClick: p.onClose },
              h(IK.Icon, { name: 'fsl-close' })) : null)),
        h('div', { className: 'ik-fsl-body' }, p.children)));
  };
})();
