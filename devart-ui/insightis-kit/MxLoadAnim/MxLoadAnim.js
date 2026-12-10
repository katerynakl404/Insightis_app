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
     the card, never in its flow, so nothing moves. Its own switch, "Add animation":
       flip           the card itself turns over (its neutral wrapper rotates — never a class on the DevartUI Card); on its
                      back the source, the metric's name, its figure drawn by its kind (Count bars, Value and Percentage a line,
                      Breakdown its parts), the steps and the value counting up; it turns back at the end
       the others play in the card's body (its description and kind fade back; the title stays, so it is clear WHICH
       metric) and say the steps, then the value, where the kind was:
       data           rows of the table it reads drift up, faint, their figures lighting up; the line draws through them
       mosaic         a grid of cells flickers like a table being read, then settles into the metric's columns
       pour           the body fills with a slow brand wave; when it settles, its surface becomes the trend
       grid           a fine grid shows behind the content from the button's corner, cells lighting up and out
       glow           the whole card, after Apple Intelligence's glow (user, 2026-12-09: «знайти кращі анімації» → «Apple
                      glow»): a ring of DevartUI's chart hues turns round the border, a blurred halo behind it
     Once added the button becomes Added and pops in (IK.mxAdding.just); a preview's Added stays until it replays. A preview plays on the switch (useDemo: nothing is
     added).
     IK.mxAddAnim                     the store: get · set · use · options (localStorage)
     IK.mxAdding.hold(id, fn, args)   first line of an add: true → held (fn(args) runs after ADD_MS), so return; Off → false
     IK.mxAdding.use()                a list that shows Add buttons subscribes (re-renders while one is being added)
     IK.mxAdding.is(id) · just(id)    being added · added a moment ago (the Added pop)
     IK.mxAdding.turnOf(id)           the class for the card's neutral wrapper (flip turns it, the others fade its body)
     IK.mxAdding.useDemo(id)          a list's first addable item plays on the switch
     h(IK.MxAddMoment, { id })        in place of the Add button while it is — the same button, busy
     h(IK.MxAddGlow, { id, metric })  the last child of the card (a relative D.Card): the moment's pictures */
  var ADD_MS = 10000, ADDS = ['off', 'glow', 'glowsoft', 'glowbrand', 'grid', 'flip', 'mosaic', 'pour', 'beam'], AKEY = 'insightis.addanim', addSubs = [];
  function readAdd() { try { var v = localStorage.getItem(AKEY); return ADDS.indexOf(v) >= 0 ? v : 'glowbrand'; } catch (e) { return 'glowbrand'; }   /* Glow brand by default (user, 2026-12-10: «обираємо варіант з Glow в брендових кольорах») */ }
  var addCur = readAdd();
  IK.mxAddAnim = {
    options: [{ value: 'off', label: 'Off' }, { value: 'glow', label: 'Glow' }, { value: 'glowsoft', label: 'Glow soft' }, { value: 'glowbrand', label: 'Glow brand' }, { value: 'grid', label: 'Grid' }, { value: 'flip', label: 'Flip' }, { value: 'mosaic', label: 'Mosaic' }, { value: 'pour', label: 'Pour' }, { value: 'beam', label: 'Beam' }],
    get: function () { return addCur; },
    set: function (v) { addCur = ADDS.indexOf(v) >= 0 ? v : 'off'; try { localStorage.setItem(AKEY, addCur); } catch (e) {} addSubs.slice().forEach(function (fn) { fn(addCur); }); },
    use: function () {
      var s = R.useState(addCur), setV = s[1];
      R.useEffect(function () { addSubs.push(setV); setV(addCur); return function () { addSubs = addSubs.filter(function (f) { return f !== setV; }); }; }, []);
      return s[0];
    }
  };
  var adding = {}, through = {}, justs = {}, asubs = [];
  function anotify() { asubs.slice().forEach(function (fn) { fn({}); }); }
  function justAdded(id, keep) { justs[id] = true; if (!keep) setTimeout(function () { delete justs[id]; anotify(); }, 1400); }
  /* how long a kind's moment runs: the mosaic ends as its last tile lands in the button, so Added follows at once (user,
     2026-12-09: «величезний проміжок часу між тим, щоб мозаїка розкрутилася і з'явилася кнопка додано») */
  /* the five quick ones run the three steps once, 1.8s each, and Added follows at once */
  function msOf(kind) { return kind === 'mosaic' ? 5400 : ADD_MS; }
  function play(id, kind, demo, fn, args) {
    if (adding[id]) clearTimeout(adding[id].timer);
    delete adding[id]; delete justs[id]; anotify();   /* off for a moment, so a running one starts over */
    setTimeout(function () {
      adding[id] = { kind: kind, demo: demo, timer: setTimeout(function () {
        delete adding[id];
        if (fn) { through[id] = true; try { fn.apply(null, args); } finally { delete through[id]; } }
        justAdded(id, demo); anotify();   /* a preview's Added stays (user, 2026-12-09: «не відстрибуй назад») until it replays */
      }, msOf(kind)) };
      anotify();
    }, 30);
  }
  IK.mxAdding = {
    hold: function (id, fn, args) {
      if (through[id] || addCur === 'off' || still()) return false;
      if (adding[id] && !adding[id].demo) return true;
      play(id, addCur, false, fn, args);   /* a real add during the preview takes over */
      return true;
    },
    /* the moment alone, nothing added (Add on a source not connected, in the concept): false when Off */
    demo: function (id) { if (addCur === 'off' || still()) return false; play(id, addCur, true); return true; },
    is: function (id) { return !!adding[id]; },
    just: function (id) { return !!justs[id]; },
    turnOf: function (id) { return !adding[id] || addCur === 'grid' ? '' :  addCur === 'glow' || addCur === 'glowsoft' || addCur === 'glowbrand' || addCur === 'beam' ? 'ik-mla-gsteps' : 'ik-mla-dissolve'; },   /* flip no longer turns the card (user, 2026-12-09: «забери … саме перегортання … просто промальовувати графік») */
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
        if (v === 'off' || !at || still() || (adding[at] && !adding[at].demo)) return;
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

  /* what the metric reads and shows: its trend (IK.mxrValueFor, MxRedesign's) and its value */
  function figuresOf(m) {
    var vf = IK.mxrValueFor ? IK.mxrValueFor(m) : { value: m.value, trend: m.trend };
    return { pts: (vf.trend || m.trend || [3, 4, 3, 5, 6, 5, 7, 8]).slice(-12), value: vf.value && vf.value !== '—' ? vf.value : null };
  }
  function stepsOf(m) {
    var what = m.kind === 'Count' || m.kind === 'Index' ? 'bars' : m.kind === 'Percentage' ? 'rate' : m.kind === 'Breakdown' ? 'breakdown' : 'trend';
    return ['Reading ' + ((m.tables || [])[0] || 'the data') + '…', 'Building the ' + what + '…', 'Adding to My metrics…'];
  }
  function Steps(p) {
    return h('span', { className: 'ik-mla-back-foot' },
      h('span', { className: 'ik-mla-steps' }, stepsOf(p.metric).map(function (t, i) {
        /* the whole phrase slides in, a light sweeps across it (user, 2026-12-09: letter by letter was «погана анімація») */
        return h('span', { key: i, style: { '--i': i } }, t);
      })),
      p.value ? h('span', { className: 'ik-mla-back-val tabular-nums' }, p.value) : null);
  }
  function seeded(m, i) { var s = 0; String(m.id || '').split('').forEach(function (c) { s = (s * 31 + c.charCodeAt(0)) % 9973; }); return ((s * (i + 7) * 9301 + 49297) % 233280) / 233280; }

  /* flip: the back */
  var VW = 300, VH = 64;
  function vizOf(m, pts, value) {
    var k = m.kind, g;
    /* a rate is a line too — not a ring (user, 2026-12-09: «фліп з графіком виглядала значно краще … дивно виглядає концепція з колом») */
    if (k === 'Count' || k === 'Index') {
      var max = Math.max.apply(null, pts), bw = VW / pts.length;
      return h('svg', { className: 'ik-mla-viz', viewBox: '0 0 ' + VW + ' ' + VH, preserveAspectRatio: 'none', 'aria-hidden': true },
        pts.map(function (v, i) { var bh = Math.max(4, v / max * (VH - 6)); return h('rect', { key: i, className: 'ik-mla-bar', x: i * bw + bw * .2, y: VH - bh, width: bw * .6, height: bh, rx: 2, style: { '--i': i } }); }));
    }
    if (k === 'Breakdown') {
      var parts = pts.slice(-4), sum = parts.reduce(function (a, b) { return a + b; }, 0), x = 0;
      return h('svg', { className: 'ik-mla-viz', viewBox: '0 0 ' + VW + ' ' + VH, preserveAspectRatio: 'none', 'aria-hidden': true },
        parts.map(function (v, i) { var w = v / sum * VW, r = h('rect', { key: i, className: 'ik-mla-part ik-mla-part' + i, x: x, y: VH / 2 - 8, width: Math.max(0, w - 3), height: 16, rx: 3, style: { '--i': i } }); x += w; return r; }));
    }
    g = D.sparklinePath ? D.sparklinePath(pts, VW, VH, { x: 6, top: 8, bottom: 4 }) : { line: '', area: '' };
    var clip = 'ik-mla-clip-' + String(m.id || 'm').replace(/[^w-]/g, '');
    return h('svg', { className: 'ik-mla-viz', viewBox: '0 0 ' + VW + ' ' + VH, preserveAspectRatio: 'none', 'aria-hidden': true },
      h('defs', null, h('clipPath', { id: clip }, h('rect', { className: 'ik-mla-reveal', x: 0, y: -10, width: VW, height: VH + 20 }))),
      h('g', { clipPath: 'url(#' + clip + ')' }, h('path', { className: 'ik-mla-back-area', d: g.area }), h('path', { className: 'ik-mla-back-line', d: g.line })));
  }
  function FlipBack(p) {
    var m = p.metric || {}, ref = R.useRef(null), f = figuresOf(m);
    return h('span', { ref: ref, className: 'ik-mla-back' },
      h('span', { className: 'ik-mla-back-src' }, h(IK.ConnectorMark, { connector: m.source, size: 'xs' }), h('span', null, m.source)),
      h('span', { className: 'ik-mla-back-name' }, m.name),
      /* the chart is printed (user, 2026-12-09: «можна цікавіше … в контексті появи графіку»): a faint grid comes up, then the
         chart opens left → right — the line and its wash, the bars rising in turn */
      h('span', { className: 'ik-mla-back-viz' },
        h('span', { className: 'ik-mla-grid', 'aria-hidden': true }, h('i', { style: { '--i': 0 } }), h('i', { style: { '--i': 1 } }), h('i', { style: { '--i': 2 } })),
        vizOf(m, f.pts, f.value)),   /* no scanner band (user, 2026-12-09: «виглядає дивно») — the chart opens left → right alone */
      h(Steps, { metric: m }));   /* no value at the end: a figure from nowhere reads as real data (user, 2026-12-09) */
  }

  /* the body pictures (data · mosaic · pour), on a stage over the card's body */
  var SW = 300, SH = 56;
  function linePath(pts) { return D.sparklinePath ? D.sparklinePath(pts, SW, SH, { x: 4, top: 6, bottom: 4 }) : { line: '', area: '', xy: [] }; }
  function svg(cls, kids) { return h('svg', { className: IK.cx('ik-mla-viz', cls), viewBox: '0 0 ' + SW + ' ' + SH, preserveAspectRatio: 'none', 'aria-hidden': true }, kids); }
  function dayBack(n) { var t = new Date(); t.setDate(t.getDate() - n); return t.toLocaleString('en-US', { month: 'short', day: '2-digit' }); }
  function pictureOf(kind, m, f, box) {
    var g = linePath(f.pts);
    if (kind === 'mosaic') {
      /* square cells, as many as the box holds — the rows and columns follow its real size, so a taller box has more rows,
         a narrower one fewer columns; never stretched (user, 2026-12-09: «різні висоти мали б мати різну кількість
         стовпчиків»). Measured first (box), drawn on the next frame */
      if (!box) return null;
      var CELL = Math.min(12, Math.max(4, Math.floor((box.h + 2) / 6))) /* at least 6 rows, so the columns differ in height */, cols = Math.max(6, Math.floor((box.w + 2) / CELL)), rws = Math.max(2, Math.floor((box.h + 2) / CELL));
      var max = Math.max.apply(null, f.pts), min = Math.min.apply(null, f.pts), cells = [], gw = cols * CELL - (CELL > 7 ? 2 : 1), gh = rws * CELL - (CELL > 7 ? 2 : 1);
      for (var c = 0; c < cols; c++) {
        var v = f.pts[Math.floor(c / cols * f.pts.length)], hgt = 1 + Math.round((v - min) / ((max - min) || 1) * (rws - 1));   /* the trend's range, not from zero — else a rate is one flat block */
        for (var r = 0; r < rws; r++) cells.push(h('rect', { key: c + '-' + r, className: rws - r <= hgt ? 'ik-mla-cell is-on' : 'ik-mla-cell is-off',
          x: c * CELL, y: r * CELL, width: CELL - (CELL > 7 ? 2 : 1), height: CELL - (CELL > 7 ? 2 : 1), rx: CELL > 7 ? 1.5 : .75, style: { '--d': (seeded(m, c * 7 + r) * 1.6).toFixed(2) + 's', '--s': (c / cols * 1.4 + (rws - r) / rws * .4).toFixed(2) + 's' } }));
      }
      return h('svg', { className: 'ik-mla-viz', viewBox: '0 0 ' + gw + ' ' + gh, preserveAspectRatio: 'xMidYMax meet', 'aria-hidden': true }, cells);
    }
    /* pour (user, 2026-12-09: «рідина … трохи заповнює, трохи не заповнює … концепція сирувата»): the liquid rises
       evenly to one level over the whole body, a few bubbles rising in it; then it settles — the waves still, and its
       surface takes the trend's shape: the same tint becomes the chart's wash, the line draws along its top */
    var wave = 'M0 6 C25 0 50 0 75 6 S125 12 150 6 S200 0 225 6 S275 12 300 6 S350 0 375 6 S425 12 450 6 S500 0 525 6 S575 12 600 6 V80 H0 Z';
    /* the liquid fills the chart's own shape, a mould drawn as a dashed outline first (user, 2026-12-09: «вода, яка просто
       піднімається, і непонятно, що вона там робить») — it rises inside the trend, then the line draws along its top */
    var cid = 'ik-mla-pc-' + String(m.id || 'x').replace(/[^a-z0-9]/gi, '');
    return svg('ik-mla-pour', [
      h('defs', { key: 'd' }, h('clipPath', { id: cid }, h('path', { d: g.area }))),
      h('path', { key: 'm', className: 'ik-mla-pourmould', d: g.line }),
      h('g', { key: 'w', clipPath: 'url(#' + cid + ')' }, h('g', { className: 'ik-mla-level' },
        h('path', { className: 'ik-mla-wave ik-mla-wave2', d: wave }), h('path', { className: 'ik-mla-wave', d: wave }) /* no bubbles: they meant nothing (user, 2026-12-09: «що за бульбашки») */)),
      h('path', { key: 'l', className: 'ik-mla-pourline', d: g.line, pathLength: 100 })]);
  }
  function BodyStage(p) {
    var m = p.metric || {}, ref = R.useRef(null), f = figuresOf(m), bx = R.useState(null), box = bx[0], setBox = bx[1];
    /* a backdrop behind the card's content (user, 2026-12-09: «дані на фоні з'являтися»; «бувають різні кількість строк …
       щоб все добре спрацьовувало і не відсовувалося»): from under the source row to the foot, whatever the name's lines;
       it clears under the name (--clear), so the name stays readable — which metric is being added; the steps sit on the
       button's line, centred on it, where the kind was (user: «текст мав вирівнюватися по кнопці?») */
    R.useLayoutEffect(function () {
      var el = ref.current, card = el && el.parentElement, name = card && card.querySelector('h3');
      if (!name) return;
      var cr = card.getBoundingClientRect(), top0 = cr.top + card.clientTop, head = card.firstElementChild.getBoundingClientRect();
      var foot = name.parentElement && name.parentElement.nextElementSibling, top = Math.round(head.bottom - top0 + 4);
      el.style.top = top + 'px';
      el.style.setProperty('--clear', Math.round(name.getBoundingClientRect().bottom - top0 - top) + 'px');
      if (foot) { var fr = foot.getBoundingClientRect(); el.style.paddingBottom = Math.round(cr.bottom - card.clientTop - fr.bottom) + 'px'; el.style.setProperty('--foot-h', Math.round(fr.height) + 'px'); }
      /* the chart's own box, in px (the mosaic counts its cells from it) */
      var pic = el.querySelector('.ik-mla-pic'), clear = parseFloat(el.style.getPropertyValue('--clear')) || 0;
      if (pic) { var pr = pic.getBoundingClientRect(); setBox({ w: Math.round(pr.width), h: Math.max(0, Math.round(pr.height - clear - 12)) }); }
    }, []);
    return h('span', { ref: ref, className: 'ik-mla-stage2', style: { '--add-ms': ADD_MS + 'ms' }, 'aria-hidden': true },
      h('span', { className: 'ik-mla-pic' }, pictureOf(p.kind, m, f, box)),
      h('span', { className: 'ik-mla-stagefoot' }, h(Steps, { metric: m })));
  }

  /* mosaic behind the content: sized from the card itself */
  function useBox(ref) {
    var b = R.useState(null);
    R.useLayoutEffect(function () { var el = ref.current; if (!el) return; var er = el.getBoundingClientRect(), card = el.parentElement, t = card && card.querySelector('h3'), ft = t && t.parentElement && t.parentElement.nextElementSibling;
      /* the body slot: below the title, above the footer (the mosaic builds there, never under text) */
      b[1]({ w: el.clientWidth, h: el.clientHeight, top: t ? t.getBoundingClientRect().bottom - er.top : 0, bottom: ft ? ft.getBoundingClientRect().top - er.top : el.clientHeight,
        btn: (function () { var bt = card && card.querySelector('.ik-mla-addslot, button'); if (!bt) return null; var r = bt.getBoundingClientRect(); return { x: r.left + r.width / 2 - er.left, y: r.top + r.height / 2 - er.top, left: r.left - er.left }; })() }); }, []);
    return b[0];
  }
  /* mosaic: a few patches of tiny cells, thick at the heart and scattering at the rim, off the text's side — not an even
     frame (user, 2026-12-09: «не мала займати все однаковим периметром, вона мала бути як плямами такими з мозаїки»);
     each patch grows from its heart, then its cells twinkle; one hue a patch */
  function MosaicBg(p) {
    var m = p.metric || {}, ref = R.useRef(null), box = useBox(ref), cells = [], C = 6;
    if (box) {
      var w = box.w, ht = box.h, HUE = ['ik-mla-mcell is-a', 'ik-mla-mcell is-b', 'ik-mla-mcell is-c'];
      /* the mosaic lays a figure, then folds into the button (user, 2026-12-09: «мала якось гармонійно вибудовувати
         фігурку, а потім … затягнутись в цю кнопку»): a rosette — a centre tile, then ring after ring, tiles turned along
         the circle and smaller outward, teal at the heart to violet at the rim; then the whole figure is drawn into the
         button, which turns Added. In the description's place, left of the button (the description and kind fade) */
      var right = box.btn ? box.btn.left - 12 : w - 16, top = box.top + 6, slotH = ht - 12 - top;
      var R0 = Math.max(18, Math.min(slotH / 2, 44)), cxc = 16 + (right - 16) / 2, cyc = top + slotH / 2;
      var RINGS = [[0, 1, 8], [.28, 6, 6.5], [.52, 12, 5.5], [.76, 18, 4.5], [1, 24, 3.5]];   /* [radius share, tiles, size] */
      RINGS.forEach(function (rg, ri) {
        for (var k = 0; k < rg[1]; k++) {
          var ang = (k / rg[1]) * Math.PI * 2 + ri * .35, rad = rg[0] * R0, sz = rg[2] * (R0 / 36);
          var tx = cxc + Math.cos(ang) * rad, ty = cyc + Math.sin(ang) * rad;
          cells.push(h('rect', { key: ri + '-' + k, className: 'ik-mla-mcell', 'data-tone': Math.floor(seeded(m, ri * 31 + k * 7) * 6),   /* each tile its own brand shade (user, 2026-12-09: «в відтінках нашого бренду, але трошки більше різноманітною») */   /* one brand hue, lighter ring by ring (user, 2026-12-09: «не зовсім зрозумів вибір кольорів») */ x: (tx - sz / 2).toFixed(1), y: (ty - sz / 2).toFixed(1), width: sz.toFixed(1), height: sz.toFixed(1), rx: (sz * .3).toFixed(1),   /* even rounded squares, upright (user: «по формі … дивними») */
            style: { '--tx': (Math.cos(ang) * 60).toFixed(0) + 'px', '--ty': (Math.sin(ang) * 40).toFixed(0) + 'px', '--rot': '90deg',
              '--tilt': (ang * 180 / Math.PI + 45).toFixed(0) + 'deg',   /* turned along the circle */
              '--g': (.3 + ri * .38 + k / rg[1] * .38).toFixed(2) + 's',   /* the heart first, then ring by ring */
              '--px': box.btn ? (box.btn.x - tx).toFixed(0) + 'px' : '0px', '--py': box.btn ? (box.btn.y - ty).toFixed(0) + 'px' : '0px',
              '--p': (3.7 + (4 - ri) * .16 + k / rg[1] * .16).toFixed(2) + 's' } }));   /* the rim folds in first, the heart last */
        }
      });
    }
    return h('span', { ref: ref, className: 'ik-mla-mosfx', 'aria-hidden': true, style: { '--add-ms': ADD_MS + 'ms' } },
      box ? h('svg', { width: box.w, height: box.h, viewBox: '0 0 ' + box.w + ' ' + box.h, 'aria-hidden': true }, h('g', { className: 'ik-mla-fig is-spin', style: figHome(box, cxc, cyc) }, cells)   /* a short pulse, then each tile spins off into the button (user, 2026-12-09: «коли вона розкручувалась, в кнопку було значно цікавіше», «пульсація … занадто довга») */) : null);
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
    return h('span', { ref: ref, className: 'ik-mla-gstepline', 'aria-hidden': true, style: { '--add-ms': msOf(addCur) + 'ms' } }, h(Steps, { metric: p.metric }));
  }
  /* a figure that builds, breathes while the data comes, then glides as one into the button and becomes its Added
     (user, 2026-12-09: «складалась, потім … пульсувала, і в момент, коли ми отримали дані, вона перейшла в ту секцію …
     гармонійніше вбудувалась»): its centre and the way home, for .ik-mla-fig */
  function figHome(box, cx, cy) {
    return { '--ox': cx.toFixed(0) + 'px', '--oy': cy.toFixed(0) + 'px', '--fx': box.btn ? (box.btn.x - cx).toFixed(0) + 'px' : '0px', '--fy': box.btn ? (box.btn.y - cy).toFixed(0) + 'px' : '0px' };
  }
  /* (a Layers concept built from the Insightis mark was tried and dropped — «виглядає дуже дивно», user 2026-12-09) */
  /* (Trace, Converge, Fill, Scramble and Blur were tried and dropped — «всі нові прибери», user 2026-12-10) */
  IK.MxAddGlow = function MxAddGlow(p) {
    IK.mxAddAnim.use();
    if (!IK.mxAdding.is(p.id)) return null;
    var k = kindOf(p.id);
    if (k === 'flip') return h('span', { className: 'ik-mla-flip', 'aria-hidden': true, style: { '--add-ms': ADD_MS + 'ms' } }, h(FlipBack, { metric: p.metric }));
    var ms = { '--add-ms': ADD_MS + 'ms' };
    if (k === 'mosaic') return h(MosaicBg, { metric: p.metric });
    if (k === 'grid') {
      var sq = [], m = p.metric || {}, G = 16;
      var HUES = ['ik-mla-gsq is-a', 'ik-mla-gsq is-b', 'ik-mla-gsq is-c'];   /* coloured squares that glow (user, 2026-12-09: «цікавіші кольорові квадратики … з гоу-ефектом») */
      /* a few, only in the corner the grid fills (user, 2026-12-09: «забагато … пересікаються з текстом або з лого») */
      for (var i = 0; i < 6; i++) sq.push(h('rect', { key: i, className: HUES[i % 3], x: (13 + Math.floor((i * .7548777 + seeded(m, 1)) % 1 * 7)) * G + 3, y: Math.floor((i * .5698403 + seeded(m, 2)) % 1 * 3) * G + 3,   /* spread evenly (an R2 sequence), not on a line */
        width: G - 5, height: G - 5, rx: 2, style: { '--d': (i * .3).toFixed(1) + 's' } }));   /* in turn, one after another */
      return h('span', { className: 'ik-mla-gridfx', 'aria-hidden': true, style: ms },   /* the grid is a corner, not the whole card (user, 2026-12-09: «не треба було грід кидати прямо на всю картку») */
        h('svg', { 'aria-hidden': true }, h('defs', null, h('pattern', { id: 'ik-mla-gp-' + p.id, width: G, height: G, patternUnits: 'userSpaceOnUse' },
          h('path', { className: 'ik-mla-gline', d: 'M' + G + ' .5H.5V' + G }))),
          h('rect', { width: '100%', height: '100%', fill: 'url(#ik-mla-gp-' + p.id + ')' }), sq));
    }
    /* no Glass: removed (user, 2026-12-09: «скло варіант можеш просто забрати») */
    /* two strengths side by side (user, 2026-12-09: «2 варіанта — яскравий і з меншою сатурацією»): Glow bright, Glow soft muted */
    /* in the brand's own tones, as the site's glow cards (Insightis site, .ins-card--glow--brand: a teal rim, a light along the
       top edge, a small soft glow, a wash from the top-left corner) — the rim turning, the top light running across (user,
       2026-12-10: «версію Glow в наших брендових тонах. Подивися на сайті») */
    /* Glow brand is the kit's GlowEdge now (user, 2026-12-10: «затягнути це в кіт … аплайти потім на інші картки») */
    if (k === 'glowbrand') return [h(GlowSteps, { key: 's', metric: p.metric }), h(IK.GlowEdge, { key: 'g' })];
    if (k === 'glow' || k === 'glowsoft') return [h(GlowSteps, { key: 's', metric: p.metric }), h('span', { key: 'g', className: k === 'glowsoft' ? 'ik-mla-aglow is-soft' : 'ik-mla-aglow is-bright', 'aria-hidden': true, style: { '--add-ms': ADD_MS + 'ms' } },
      h('span', { className: 'ik-mla-aglow-halo' }, h('span', { className: 'ik-mla-aglow-ring is-wide' })), h('span', { className: 'ik-mla-aglow-ring' }))];   /* the halo: a wide ring, blurred (blur on the wrapper, mask on the ring, so only the edge glows) */
    /* the current trends, picked for an Add (user, 2026-12-09: «фенсі, сучасні … подивися … Awards»):
       beam  — a border beam: one bright comet of light running round the card's edge while it adds
       (Dock and Burst were tried and dropped — «ні про що», user 2026-12-09) */
    if (k === 'beam') return [h(GlowSteps, { key: 's', metric: p.metric }), h('span', { key: 'b', className: 'ik-mla-aglow is-beam', 'aria-hidden': true, style: { '--add-ms': ADD_MS + 'ms' } },
      h('span', { className: 'ik-mla-aglow-halo' }, h('span', { className: 'ik-mla-aglow-ring is-wide' })), h('span', { className: 'ik-mla-aglow-ring' }))];
    /* (Flow, Sparkle and Meteors — after Magic UI / Aceternity — were tried and dropped: «виглядає прям дивно», user 2026-12-09) */
    return h(BodyStage, { key: k, kind: k, metric: p.metric });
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
