/* FullScreenLayer — a task that takes the whole window: choosing the data for a dataset, editing it.
   A DevartUI Modal (focus trap, Escape, the overlay, the portal) stretched edge to edge, with a header
   bar of its own: Back · the subject's mark · the title · a badge · the actions · Close. The body is
   the caller's (a split of a side panel and a main pane, as a rule).

   Insightis kit, not DevartUI (user, 2026-12-06: the datasets look is not settled). DevartUI's Modal
   has four widths and tops out at 56rem; this stretches it with the layout rules in FullScreenLayer.css
   — the one place it is done, so a page never repaints a Modal itself. If the layer stays, it is a
   `size="full"` for DevartUI's Modal.

     h(IK.FullScreenLayer, {
       open, onClose,                       // Back, Close and Escape all call onClose
       title: 'Choose data for your dataset',
       mark: h(IK.ConnectorMark, …),        // optional, before the title
       badge: 'HubSpot · Marketing Hub',    // optional, after the title
       actions: h(D.Button, …),             // the commit, before Close
       backLabel: 'Back'                    // optional
     }, body)                                                                                          */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;

  IK.defineIcons({
    'fsl-back': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'fsl-close': '<path d="M18 6 6 18M6 6l12 12"/>'
  });

  IK.FullScreenLayer = function FullScreenLayer(p) {
    return h(D.Modal, { open: !!p.open, onOpenChange: function (o) { if (!o && p.onClose) p.onClose(); } },
      /* a layer that fills the screen has no "outside" to click away to: what lies outside it sits above it (the review
         bar), and a press there closed the builder mid-work (user, 2026-12-08: «коли обираєш tree то відвалюється
         макет»). Back, Close and Escape still close it. */
      h(D.ModalContent, { className: 'ik-fsl', isCloseButtonVisible: false, 'aria-label': p.title,
        onInteractOutside: function (e) { e.preventDefault(); } },
        h('header', { className: 'ik-fsl-head' },
          h(IK.Tip, { tip: p.backLabel || 'Back' },
            h(D.IconButton, { variant: 'tertiary', size: 'sm', 'aria-label': p.backLabel || 'Back', onClick: p.onBack || p.onClose },
              h(IK.Icon, { name: 'fsl-back' }))),
          p.mark || null,
          h(D.Typography, { element: 'h1', textStyle: 'title16', textColor: 'primary', className: 'min-w-0 truncate' }, p.title),
          p.badge ? h(D.Badge, { variant: 'secondary', size: 'lg', rounded: 'full', className: 'ik-fsl-badge shrink-0' }, p.badge) : null,
          h('div', { className: 'ik-fsl-actions' },
            p.actions || null,
            h(IK.Tip, { tip: 'Close' },
              h(D.IconButton, { variant: 'tertiary', size: 'sm', 'aria-label': 'Close', onClick: p.onClose },
                h(IK.Icon, { name: 'fsl-close' }))))),
        h('div', { className: 'ik-fsl-body' }, p.children)));
  };
})();
