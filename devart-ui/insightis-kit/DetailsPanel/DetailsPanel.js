/* DetailsPanel — one anatomy for every details side panel: a connection, a metric, a file (user,
   2026-10-20: "виглядає переускладнено — потрібно покращити ієрархію бокових панелей … уніфіковані з
   різними станами"; then "потрібна була варіативність + логіку екшенів не забувай"). Three levels:

     head     the panel's name · an optional control (the metric's Active switch) · the item's actions when
              they sit on top (icons + ⋮, as the file preview's head — user, 2026-10-20: "екшени в панелі
              тримати зверху — як в файлі") · Close
     hero     the item's mark, its name, one meta
              line; a warning mark by the name when it can't be used (the why sits in Access)
     about    the description, full width under the hero — it can be long (five lines, then Show More — only when it runs past them) or
              absent (nothing at all) (user, 2026-10-20: "опис може бути довгим — або відсутній")
     body     its properties, in one of three layouts (to compare — review switch Layout):
                rows     label on the left (Body/14, secondary, 7rem), the value, the value's own action
                stacked  label above the value (Body/12, secondary), the action beside it
                cards    the properties and Access each a card with its title
              a property's own action (Add Metric, re-test) is the glyph right after its value
     access   last: the workspaces it is in (IK.WsWorkspaceList) and the way to share it; in none, the button alone —
              no "Not shared yet" above it (user, 2026-10-20: "сенс емпті стану?"); the empty line only when nothing
              can be done; how it is shared under the title
     foot     the item's own actions when they sit at the bottom — destructive on the left, the main one on
              the right; nothing to do → no foot

   h(IK.DetailsPanel, {
     title, control, actions: node (head), inline, bare, noHead, layout: 'rows' | 'stacked' | 'cards',
     open, onOpenChange,                  // the Sheet (when not inline)
     mark, name, after, meta, notice, preview,
     description: { label, text }, foldDetails (a file: the preview takes the room, previewBanner a strip on top of it, the
     properties and Access folded under it in an Accordion "Details"),
     tabs: [{ value, label, count, countLabel, content }]   optional, under the hero: the first tab is the body below, the rest their content
     rows: [{ label, value, action: { label, icon, onClick, locked, lockFeature }, hint, half }],   icon → a glyph after the value;
           half → stacked, two consecutive half rows share one line (short values)
     access: { items: [{ name, href, owner, members }], empty, action: node, note: string | { label, text }, notice: node },
     extra: node (after Access), foot: { start: node, end: node } | { block: node }, footNotice: node (over the foot's actions)
   })                                                                                              */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* an action with an icon is the glyph right after the value, its words in a tooltip (user, 2026-10-20: "чому не
     плюсом біля тексту") — as Last check's re-test; without one, a link */
  function link(a) {
    if (!a) return null;
    if (a.icon) {
      /* busy: the glyph holds its place, invisible, while the thing it starts is running — the row keeps its height,
         so the panel does not jump under the hand that pressed it (user, 2026-12-16: «при натисканні кнопкою Refresh
         не має стрибати оця частинка … зменшується висота блочка»); the same recipe as a dataset row's ↻ */
      var ib = h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': a.label,
        disabled: !!a.busy, className: a.busy ? 'invisible' : undefined,
        onClick: a.menu ? undefined : function () { if (a.onClick && !a.locked) a.onClick(); } }, h(IK.Icon, { name: a.icon, size: 14 }));
      if (a.busy) return ib;
      /* a.menu: the glyph opens a DropdownMenu of these items (Add Metric's fork) */
      if (a.menu && !a.locked) return h(D.DropdownMenu, { modal: false }, h(D.DropdownMenuTrigger, { asChild: true }, ib),
        h(D.DropdownMenuContent, { side: 'bottom', align: 'start', sideOffset: 4, className: 'min-w-48' }, a.menu));
      /* locked: the glyph stays, the upgrade popover explains it — never a padlock in its place */
      return a.lockFeature && a.locked ? h(IK.Locked, { feature: a.lockFeature, locked: true, marker: 'none' }, ib) : h(IK.Tip, { tip: a.label }, ib);
    }
    var b = h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); if (a.onClick && !a.locked) a.onClick(); } }, a.label);
    return h('span', { className: 'shrink-0 text-sm' },
      a.lockFeature ? h(IK.Locked, { feature: a.lockFeature, clickOnly: true, locked: !!a.locked }, b) : b);
  }
  /* IK.dpLink(text, onClick) — the one link a panel row uses, whatever it points at: secondary (the row's own ink,
     a rule on hover), 14px like every other value. Bare, a LinkButton would read 16px and look like another thing. */
  IK.dpLink = function (text, onClick, href) {
    return h(D.LinkButton, { href: href || '#', variant: 'secondary', className: 'text-sm',
      onClick: function (e) { if (!href) e.preventDefault(); if (onClick) onClick(e); } }, text);
  };
  /* every value sits in the row's 14px — a LinkButton takes the size of its text, so a bare one would read 16px */
  function valueNode(p) {
    return typeof p.value === 'string' || typeof p.value === 'number'
      ? h(D.Typography, { element: 'span', textStyle: 'body14', textColor: p.muted ? 'secondary' : 'primary', className: 'min-w-0 break-words' }, p.value)
      : h('span', { className: 'min-w-0 text-sm' }, p.value);
  }
  function label(p, small) {
    return h('span', { className: IK.cx('flex items-center gap-1', !small && 'w-28 shrink-0') },
      h(D.Typography, { element: 'span', textStyle: small ? 'body12' : 'body14', textColor: 'secondary' }, p.label),
      p.hint ? h(D.IconHint, { tooltip: p.hint, label: p.hint }) : null);
  }
  function Row(p) {
    if (p.layout === 'stacked') return h('div', { className: 'flex min-w-0 flex-col gap-1' },
      label(p, true),
      h('div', { className: 'flex min-w-0 flex-wrap items-center gap-x-1 gap-y-1' }, valueNode(p), link(p.action)));
    /* rows and cards: the label beside the value, the action right after it */
    return h('div', { className: 'flex min-w-0 items-start gap-3' },
      label(p, false),
      h('div', { className: 'flex min-w-0 flex-1 flex-wrap items-center gap-x-1 gap-y-1' },
        valueNode(p), p.action ? h('span', { className: p.action.icon ? 'flex' : 'ms-auto flex' }, link(p.action)) : null));
  }

  /* the description: full width whatever the layout — a long one beside a 7rem label would be a narrow column */
  /* five lines, then Show More — the button only when the text really runs past them, measured, not guessed from its
     length (user, 2026-10-21: "кнопка мала бути тільки якщо більше 5ти рядків тексту"); re-measured as the panel resizes */
  function About(p) {
    var d = p.description, st = R.useState(false), open = st[0], setOpen = st[1];
    var os = R.useState(false), over = os[0], setOver = os[1], ref = R.useRef(null);
    var text = d && d.text;
    R.useLayoutEffect(function () {
      var el = ref.current;
      if (!el || open) return;
      function check() { setOver(el.scrollHeight > el.clientHeight + 1); }
      check();
      var ro = window.ResizeObserver ? new ResizeObserver(check) : null;
      if (ro) ro.observe(el);
      return function () { if (ro) ro.disconnect(); };
    }, [text, open]);
    if (!text) return null;
    var long = over || open;
    return h('div', { className: 'flex min-w-0 flex-col gap-1' },
      d.label ? h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, d.label) : null,
      h(D.Typography, { ref: ref, element: 'p', textStyle: 'body14', textColor: 'primary', className: IK.cx('m-0 break-words', !open && 'line-clamp-5') }, text),
      long ? h('span', { className: 'flex text-sm' },
        h(D.LinkButton, { asChild: true }, h('button', { type: 'button', onClick: function () { setOpen(!open); } }, open ? 'Show less' : 'Show more'))) : null);
  }

  var ROW_GAP = { rows: 'gap-3', cards: 'gap-3', stacked: 'gap-4' };
  function heading(title, note) {
    return h('div', { className: 'flex flex-col gap-0.5' },
      h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0' }, title),
      /* how it is shared — under the title, the why in the info icon (user, 2026-10-20: "інфо іконці треба інше
         місце — наприклад під тайтлом") */
      note ? h('span', { className: 'flex items-center gap-1' },
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, note.label), note.text ? h(D.IconHint, { tooltip: note.text, label: note.text }) : null) : null);
  }
  /* the Workspaces tab's body — the Metrics tab's shape (user, 2026-12-16: «ми ж вже робили подібне на табі метрик з empty
     state і кнопкою посередині, яка потім переміщується доверху»): in none, an empty state with the share button in the
     middle; in one or more, that button moves up beside what the list is, and the list follows. */
  /* stacked as sections, two full empty states one under another weighed more than the details above them
     (user, 2026-12-17: «багато уваги до оцих емпті-стейтів … на details явно треба зменшити вагу цієї
     інформації»): in a tab the illustration and the primary action, in a section one quiet line and the
     action beside it. IK.dpQuietEmpty is the shape every section's empty uses. */
  /* one small banner per empty block, every one the same: the line, then its action at the end, in the same
     weight — a bare line with a secondary button over a bare line with a primary one read as two unrelated
     things (user, 2026-12-17: «можна було б попробувати зробити 2 маленьких банерка з кнопкою … зараз воно
     виглядає по-різному і дивно») */
  IK.dpQuietEmpty = function (text, action) {
    /* no frame of its own: the section's heading already says what it is, and a box around one quiet line
       read as clutter (user, 2026-12-17: «зайві оці бокси. Без боксів воно виглядатиме чистіше») */
    return h('div', { className: 'flex flex-col items-start gap-2' },
      h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'secondary', className: 'm-0 min-w-0' }, text),
      action ? h('span', { className: 'flex flex-none' }, action) : null);
  };
  function AccessTab(p) {
    var a = p.access, items = (a.items && a.items.length ? a.items : a.names) || [];
    var note = a.note && typeof a.note !== 'string' ? a.note : null;
    /* what travels with it — and the link to that thing — belongs here before anything is shared too: in none
       it is the only place that says how sharing works (user, 2026-12-17: «куди ти опустив текст, що метрика
       шириться разом зі своїм датасетом. і лінк на датасет») */
    /* nothing shared yet: what travels with it IS the explanation, so it is the empty state's own description —
       a line of its own over the illustration read as a stray sentence (user, 2026-12-17: «чому би не писати цей
       описовий текст якраз в описі empty state, а не займати верхній рядок») */
    /* in none, the whole thing is said in the description: no ⓘ to open, since the empty state has the room
       for both lines (user, 2026-12-17: «абсолютно нелогічна підказка, плюс зайва іконка … Поки він порожній») */
    function noteBlock(centered) {
      return note ? h('span', { className: IK.cx('flex min-w-0', centered && 'justify-center text-center') },
        h('span', { className: 'min-w-0' }, note.label)) : null;
    }
    var noteLine = noteBlock(true);
    if (!items.length) return h('div', { className: 'flex flex-col gap-3' },
      a.notice || null,
      /* docked, the blocks run one under another, so this one says whose it is: without its heading the banner
         read as the tail of the metrics above it (user, 2026-12-17: «без заголовків конкретних воно наче
         злиплось … вони наче частина метрик») */
      p.quiet ? h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0 min-w-0' }, a.emptyTitle || 'Workspaces') : null,
      p.quiet ? IK.dpQuietEmpty(noteBlock(false) || a.empty || 'Share it with a workspace so your team can read it', a.action || null)
        : h(D.StatusView, { surface: 'embedded', size: 'md',
          title: a.emptyTitle || 'Not shared yet',
          description: noteLine || a.empty || 'Share it with a workspace so your team can read it',
          actions: a.action || undefined }));
    return h('div', { className: 'flex flex-col gap-3' },
      a.notice || null,
      h('div', { className: 'flex flex-col gap-1' },
        /* what the list is, on a line of its own: a long action beside a short label left neither enough room
           (user, 2026-12-17: «ні тайтлу ні норм текст не влазить» · «кнопку … ставити не справа, а вниз») */
        h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0 min-w-0' }, a.listLabel || 'Where it is read'),
        /* under it, what travels with it — the sentence wraps across the panel, not into a column beside the button */
        note ? h('span', { className: 'flex min-w-0 items-center gap-1' },
          h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0' }, note.label),
          note.text ? h(D.IconHint, { tooltip: note.text, label: note.text }) : null) : null),
      /* the approved card: the layers mark in its outlined square, the name in the row's own ink, the owner and the
         members under it — IK.WsWorkspaceList's blocks, the same ones the Workspaces section shows everywhere
         (user, 2026-12-16: «ми ж вже їх заапрували, що отак виглядатимуть картки про workspaces») */
      h(IK.WsWorkspaceList, { blocks: true, items: a.items, names: a.names, links: a.links, onRemove: a.onRemove }),
      /* the action under the list it acts on, at its natural width — the shape the approved panel had */
      a.action ? h('div', { className: 'flex' }, a.action) : null);
  }
  function section(layout, title, body, rule, note) {
    if (layout === 'cards') return h(D.Card, { variant: 'outline', className: 'flex flex-col gap-3 p-4' },
      title ? heading(title, note) : null, body);
    return h('section', { className: IK.cx('flex flex-col gap-3', rule && 'border-t border-stroke pt-5') },
      title ? heading(title, note) : null, body);
  }

  /* foldDetails — a file: the preview takes the panel; its name goes up into the head (as the file preview's), its
     details — the meta line, the properties, Access — fold into a DevartUI Accordion "Details" fixed under the head,
     closed (user, 2026-10-20: "у превью максимум місця … саме на превью — додаткову інфу колапсити" · "фіксованою
     панелькою під хедером" · "назву засунути вверх") */
  function DetailsBar(p, rows, access) {
    return h('div', { key: 'd', className: 'ik-dp-details flex-none border-b border-stroke' },
      h(D.Accordion, { type: 'single', collapsible: true },
        h(D.AccordionItem, { value: 'details', variant: 'standalone' },
          h(D.AccordionTrigger, null, 'Details'),
          h(D.AccordionContent, null,
            /* the properties as the other panels' rows (the meta line becomes Type · Size · Origin), Access under a rule */
            /* room under the last control before the bar's rule (user, 2026-10-20: "бракує відступу від кнопки") */
            h('div', { className: 'flex flex-col gap-5 pb-3' }, rows, access)))));
  }

  /* the preview as the file preview draws it: its strip (previewBanner) flush on top, full-bleed; the body with the
     preview's own 16px, nothing else in it (user, 2026-10-20: "алерт був до верху прикріплений, а превью на все боді") */
  function PreviewBody(p) {
    return h('div', { className: 'flex min-h-full flex-col py-4' }, p.preview);
  }
  /* a press inside the review bar (data-ik-review) does not dismiss the panel */
  function reviewChrome(e) {
    var t = e && e.detail && e.detail.originalEvent ? e.detail.originalEvent.target : e && e.target;
    if (t && t.closest && t.closest('[data-ik-review]')) e.preventDefault();
  }
  function hero(p) {
    return h('div', { className: 'flex flex-col gap-3' },
      h('div', { className: 'flex min-w-0 items-center gap-3' },
        /* 40px — ConnectorMark md, the height of the name and its meta line together (user, 2026-10-20: "розмір лого
           виглядає незбалансованим до тексту"); a 32px slot clipped it */
        p.mark ? h('span', { className: 'flex size-10 shrink-0 items-center justify-center' }, p.mark) : null,
        h('div', { className: 'flex min-w-0 flex-col gap-0.5' },
          /* the name's mark 8px off it, as on every other name (user, 2026-10-21: "замалий відступ") */
          h('div', { className: 'flex min-w-0 items-center gap-2' },
            h(D.Typography, { element: 'span', textStyle: 'title16', textColor: 'primary', className: 'min-w-0 break-words' }, p.name),
            p.after || null),
          p.meta ? h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'secondary', className: 'min-w-0 break-words' }, p.meta) : null)),
      p.notice || null);
  }

  /* half: a short value (a number, one word, a name) — stacked, two such rows in a row share it (two columns, the row
     gap between them too); a long one (a list, a sentence) keeps the full width (user, 2026-12-08: «можна зробити
     раціональніше групування полів — відштовхуйся від логіки і потенційних довжин») */
  function groupHalves(rows, layout) {
    var out = [], i = 0;
    while (i < rows.length) {
      var r = rows[i];
      if (layout === 'stacked' && r.half) {
        var pair = [r]; if (rows[i + 1] && rows[i + 1].half) pair.push(rows[i + 1]);
        out.push(h('div', { key: 'p' + i, className: 'grid grid-cols-2 gap-x-4 gap-y-4' }, pair.map(function (x, k) { return h(Row, Object.assign({ key: k, layout: layout }, x)); })));
        i += pair.length;
      } else { out.push(h(Row, Object.assign({ key: i, layout: layout }, r))); i += 1; }
    }
    return out;
  }
  function parts(p) {
    /* stacked by default — label above the value (user, 2026-10-21: "цей варіант панелі" — Stacked) */
    var a = p.access, layout = p.layout || 'stacked';
    var rows = (p.rows || []).filter(Boolean);
    var note = a && a.note ? (typeof a.note === 'string' ? { label: 'How it is shared', text: a.note } : a.note) : null;
    var rowsNode = rows.length ? section(layout, layout === 'cards' ? 'Details' : null,
      h('div', { className: IK.cx('flex flex-col', ROW_GAP[layout] || ROW_GAP.rows) }, groupHalves(rows, layout))) : null;
    /* titled by what it lists — the workspaces (user, 2026-10-20: "може воркспейси?") */
    var accessNode = a ? section(layout, 'Workspaces', h('div', { className: 'flex flex-col gap-3' },
        a.notice || null,
        (a.items && a.items.length) || (a.names && a.names.length) ? h(IK.WsWorkspaceList, { items: a.items, names: a.names, links: a.links, onRemove: a.onRemove, blocks: true })
          /* empty: false — nothing under the heading when it is in none (the note above says all) */
          : a.action || a.empty === false ? null : h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'secondary', className: 'm-0' }, a.empty || 'Not shared yet'),
        a.action ? h('div', { className: 'flex' }, a.action) : null), true, note) : null;
    return { rows: rowsNode, access: accessNode };
  }
  /* tabs: [{ value, label, count, countLabel, content }] — the first is the panel's own body (its rows, Access, extra), the
     others hold their content; under the hero, the rule the panel's width, the tabs as wide as their labels (a dataset's
     Details · Metrics — user, 2026-12-14: «треба додати перелік метрик - можливо окремою табою - деталі vs метрики») */
  function Tabbed(p) {
    /* initial: the panel can open on a tab of its own choosing — a dataset's metrics count opens its Metrics
       (user, 2026-12-16: «лінк звідси може відкривати просто бокову панель з відкритою табу метрик») */
    var first = p.initial && p.tabs.some(function (t) { return t.value === p.initial; }) ? p.initial : p.tabs[0].value;
    var st = R.useState(first), cur = st[0], setCur = st[1];
    var tab = p.tabs.filter(function (t) { return t.value === cur; })[0] || p.tabs[0];
    return h(R.Fragment, null,
      h(D.Tabs, { value: tab.value, onValueChange: setCur },
        h(D.TabsList, { className: 'mb-0 flex w-full' }, p.tabs.map(function (t) {
          return h(D.TabsTrigger, { key: t.value, value: t.value, count: t.count == null ? undefined : t.count,
            countLabel: t.count == null ? undefined : t.countLabel }, t.label); }))),
      tab === p.tabs[0] ? p.own : tab.content);
  }
  function Body(p) {
    var q = parts(p), rowsNode = q.rows, accessNode = q.access;
    /* accessTab: the workspaces are a tab of their own, beside About and Metrics, not a block at the end of About
       (user, 2026-12-16: «Workspace додати окрему табою»). The tab's label says what it is, so the block inside it
       drops its own heading; the count is how many workspaces hold the item. */
    var asTab = !!(p.accessTab && accessNode && p.tabs && p.tabs.length);
    /* why it can't be used — the warning mark by the name, the way back in its popover (Ask to Renew / Upgrade) */
    var own = h(R.Fragment, null, rowsNode, asTab ? null : accessNode, p.extra || null);
    var wsCount = ((p.access && (p.access.items || p.access.names)) || []).length;
    var tabs = asTab ? p.tabs.concat([{ value: 'workspaces', label: 'Workspaces', count: wsCount,
      countLabel: wsCount === 1 ? '1 workspace' : wsCount + ' workspaces',
      /* docked and empty, the block is one banner — its own frame already parts it from what is above
         (user, 2026-12-17: «сенс в дивайдерах, якщо вже контейнер виступає в ролі дивайдера») */
      boxed: !!p.sections && !wsCount,
      content: h(AccessTab, { access: p.access, quiet: !!p.sections }) }]) : p.tabs;
    /* top: what the item is about at a glance (a metric's value and its months), then its description and its
       preview — the first tab's own content, so the tab row stays right under the name as a dataset's does */
    var lead = h(R.Fragment, null, p.top || null, h(About, { description: p.description }), p.preview || null);
    return h('div', { className: 'flex flex-col gap-5 py-5' },
      /* docked beside the data (noHead): the page's own head already carries the name, the source mark and the
         connection — the panel starts at its tabs (user, 2026-12-17: «хедер дублює верхню частину панелі …
         в details потрібно було тільки інформація, яка починається з tab») */
      p.noHead ? null : hero(p),
      p.sections || !(tabs && tabs.length) ? lead : null,
      /* p.sections — the docked panel: so little is left beside the data that tabs would split three short
         blocks, so they stand one under another, each parted by a rule (user, 2026-12-17: «є сенс на датасеті
         просто секціями розбити about, секція для метрик і секція workspaces») */
      p.sections && tabs && tabs.length
        ? h(R.Fragment, null, own, tabs.slice(1).map(function (t) {
            return h('section', { key: t.value, className: IK.cx('flex flex-col gap-3', t.boxed ? 'pt-2' : 'border-t border-stroke pt-5') }, t.content); }))
      /* keyed by the item: another one opens on its first tab */
      : tabs && tabs.length ? h(Tabbed, { key: String(p.name) + (p.tab || ''), tabs: tabs, own: h(R.Fragment, null, lead, own), initial: p.tab }) : own);
  }

  function Head(p) {
    return h('div', { className: 'flex flex-none items-center gap-3 border-b border-stroke px-6 py-4' },
      p.inline || p.bare ? h(D.Typography, { element: 'h2', textStyle: 'title16', textColor: 'primary', className: 'm-0 min-w-0 truncate' }, p.title)
        : h(D.SheetTitle, { className: 'm-0 min-w-0 truncate' }, p.title),
      h('span', { className: 'me-auto flex flex-none items-center' }, p.titleAfter || null),
      p.control || null,
      h('div', { className: 'flex flex-none items-center gap-0.5' },
        p.actions || null,
        (p.inline || p.bare) && !p.onClose ? null : h(IK.Tip, { tip: 'Close' },
          p.inline || p.bare ? h(D.IconButton, { variant: 'tertiary', size: 'xs', type: 'button', 'aria-label': 'Close panel', onClick: p.onClose }, h(IK.Icon, { name: 'x' }))
            : h(D.SheetClose, { asChild: true }, h(D.IconButton, { variant: 'tertiary', size: 'xs', type: 'button', 'aria-label': 'Close panel' }, h(IK.Icon, { name: 'x' }))))));
  }
  function Foot(p) {
    var f = p.foot, n = p.footNotice;
    /* footNotice — what is wrong with the item, said right over its actions, pinned with them (a failed load: user,
       2026-12-08: «може зробити такі меседжі частиною футеру?»); a DevartUI StatusLine */
    /* a full-bleed band flush with the panel's bottom edge, under the actions — as the file preview's band sits flush
       with its top (user, 2026-12-08: «дай просто впритик червоний меседж»): a DevartUI Alert, bleed */
    if (n) return h('div', { className: 'flex flex-none flex-col border-t border-stroke' },
      f && (f.start || f.end) ? h('div', { className: 'flex flex-wrap items-center gap-2 px-6 py-4' },
        f.start ? h('div', { className: 'me-auto flex items-center gap-2' }, f.start) : null,
        f.end ? h('div', { className: 'ms-auto flex items-center gap-2' }, f.end) : null) : f && f.block ? h('div', { className: 'px-6 py-4' }, f.block) : null, n);
    if (!f || (!f.start && !f.end && !f.block)) return null;
    /* block — one full-width piece pinned at the bottom (the library metric's Connect: its why + the button), so it
       stays put whatever the body holds (user, 2026-10-20: "чому алерт не фіксувати внизу, щоб не стрибав") */
    if (f.block) return h('div', { className: 'flex flex-none flex-col border-t border-stroke px-6 py-4' }, f.block);
    return h('div', { className: 'flex flex-none flex-wrap items-center gap-2 border-t border-stroke px-6 py-4' },
      f.start ? h('div', { className: 'me-auto flex items-center gap-2' }, f.start) : null,
      f.end ? h('div', { className: 'ms-auto flex items-center gap-2' }, f.end) : null);
  }

  IK.DetailsPanel = function DetailsPanel(p) {
    if (p.acts) {
      /* at the foot unless the page says otherwise (user, 2026-10-21: "екшени мали залишитись внизу"); a file keeps its
         icons on top, the preview wants the room */
      var placed = IK.detailsPlace(p.acts, p.actionsAt || (p.foldDetails ? 'kebab' : 'bottom'));
      p = Object.assign({}, p, placed.actions ? { actions: placed.actions } : {}, placed.foot && !p.foot ? { foot: placed.foot } : {});
    }
    /* folded, the facts are always compact rows — label beside value, whatever the Layout — and the bar grows
       with them, no scroll of its own (user, 2026-10-20: "займає купу місця і не зрозуміло чому") */
    /* the body scrolls in DevartUI's SheetBody: its bar against the panel's edge, the content 24px from both edges with
       a bar or without one (§178); mx-0 — the sheet has no padding of its own, the 24px is SheetBody's px-6 */
    var fold = !!p.foldDetails, q = fold ? parts(Object.assign({}, p, { layout: 'rows' })) : null;
    var inner = fold
      ? [h(Head, Object.assign({ key: 'h' }, p, { title: p.name, titleAfter: p.after })), DetailsBar(p, q.rows, q.access),
         p.previewBanner ? h(R.Fragment, { key: 'n' }, p.previewBanner) : null,
         h(D.SheetBody, { key: 'b', className: 'mx-0' }, h(PreviewBody, p)),
         h(Foot, Object.assign({ key: 'f' }, p))]
      : [p.noHead ? null : h(Head, Object.assign({ key: 'h' }, p)),
         h(D.SheetBody, { key: 'b', className: 'mx-0' }, h(Body, p)),
         h(Foot, Object.assign({ key: 'f' }, p))];
    if (p.inline) return h(D.Card, { variant: 'outline', className: IK.cx('flex w-full flex-col gap-0 overflow-hidden p-0', p.className), style: p.style, 'aria-label': p.title }, inner);
    if (p.bare) return h('div', { className: IK.cx('flex min-h-0 w-full flex-1 flex-col', p.className), style: p.style, 'aria-label': p.title }, inner);
    /* the panel opens BESIDE the list, not over it: a modal sheet laid an invisible overlay across the page, so the
       first press on anything — a row's Create Metric, a tab, the search — only closed the panel and was swallowed
       (user, 2026-12-21: «кнопки досі не працюють»). Non-modal, and with no overlay to catch it, that press both
       closes the panel and reaches what was pressed. sheetOverlayClassName hides the overlay until дизайн DevartUI's
       own modal={false} (no overlay rendered at all) reaches the bundle. */
    return h(D.Sheet, { open: !!p.open, onOpenChange: p.onOpenChange, modal: false },
      h(D.SheetContent, { side: 'right', isCloseButtonVisible: false, modal: false, sheetOverlayClassName: 'ik-dp-noverlay',
        className: IK.cx('ik-dp-sheet flex flex-col gap-0 p-0', p.sheetClassName), 'aria-describedby': undefined,
        /* a press on the review bar is not a press outside the product: the panel stays open, so a reviewer can flip a
           switch and watch what it changes (user, 2026-12-16: the Load animation could not be compared — every flip
           closed the panel it plays in). Review chrome marks itself with data-ik-review. */
        onPointerDownOutside: reviewChrome, onInteractOutside: reviewChrome,
        onOpenAutoFocus: function (e) { e.preventDefault(); if (e.currentTarget && e.currentTarget.focus) e.currentTarget.focus(); } }, inner));
  };

  /* ── One model for the item's own actions ─────────────────────────────────────────────────────────────────
     acts: { main: [a], more: [a], danger: [a], mainVariant, note }, a = { label, icon, onClick, feature, locked, tip, short }
     top    the head: the main one first, then the rest, the destructive one last — a lone one its own red icon, a ⋮
            only for two or more; locked ones keep their glyph (the upgrade popover says why)
     bottom the foot: destructive on the left (or note), the rest, the main one on the right                        */
  function lockBtn(a, node) { return a.feature && a.locked ? h(IK.Locked, { feature: a.feature, locked: true, surface: 'modal' }, node) : node; }
  function actIcon(a) {
    var b = h(D.IconButton, { key: a.label, variant: a.variant || 'tertiary', size: 'xs', type: 'button', 'aria-label': a.label, onClick: a.locked ? undefined : a.onClick }, h(IK.Icon, { name: a.icon }));
    return a.feature && a.locked ? h(IK.Locked, { key: a.label, feature: a.feature, locked: true, marker: 'none' }, b) : h(IK.Tip, { key: a.label, tip: a.tip || a.label }, b);
  }
  var KEBAB = '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>';   /* lucide ellipsis-vertical, as RowMenuButton draws it */
  function actBtn(variant, a, label) {
    return h(R.Fragment, { key: a.label }, lockBtn(a, h(D.Button, { variant: variant, size: 'sm', type: 'button', leftSlot: a.icon ? h(IK.Icon, { name: a.icon, size: 16 }) : undefined, onClick: a.onClick }, label || a.label)));
  }
  /* split — the general actions every item has (Edit, Duplicate, Delete / Disconnect) under a chevron in the head; what
     is particular to this item or this page (Remove from Workspace, Duplicate, Connect) at the foot; a file
     keeps its icons on top, the preview wants the room (user, 2026-10-20) */
  function chevronMenu(general, danger) {
    var items = general.map(function (a) {
      var it = h(D.DropdownMenuItem, { key: a.label, onSelect: a.locked ? undefined : a.onClick }, h(IK.Icon, { name: a.icon, size: 16 }), a.label);
      return a.feature && a.locked ? h(IK.Locked, { key: a.label, feature: a.feature, locked: true, surface: 'modal' }, it) : it;
    });
    if (general.length && danger.length) items.push(h(D.DropdownMenuSeparator, { key: 'sep' }));
    danger.forEach(function (a) { items.push(h(D.DropdownMenuItem, { key: a.label, variant: 'danger', onSelect: a.onClick }, h(IK.Icon, { name: a.icon, size: 16 }), a.label)); });
    return h(D.DropdownMenu, null,
      h(IK.Tip, { tip: 'Actions' },
        h(D.DropdownMenuTrigger, { asChild: true },
          h(D.IconButton, { variant: 'tertiary', size: 'xs', type: 'button', 'aria-label': 'Actions' }, h(IK.Icon, { name: 'chevron-down' })))),
      h(D.DropdownMenuContent, { align: 'end' }, items));
  }
  IK.detailsPlace = function (acts, at) {
    if (!acts) return {};
    at = at === true ? 'top' : at === false ? 'bottom' : at || 'split';
    var main = acts.main || [], more = acts.more || [], danger = acts.danger || [], specific = acts.specific || [];
    if (at === 'split') {
      var general = main.concat(more), n = general.length + danger.length;
      var mine = specific.filter(function (a) { return !a.danger; }), gone = specific.filter(function (a) { return a.danger; });
      return {
        /* a lone general action is its own icon — a chevron only for two or more */
        actions: !n ? null : n === 1 ? actIcon(general.length ? general[0] : Object.assign({ variant: 'destructiveTertiary' }, danger[0])) : chevronMenu(general, danger),
        foot: specific.length ? {
          start: gone.length ? h(IK.Fragment, null, gone.map(function (a) { return actBtn('destructiveOutline', a); })) : (acts.note || null),
          end: mine.length ? h(IK.Fragment, null, mine.map(function (a) { return actBtn(a.variant || acts.mainVariant || 'primary', a, a.short); })) : null } : null
      };
    }
    /* kebab — a file: the main one (Download) its icon, the rest in a ⋮ — Add to Chat, then the destructive one after a
       rule; a lone one is its own icon (red if destructive), never a one-item ⋮ */
    if (at === 'kebab') {
      var rest = more.concat(specific.filter(function (a) { return !a.danger; })), bad = danger.concat(specific.filter(function (a) { return a.danger; }));
      var lone = rest.length + bad.length === 1;
      return { actions: h(IK.Fragment, null,
        main.map(actIcon),
        lone ? actIcon(rest.length ? rest[0] : Object.assign({ variant: 'destructiveTertiary' }, bad[0])) : null,
        !lone && rest.length + bad.length ? h(D.RowMenuButton, { reveal: false }, rest.map(function (a) {
          /* a locked one keeps its place and opens the upgrade, as in a row's ⋮ */
          var it = h(D.DropdownMenuItem, { key: a.label, onSelect: a.locked ? undefined : a.onClick }, h(IK.Icon, { name: a.icon, size: 16 }), a.label);
          return a.feature && a.locked ? h(IK.Locked, { key: a.label, feature: a.feature, locked: true, surface: 'modal' }, it) : it;
        }).concat(rest.length && bad.length ? [h(D.DropdownMenuSeparator, { key: 'sep' })] : [], bad.map(function (a) {
          return h(D.DropdownMenuItem, { key: a.label, variant: 'danger', onSelect: a.onClick }, h(IK.Icon, { name: a.icon, size: 16 }), a.label);
        }))) : null) };
    }
    /* top / bottom: what is particular joins the rest */
    main = main.concat(specific.filter(function (a) { return !a.danger; }));
    danger = danger.concat(specific.filter(function (a) { return a.danger; }));
    if (!main.length && !more.length && !danger.length) return {};
    if (at === 'top') return { actions: h(IK.Fragment, null,
      main.concat(more).map(actIcon),
      danger.length === 1 ? actIcon(Object.assign({ variant: 'destructiveTertiary' }, danger[0])) : null,
      danger.length > 1 ? h(D.RowMenuButton, { reveal: false }, danger.map(function (a) {
        return h(D.DropdownMenuItem, { key: a.label, variant: 'danger', onSelect: a.onClick }, h(IK.Icon, { name: a.icon, size: 16 }), a.label);
      })) : null) };
    return { foot: {
      start: danger.length ? h(IK.Fragment, null, danger.map(function (a) { return actBtn('destructiveOutline', a); })) : (acts.note || null),
      end: more.length || main.length ? h(IK.Fragment, null,
        /* one extra is its own button; two or more go into a ⋮ beside the main one — the foot's buttons always fit its row
           (user, 2026-12-09: «так немає бути, щоб у футері не поміщались кнопки») */
        /* the ⋮ is a button of the row it sits in — secondary, sm, like its neighbours (user, 2026-12-09: «в … меню можна
           поставити secondary кнопкою»); RowMenuButton's own recipe (tooltip → trigger → IconButton), its tertiary 2xs swapped */
        more.length > 1 ? h(D.DropdownMenu, null,
          h(D.Tooltip, null,
            h(D.TooltipTrigger, { asChild: true }, h(D.DropdownMenuTrigger, { asChild: true },
              h(D.IconButton, { variant: 'secondary', size: 'sm', type: 'button', 'aria-label': 'More actions' }, h(IK.Icon, { inner: KEBAB, size: 16 })))),
            h(D.TooltipContent, null, 'More actions')),
          h(D.DropdownMenuContent, { align: 'end' }, more.map(function (a) {
            var it = h(D.DropdownMenuItem, { key: a.label, onSelect: a.locked ? undefined : a.onClick }, h(IK.Icon, { name: a.icon, size: 16 }), a.label);
            return a.feature && a.locked ? h(IK.Locked, { key: a.label, feature: a.feature, locked: true, surface: 'modal' }, it) : it;
          }))) : more.map(function (a) { return actBtn('secondary', a); }),
        main.map(function (a) { return actBtn(acts.mainVariant || 'primary', a, a.short); })) : null } };
  };
  function act(label, icon, o) { return Object.assign({ label: label, icon: icon }, o || {}); }
  function call(fn, x) { return fn ? function () { fn(x); } : undefined; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function shareBtn(label, locked, onClick, variant) {
    var b = h(D.Button, { variant: variant || 'secondary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'ws-share', size: 14 }), onClick: onClick }, label);
    return h(IK.Locked, { feature: 'workspaces', surface: 'modal', tip: 'Available on Pro', locked: !!locked }, b);
  }

  /* the panels' content lives with each panel — IK.ConnectionDetails, IK.MetricDetails, IK.FileDetails, each in its own
     folder (2026-10-22: "зроби ConnectionDetails, MetricDetails, FileDetails … компонентами"); what they share: */
  IK.detailsKit = { act: act, call: call, plural: plural, shareBtn: shareBtn, lockBtn: lockBtn };

})();
