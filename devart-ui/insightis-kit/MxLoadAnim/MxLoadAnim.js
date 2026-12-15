/* MxLoadAnim — the "magic moment" while a new metric's data loads, and the reveal when it arrives (user, 2026-12-09:
   «в момент, коли створюється метрика, насправді йде провантаження даних. Придумай якусь класну, цікаву анімацію»).
   CONCEPT: three variants behind the ReviewBar's "Load animation" (Off · A · B · C) until one is picked.

     A  Rows → chart     table rows stream in and shimmer; on arrival they shrink into points, the points fly to
                         where the trend's points are, the line draws through them, the number counts up from 0
     B  Chart draws      a soft brand glow (the chat pool's colour) sweeps while a dashed line searches; on arrival
                         the line draws left → right, the end dot pops with a ring, the number counts up
     C  Dataset forms    three table glyphs slide together into one dataset mark; on the Datasets row the Rows
                         figure runs up with the load; on arrival the mark settles and the number counts up

   h(IK.MxLoadAnim, { loading, kind: 'cell' | 'details' | 'rows', points, pct, total }, content)
     loading    the data is on its way: the variant's art instead of the content (Off: the content, as before)
     children   the ready content (the trend + number, IK.MxValue …): played in once `loading` turns false, and
                again when the variant is switched (so a reviewer sees each reveal without a new load)
     kind       cell — the My metrics Value cell (96 × 24 art, the number's place at its right)
                details — Metric details' value block (the value's place, the chart's area under it)
                rows — the Datasets row's Rows figure: C only (A and B leave it as it was) — `total` × `pct`
     points     the trend the cell will draw (m.trend's last 12), so A's points land where the line will be
   IK.mxLoadAnim  the variant store (localStorage, carries between Metrics and Data Sources): get · set · use
   The count-up rewrites the first figure's text for under a second and puts it back; nothing else in the content is
   touched. CSS + SVG only for the motion; under prefers-reduced-motion it is Off whatever the switch says.
   Two moments, one switch: first the ADD (IK.mxAdding / IK.MxAddMoment, below — Add Metric takes a few seconds and the
   variant plays in the button's place), then the LOAD (IK.MxLoadAnim — the My metrics row and Metric details wait for
   the data, and the value arrives). */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  var VALUES = ['off', 'a', 'b', 'c'], KEY = 'insightis.loadanim', subs = [];
  function read() { try { var v = localStorage.getItem(KEY); return VALUES.indexOf(v) >= 0 ? v : 'a'; } catch (e) { return 'a'; } }
  var cur = read();
  IK.mxLoadAnim = {
    values: VALUES,
    /* the ReviewBar's options (plain names: what each variant does) */
    options: [{ value: 'off', label: 'Off' }, { value: 'a', label: 'Rows' }, { value: 'b', label: 'Line' }, { value: 'c', label: 'Dataset' }],
    get: function () { return cur; },
    set: function (v) { cur = VALUES.indexOf(v) >= 0 ? v : 'off'; try { localStorage.setItem(KEY, cur); } catch (e) {} subs.slice().forEach(function (fn) { fn(cur); }); },
    use: function () {
      var s = R.useState(cur), setV = s[1];
      R.useEffect(function () { subs.push(setV); setV(cur); return function () { subs = subs.filter(function (f) { return f !== setV; }); }; }, []);
      return s[0];
    }
  };
  function still() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }

  var ARRIVE = 1700, VCLS = { a: 'ik-mla--a', b: 'ik-mla--b', c: 'ik-mla--c' }, SLOTS = '[data-slot=sparkline], [data-slot=line-chart-plot]';

  /* the figure in a value string: "$1.2M" → $ · 1.2 · M, "1,234" keeps its commas */
  function parse(s) {
    var m = /^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/.exec(String(s || '').trim());
    if (!m) return null;
    var raw = m[2], dec = (raw.split('.')[1] || '').length;
    return { pre: m[1], n: parseFloat(raw.replace(/,/g, '')), dec: dec, comma: raw.indexOf(',') !== -1, post: m[3] };
  }
  function say(f, n) {
    var t = n.toFixed(f.dec);
    if (f.comma) { var parts = t.split('.'); parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); t = parts.join('.'); }
    return f.pre + t + f.post;
  }
  function ease(t) { return 1 - Math.pow(1 - t, 3); }
  /* count the first figure in `root` up from 0 — its text node only, put back as it was */
  function countUp(root, delay, ms) {
    var el = root && root.querySelector('.tabular-nums');
    var node = el && Array.prototype.filter.call(el.childNodes, function (c) { return c.nodeType === 3 && /\d/.test(c.nodeValue); })[0];
    var f = node && parse(node.nodeValue);
    if (!f) return function () {};
    var orig = node.nodeValue, raf = 0, t0 = 0, done = false;
    node.nodeValue = say(f, 0);
    function tick(now) {
      if (!t0) t0 = now;
      var t = Math.max(0, Math.min(1, (now - t0 - delay) / ms));
      if (t >= 1) { node.nodeValue = orig; done = true; return; }
      node.nodeValue = say(f, f.n * ease(t));
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return function () { cancelAnimationFrame(raf); if (!done) node.nodeValue = orig; };
  }

  /* the art while loading, per variant and kind */
  var W = 96, H = 24, PAD = { x: 5, top: 5, bottom: 3 };
  function wave(w, hh, n) {
    var d = '';
    for (var i = 0; i <= n; i++) {
      var x = (w / n) * i, y = hh * (.55 + .28 * Math.sin(i * 1.3) - .12 * Math.cos(i * 2.1));
      d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d;
  }
  function glyph(cls, i) {
    return h('svg', { key: i, className: cls, viewBox: '0 0 12 12', 'aria-hidden': true },
      h('rect', { x: .75, y: .75, width: 10.5, height: 10.5, rx: 2 }), h('path', { d: 'M.75 4.5h10.5M.75 8h10.5M4.5 4.5v6.75' }));
  }
  function Pending(p) {
    var v = p.variant, details = p.kind === 'details';
    var art =
      v === 'a' ? h('span', { className: 'ik-mla-rows' }, [0, 1, 2, 3].map(function (i) {
        return h('span', { key: i, className: 'ik-mla-row', style: { '--i': i } }, h('i'), h('i'), h('i')); }))
      : v === 'b' ? h('span', { className: 'ik-mla-search' }, h('span', { className: 'ik-mla-glow' }),
          h('svg', { viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'none', 'aria-hidden': true },
            h('path', { d: wave(W, H, 12), vectorEffect: 'non-scaling-stroke' })))
      : h('span', { className: 'ik-mla-forge' }, [0, 1, 2].map(function (i) { return glyph('ik-mla-g ik-mla-g' + i, i); }));
    var label = details ? 'Loading the data' : 'Loading';
    if (details) return h('div', { className: IK.cx('ik-mla-pend is-details', VCLS[v]), role: 'status', 'aria-label': label },
      h('span', { className: 'ik-mla-num' }), h('span', { className: 'ik-mla-cap' }), h('span', { className: 'ik-mla-stage' }, art));
    return h('span', { className: IK.cx('ik-mla-pend is-cell', VCLS[v]), role: 'status', 'aria-label': label },
      h('span', { className: 'ik-mla-num' }), h('span', { className: 'ik-mla-stage' }, art));   /* the number, then the trend, as the cell */
  }

  /* A's points: from the rows' cells to the trend's own points (the Sparkline's geometry, D.sparklinePath) */
  function Points(p) {
    var g = D.sparklinePath ? D.sparklinePath(p.points, W, H, PAD) : { xy: [] };
    return h('svg', { className: 'ik-mla-pts ik-mla-over', width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': true },
      g.xy.map(function (q, i) {
        var row = i % 4, dx = (i % 3) * 30 + 8 - q[0], dy = 3 + row * 6 - q[1];
        return h('circle', { key: i, cx: q[0], cy: q[1], r: 2, style: { '--dx': dx + 'px', '--dy': dy + 'px', '--i': i } });
      }));
  }

  /* the overlays sit on the trend (the Sparkline, or the chart's plot in details), wherever the content put it */
  function place(root) {
    if (!root) return;
    var tgt = root.querySelector(SLOTS), box = root.getBoundingClientRect();
    var r = tgt ? tgt.getBoundingClientRect() : box;
    Array.prototype.forEach.call(root.querySelectorAll('.ik-mla-over'), function (el) {
      el.style.left = (r.left - box.left) + 'px'; el.style.top = (r.top - box.top) + 'px'; el.style.width = r.width + 'px'; el.style.height = r.height + 'px'; });
  }

  /* ── the add's moment (user, 2026-12-09: «коли ти додаєш метрику … вона не додається сію секунду … цей час має щось
     відбуватися»; «щоб текст не стрибав і зображення не стрибало»; «анімація буде … приблизно 10 секунд»; «окрім фліпа,
     жодна … не підходить … має бути таке меджик … можливо, легеньке там щось дані на фоні з'являтися»; «маєш додати як
     мінімум ще 4 варіації»; «мало на додане замінитися … і так і лишатись») — Add Metric takes
     ADD_MS. The Add button STAYS (the same D.Button, label and width, DevartUI isLoading), everything else is drawn over
     the card, never in its flow, so nothing moves. Its own switch, "Add animation": the brand glow (IK.GlowEdge) in three
     tones — Glow light · Glow brand · Glow deep; the card's description and kind fade, the steps change on the button's line.
     (Glow, Glow soft, Grid, Flip, Mosaic, Pour and Beam were tried and removed — user, 2026-12-14: «Решту анімацій ти можеш
     забрати»)
     Once added the button becomes Added and pops in (IK.mxAdding.just); a preview's Added stays until it replays. A preview plays on the switch (useDemo: nothing is
     added).
     IK.mxAddAnim                     the store: get · set · use · options (localStorage)
     IK.mxAdding.hold(id, fn, args)   first line of an add: true → held (fn(args) runs after ADD_MS), so return; Off → false
     IK.mxAdding.use()                a list that shows Add buttons subscribes (re-renders while one is being added)
     IK.mxAdding.is(id) · just(id)    being added · added a moment ago (the Added pop)
     IK.mxAdding.turnOf(id)           the class for the card's neutral wrapper (its body fades while the steps run)
     IK.mxAdding.useDemo(id)          a list's first addable item plays on the switch
     h(IK.MxAddMoment, { id })        in place of the Add button while it is — the same button, busy
     h(IK.MxAddGlow, { id, metric })  the last child of the card (a relative D.Card): the moment's pictures */
  var ADD_MS = 10000, ADDS = ['glowlight', 'glowbrand', 'glowdeep']   /* the three tones stay in the component (storybook); the page uses Glow light, no switch (user, 2026-12-15: «на add-metric залишаємо light версію», «ці варіанти ж можна засунути в компоненти») */, AKEY = 'insightis.addanim', addSubs = [];
  function readAdd() { try { var v = localStorage.getItem(AKEY); return ADDS.indexOf(v) >= 0 ? v : 'glowlight'; } catch (e) { return 'glowlight'; }   /* Glow brand by default (user, 2026-12-10: «обираємо варіант з Glow в брендових кольорах») */ }
  var addCur = readAdd();
  IK.mxAddAnim = {
    /* only the brand glow, in three tones — the rest were taken off the switch (user, 2026-12-14: «варіації брендових глоу.
       Решту анімацій ти можеш забрати») */
    options: [{ value: 'glowlight', label: 'Glow light' }, { value: 'glowbrand', label: 'Glow brand' }, { value: 'glowdeep', label: 'Glow deep' }],
    get: function () { return addCur; },
    set: function (v) { addCur = ADDS.indexOf(v) >= 0 ? v : 'glowlight'; try { localStorage.setItem(AKEY, addCur); } catch (e) {} addSubs.slice().forEach(function (fn) { fn(addCur); }); },
    use: function () {
      var s = R.useState(addCur), setV = s[1];
      R.useEffect(function () { addSubs.push(setV); setV(addCur); return function () { addSubs = addSubs.filter(function (f) { return f !== setV; }); }; }, []);
      return s[0];
    }
  };
  var adding = {}, through = {}, justs = {}, asubs = [];
  function anotify() { asubs.slice().forEach(function (fn) { fn({}); }); }
  function justAdded(id, keep) { justs[id] = true; if (!keep) setTimeout(function () { delete justs[id]; anotify(); }, 1400); }
  function play(id, kind, demo, fn, args) {
    if (adding[id]) clearTimeout(adding[id].timer);
    delete adding[id]; delete justs[id]; anotify();   /* off for a moment, so a running one starts over */
    setTimeout(function () {
      adding[id] = { kind: kind, demo: demo, timer: setTimeout(function () {
        delete adding[id];
        if (fn) { through[id] = true; try { fn.apply(null, args); } finally { delete through[id]; } }
        justAdded(id, demo); anotify();   /* a preview's Added stays (user, 2026-12-09: «не відстрибуй назад») until it replays */
      }, ADD_MS) };
      anotify();
    }, 30);
  }
  IK.mxAdding = {
    hold: function (id, fn, args) {
      if (through[id] || still()) return false;
      if (adding[id] && !adding[id].demo) return true;
      play(id, addCur, false, fn, args);   /* a real add during the preview takes over */
      return true;
    },
    /* the moment alone, nothing added (Add on a source not connected, in the concept); false with reduced motion */
    demo: function (id) { if (still()) return false; play(id, addCur, true); return true; },
    is: function (id) { return !!adding[id]; },
    just: function (id) { return !!justs[id]; },
    turnOf: function (id) { return adding[id] ? 'ik-mla-gsteps' : ''; },   /* the card's body fades while its steps run on the button's line */
    /* a preview (user, 2026-12-09: «при перемиканні нехай одразу запускається анімація … а не кожен раз проходити флоу»):
       on the switch only */
    /* only the switch and the arrival play it — not a new id (the card after one whose preview just ended: no chain) */
    useDemo: function (id) {
      var v = IK.mxAddAnim.use(), cur = R.useRef(id), first = R.useRef(true);
      cur.current = id;
      R.useEffect(function () {
        /* not on arrival — only Add or the switch (user, 2026-12-09: «має тригеритися тільки натисканням кнопки на
           додавання картки. Або переключеннями між анімацією») */
        if (first.current) { first.current = false; return; }
        var at = cur.current;
        /* one kind on the page at a time (user, 2026-12-09: «на одній сторінці не можуть бути різні види анімації
           одночасно»): a switch stops the previews still running; a real add carries on in the new kind (kindOf) */
        Object.keys(adding).forEach(function (k) { if (adding[k] && adding[k].demo && k !== at) { clearTimeout(adding[k].timer); delete adding[k]; } });
        anotify();
        if (!at || still() || (adding[at] && !adding[at].demo)) return;
        play(at, v, true);
      }, [v]);
    },
    use: function () {
      var s = R.useState(null), set = s[1];
      R.useEffect(function () { asubs.push(set); return function () { asubs = asubs.filter(function (f) { return f !== set; }); }; }, []);
    }
  };
  function kindOf() { return addCur; }   /* always the switch's: one kind on the page */

  IK.MxAddMoment = function MxAddMoment(p) {
    IK.mxAddAnim.use();
    return h('span', { className: 'ik-mla-addslot' },
      h('span', { className: 'sr-only', role: 'status' }, 'Adding the metric'),
      h(D.Button, { variant: 'secondary', size: 'xs', isLoading: true, tabIndex: -1, leftSlot: h(IK.Icon, { name: 'plus', size: 14 }) }, 'Add Metric'));
  };

  function stepsOf(m) {
    var what = m.kind === 'Count' || m.kind === 'Index' ? 'bars' : m.kind === 'Percentage' ? 'rate' : m.kind === 'Breakdown' ? 'breakdown' : 'trend';
    return ['Reading ' + ((m.tables || [])[0] || 'the data') + '…', 'Building the ' + what + '…', 'Adding to My metrics…'];
  }
  function Steps(p) {
    return h('span', { className: 'ik-mla-back-foot' },
      /* the kit's one status line (IK.LoadWords) — the same words-that-change as the loads tray's rows */
      h(IK.LoadWords, { words: stepsOf(p.metric) }),
      p.value ? h('span', { className: 'ik-mla-back-val tabular-nums' }, p.value) : null);
  }
  /* glow: the steps change on the button's line, where the kind was (user, 2026-12-09: «в Glow додай зміну … тексту біля кнопки,
     що ніби щось вантажиться») */
  function GlowSteps(p) {
    var ref = R.useRef(null);
    R.useLayoutEffect(function () {
      var el = ref.current, card = el && el.parentElement, name = card && card.querySelector('h3'), foot = name && name.parentElement && name.parentElement.nextElementSibling;
      var slot = card && card.querySelector('.ik-mla-addslot');
      if (!foot) return;
      var cr = card.getBoundingClientRect(), fr = foot.getBoundingClientRect();
      el.style.top = Math.round(fr.top - cr.top - card.clientTop) + 'px';
      el.style.height = Math.round(fr.height) + 'px';
      el.style.left = Math.round(fr.left - cr.left - card.clientLeft) + 'px';
      el.style.right = Math.round(cr.right - (slot ? slot.getBoundingClientRect().left : fr.right) + 8) + 'px';
    }, []);
    return h('span', { ref: ref, className: 'ik-mla-gstepline', 'aria-hidden': true, style: { '--add-ms': ADD_MS + 'ms' } }, h(Steps, { metric: p.metric }));
  }
  IK.MxAddGlow = function MxAddGlow(p) {
    IK.mxAddAnim.use();
    if (!IK.mxAdding.is(p.id)) return null;
    var k = kindOf(p.id);
    /* the brand glow — the kit's GlowEdge (user, 2026-12-10: «затягнути це в кіт … аплайти потім на інші картки») — in the
       switch's tone */
    return [h(GlowSteps, { key: 's', metric: p.metric }),
      h(IK.GlowEdge, { key: 'g', tone: k === 'glowlight' ? 'light' : k === 'glowdeep' ? 'deep' : 'base' })];
  };

  IK.MxLoadAnim = function MxLoadAnim(p) {
    var variant = IK.mxLoadAnim.use();
    /* not on My metrics' rows: their trends just show (user, 2026-12-09: «забери анімацію з графіків на My Metrics») */
    var on = p.kind === 'rows' ? !still()   /* the Rows figure always runs up with a load, whatever the review variant (user, 2026-12-10: «при провантаженні датасета тут число змінюється + при додаванні») */
      : variant !== 'off' && !still() && p.kind !== 'cell';
    var ref = R.useRef(null), was = R.useRef(!!p.loading), seen = R.useRef(variant), mounted = R.useRef(false);
    var ps = R.useState(0), play = ps[0], setPlay = ps[1];
    R.useLayoutEffect(function () {
      /* arriving on screen counts as a flip (user, 2026-12-09: «вона мала запускатися в момент перемикання між екранами») */
      var arrived = was.current && !p.loading, flipped = (seen.current !== variant || !mounted.current) && !p.loading;
      was.current = !!p.loading; seen.current = variant; mounted.current = true;
      /* a flip replays only what has something to reveal (a trend or a chart; the Rows figure) — not a No data dash */
      var bare = flipped && p.kind !== 'rows' && !(ref.current && ref.current.querySelector(SLOTS));
      /* off for a frame first, so a reveal still running starts over */
      if (on && (arrived || flipped) && !bare) { setPlay(0); setTimeout(function () { setPlay(1); }, 20); }
    }, [p.loading, variant]);
    R.useEffect(function () {
      if (!play || p.kind === 'rows') return;
      place(ref.current);
      var stop = countUp(ref.current, variant === 'a' ? 500 : 250, 900);
      var t = setTimeout(function () { setPlay(0); }, ARRIVE);
      return function () { clearTimeout(t); stop(); };
    }, [play]);
    /* C on the Datasets row: the Rows figure runs up with the load, eased between the store's steps */
    var target = p.kind === 'rows' && on && p.loading ? Math.round((p.total || 0) * Math.min(100, p.pct || 0) / 100) : null;
    var rs = R.useState(target || 0), shown = rs[0], setShown = rs[1], from = R.useRef(0);
    R.useEffect(function () {
      if (target == null) return;
      var a = from.current, t0 = 0, raf = 0;
      function tick(now) { if (!t0) t0 = now; var t = Math.min(1, (now - t0) / 280); var n = Math.round(a + (target - a) * t); from.current = n; setShown(n); if (t < 1) raf = requestAnimationFrame(tick); }
      raf = requestAnimationFrame(tick);
      return function () { cancelAnimationFrame(raf); };
    }, [target]);

    if (!on) return p.children || null;   /* Off: the content as it was (its own No data / nothing while loading) */
    if (p.kind === 'rows') {
      if (!p.loading) return h('span', { ref: ref, className: 'ik-mla-rowsfig' }, p.children);   /* no green flash when it lands (user, 2026-12-10: «не підсвічуй зеленим як дозавантажило») */
      return h('span', { className: 'ik-mla-rowsfig is-loading', role: 'status', 'aria-label': 'Loading ' + (p.total || 0).toLocaleString('en-US') + ' rows' },
        /* the figure alone, counting up — no pulsing glyph beside it (user, 2026-12-10: «завелика анімація»); Last load's spinner says it loads */
        h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'primary', className: 'tabular-nums' }, shown.toLocaleString('en-US')));
    }
    if (p.loading) return h(Pending, { variant: variant, kind: p.kind });
    var det = p.kind === 'details', Tag = det ? 'div' : 'span';
    return h(Tag, { ref: ref, className: IK.cx('ik-mla-in', VCLS[variant], det ? 'is-details' : 'is-cell', play && 'is-arrive') },
      p.children,
      play && variant === 'a' && p.kind !== 'details' && p.points && p.points.length > 1 ? h(Points, { points: p.points }) : null,
      play && variant === 'b' ? h('span', { className: 'ik-mla-glow ik-mla-over is-out', 'aria-hidden': true }) : null,
      play && variant === 'c' ? h('span', { className: 'ik-mla-forge ik-mla-over is-out', 'aria-hidden': true }, [0, 1, 2].map(function (i) { return glyph('ik-mla-g ik-mla-g' + i, i); })) : null);
  };
})();
