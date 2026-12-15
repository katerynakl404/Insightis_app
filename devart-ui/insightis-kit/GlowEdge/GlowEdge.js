/* GlowEdge — the card's edge lights up in the brand colours while something is working on it: a thin ring
   in brand teals turning around the edge, a soft light just OUTSIDE it, and a 1px light running along the
   top. Nothing is painted inside the card, so its content stays clean (user, 2026-12-10: «щоб картка не
   бруднилась, але виглядала чистою»). Born as the Add animation's "Glow brand" (MxLoadAnim), chosen by the
   user 2026-12-10 as the one to keep and apply to other cards.

   h(IK.GlowEdge, { active })   — drop it INSIDE a card that is position: relative; it takes the card's radius
     active    true: the light is on (fades in); false: fades out. Default true
     tone      'light' · 'base' (default) · 'deep' — how light the rim, the glow and the glints are
     over      true: the card is the element just before the glow, not its parent — for a DevartUI part that takes no children
               (a Banner): wrap the two in a relative box with the card's radius (IK.MxVerify's Fix in Chat banner)
   The rim stands still (no arc running round it); its light is a soft glow behind the card that now and then dips, and
   tiny glints in the brand's colours twinkling round the rim in turn, slowly — not a running stripe (user, 2026-12-14: «маленьких цяточків біленьких. Спокійний темп»,
   «Не треба … пробігання, краще верни легенький glow ефект ззаду»).
   aria-hidden: it is decoration; say what is happening in text (a status line, the button's isLoading).
   Reduced motion: the ring stands still, the top light rests in the middle. */
(function () {
  var IK = window.InsightisKit, h = IK.h;
  /* the glints: [x %, y %, nudge off the rim px, size px, colour, delay s, length s] — each its own place, size, colour and
     pace, a little in or out of the rim, so they never read as a row of pixels (user, 2026-12-14: «різного кольору … майже
     непомітні … не як точка, прям піксель, а таке щось дрібненьке навколо») */
  var GLINTS = [[14, 0, -3, 7, 'a', 0, 7.2], [0, 58, 2, 5, 'b', 1.6, 8.4], [61, 100, 3, 8, 'c', 3.1, 6.6], [100, 24, -2, 6, 'd', 4.4, 9],
    [86, 0, 3, 5, 'b', 5.8, 7.8], [33, 100, -3, 6, 'a', 6.9, 8.8], [100, 78, 3, 7, 'c', 2.4, 9.6], [0, 18, -2, 5, 'd', 8.1, 7.4]];
  IK.GlowEdge = function GlowEdge(p) {
    var on = p.active !== false, ref = window.React.useRef(null);
    /* the rim takes the card's own border: its real width (1px is 0.8px at 125% — one device pixel) and place, so it lies
       exactly over it and never beside it (user, 2026-12-15: «бордери накладаються один на одний») */
    window.React.useLayoutEffect(function () {
      var el = ref.current, card = el && (p.over ? el.previousElementSibling : el.parentElement);
      if (card) el.style.setProperty('--ik-ge-bw', getComputedStyle(card).borderTopWidth || '1px');
    }, []);
    return h('span', { ref: ref, className: 'ik-glow-edge' + (p.className ? ' ' + p.className : ''), 'data-active': on ? 'true' : 'false', 'data-tone': p.tone || 'base', 'aria-hidden': true },
      h('span', { className: 'ik-glow-edge-halo' }),
      h('span', { className: 'ik-glow-edge-inner' }),
      h('span', { className: 'ik-glow-edge-ring' }),
      h('span', { className: 'ik-glow-edge-sparks' }, GLINTS.map(function (s, i) {
        var dx = s[0] === 0 ? -s[2] : s[0] === 100 ? s[2] : 0, dy = s[1] === 0 ? -s[2] : s[1] === 100 ? s[2] : 0;
        return h('i', { key: i, 'data-c': s[4], style: { left: 'calc(' + s[0] + '% + ' + dx + 'px)', top: 'calc(' + s[1] + '% + ' + dy + 'px)',
          '--g': s[3] + 'px', animationDelay: s[5] + 's', animationDuration: s[6] + 's' } });
      })));
  };
})();
