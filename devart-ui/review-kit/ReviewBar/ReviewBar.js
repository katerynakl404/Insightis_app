/* ReviewBar — the prototype's own chrome, not part of the product.
   The sticky strip above every prototype page: page title, its review status, and the
   switches a reviewer flips to see each state (plan, data state, theme …).

   <RK.ReviewBar
     title="Data Sources"
     status="approved"                       // approved | concept | wip
     controls={[                              // page states, in the original's order
       { label: 'State', value: st, onChange: setSt,
         options: [{ value: 'data', label: 'Data' }, { value: 'empty', label: 'Empty' }] },
     ]}
     plan                                     // adds the Paid / Free switch first (IK.usePlan)
     theme                                    // adds the Light / Dark switch last (default true)
     size="sm"                                // the chat pages' slim 40px strip (their .topbar
                                              // override: 6px 16px padding, is-sm switches)
   >{optional extra nodes, right side}</RK.ReviewBar>

   autoHeight (with size="sm") drops the fixed 40px: the Data Sources pages' strip is padding-only (39px).

   A control { label, node } is drawn as given (an action such as Reset Data), not as a switch.
   A control may carry showLabel: true → its label is written beside it, as the original's
   .tb-concept-lbl ("Plan", "Popover state"). `plan` accepts { showLabel: true } for the same.
*/
(function () {
  'use strict';
  var IK = window.InsightisKit, RK = window.ReviewKit, D = window.DevartUI, h = IK.h;

  var STATUS = {
    approved: { label: 'Approved',    variant: 'success' },
    /* a versioned page flipped to the build the redesign replaces (user, 2026-12-21) */
    old:      { label: 'Old version', variant: 'secondary' },
    concept:  { label: 'Concept',     variant: 'brand' },
    wip:      { label: 'In redesign', variant: 'attention' }
  };

  function Switch(c) {
    var seg = h(D.SegmentedControl, { value: c.value, onValueChange: c.onChange, size: c.size === 'sm' ? 'sm' : undefined },
      h(D.SegmentedControlList, { 'aria-label': c.label, className: 'ik-rb-seg' },
        c.options.map(function (o) {
          return h(D.SegmentedControlTrigger, {
            key: o.value, value: o.value, size: c.size === 'sm' ? 'sm' : 'md', disabled: o.disabled
          }, o.label);
        })));
    if (!c.showLabel) return seg;
    return h('div', { className: 'ik-rb-group', role: 'group', 'aria-label': c.label },
      h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'whitespace-nowrap' }, c.label), seg);
  }

  RK.ReviewBar = function ReviewBar(p) {
    /* the app-wide nav names of the build being shown — the bar renders before the shell, so the sidebar reads them
       this pass: the redesign titles Data Sources "Datasets" (user, 2026-12-09), the approved app does not */
    IK.NAV_LABELS = RK.redesign() ? { 'data-sources': 'Datasets' } : null;
    /* the redesign has no workspaces behind it, but the place is kept in the nav — the row goes nowhere and
       says so on hover (user, 2026-12-10: "лиши табу workspace просто повісь на неї тултіп, що має пізніше
       бути опрацьований") */
    IK.NAV_PENDING = RK.redesign() ? { workspaces: 'Workspaces are not redesigned yet — to be worked out later' } : null;
    var th = IK.useTheme(), theme = th[0], setTheme = th[1];
    var st = STATUS[p.status] || null;
    var pl = IK.usePlan(), plan = pl[0], setPlan = pl[1];
    var controls = (p.controls || []).filter(Boolean);
    if (p.plan) controls = [{
      label: 'Plan', value: plan, onChange: setPlan, showLabel: !!(p.plan && p.plan.showLabel),
      options: [{ value: 'paid', label: 'Paid' }, { value: 'free', label: 'Free' }]
    }].concat(controls);
    if (p.theme !== false) controls = controls.concat([{
      label: 'Theme', value: theme, onChange: setTheme,
      options: [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]
    }]);
    /* Version first, wherever a page has it (RK.useVersion): which build the rest of the switches belong to */
    controls = controls.filter(function (c) { return c.label === 'Version'; }).concat(controls.filter(function (c) { return c.label !== 'Version'; }));

    var sm = p.size === 'sm';
    /* the bar's height as --rk-bar-h on the root: overlays and side panels start under it (review-kit.css), so nothing
       of the product covers the review chrome (user, 2026-10-21: "оверлей і панелі не мали б це перекривати") */
    var bar = window.React.useRef(null);
    window.React.useEffect(function () {
      var el = bar.current; if (!el) return;
      function set() { document.documentElement.style.setProperty('--rk-bar-h', el.getBoundingClientRect().bottom + 'px'); }
      set();
      var ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(set); if (ro) ro.observe(el);
      return function () { if (ro) ro.disconnect(); document.documentElement.style.removeProperty('--rk-bar-h'); };
    }, []);
    return h('header', { ref: bar, className: IK.cx('ik-rb', sm && 'is-sm', sm && p.autoHeight && 'is-auto'), 'data-ik-review': '' },
      h(RK.LayoutGrids),   /* G · Shift+G: the layout grids, on every page with the bar (review-kit/LayoutGrids) */
      h('div', { className: 'ik-rb-title' },
        h(D.Typography, { element: 'span', textStyle: 'label14', className: 'whitespace-nowrap text-ink-primary' }, p.title),
        st ? h(D.Badge, { variant: st.variant, size: 'sm', className: 'uppercase tracking-caps' }, st.label) : null),
      h('div', { className: 'ik-rb-controls' },
        p.children,
        /* a control with { node } is an action, not a switch (e.g. Reset Data) — drawn as given */
        controls.map(function (c) { return c.node ? h(IK.Fragment, { key: c.label }, c.node) : h(Switch, Object.assign({ key: c.label, size: sm ? 'sm' : 'md' }, c)); })));
  };
})();
