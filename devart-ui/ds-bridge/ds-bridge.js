/* ds-bridge (TEMPORARY) — parts of дизайн DevartUI (../Design system/devart.ui.react) that the vendored
   ds-bundle/ does not ship yet, with the SAME API on window.DevartUI, so the kit and the pages call D.<Name>
   as they will once the bundle is re-vendored. Loaded first by the insightis-kit loader
   (tools/build-index.mjs), ahead of the product kit.

   Re-vendored 2026-12-16 from master 1e28a55, which landed the parked kit promotion. Eleven bridges
   retired with it: TableRowName, Sparkline + sparklinePath, DeltaBadge + deltaDirection + percentChange,
   LineChart, TableGroupTitle (the bundle ships them), and the three prop shims flush, titleBadge and
   bleed — the bundle's Button, PageHeader and Alert now take those props, so their D.<name>(props)
   wrappers are gone from the call sites.

   Three are left, and each is left for a reason:
   - usePinnedHeader — the library takes `pinnedHeader` and pins the header at every width, but NOT the
     two decisions this product made on top of it in ds-bridge.css: condensed is a 10px band from lg (the
     library gives 6px) and the header steps instead of gliding. Both were asked for here; neither has been
     put to the library yet. Until it takes them, this bridge and its CSS stay.
   - splitPane — `pin="both"`, this product's own.
   - filterMenu — searchable, not in the library.

   Each is guarded — bridge('<Name>', …) only fills a gap: once the bundle ships the part, the bridge is
   skipped and tools/check.mjs warns it is dead weight. To retire one: delete its bridge('<Name>', …); with
   none left delete this folder and re-run tools/build-index.mjs. */
(function () {
  'use strict';
  var D = window.DevartUI, R = window.React, h = R.createElement;
  function bridge(name, make) { if (!D[name]) D[name] = make(); }
  function cx() { return D.cn.apply(null, arguments); }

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

  /* SplitPane pin + ruled — NOT in дизайн DevartUI: its SplitPane (master dda5b45) has neither. D.SplitPane cannot be wrapped,
     so a pane that needs either goes through D.splitPane(props); without them it is h(D.SplitPane, props) untouched.
     a list beside what is picked in it: the list at listWidth (20rem), pinned between stickyTop and
     stickyBottom and scrolling on its own; head and foot stay put; below stackBelow (md) the two stack. pin 'content'
     (§211, 2026-12-08): the list flows with the page and the content pins instead — a form beside a preview. pin 'both'
     (Insightis 2026-12-09, NOT in дизайн DevartUI yet — the form scrolls on its own beside the preview, user: «ліва
     сторона з формою мала б скролитись окремо»): both sides pinned, one height, each scrolling inside — their bottoms meet. */
  bridge('splitPane', function () {
    var native = /ruled/.test(String(D.SplitPane));
    function SplitPanePinned(p) {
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
    }
    return function splitPane(p) {   /* children as h() takes them: in props or after it */
      var kids = [].slice.call(arguments, 1);
      return h.apply(null, [native || (!p.pin && p.ruled !== false) ? D.SplitPane : SplitPanePinned, p].concat(kids));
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

  /* FilterMenu searchable + multiple (дизайн DevartUI branch claude/filtermenu-search-e6e614, 2ce3ecb + 858b5e0, 2026-12-09;
     multiple: user «зроби мультиселектами фільтри») — a search field at
     the top of a long filter menu (user: «на категоріях має бути така фільтрація з пошуком, тому що категорій може бути
     багато»). D.FilterMenu cannot be wrapped (the bundle's exports are read-only getters), so the call goes through
     D.filterMenu(props), as D.flush:
       D.filterMenu({ label: 'Category', value, options, onValueChange, searchable: true })
     Without searchable — or once the bundle's FilterMenu takes it — it is h(D.FilterMenu, props) untouched. When the
     bundle ships it: replace D.filterMenu({…}) with h(D.FilterMenu, {…}) (grep "D.filterMenu(") and drop this bridge.
     A port of FilterMenu.tsx + FilterMenuOptions.tsx + filter-options.ts there. */
  /* Alert icon: NOT bridged here — D.Alert is a non-configurable getter on the bundle's export, so it cannot be
     wrapped (as the bleed note above says). The glyph default lives in the kit instead, IK.Alert (insightis-kit/core),
     and belongs in дизайн DevartUI's own Alert. */

  bridge('filterMenu', function () {
    var native = /onValuesChange/.test(String(D.FilterMenu)) && /Clear selection/.test(String(D.FilterMenu));   /* master has searchable + multiple, but not the multiple foot ("N chosen · Clear", branch claude/filtermenu-multi-clear) — bridged until it merges */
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
})();
