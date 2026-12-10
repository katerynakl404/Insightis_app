/* GlowEdge — the card's edge lights up in the brand colours while something is working on it: a thin ring
   in brand teals turning around the edge, a soft light just OUTSIDE it, and a 1px light running along the
   top. Nothing is painted inside the card, so its content stays clean (user, 2026-12-10: «щоб картка не
   бруднилась, але виглядала чистою»). Born as the Add animation's "Glow brand" (MxLoadAnim), chosen by the
   user 2026-12-10 as the one to keep and apply to other cards.

   h(IK.GlowEdge, { active })   — drop it INSIDE a card that is position: relative; it takes the card's radius
     active    true: the light is on (fades in); false: fades out. Default true
     tone      'brand' (default) — the only tone so far
   aria-hidden: it is decoration; say what is happening in text (a status line, the button's isLoading).
   Reduced motion: the ring stands still, the top light rests in the middle. */
(function () {
  var IK = window.InsightisKit, h = IK.h;
  IK.GlowEdge = function GlowEdge(p) {
    var on = p.active !== false;
    return h('span', { className: 'ik-glow-edge' + (p.className ? ' ' + p.className : ''), 'data-active': on ? 'true' : 'false', 'aria-hidden': true },
      h('span', { className: 'ik-glow-edge-halo' }),
      h('span', { className: 'ik-glow-edge-inner' }),
      h('span', { className: 'ik-glow-edge-ring' }),
      h('span', { className: 'ik-glow-edge-top' }));
  };
})();
