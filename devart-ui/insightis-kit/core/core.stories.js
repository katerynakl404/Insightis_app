/* The shared core — core/ik-core.js — in the storybook. Everything here is used by the whole kit and by
   the pages, so it has no <Name>/ folder of its own: build-index.mjs never lists this file, and
   storybook.html loads it by hand (see the tag beside the kit loader there). */
(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* a demo surface that stands in for a card / a dialog body — what a band or an empty state sits inside */
  function Box(p) {
    return h('div', { className: IK.cx('overflow-hidden rounded-lg border border-stroke bg-surface-card', p.className) }, p.children);
  }

  /* ── Alert ──────────────────────────────────────────────────────────────────────────────── */

  IK.story('Core', {
    title: 'Alert — the variant brings its glyph',
    description: 'IK.Alert IS DevartUI’s Alert with one default filled in: error the circle-alert, warning the triangle, success the check, info and neutral the circle-i. Every alert in the pages and the kit goes through it, so one condition reads the same wherever it surfaces.',
    wide: true,
    render: function () {
      var rows = [
        ['error', 'Connection failed', 'API key expired or revoked (HTTP 401)'],
        ['warning', 'Last check failed', 'The data you see was read 26 hours ago'],
        ['success', 'Dataset saved', 'It is in My Datasets and ready for the chat'],
        ['info', 'This metric is shared', 'Olena Petrenko owns it — your edits stay yours'],
        ['neutral', 'Nothing to run yet', 'Pick a dataset and the metric starts reading it']
      ];
      return h('div', { className: 'flex flex-col gap-3' }, rows.map(function (r) {
        return h(IK.Alert, { key: r[0], variant: r[0], title: r[1], description: r[2] });
      }));
    }
  });

  IK.story('Core', {
    title: 'Alert — the two sizes',
    description: 'sm is the default: a footnote inside another surface. md stands on a page, above a table, and speaks about the whole screen — type, glyph, padding and gap step together.',
    wide: true,
    render: function () {
      return h('div', { className: 'flex flex-col gap-3' },
        h(IK.Alert, { variant: 'warning', size: 'sm', title: 'Out of credits', description: 'Top up to keep the metrics refreshing' }),
        h(IK.Alert, { variant: 'warning', size: 'md', title: 'Out of credits', description: 'Top up to keep the metrics refreshing' }));
    }
  });

  IK.story('Core', {
    title: 'Alert — with the way out',
    description: 'Trailing actions, the primary one last. Without a title the description is the whole notice and reads at the title’s weight.',
    wide: true,
    render: function () {
      return h('div', { className: 'flex flex-col gap-3' },
        h(IK.Alert, { variant: 'error', title: 'Connection failed', description: 'API key expired or revoked (HTTP 401)',
          actions: h(D.Button, { variant: 'secondary', size: 'sm', type: 'button' }, 'Reconnect') }),
        h(IK.Alert, { variant: 'info', description: 'The queue is paused — the assistant is waiting for an answer',
          actions: h('div', { className: 'flex items-center gap-2' },
            h(D.Button, { variant: 'tertiary', size: 'sm', type: 'button' }, 'Dismiss'),
            h(D.Button, { variant: 'secondary', size: 'sm', type: 'button' }, 'Answer')) }));
    }
  });

  IK.story('Core', {
    title: 'AlertBand — the same notice, edge to edge',
    description: 'A band is an Alert with bleed: no radius, no border of its own, just the hairline under it — the surface’s own divider. Use it at the top of a card, a table or an editor; the ordinary Alert keeps its corners and its inset.',
    wide: true,
    render: function () {
      return h('div', { className: 'flex flex-col gap-4' },
        h(Box, null,
          h(IK.AlertBand, { variant: 'info', size: 'sm', description: 'Saving makes it your custom metric — delete it later to get the built-in one back' }),
          h('div', { className: 'p-4 text-sm text-ink-secondary' }, 'The card’s own content starts here')),
        h(Box, null,
          h('div', { className: 'p-4' },
            h(IK.Alert, { variant: 'info', size: 'sm', description: 'Saving makes it your custom metric — delete it later to get the built-in one back' })),
          h('div', { className: 'border-t border-stroke p-4 text-sm text-ink-secondary' }, 'The same notice, not a band')));
    }
  });

  /* ── Tip ────────────────────────────────────────────────────────────────────────────────── */

  IK.story('Core', {
    title: 'Tip — 300 ms, every time',
    description: 'Hover and wait: the tooltip never appears at once, and a second hover waits just as long (Radix’s warm-up is zeroed in IK.Providers). A locked rule of the product — pass tip and the trigger keeps its own markup.',
    render: function () {
      return h('div', { className: 'flex items-center gap-3' },
        h(IK.Tip, { tip: 'Remove from Workspace' },
          h(D.IconButton, { variant: 'tertiary', size: 'sm', type: 'button', 'aria-label': 'Remove from Workspace' }, h(IK.Icon, { name: 'delete' }))),
        h(IK.Tip, { tip: 'Read 26 hours ago', side: 'right' },
          h('span', { className: 'text-sm text-ink-body underline' }, 'Last check')),
        h(IK.Tip, { tip: 'Opens in a new tab', side: 'bottom' },
          h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', rightSlot: h(IK.Icon, { name: 'external-link' }) }, 'Docs')));
    }
  });

  IK.story('Core', {
    title: 'Tip — wrap around a control with its own state',
    description: 'TooltipTrigger asChild writes its data-state onto the child, so a Tabs / SegmentedControl trigger, a Switch or a Checkbox loses its active pill. wrap puts the trigger inside an inline-flex span and the state stays where it belongs.',
    render: function () {
      var s = R.useState('all'), v = s[0], set = s[1];
      return h(D.SegmentedControl, { value: v, onValueChange: set, size: 'sm' },
        h(D.SegmentedControlList, { 'aria-label': 'Scope' },
          h(IK.Tip, { tip: 'Everything you own', wrap: true }, h(D.SegmentedControlTrigger, { value: 'all', size: 'sm' }, 'All')),
          h(IK.Tip, { tip: 'Shared with a workspace', wrap: true }, h(D.SegmentedControlTrigger, { value: 'shared', size: 'sm' }, 'Shared'))));
    }
  });

  /* ── Icon ───────────────────────────────────────────────────────────────────────────────── */

  var BRAND = { logo: 1, 'logo-mark': 1, 'logo-text': 1 };

  function IconGrid() {
    var s = R.useState(''), q = s[0], setQ = s[1];
    var names = Object.keys(IK.ICONS).filter(function (n) { return !BRAND[n]; }).sort();
    var needle = q.trim().toLowerCase();
    var shown = needle ? names.filter(function (n) { return n.indexOf(needle) >= 0; }) : names;
    return h('div', { className: 'flex flex-col gap-3' },
      h('div', { className: 'flex flex-wrap items-center justify-between gap-2' },
        h(D.SearchInput, { size: 'sm', variant: 'outline', placeholder: 'Find a glyph…', 'aria-label': 'Find a glyph',
          value: q, onValueChange: setQ, onClear: function () { setQ(''); } }),
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' },
          shown.length === names.length ? names.length + ' glyphs' : shown.length + ' of ' + names.length + ' glyphs')),
      shown.length
        ? h('div', { className: 'pg-sb-icons' }, shown.map(function (n) {
            return h('div', { key: n, className: 'flex flex-col items-center gap-1.5 rounded-md border border-stroke p-2 text-center' },
              h(IK.Icon, { name: n, size: 20, className: 'text-ink-primary' }),
              h('span', { className: 'w-full truncate text-xs text-ink-secondary', title: n }, n));
          }))
        : h(D.StatusView, { size: 'sm', surface: 'embedded', tone: 'transparent', title: 'No glyph by that name' }));
  }

  IK.story('Core', {
    title: 'Icon — every glyph the kit has loaded',
    description: 'IK.ICONS is one dictionary: core fills it with the shared glyphs, every component adds its own with IK.defineIcons and never edits another file’s set. This is the list to look in before drawing a new one. The brand marks are under Logo.',
    wide: true,
    render: IconGrid
  });

  IK.story('Core', {
    title: 'Icon — the size ladder',
    description: 'size is the glyph’s box in px and follows the control it sits in, not its label: 14 in a row action, 16 the default, 20 beside md type, 24 in a header. Stroke stays 2 — lucide’s own weight.',
    render: function () {
      return h('div', { className: 'flex items-end gap-4' }, [14, 16, 20, 24, 32].map(function (px) {
        return h('div', { key: px, className: 'flex flex-col items-center gap-1 text-ink-primary' },
          h(IK.Icon, { name: 'search', size: px }),
          h('span', { className: 'text-xs text-ink-secondary' }, px));
      }));
    }
  });

  IK.story('Core', {
    title: 'Icon — decorative, named, or a one-off',
    description: 'By default a glyph is aria-hidden: the control beside it carries the name. Pass label and it becomes an image with that name. Pass inner instead of name for a glyph used once, with no dictionary entry.',
    render: function () {
      return h('div', { className: 'flex flex-col gap-2 text-sm text-ink-body' },
        h('span', { className: 'flex items-center gap-2' }, h(IK.Icon, { name: 'lock' }), 'name — decorative, aria-hidden'),
        h('span', { className: 'flex items-center gap-2' }, h(IK.Icon, { name: 'lock', label: 'Locked' }), 'name + label — role="img"'),
        h('span', { className: 'flex items-center gap-2' }, h(IK.Icon, { inner: '<path d="M12 2v20"/><path d="m5 9 7-7 7 7"/>' }), 'inner — a one-off glyph'));
    }
  });

  /* ── RowRemove ──────────────────────────────────────────────────────────────────────────── */

  function RemoveRow(p) {
    return h(D.Card, { variant: 'row', fullWidth: true, tabIndex: 0 },
      h(IK.MetricMark, { size: 'sm' }),
      h(IK.ItemTitle, { className: 'flex-1' }, p.name),
      h(IK.RowRemove, { always: p.always, onClick: function () {} }));
  }

  IK.story('Core', {
    title: 'RowRemove — it comes with the row’s hover',
    description: 'Taking something out of a workspace is the one red action in a list row, so it is not in the ⋮ menu and it is not on screen at rest. IK.REVEAL hides it until its row (group/row) is hovered or focused; its tooltip names what will happen.',
    render: function () {
      return h('div', { className: 'flex flex-col gap-2' },
        h(RemoveRow, { name: 'MRR growth' }),
        h(RemoveRow, { name: 'Churn by plan' }));
    }
  });

  IK.story('Core', {
    title: 'RowRemove — always, and on a phone',
    description: 'always skips the reveal: for a row that is already a chosen item (a chip list, a members list), where hiding the way back would hide the only action. IK.REVEAL also shows it outright below 768px and on a touch screen — there is no hover to wait for.',
    render: function () {
      return h('div', { className: 'flex flex-col gap-2' },
        h(RemoveRow, { name: 'Olena Petrenko', always: true }),
        h(RemoveRow, { name: 'Andrii Koval', always: true }));
    }
  });

  /* ── DialogEmpty ────────────────────────────────────────────────────────────────────────── */

  IK.story('Core', {
    title: 'DialogEmpty — the one empty state of a popup',
    description: 'Every picker inside a dialog comes up empty the same way: StatusView sm, transparent, the illustration, no halo. The action is the way to what is missing, never a repeat of the title.',
    render: function () {
      return h('div', { className: 'flex flex-col gap-4' },
        h(Box, { className: 'p-4' },
          h(IK.DialogEmpty, { title: 'No datasets yet',
            description: 'Build one from a connection and it shows up here',
            actions: h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'connections' }) }, 'Go to Connections') })),
        h(Box, { className: 'p-4' },
          h(IK.DialogEmpty, { title: 'Nothing matches “revenue”', description: 'Try a shorter word' })));
    }
  });

  /* ── CountList ──────────────────────────────────────────────────────────────────────────── */

  /* CountList keeps its open / closed state to itself, so the open demo opens it the way a reader would */
  function OpenCountList(p) {
    var box = R.useRef(null);
    R.useEffect(function () {
      var a = box.current && box.current.querySelector('a[aria-expanded="false"]');
      if (a) a.click();
    }, []);
    return h('div', { ref: box }, h(IK.CountList, p));
  }

  IK.story('Core', {
    title: 'CountList — closed, and open',
    description: 'A confirmation says how many, not which: “2 metrics ⌄” opens the names under it. The count is the link, so a column of them stays one line high whatever the longest name is; one item drops the plural.',
    render: function () {
      var metrics = { items: ['MRR growth', 'Churn by plan'], one: 'metric', many: 'metrics' };
      function labelled(text, node) {
        return h('div', { className: 'flex flex-col gap-1' },
          h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, text), node);
      }
      return h('div', { className: 'flex flex-col gap-4' },
        labelled('Closed', h(IK.CountList, metrics)),
        labelled('Open', h(OpenCountList, metrics)),
        labelled('One item', h(IK.CountList, { items: ['Q3 revenue.xlsx'], one: 'file', many: 'files' })));
    }
  });

  /* ── Checkbox ───────────────────────────────────────────────────────────────────────────── */

  IK.story('Core', {
    title: 'Checkbox — the box is always on the left',
    description: 'DevartUI’s Checkbox puts the label first by default, which breaks the column a list of options reads down. IK.Checkbox is that Checkbox with labelPosition left; nothing else changes.',
    render: function () {
      return h('div', { className: 'flex flex-col gap-3' },
        h('div', { className: 'flex flex-col gap-1' },
          h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'IK.Checkbox'),
          h(IK.Checkbox, { defaultChecked: true, label: 'Run it now' }),
          h(IK.Checkbox, { label: 'Email me the result' })),
        h('div', { className: 'flex flex-col gap-1' },
          h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'D.Checkbox — the DevartUI default'),
          h(D.Checkbox, { defaultChecked: true, label: 'Run it now' }),
          h(D.Checkbox, { label: 'Email me the result' })));
    }
  });

  IK.story('Core', {
    title: 'Checkbox — its states',
    description: 'Unchecked, checked, indeterminate (a group whose rows disagree), disabled, and bare — a select-all in a table head, where the column header is its name.',
    render: function () {
      return h('div', { className: 'flex flex-col gap-2' },
        h(IK.Checkbox, { label: 'Unchecked' }),
        h(IK.Checkbox, { defaultChecked: true, label: 'Checked' }),
        h(IK.Checkbox, { checked: 'indeterminate', label: 'Indeterminate' }),
        h(IK.Checkbox, { disabled: true, label: 'Disabled' }),
        h(IK.Checkbox, { defaultChecked: true, disabled: true, label: 'Checked and disabled' }),
        h('span', { className: 'flex items-center gap-2 text-sm text-ink-secondary' },
          h(IK.Checkbox, { 'aria-label': 'Select all columns' }), 'Bare — no label'));
    }
  });

  /* ── MetricMark · ItemTitle · Logo ──────────────────────────────────────────────────────── */

  IK.story('Core', {
    title: 'MetricMark — a metric where a connector logo would be',
    description: 'A metric has no provider to show a logo for, so it takes the same square ConnectorLogo box with the metric glyph in it — a list mixing both keeps one column of marks. Sizes are ConnectorLogo’s: 2xs … xl.',
    render: function () {
      return h('div', { className: 'flex items-end gap-4' }, ['2xs', 'xs', 'sm', 'md', 'lg', 'xl'].map(function (s) {
        return h('div', { key: s, className: 'flex flex-col items-center gap-1' },
          h(IK.MetricMark, { size: s }),
          h('span', { className: 'text-xs text-ink-secondary' }, s));
      }));
    }
  });

  IK.story('Core', {
    title: 'ItemTitle — the name in a row',
    description: 'One recipe for the first column of every list and the heading of every details panel: label14, ink primary, and it truncates instead of wrapping. The full name stays in its title attribute — hover the second row.',
    render: function () {
      return h('div', { className: 'flex flex-col gap-2' },
        h(Box, { className: 'flex items-center gap-2 p-3' },
          h(IK.MetricMark, { size: 'sm' }), h(IK.ItemTitle, null, 'MRR growth')),
        h(Box, { className: 'flex items-center gap-2 p-3' },
          h(IK.MetricMark, { size: 'sm' }),
          h(IK.ItemTitle, { title: 'Monthly recurring revenue growth by plan and region, EMEA' }, 'Monthly recurring revenue growth by plan and region, EMEA')));
    }
  });

  IK.story('Core', {
    title: 'Logo — full, mark, text',
    description: 'One SVG set, height-driven: the width follows the viewBox, so the three never disagree. The mark keeps the brand colour in both themes (the sidebar once drew it in ink); the wordmark takes the page’s ink.',
    wide: true,
    render: function () {
      return h('div', { className: 'flex flex-wrap items-end gap-8' }, [
        ['full', 28], ['mark', 28], ['text', 20]
      ].map(function (v) {
        return h('div', { key: v[0], className: 'flex flex-col items-start gap-2' },
          h(IK.Logo, { variant: v[0], height: v[1], label: 'Insightis' }),
          h('span', { className: 'text-xs text-ink-secondary' }, v[0] + ' · ' + v[1] + 'px'));
      }));
    }
  });

  /* ── pickLabel ──────────────────────────────────────────────────────────────────────────── */

  IK.story('Core', {
    title: 'pickLabel — the button says what it will do',
    description: 'Not a component, a rule: a confirm button names the thing and, past one, how many of it — Share Dataset, Share 3 Datasets. It keeps every picker’s footer phrased alike; pass the plural where an s will not do.',
    wide: true,
    render: function () {
      var rows = [
        [IK.pickLabel('Share', 1, 'Dataset'), 'pickLabel(\'Share\', 1, \'Dataset\')'],
        [IK.pickLabel('Share', 3, 'Dataset'), 'pickLabel(\'Share\', 3, \'Dataset\')'],
        [IK.pickLabel('Add', 1, 'Connection'), 'pickLabel(\'Add\', 1, \'Connection\')'],
        [IK.pickLabel('Delete', 2, 'Workspace'), 'pickLabel(\'Delete\', 2, \'Workspace\')'],
        [IK.pickLabel('Share with', 4, 'Workspace'), 'pickLabel(\'Share with\', 4, \'Workspace\')']
      ];
      return h('div', { className: 'flex flex-col gap-2' }, rows.map(function (r) {
        return h('div', { key: r[1], className: 'flex flex-wrap items-center gap-3' },
          h(D.Button, { variant: 'primary', size: 'sm', type: 'button' }, r[0]),
          h('code', { className: 'text-xs text-ink-secondary' }, r[1]));
      }));
    }
  });

  IK.story('Core', {
    title: 'List card — one surface for every list that is not a table',
    description: 'The ground a list row sits on when it is a card: the Datasets list, My metrics, Members, and the Connections and Files lists on a phone. .ik-listcard carries the card, its rest shadow, the lift on hover and the pressed tint of the open one; each list adds its own layout on top (its padding, its columns). .ik-listcard-list is the plain stack.',
    wide: true,
    render: function () {
      var rows = [['Rest', ''], ['Open (is-selected)', 'is-selected']];
      return h('ul', { className: 'ik-listcard-list' }, rows.map(function (r) {
        return h('li', { key: r[0], className: IK.cx('ik-listcard flex items-center gap-3 px-4 py-2.5 text-sm', r[1]) },
          h(D.Avatar, { size: 'xs', className: 'shrink-0' }, h(D.AvatarFallback, { rounded: 'full', className: 'text-xs font-semibold' }, 'K')),
          h('span', { className: 'min-w-0 flex-1 truncate font-medium text-ink-primary' }, r[0]),
          h(D.Badge, { variant: 'success', size: 'sm', rounded: 'full' }, 'Active'));
      }));
    }
  });
})();
