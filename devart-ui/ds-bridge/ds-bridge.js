/* ds-bridge (TEMPORARY) — parts of дизайн DevartUI (../Design system/devart.ui.react) that the vendored
   ds-bundle/ does not ship yet, with the SAME API on window.DevartUI, so the kit and the pages call D.<Name>
   as they will once the bundle is re-vendored. Loaded first by the insightis-kit loader
   (tools/build-index.mjs), ahead of the product kit.

   These four came up from the LinkAI kit for the Datasets + Metrics concepts (branch feat/linkai-promote,
   2026-12-06; user: "почати готувати макети просто з мостами а потім вже докинути компоненти"). Ports of
   src/components/StatusLine, CountDisclosure, SplitPane and Tree/tree-data.ts there.

   Each is guarded — bridge('<Name>', …) only fills a gap: once the bundle ships the part, the bridge is
   skipped and tools/check.mjs warns it is dead weight. To retire one: delete its bridge('<Name>', …); with
   none left delete this folder and re-run tools/build-index.mjs. */
(function () {
  'use strict';
  var D = window.DevartUI, R = window.React, h = R.createElement;
  function bridge(name, make) { if (!D[name]) D[name] = make(); }
  function cx() { return D.cn.apply(null, arguments); }

  /* Button flush (§214, 2026-12-08) — a borderless button's first ink on the text edge around it (a table column):
     the start padding pulled back, 3px more with a leading glyph, left-aligned. D.Button cannot be wrapped (the
     bundle's exports are read-only getters), so the prop goes through D.flush(props) at the call:
       h(D.Button, D.flush({ variant: 'primaryTertiary', size: 'xs', flush: true, leftSlot: … }), 'Add Metric')
     Once the bundle's Button takes flush, D.flush passes the props through untouched — then drop the D.flush(…)
     wrappers (grep "D.flush(") and this bridge. */
  bridge('flush', function () {
    var native = /FLUSH_START/.test(String(D.Button));
    var PAD = { xs: '0.5rem', sm: '0.75rem', md: '0.75rem', lg: '1rem', xl: '1.25rem' };
    return function flush(p) {
      if (native || !p.flush) { var q = Object.assign({}, p); if (!native) delete q.flush; return q; }
      var r = Object.assign({}, p); delete r.flush;
      var pad = PAD[p.size || 'md'], lead = !!(p.leftSlot || p.isLoading);
      /* flush 'end' (дизайн DevartUI, 2026-12-08): the end padding pulled back, the label's last letter on the end edge */
      if (p.flush === 'end') { r.style = Object.assign({ marginInlineEnd: 'calc(-1 * ' + pad + ')' }, p.style); return r; }
      r.align = 'left';
      r.style = Object.assign({ marginInlineStart: 'calc(-1 * (' + pad + (lead ? ' + 3px' : '') + '))' }, p.style);
      return r;
    };
  });

  /* TabsTrigger count (дизайн DevartUI master 63e0896, Tabs count) — a tab's count is the trigger's own Counter, size sm
     (16px; user, 2026-12-08: «ми ж домовлялись менші щоб були в табах»); countLabel spoken in place of the digits.
     The vendored TabsTrigger has no count yet and cannot be wrapped (read-only getters), so the props go through
     D.tabCount(props), the label as props.children:
       h(D.TabsTrigger, D.tabCount({ value: 'mine', count: 3, countLabel: '3 metrics', children: 'My metrics' }))
     Once the bundle's TabsTrigger draws it, D.tabCount passes the props through — then drop the wrappers
     (grep "D.tabCount(") and this bridge. */
  bridge('tabCount', function () {
    var native = /tabs-trigger-count/.test(String(D.TabsTrigger.render || D.TabsTrigger));
    return function tabCount(p) {
      if (native || p.count == null) { var q = Object.assign({}, p); if (!native) { delete q.count; delete q.countLabel; } return q; }
      var r = Object.assign({}, p); delete r.count; delete r.countLabel;
      r.children = [p.children,
        h(D.Counter, { key: 'n', size: 'sm', 'data-slot': 'tabs-trigger-count',
          'aria-hidden': p.countLabel ? true : undefined }, p.count),
        p.countLabel ? h('span', { key: 'l', className: 'sr-only' }, p.countLabel) : null];
      return r;
    };
  });

  /* PageHeader titleBadge (дизайн DevartUI §223, 2026-12-08) — the title's chip drawn by the header at one size, LinkAI's:
     Badge secondary lg rounded-full, titleBadgeIcon its leftSlot, after titleRight. D.PageHeader cannot be wrapped, so
     the props go through D.titleBadge(props); once the bundle's PageHeader takes titleBadge it passes them through —
     then drop the wrapper (grep "D.titleBadge(") and this bridge. */
  bridge('titleBadge', function () {
    var native = /page-header-title-badge/.test(String(D.PageHeader));
    return function titleBadge(p) {
      var r = Object.assign({}, p);
      if (native) return r;
      delete r.titleBadge; delete r.titleBadgeIcon;
      if (!p.titleBadge) return r;
      /* a long name ellipsizes at 16rem, the whole of it in the tooltip (§223) */
      var chip = h(D.Badge, { variant: 'secondary', size: 'lg', rounded: 'full', leftSlot: p.titleBadgeIcon || undefined, className: 'max-w-64',
        title: typeof p.titleBadge === 'string' ? p.titleBadge : undefined, 'data-slot': 'page-header-title-badge' }, p.titleBadge);
      r.titleRight = p.titleRight ? h('span', { className: 'flex items-center gap-2' }, p.titleRight, chip) : chip;
      return r;
    };
  });

  /* Alert bleed (дизайн DevartUI §225, 2026-12-08) — a strip across a surface, edge to edge: no radius, no side
     borders. D.Alert cannot be wrapped, so the prop goes through D.bleed(props) at the call:
       h(D.Alert, D.bleed({ variant: 'warning', bleed: true, description: …, actions: … }))
     Once the bundle's Alert takes bleed, D.bleed passes the props through — then drop the wrappers and this bridge. */
  bridge('bleed', function () {
    var native = /border-x-0/.test(String(D.Alert)) || /bleed/.test(String(D.alertVariants || ''));
    return function bleed(p) {
      var r = Object.assign({}, p);
      if (native) return r;
      delete r.bleed;
      if (p.bleed) r.className = cx('rounded-none border-0', p.className);
      return r;
    };
  });

  /* ListPageLayout pinnedHeader (дизайн DevartUI §224, 2026-12-08) — the header sticky and condensing at every width
     (a form page: New dataset), not only below lg. D.ListPageLayout cannot be wrapped, so the props go through a hook
     at the call: h(D.ListPageLayout, D.usePinnedHeader({ …, pinnedHeader: true })). It watches the scroll element
     (onScrollElementChange) and hands condensed to the stickyHeader render function; ds-bridge.css pins it from lg and
     tightens its inset. Once the bundle's ListPageLayout takes pinnedHeader the hook passes the props through — then
     drop the D.usePinnedHeader(…) wrappers and this bridge. */
  bridge('usePinnedHeader', function () {
    var native = /pinnedHeader/.test(String(D.ListPageLayout));
    return function usePinnedHeader(p) {
      var es = R.useState(null), el = es[0], setEl = es[1];
      var cs = R.useState(false), past = cs[0], setPast = cs[1];
      var on = !native && !!p.pinnedHeader;
      R.useEffect(function () {
        if (!on || !el) return;
        var after = p.condenseAfter || 60;
        /* a gap between the two thresholds: the header getting shorter moves the list up, and without it a page
           parked at the threshold would flicker (as §133 says of the layout's own) */
        function check() { var t = el.scrollTop; setPast(function (v) { return v ? t > after - 40 : t > after; }); }
        el.addEventListener('scroll', check, { passive: true });
        check();
        /* its height as --list-header-height at every width, as §224's layout publishes it: what pins under the header
           (a form's preview) follows it as it condenses (user, 2026-12-08: «що за величезний геп») */
        var head = el.querySelector('[data-slot="list-page-layout-header"]'), ro = null;
        function size() { if (head) el.style.setProperty('--list-header-height', head.offsetHeight + 'px'); }
        if (head && typeof ResizeObserver !== 'undefined') { ro = new ResizeObserver(size); ro.observe(head); }
        size();
        return function () { el.removeEventListener('scroll', check); if (ro) ro.disconnect(); el.style.removeProperty('--list-header-height'); };
      }, [on, el]);
      if (native) return p;
      var r = Object.assign({}, p); delete r.pinnedHeader;
      if (!on) return r;
      r.onScrollElementChange = function (x) { setEl(x); if (p.onScrollElementChange) p.onScrollElementChange(x); };
      r.stickyHeaderClassName = cx(p.stickyHeaderClassName, 'ds-pinned-head', past && 'is-condensed');
      var sh = p.stickyHeader;
      r.stickyHeader = function (s) { var st = { condensed: !!(s && s.condensed) || past }; return typeof sh === 'function' ? sh(st) : sh; };
      return r;
    };
  });

  /* TableGroupTitle (дизайн DevartUI §221, 2026-12-08) — the head of a group of rows: toggle, icon, the name (an
     entity link with href / onNameClick, its click kept off the row), count / countLabel (the tab's Counter) and
     actions at the end of the line. Same API; deleted when the bundle ships it. */
  bridge('TableGroupTitle', function () {
    return function TableGroupTitle(p) {
      var linked = p.href !== undefined || p.onNameClick !== undefined;
      function follow(e) { e.stopPropagation(); if (!p.onNameClick) return; if (!p.href) e.preventDefault(); p.onNameClick(e); }
      return h('div', { 'data-slot': 'table-group-title', className: cx('flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1', p.className) },
        /* toggle + mark as one lead at gap-1 (дизайн DevartUI §221, 2026-12-08: «велика дистанція») */
        p.toggle && p.icon ? h('span', { 'data-slot': 'table-group-title-lead', className: 'flex shrink-0 items-center gap-1' }, p.toggle,
          h('span', { 'data-slot': 'table-group-title-icon', className: 'flex shrink-0' }, p.icon)) : p.toggle || null,
        !p.toggle && p.icon ? h('span', { 'data-slot': 'table-group-title-icon', className: 'flex shrink-0' }, p.icon) : null,
        h(D.Typography, { element: 'span', textStyle: 'title14', textColor: 'primary', className: 'flex min-w-0' },
          linked ? h(D.LinkButton, { variant: 'inherit', href: p.href, onClick: follow, 'data-slot': 'table-group-title-link', className: 'min-w-0 truncate font-semibold' }, p.name)
            : h('span', { className: 'min-w-0 truncate' }, p.name)),
        p.count !== undefined ? h(D.Counter, { 'aria-hidden': p.countLabel ? true : undefined }, p.count) : null,
        p.count !== undefined && p.countLabel ? h('span', { className: 'sr-only' }, p.countLabel) : null,
        p.actions ? h('div', { 'data-slot': 'table-group-title-actions', className: 'ms-auto flex shrink-0 items-center gap-1' }, p.actions) : null);
    };
  });

  /* StatusLine — a state said as a sentence: StatusMark and the words, an Alert without its box. The glyph sits
     on the first line (a 20px slot); a tone outside the three falls back to the note. */
  bridge('StatusLine', function () {
    var TONES = { neutral: 1, warning: 1, error: 1 };
    return function StatusLine(p) {
      var tone = TONES[p.variant] ? p.variant : 'neutral';
      var rest = Object.assign({}, p); delete rest.variant; delete rest.children; delete rest.className;
      return h('div', Object.assign({ 'data-slot': 'status-line', className: cx('flex items-start gap-2', p.className) }, rest),
        h('span', { 'data-slot': 'status-line-mark', className: 'flex h-5 shrink-0 items-center' }, h(D.StatusMark, { variant: tone })),
        h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'primary', 'data-slot': 'status-line-text', className: 'min-w-0 text-pretty' }, p.children));
    };
  });

  /* CountDisclosure — a count that opens what it counts ("3 metrics ⌄"): Button tertiary xs, left-aligned, its
     start pulled back onto the column's text edge (-ms-2), the label truncating in a table cell; the press does
     not reach the row. Pass it as a menu's trigger (asChild). */
  bridge('CountDisclosure', function () {
    var chevron = h('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none',
      stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' }, h('path', { d: 'm6 9 6 6 6-6' }));
    return R.forwardRef(function CountDisclosure(p, ref) {
      var rest = Object.assign({}, p); delete rest.label; delete rest.spoken; delete rest.className; delete rest.onClick;
      return h(D.Button, Object.assign({
        ref: ref, 'data-slot': 'count-disclosure', variant: 'tertiary', size: 'xs', align: 'left', 'aria-label': p.spoken,
        rightSlot: chevron, className: cx('min-w-0 ik-bridge-count', p.className)
      }, rest, {
        onClick: function (e) { e.stopPropagation(); if (p.onClick) p.onClick(e); }
      }), h('span', { 'data-slot': 'count-disclosure-label', className: 'min-w-0 truncate' }, p.label));
    });
  });

  /* SplitPane — a list beside what is picked in it: the list at listWidth (20rem), pinned between stickyTop and
     stickyBottom and scrolling on its own; head and foot stay put; below stackBelow (md) the two stack. pin 'content'
     (§211, 2026-12-08): the list flows with the page and the content pins instead — a form beside a preview. pin 'both'
     (Insightis 2026-12-09, NOT in дизайн DevartUI yet — the form scrolls on its own beside the preview, user: «ліва
     сторона з формою мала б скролитись окремо»): both sides pinned, one height, each scrolling inside — their bottoms meet. */
  bridge('SplitPane', function () {
    return function SplitPane(p) {
      var stacked = D.useMaxWidth(p.stackBelow || D.BREAKPOINTS.md);
      var top = p.stickyTop || '0px', bottom = p.stickyBottom || '0px', view = p.viewHeight || '100vh';
      var pinBoth = p.pin === 'both', pinContent = p.pin === 'content' || pinBoth;
      var span = 'calc(' + view + ' - ' + top + ' - ' + bottom + ')';
      /* both pinned: at most the window's height, never stretched to it — a short form keeps its footer right under it (user, 2026-12-09: «нашо футер штучно опущено») */
      var pinned = { top: top, maxHeight: span };
      var head = p.head ? h('div', { 'data-slot': 'split-pane-head', className: 'shrink-0 border-stroke border-b' }, p.head) : null;
      var foot = p.foot ? h('div', { 'data-slot': 'split-pane-foot', className: 'shrink-0' }, p.foot) : null;
      return h('div', { 'data-slot': 'split-pane', 'data-stacked': stacked || undefined,
        className: cx('flex border-stroke', p.ruled === false ? '' : 'border-t', stacked ? 'flex-col' : '', p.className) },   /* ruled (§209): off when first in its card */
        h('div', { 'data-slot': 'split-pane-list', className: cx('flex shrink-0 flex-col border-stroke', stacked ? 'border-b' : 'border-r'),
          style: stacked ? undefined : { width: p.listWidth || '20rem' } },
          stacked || (pinContent && !pinBoth) ? h(R.Fragment, null, head, p.list, foot)
            : h('div', { className: 'sticky flex flex-col', style: pinned },
              head, h(D.ScrollShadow, { className: 'flex min-h-0 flex-col', isEnabled: !pinBoth /* a form beside a preview: no fade at its edge (user, 2026-12-09: «що це за розмиття?») */ }, p.list), foot)),
        h('div', { 'data-slot': 'split-pane-content', className: 'flex min-w-0 flex-1 flex-col' },
          pinContent && !stacked ? h('div', { className: 'sticky flex flex-col', style: pinned }, h(D.ScrollShadow, { className: 'flex min-h-0 flex-1 flex-col', isEnabled: !pinBoth }, p.children)) : p.children));
    };
  });

  /* Tree's caller half — pruneTree (search), filterTree (filter), useTreeState (open / read / folded after a
     search). Nodes are { key, name, children }; kept nodes are copies marked `forced` when kept for what they hold. */
  function has(name, q) { return String(name).toLowerCase().indexOf(q) !== -1; }
  function holdsMatch(node, q) { return node.children.some(function (c) { return has(c.name, q) || holdsMatch(c, q); }); }
  function prune(node, q, inMatch) {
    if (inMatch || has(node.name, q)) {
      var children = node.children.map(function (c) { return prune(c, q, true); });
      return holdsMatch(node, q) ? Object.assign({}, node, { children: children, forced: true }) : Object.assign({}, node, { children: children });
    }
    var kids = node.children.map(function (c) { return prune(c, q, false); }).filter(Boolean);
    return kids.length ? Object.assign({}, node, { children: kids, forced: true }) : null;
  }
  bridge('pruneTree', function () {
    return function pruneTree(node, query) {
      var q = String(query || '').trim().toLowerCase();
      return q ? prune(node, q, false) : node;
    };
  });
  bridge('filterTree', function () {
    return function filterTree(node, keep) {
      var kids = node.children.map(function (c) { return filterTree(c, keep); }).filter(Boolean);
      var self = keep(node);
      if (!self && !kids.length) return null;
      return Object.assign({}, node, { children: kids, forced: node.forced || (!self && kids.length > 0) });
    };
  });
  bridge('useTreeState', function () {
    function without(set, key) { var n = new Set(set); n.delete(key); return n; }
    function adding(set, key) { return new Set(set).add(key); }
    return function useTreeState(initialOpen, o) {
      o = o || {};
      var own = R.useRef(null); if (!own.current) own.current = new Set();
      var loaded = o.loaded || own.current;
      var so = R.useState(function () { var k = new Set(initialOpen || []); k.forEach(function (x) { loaded.add(x); }); return k; });
      var open = so[0], setOpen = so[1];
      var sl = R.useState(function () { return new Set(); }), loading = sl[0], setLoading = sl[1];
      var sc = R.useState(function () { return new Set(); }), closed = sc[0], setClosed = sc[1];
      function read(node) {
        setLoading(function (s) { return adding(s, node.key); });
        return Promise.resolve(o.load ? o.load(node) : undefined).then(function () {
          loaded.add(node.key); setLoading(function (s) { return without(s, node.key); });
        });
      }
      return {
        open: open, closed: closed, loading: loading,
        isOpen: function (node) { return node.forced ? !closed.has(node.key) : open.has(node.key); },
        toggle: function (node) {
          if (node.forced) { setClosed(function (s) { return s.has(node.key) ? without(s, node.key) : adding(s, node.key); }); return; }
          if (open.has(node.key)) { setOpen(function (s) { return without(s, node.key); }); return; }
          var must = !!o.load && (o.needsLoad ? o.needsLoad(node) : !loaded.has(node.key));
          if (!must) { setOpen(function (s) { return adding(s, node.key); }); return; }
          read(node).then(function () { setOpen(function (s) { return adding(s, node.key); }); });
        },
        refresh: function (node) { return read(node); },
        reopen: function () { setClosed(function (s) { return s.size ? new Set() : s; }); }
      };
    };
  });
  /* TableRowName — the name cell of a list row (§213, from LinkAI's RowName): label14 primary, truncated with the whole name
     on hover; href = a real anchor stretched over the cell; second = the body12 secondary line under it; children beside it,
     never squeezed, above the anchor. */
  bridge('TableRowName', function () {
    function self(t) { return t; }
    return function TableRowName(p) {
      var text = p.href
        ? h(D.Typography, { element: 'a', href: p.href, textStyle: 'label14', textColor: 'primary', className: 'min-w-0 truncate after:absolute after:inset-0' }, p.name)
        : h(D.Typography, { element: 'span', textStyle: 'label14', textColor: 'primary', className: 'min-w-0 truncate' }, p.name);
      var line = h('div', { 'data-slot': 'table-row-name', className: cx('flex min-w-0 items-center gap-2', !p.second && p.className) },
        h('span', { className: 'flex min-w-0' }, h(D.TruncatedTitleTooltip, { title: p.name, getTruncationTarget: self }, text)),
        p.children ? h('span', { 'data-slot': 'table-row-name-aside', className: 'relative z-10 flex shrink-0 items-center gap-2' }, p.children) : null);
      if (!p.second) return line;
      return h('div', { className: cx('flex min-w-0 flex-col', p.className) }, line,
        h('span', { 'data-slot': 'table-row-name-second', className: 'flex min-w-0' },
          h(D.TruncatedTitleTooltip, { title: typeof p.second === 'string' ? p.second : '', getTruncationTarget: self },
            h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' }, p.second))));
    };
  });

  /* ── Promoted from the Insightis kit (дизайн DevartUI §215–§217, 2026-12-08) ── ports of src/components/Sparkline,
     DeltaBadge and LineChart. Colours are inline (hsl(var(--token))) where the bundle's CSS has no compiled class for
     them. The NEW PROPS of existing parts from the same round — ChoiceCard `media` (§219), TableRow
     `variant="group"` and TableHead/TableCell `hideBelow` (§220), LinkButton `variant="inherit"` (§201) — cannot be
     bridged (the bundle's exports are read-only getters): the kit keeps its own way for them until the bundle is
     re-vendored, then switches. Counter's growth (§218) is the CSS bridge in ds-bridge.css. */
  var INK = { brand: 'hsl(var(--brand-primary))', quiet: 'hsl(var(--ink-inactive))', card: 'hsl(var(--surface-card))', stroke: 'hsl(var(--stroke-border))' };
  function fix(n) { return n.toFixed(1); }

  /* sparklinePath(points, width, height, padding) → { line, area, xy }: a cardinal spline (tension ½) whose control
     points are clamped to the y range of the two points they join — never bulges past the data. */
  bridge('sparklinePath', function () {
    return function sparklinePath(points, width, height, padding) {
      var p = padding == null ? 0 : padding;
      var pad = typeof p === 'number' ? { x: p, top: p, bottom: p } : { x: p.x || 0, top: p.top || 0, bottom: p.bottom || 0 };
      if (!points || points.length < 2) return { line: '', area: '', xy: [] };
      var min = Math.min.apply(null, points), max = Math.max.apply(null, points), span = max - min || 1;
      var step = (width - pad.x * 2) / (points.length - 1);
      var xy = points.map(function (v, i) { return [pad.x + i * step, pad.top + (1 - (v - min) / span) * (height - pad.top - pad.bottom)]; });
      function at(i) { return xy[Math.max(0, Math.min(xy.length - 1, i))]; }
      var first = at(0), last = at(xy.length - 1);
      var line = 'M' + fix(first[0]) + ' ' + fix(first[1]);
      for (var i = 0; i < xy.length - 1; i++) {
        var p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2);
        var lo = Math.min(p1[1], p2[1]), hi = Math.max(p1[1], p2[1]);
        var c1y = Math.min(hi, Math.max(lo, p1[1] + (p2[1] - p0[1]) / 6));
        var c2y = Math.min(hi, Math.max(lo, p2[1] - (p3[1] - p1[1]) / 6));
        line += ' C' + fix(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + fix(c1y) + ' ' + fix(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + fix(c2y) + ' ' + fix(p2[0]) + ' ' + fix(p2[1]);
      }
      var base = height - pad.bottom;
      return { line: line, area: line + ' L' + fix(last[0]) + ' ' + base + ' L' + fix(first[0]) + ' ' + base + ' Z', xy: xy };
    };
  });

  /* Sparkline — a trend beside the number it qualifies: variant brand · current (quiet line, brand dot) · muted (no dot). */
  bridge('Sparkline', function () {
    return function Sparkline(p) {
      var pts = p.points || [], w = p.width || 84, hgt = p.height || 26, variant = p.variant || 'brand';
      if (pts.length < 2) return null;
      var dot = variant === 'current', ink = variant === 'brand' ? INK.brand : INK.quiet;
      var g = D.sparklinePath(pts, w, hgt, { x: dot ? 5 : 2, top: 5, bottom: 3 }), last = g.xy[g.xy.length - 1];
      var rest = Object.assign({}, p); ['points', 'width', 'height', 'variant', 'area', 'label', 'className'].forEach(function (k) { delete rest[k]; });
      return h('svg', Object.assign({ 'data-slot': 'sparkline', 'data-variant': variant, width: w, height: hgt, viewBox: '0 0 ' + w + ' ' + hgt,
        role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : true,
        className: cx('block shrink-0 overflow-visible', p.className), style: { stroke: ink } }, rest),
        p.area ? h('path', { 'data-slot': 'sparkline-area', d: g.area, stroke: 'none', style: { fill: ink, fillOpacity: 0.1 } }) : null,
        h('path', { 'data-slot': 'sparkline-line', d: g.line, fill: 'none', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        dot ? h('circle', { 'data-slot': 'sparkline-dot', cx: last[0], cy: last[1], r: 3, strokeWidth: 2, style: { fill: INK.brand, stroke: INK.card } }) : null);
    };
  });

  bridge('deltaDirection', function () { return function deltaDirection(v) { return v > 0 ? 'up' : v < 0 ? 'down' : 'flat'; }; });
  bridge('percentChange', function () {
    return function percentChange(prev, cur) {
      if (!isFinite(prev) || !isFinite(cur) || prev === 0) return null;
      return (cur - prev) / Math.abs(prev) * 100;
    };
  });

  /* DeltaBadge — "+4.2% vs Nov": a Badge with an arrow, coloured by whether the move is GOOD (goodWhen), never by
     direction alone; muted = secondary whatever the direction; flat = secondary and a dash. */
  bridge('DeltaBadge', function () {
    function glyph(d) {
      var paths = d === 'up' ? [h('path', { key: 1, d: 'm5 12 7-7 7 7' }), h('path', { key: 2, d: 'M12 19V5' })]
        : d === 'down' ? [h('path', { key: 1, d: 'M12 5v14' }), h('path', { key: 2, d: 'm19 12-7 7-7-7' })] : [h('path', { key: 1, d: 'M5 12h14' })];
      return h('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
        strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true', 'data-slot': 'delta-badge-arrow' }, paths);
    }
    return function DeltaBadge(p) {
      var d = D.deltaDirection(p.value), good = p.goodWhen || 'up';
      var verdict = d === 'flat' ? 'neutral' : d === good ? 'good' : 'bad';
      var variant = p.muted || verdict === 'neutral' ? 'secondary' : verdict === 'good' ? 'success' : 'error';
      var fmt = p.format || function (m) { return m.toFixed(1) + '%'; };
      var rest = Object.assign({}, p); ['value', 'goodWhen', 'format', 'muted', 'children', 'className'].forEach(function (k) { delete rest[k]; });
      return h(D.Badge, Object.assign({ size: 'sm', rounded: 'full' }, rest, { 'data-slot': 'delta-badge', 'data-direction': d,
        'data-verdict': p.muted ? 'neutral' : verdict, variant: variant, leftSlot: glyph(d), className: cx('tabular-nums', p.className) }),
        ({ up: '+', down: '\u2212', flat: '' })[d] + fmt(Math.abs(p.value)) + (p.children ? ' ' : ''), p.children || null);
    };
  });

  /* LineChart — one series over its points: 2px line on a 10% wash, a hairline base, ticks under it, the latest
     point marked; a crosshair + tooltip under the pointer, ← → Home End Esc from the keyboard, read out politely. */
  bridge('LineChart', function () {
    var W = 480, PAD = { x: 6, top: 12, bottom: 6 };
    function defaultTicks(n) {
      if (n <= 5) return Array.from({ length: n }, function (_, i) { return i; });
      var out = []; for (var k = 0; k < 5; k++) { var v = Math.round(k * (n - 1) / 4); if (out.indexOf(v) === -1) out.push(v); } return out;
    }
    return function LineChart(p) {
      var a = R.useState(null), active = a[0], setActive = a[1];
      var sp = R.useState(false), spoken = sp[0], setSpoken = sp[1];
      var data = p.data || [], n = data.length, height = p.height || 132, variant = p.variant || 'brand';
      var format = p.format || function (v) { return v.toLocaleString(); };
      if (n < 2) return null;
      var ink = variant === 'muted' ? INK.quiet : INK.brand;
      var g = D.sparklinePath(data.map(function (d) { return d.value; }), W, height, PAD);
      function clamp(i) { return Math.max(0, Math.min(n - 1, i)); }
      var at = active == null ? n - 1 : clamp(active), pt = g.xy[at];
      var left = pt[0] / W * 100, top = pt[1] / height * 100, cur = data[at];
      function pick(e) {
        var b = e.currentTarget.getBoundingClientRect(); if (!b.width) return;
        var x = (e.clientX - b.left) / b.width * W;
        setSpoken(false); setActive(clamp(Math.round((x - PAD.x) / (W - PAD.x * 2) * (n - 1))));
      }
      function key(e) {
        var next = e.key === 'ArrowLeft' ? Math.max(0, at - 1) : e.key === 'ArrowRight' ? Math.min(n - 1, active == null ? n - 1 : at + 1)
          : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : undefined;
        if (next !== undefined) { e.preventDefault(); setSpoken(true); setActive(next); } else if (e.key === 'Escape') setActive(null);
      }
      var rest = Object.assign({}, p); ['data', 'label', 'format', 'ticks', 'variant', 'height', 'className'].forEach(function (k) { delete rest[k]; });
      return h('div', Object.assign({ 'data-slot': 'line-chart', 'data-variant': variant, className: cx('flex flex-col gap-1.5', p.className) }, rest),
        h('div', { 'data-slot': 'line-chart-plot', role: 'img', tabIndex: 0, className: 'relative rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
          'aria-label': p.label + ', ' + data[0].label + ' to ' + data[n - 1].label + ': from ' + format(data[0].value) + ' to ' + format(data[n - 1].value) + '. Use the arrow keys to read each point.',
          style: { height: height, cursor: 'crosshair' },
          onPointerMove: pick, onPointerLeave: function () { setActive(null); }, onKeyDown: key, onBlur: function () { setActive(null); } },
          h('svg', { viewBox: '0 0 ' + W + ' ' + height, preserveAspectRatio: 'none', 'aria-hidden': 'true', className: 'block size-full overflow-visible' },
            h('line', { 'data-slot': 'line-chart-baseline', x1: 0, x2: W, y1: height - PAD.bottom, y2: height - PAD.bottom, vectorEffect: 'non-scaling-stroke', strokeWidth: 1, style: { stroke: INK.stroke } }),
            h('path', { 'data-slot': 'line-chart-area', d: g.area, stroke: 'none', style: { fill: ink, fillOpacity: 0.1 } }),
            h('path', { 'data-slot': 'line-chart-line', d: g.line, fill: 'none', vectorEffect: 'non-scaling-stroke', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', style: { stroke: ink } }),
            active != null ? h('line', { 'data-slot': 'line-chart-crosshair', x1: pt[0], x2: pt[0], y1: 0, y2: height - PAD.bottom, vectorEffect: 'non-scaling-stroke', strokeWidth: 1, style: { stroke: INK.quiet } }) : null),
          h('span', { 'data-slot': 'line-chart-dot', 'aria-hidden': true, className: 'pointer-events-none absolute -mt-1 -ml-1 size-2 rounded-full ring-2 ring-surface-card',
            style: { left: left + '%', top: top + '%', background: ink } }),
          active != null ? h('span', { 'data-slot': 'line-chart-tooltip', 'aria-hidden': true,
            className: 'pointer-events-none absolute top-0 z-10 flex flex-col gap-0.5 whitespace-nowrap rounded-md border border-stroke bg-surface-card px-2 py-1.5 shadow-overlay-soft',
            style: { left: left + '%', transform: left > 60 ? 'translateX(calc(-100% - 0.5rem))' : 'translateX(0.5rem)' } },
            h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, cur.label),
            h(D.Typography, { element: 'span', textStyle: 'title14', textColor: 'primary', className: 'tabular-nums' }, format(cur.value))) : null),
        h('span', { 'data-slot': 'line-chart-live', 'aria-live': 'polite', className: 'sr-only' }, active != null && spoken ? cur.label + ': ' + format(cur.value) : ''),
        h('div', { 'data-slot': 'line-chart-axis', 'aria-hidden': true, className: 'relative h-4' },
          (p.ticks || defaultTicks(n)).filter(function (i) { return i >= 0 && i < n; }).map(function (i) {
            return h(D.Typography, { key: i, element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'absolute whitespace-nowrap',
              style: { left: g.xy[i][0] / W * 100 + '%', transform: i === 0 ? 'none' : i === n - 1 ? 'translateX(-100%)' : 'translateX(-50%)' } }, data[i].tick || data[i].label);
          })));
    };
  });

  /* Action option (§223, 2026-12-09) — the list's action row, "+ Create New Connection": an option with
     variant: 'accent' and a leading icon draws in DropdownMenuItem's accent ink (link colour, medium). In дизайн
     DevartUI Select and Autocomplete read the two fields off the option; the vendored bundle draws every option
     alike. D.Autocomplete cannot be wrapped (read-only getters), so its props go through D.actionOptions(props):
       h(D.Autocomplete, D.actionOptions({ options: [...rows, { id: 'new', label: 'Create New Connection', variant: 'accent', icon }], … }))
     Once the bundle ships optionItemVariants, D.actionOptions passes the props through — then drop the wrappers
     (grep "D.actionOptions(") and this bridge. The ink itself: ds-bridge.css [data-variant="accent"][role="option"]. */
  bridge('actionOptions', function () {
    var native = !!D.optionItemVariants;
    return function actionOptions(p) {
      if (native || !(p.options || []).some(function (o) { return o && o.variant === 'accent'; })) return p;
      var own = p.renderOption, label = p.getOptionLabel || function (o) { return o.label; };
      return Object.assign({}, p, { renderOption: function (o, st) {
        if (o.variant === 'accent') return h('span', { 'data-variant': 'accent', className: 'flex w-full items-center gap-2.5' }, o.icon || null, h('span', { className: 'flex-1 truncate' }, label(o)));
        if (own) return own(o, st);
        /* the option's own content, as OptionItem draws it without renderOption: the label, a check when chosen */
        return h('span', { className: 'flex w-full items-center gap-2.5' }, h('span', { className: 'flex-1 truncate' }, label(o)),
          st && st.selected ? h('svg', { 'aria-hidden': true, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'shrink-0 text-ink-highlight' }, h('path', { d: 'M20 6 9 17l-5-5' })) : null);
      } });
    };
  });
  /* FilterMenu searchable + multiple (дизайн DevartUI branch claude/filtermenu-search-e6e614, 2ce3ecb + 858b5e0, 2026-12-09;
     multiple: user «зроби мультиселектами фільтри») — a search field at
     the top of a long filter menu (user: «на категоріях має бути така фільтрація з пошуком, тому що категорій може бути
     багато»). D.FilterMenu cannot be wrapped (the bundle's exports are read-only getters), so the call goes through
     D.filterMenu(props), as D.flush:
       D.filterMenu({ label: 'Category', value, options, onValueChange, searchable: true })
     Without searchable — or once the bundle's FilterMenu takes it — it is h(D.FilterMenu, props) untouched. When the
     bundle ships it: replace D.filterMenu({…}) with h(D.FilterMenu, {…}) (grep "D.filterMenu(") and drop this bridge.
     A port of FilterMenu.tsx + FilterMenuOptions.tsx + filter-options.ts there. */
  bridge('filterMenu', function () {
    var native = /onValuesChange/.test(String(D.FilterMenu));   /* the bundle's FilterMenu with searchable AND multiple (858b5e0) */
    function svg(d, cls) { return h('svg', { xmlns: 'http://www.w3.org/2000/svg', width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', className: cls, 'aria-hidden': 'true' }, h('path', { d: d })); }
    var CHEVRON = 'm6 9 6 6 6-6', X = 'M18 6 6 18M6 6l12 12', CHECK = 'M20 6 9 17l-5-5';
    var ITEM = '[role^="menuitem"]:not([data-disabled])';
    function find(options, value) {
      for (var i = 0; i < options.length; i++) { var o = options[i]; if (o.value === value) return o; var c = o.children ? find(o.children, value) : null; if (c) return c; }
      return null;
    }
    function filterOptions(options, query, keep) {
      var q = query.trim().toLowerCase(); if (!q) return options;
      function hit(o) { return o.label.toLowerCase().indexOf(q) !== -1; }
      var out = [];
      options.forEach(function (o) {
        if (o.value === keep || hit(o)) { out.push(o); return; }
        var ch = (o.children || []).filter(hit); if (ch.length) out.push(Object.assign({}, o, { children: ch }));
      });
      return out;
    }
    function Options(p) {
      var qs = R.useState(''), query = qs[0], setQuery = qs[1];
      var shown = p.searchable ? filterOptions(p.options, query, p.base) : p.options;
      /* multiple: no 'All' row — a checked All beside unchecked choices reads as nonsense; nothing chosen IS all, the pill's ✕ empties it (user, 2026-12-09: «алл не може бути з усіма») */
      if (p.multiple) shown = shown.filter(function (o) { return o.value !== p.base; });
      var empty = query.trim() !== '' && shown.every(function (o) { return o.value === p.base; });
      function onSearchKeyDown(e) {
        if (e.key === 'Escape' || e.key === 'Tab') return;
        e.stopPropagation();
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        var items = e.currentTarget.parentElement ? Array.prototype.slice.call(e.currentTarget.parentElement.querySelectorAll(ITEM)) : [];
        var t = e.key === 'ArrowDown' ? items[0] : items[items.length - 1]; if (t) t.focus();
      }
      function onListKeyDown(e) {
        if (e.target instanceof HTMLInputElement) return;
        var input = e.currentTarget.querySelector('input'); if (!input) return;
        if (e.key === 'ArrowUp') { if (e.target === e.currentTarget.querySelector(ITEM)) { e.preventDefault(); input.focus(); } return; }
        if (e.defaultPrevented) return;
        if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault(); setQuery(function (q) { return q + e.key; }); input.focus();
      }
      function item(o, nested) {
        var on = p.isOn(o.value);
        /* multiple: a row toggles under a checkbox and the menu stays open (858b5e0) */
        return h(D.DropdownMenuItem, { key: o.value, role: p.multiple ? 'menuitemcheckbox' : 'menuitemradio', 'aria-checked': on, onSelect: function (e) { if (p.multiple) e.preventDefault(); p.onPick(o.value); } },
          p.multiple ? h('span', { className: 'ik-bridge-fm-box', 'data-state': on ? 'checked' : 'unchecked', 'aria-hidden': 'true' }, svg(CHECK, on ? 'ik-bridge-fm-tick' : 'ik-bridge-fm-tick opacity-0')) : null,
          p.tree && (o.icon || nested) ? h('span', { className: 'flex size-5 shrink-0 items-center justify-center overflow-hidden', 'aria-hidden': 'true' }, o.icon || null) : null,
          h('span', { className: nested ? 'min-w-0 flex-1 truncate text-ink-body' : 'min-w-0 flex-1 truncate font-medium text-ink-primary' }, o.label,
            o.count !== undefined && !p.multiple ? h('span', { className: 'font-normal text-ink-secondary text-xs tabular-nums' }, ' (' + o.count + ')') : null),
          /* multiple: the count its own right-hand column, a bare number — a facet list's count (Linear, Algolia RefinementList), not words in brackets */
          o.count !== undefined && p.multiple ? h('span', { className: 'flex-none text-ink-secondary text-xs tabular-nums' }, o.count) : null,
          p.multiple ? null : svg(CHECK, on ? 'size-4 shrink-0 text-ink-highlight' : 'size-4 shrink-0 text-ink-highlight opacity-0'));
      }
      var rows = p.tree ? shown.map(function (o, i) {
        return h(R.Fragment, { key: o.value }, item(o, false), (o.children || []).map(function (c) { return item(c, true); }),
          i === 0 && !o.icon && !(o.children && o.children.length) ? h(D.DropdownMenuSeparator, null) : null);
      }) : shown.map(function (o) { return item(o, false); });
      /* multiple: Clear under the choices once any is on (user, 2026-12-09: «в мультиселекті мала бути опція клеар») — the menu stays open */
      var clearRow = p.multiple && p.onClear ? [h(D.DropdownMenuSeparator, { key: 'clear-sep' }),
        /* how many are on, Clear at the row's end (user, 2026-12-09: «можна показувати скільки вибрано і кнопку клеар») */
        /* a plain row, not a menu item — only Clear is a button (user, 2026-12-09: «не мав бути весь футер клікабельним, тут тільки clear – це кнопка») */
        h('div', { key: 'clear', className: 'flex items-center justify-between gap-3 py-1 pl-2 pr-1 text-sm' },
          h('span', { className: 'min-w-0 truncate text-ink-secondary', role: 'status' }, p.count + ' selected'),
          h(D.Button, { variant: 'primaryTertiary', size: 'xs', 'aria-label': 'Clear selection', onClick: function (e) { e.preventDefault(); p.onClear(); } }, svg(X, 'size-3.5'), 'Clear'))] : null;   /* the pill's own ✕ before the word (user, 2026-12-09: «бракує іконки») */   /* the pill's own ✕ before the word (user, 2026-12-09: «бракує іконки») */
      if (!p.searchable) return [rows, clearRow];
      return h('div', { onKeyDown: onListKeyDown },
        h('div', { className: 'ik-bridge-fm-search', onKeyDown: onSearchKeyDown },
          h(D.SearchInput, { autoFocus: true, size: 'sm', value: query, placeholder: p.searchPlaceholder, 'aria-label': p.searchPlaceholder.replace(/…$/, ''), onValueChange: setQuery })),
        rows,
        empty ? h(D.Typography, { element: 'div', role: 'status', textStyle: 'body14', textColor: 'secondary', className: 'px-3 py-1.5' }, 'No matches') : null, clearRow);
    }
    function SearchableFilterMenu(p) {
      var os = R.useState(!!p.defaultOpen), open = os[0], setOpen = os[1];
      var skip = R.useRef(false);
      var base = p.defaultValue !== undefined ? p.defaultValue : (p.options[0] && p.options[0].value);
      var vals = p.values || [];
      var isSet = p.multiple ? vals.length > 0 : p.value !== base;
      var text;
      if (p.multiple) { var first = vals[0]; text = first === undefined ? (find(p.options, base) || {}).label : ((find(p.options, first) || {}).label || first) + (vals.length > 1 ? ' +' + (vals.length - 1) : ''); }
      else text = (find(p.options, p.value) || p.options[0] || {}).label;
      function isOn(v) { return p.multiple ? (v === base ? vals.length === 0 : vals.indexOf(v) !== -1) : v === p.value; }
      function pick(v) {
        if (!p.multiple) { p.onValueChange(v); return; }
        p.onValuesChange(v === base ? [] : vals.indexOf(v) !== -1 ? vals.filter(function (x) { return x !== v; }) : vals.concat([v]));
      }
      var tree = p.options.some(function (o) { return o.icon || (o.children && o.children.length); });
      function clear() { if (p.multiple) p.onValuesChange([]); else if (base !== undefined) p.onValueChange(base); }
      var chevron = svg(CHEVRON, 'size-3.5');
      return h(D.DropdownMenu, { open: open, modal: p.defaultOpen ? false : undefined, onOpenChange: function (v) { if (v && skip.current) { skip.current = false; return; } setOpen(v); } },
        h(D.DropdownMenuTrigger, { asChild: true },
          h(D.Button, { variant: 'secondary', size: 'xs', rounded: 'full', type: 'button', className: cx('min-w-0 max-w-64 shrink px-3', p.className),
            rightSlot: isSet ? h('span', { className: 'inline-flex items-center gap-1' },
              h('span', { role: 'button', tabIndex: 0, 'aria-label': p.clearLabel || 'Clear ' + p.label, className: 'inline-flex rounded-full',
                onPointerDown: function (e) { skip.current = true; e.stopPropagation(); e.preventDefault(); },
                onClick: function (e) { e.stopPropagation(); e.preventDefault(); clear(); },
                onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); clear(); } } }, svg(X, 'size-3.5')),
              chevron) : chevron },
            h('span', { className: 'min-w-0 truncate' }, p.label + ': ' + (text || '')))),
        h(D.DropdownMenuContent, { align: p.align || 'start', className: tree ? 'max-h-80 overflow-y-auto w-72' : p.searchable ? 'max-h-80 overflow-y-auto ik-bridge-fm-w' : 'max-h-80 overflow-y-auto' },
          h(Options, { options: p.options, base: base, tree: tree, searchable: !!p.searchable, multiple: !!p.multiple, isOn: isOn, onPick: pick, onClear: isSet ? clear : null, count: vals.length, searchPlaceholder: p.searchPlaceholder || 'Search…' })));
    }
    return function filterMenu(p) {
      if (native || !(p.searchable || p.multiple)) { var q = Object.assign({}, p); if (!native) { delete q.searchable; delete q.searchPlaceholder; delete q.multiple; delete q.values; delete q.onValuesChange; } return h(D.FilterMenu, q); }
      return h(SearchableFilterMenu, p);
    };
  });
  /* Autocomplete error + hint (дизайн DevartUI branch claude/autocomplete-invalid, 2026-12-10; user: «автокомпліт мав мати таке
     саме помилку візуально, як і input … додай негайно») — isInvalid draws InputGroup's red border in every state, sets
     aria-invalid, and errorText (or hintText) is the line under the field, tied to the input by aria-describedby; the line
     sits outside the dropdown's trigger. D.Autocomplete cannot be wrapped (read-only getters), so the call goes through
     D.autocomplete(props), as D.filterMenu:
       D.autocomplete(D.actionOptions({ …, isInvalid: !!miss, errorText: 'Select a dataset' }))
     Once the bundle's Autocomplete takes isInvalid it is h(D.Autocomplete, props) untouched — then replace
     D.autocomplete({…}) with h(D.Autocomplete, {…}) (grep "D.autocomplete(") and drop this bridge. The border: ds-bridge.css .ds-ac-invalid */
  bridge('autocomplete', function () {
    var native = /errorText/.test(String(D.Autocomplete));
    var n = 0;
    function Field(p) {
      var ref = R.useRef(null), id = R.useRef('ds-ac-msg-' + (++n)).current;
      var q = Object.assign({}, p); delete q.isInvalid; delete q.errorText; delete q.hintText; delete q.className;
      var msg = p.isInvalid && p.errorText ? { text: p.errorText, err: true } : p.hintText ? { text: p.hintText, err: false } : null;
      R.useLayoutEffect(function () {
        var input = ref.current && ref.current.querySelector('input'); if (!input) return;
        if (p.isInvalid) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
        if (msg) input.setAttribute('aria-describedby', id); else input.removeAttribute('aria-describedby');
      });
      return h('div', { ref: ref, className: cx('relative w-full', p.isInvalid && 'ds-ac-invalid', p.className) },
        h(D.Autocomplete, q),
        msg ? h(D.Typography, { id: id, variant: 'span', weight: msg.err ? 'medium' : 'normal', textColor: msg.err ? 'destructive' : 'secondary', className: 'mt-1 block text-xs', role: msg.err ? 'alert' : undefined }, msg.text) : null);
    }
    return function autocomplete(p) {
      /* always the same element, so the field keeps its focus and its list when the error comes and goes */
      return native ? h(D.Autocomplete, p) : h(Field, p);
    };
  });
})();
