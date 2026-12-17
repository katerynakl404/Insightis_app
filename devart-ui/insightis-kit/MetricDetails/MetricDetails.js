/* MetricDetails — Metric details: IK.DetailsPanel filled from a metric — Active, the mark, name, alias and type, its
   definition, Linked to (a built-in one: its source alone; a custom one on a connection: the connection's name a link,
   where Connection details can open), Workspaces ("Goes with its
   connection, <name>" — the name opening Connection details over it),
   Edit · Duplicate · Delete (custom) or Duplicate (built-in — user, 2026-10-22: "Duplicate звучить краще"); a library metric: Connect; a shared one:
   read-only, who shared it and where. One panel on Metrics and a workspace's Metrics tab. */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  /* DetailsPanel's helpers, read when a panel is built (DetailsPanel.js may load after this file) */
  function k(n) { return function () { return IK.detailsKit[n].apply(null, arguments); }; }
  var act = k('act'), shareBtn = k('shareBtn');

  /* a metric — o: { free, renewal, onActive(on), noActive, onEdit, onDuplicate, onDelete, deleteLabel ('Delete'; 'Remove' where it goes back to a library), onConnect, workspaces, onShare, shareLocked,
                      onOpenConnection }
     onOpenConnection  the other way (user, 2026-10-22: "метрики не можна видаляти напряму з воркспейсу а в тексті пояснення
                 сам конекшн клікабельний і відкриватиме поверх конекшн превью"): no Share here — a metric is not added to or
                 taken out of a workspace by itself; the connection's name in "Goes with its connection, <name>" is a link
                 that opens the connection's details over this panel, where it is shared or taken out
     workspaces  true (the page has workspaces): one's own metric always ends with Workspaces, as the concept's — that
                 it goes with its connection (the note), where that connection is (or the button alone), Share <connection>
                 (user, 2026-10-22: "там навіть нема пояснення про те що метрики шеряться разом з конекшеном", "саме для
                 нових зроби як на концептах"); without it, the section only once the connection is in a workspace */
  IK.metricDetails = function (m, o) {
    o = o || {};
    var kind = m.kind || (m.custom ? 'custom' : 'builtin'), free = !!o.free;
    /* what a metric is for: asking it in a chat by its alias — the same action its row's ⋮ carries, so the panel
       is not the one place without it (user, 2026-12-17: «досі не зроблено функціонал використати метрику в
       чаті»); a library metric is not added yet, so there is nothing to ask about */
    var useChat = kind === 'library' || !IK.mxUseChatHref ? null
      : [act('Use in Chat', 'add-chat', { onClick: function () { location.assign(IK.mxUseChatHref({ alias: String(m.alias || '').replace(/^@/, '') })); } })];
    var off = kind === 'readonly' && !!(m.locked || m.muted), by = m.by || (m.ws && m.ws.owner && m.ws.owner.name);
    /* o.noActive: a product with no inactive metrics (the Metrics redesign, user 2026-12-09) — no Active switch */
    var control = o.noActive || kind === 'library' || kind === 'readonly' ? null : h('div', { className: 'flex items-center gap-1.5' },
      h(IK.Locked, { feature: 'metrics', marker: 'none' },
        h('span', { className: 'inline-flex items-center' }, h(D.Switch, { size: 'sm', checked: !!m.active, 'aria-label': m.name + ' — toggle active', onCheckedChange: o.onActive }))),
      h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'secondary' }, m.active ? 'Active' : 'Inactive'));
    var names = m.wsNames || [], conn = m.connector || m.provider;
    var own = kind === 'custom' || kind === 'builtin';
    return {
      title: 'Metric details', control: control,
      mark: h(IK.ConnectorMark, { connector: m.logo || m.provider, size: 'md' }), name: m.name,
      meta: h('span', { className: 'flex flex-wrap items-center gap-2' },
        h(D.Badge, { variant: 'secondary', size: 'sm' }, m.alias || '—'),
        h(D.Badge, { variant: m.custom ? 'brand' : 'secondary', size: 'sm' }, m.custom ? 'Custom' : 'Built-in')),
      /* shared with the person: the people glyph by the name, who and where in its tooltip — the same mark its row
         carries, so the panel says it too (user, 2026-12-16: «чому тут абсолютно не показано, що це поширена метрика
         в прев'ю?»); when it cannot be used, the unavailable mark takes that place and says the same */
      /* one mark, not two: the sharing glyph while it can be read, the warning with Ask Owner to Renew when
         the owner's plan lapsed (user, 2026-12-17: «розглянь перспективу об'єднання іконки шейру і іконки
         ворнінгу») */
      after: kind === 'readonly' && by
        ? h(IK.WsSharedMark, { name: m.name, by: by, ws: names, muted: !!(m.locked || m.muted), noun: 'metrics', renewal: o.renewal })
        : null,
      description: m.desc ? { label: 'Definition', text: m.desc } : null,
      /* every metric reads a dataset, and a dataset belongs to a connection, so Linked to names that connection and
         it is always a link — built-in metrics too (user, 2026-12-16: «якщо метрика є до датасету, то в такому
         випадку завжди connection мав би бути лінком»); this replaces the 2026-12-02 rule that a built-in one names
         its source alone. The source stays after it as plain text, and a metric with no connection yet (one in the
         library) still shows the source alone. The rule it replaces — a built-in metric only ever on its source (user, 2026-12-02: "built-in \u043c\u0435\u0442\u0440\u0438\u043a\u0438 \u043c\u043e\u0436\u0443\u0442\u044c \u0431\u0443\u0442\u0438 \u0442\u0456\u043b\u044c\u043a\u0438
         \u043d\u0430 \u0441\u043e\u0440\u0441\u0456"): Linked to names the source alone, whichever connection brings it. A custom one on a connection, one's
         own, where Connection details can open: the connection's name is a link \u2014 the secondary LinkButton, the row's
         ink with a rule on hover, not the highlight (user, 2026-11-30: "\u043b\u0456\u043d\u043a\u043e\u043c \u0437 \u043f\u0456\u0434\u043a\u0440\u0435\u0441\u043b\u0435\u043d\u043d\u044f\u043c \u043d\u0430 \u0445\u043e\u0432\u0435\u0440"); the
         connector type after it stays text, nothing to open */
      rows: [{ label: 'Linked to', value: !m.connector ? m.provider
        /* a shared one opens too: its connection's read-only details (user, 2026-12-17: «чому не залінкований
           connection, який можна відкрити») */
        : o.onOpenConnection
        /* the link keeps the link's own ink — inside a primary Typography it inherited that ink instead, so the
           connection read darker than the Dataset link right under it (user, 2026-12-17: «що за проблема вічно з
           кольором шрифта? … всі одного кольору, особливо коли це в межах одної деталі») */
        ? h('span', { className: 'min-w-0 break-words' },
            IK.dpLink(m.connector, function () { o.onOpenConnection(); }),
            h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'primary' }, ' \u00b7 ' + m.provider))
        : m.connector + ' \u00b7 ' + m.provider }],
      access: kind === 'readonly' ? (names.length ? { names: names, links: m.links } : null)
        /* Link: no "Not shared yet" — the note and its link say it (user, 2026-10-22: "забери текст нот шерд") */
        /* always on one's own metric, in none as in many: the section is where a person learns that a metric
           travels with its connection — hiding it until something is shared left the question unanswered
           (user, 2026-12-16: «чого нема досі секції про шерінги в метриках … була секція про те, що ти можеш
           пошерити разом з сетом») */
        : own ? { names: names, links: m.links, empty: names.length ? false : 'In no workspace yet',
            note: o.onOpenConnection && conn
              ? { label: h(IK.Fragment, null, 'Goes with its connection, ', h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); o.onOpenConnection(); } }, conn)),
                  text: 'Every workspace ' + conn + ' is in sees this metric — open the connection to share it or take it out of a workspace' }
              : { label: 'Goes with its connection' + (conn ? ', ' + conn : ''), text: 'Every workspace ' + (conn || 'its connection') + ' is in sees this metric — share or remove the connection to change that' },
            action: o.onShare && !o.onOpenConnection ? shareBtn('Share ' + (conn || 'Connection'), o.shareLocked, o.onShare) : null } : null,
      /* what a metric is for: asking it in a chat by its alias — the same action its row's ⋮ carries, so the panel
         is not the one place without it (user, 2026-12-17: «досі не зроблено функціонал використати метрику в
         чаті») */
      acts: kind === 'custom' ? { main: [act('Edit', 'rename', { feature: 'metrics', locked: free, onClick: o.onEdit })], more: (useChat || []).concat([act('Duplicate', 'duplicate', { feature: 'metrics', locked: free, onClick: o.onDuplicate })]).concat(o.onVerify ? [act(o.verified ? 'Remove Verification' : 'Verify Metric', 'mxr-verified', { onClick: o.onVerify })] : []) /* o.onVerify + o.verified: verify it or take the mark off (user, 2026-12-09) */, danger: [act(o.deleteLabel || 'Delete', 'delete', { onClick: o.onDelete })] }
        : kind === 'builtin' ? { specific: (useChat || []).concat([act('Duplicate', 'duplicate', { feature: 'metrics', locked: free, onClick: o.onDuplicate })]), mainVariant: 'secondary',
            note: h('div', { className: 'flex min-w-0 flex-col' },
              h(D.Typography, { element: 'span', textStyle: 'label14', textColor: 'primary' }, 'Duplicate'),
              h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Your own copy with a custom formula')) }
        /* someone else's metric: nothing to change, but it is still theirs to ask about */
        : useChat ? { specific: useChat } : null,
      /* not connected yet: why and Connect, pinned at the bottom (the product's own block) */
      foot: kind === 'library' ? { block: h('div', { className: 'ik-mx-connect flex flex-col gap-3' },
        h('div', { className: 'flex items-start gap-2.5' },
          h(IK.Icon, { name: 'info', size: 16, className: 'ik-mx-connect-ic' }),
          h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'body', className: 'ik-mx-connect-copy m-0 min-w-0 flex-1' },
            'This metric is designed for ', h('strong', { className: 'font-semibold text-ink-primary' }, m.provider),
            o.connectText || '. Adding a connection activates all its metrics at once — no manual setup needed.')),
        h(IK.Locked, { feature: 'metrics', surface: 'modal' },
          h(D.Button, { variant: 'primary', size: 'md', className: 'w-full', type: 'button', onClick: o.onConnect }, o.connectLabel || 'Connect ' + m.provider))) } : null   /* connectLabel / connectText: a page whose Connect also adds the metric says so (MxRedesign) */
    };
  };

  /* IK.MetricDetails — the one Metric details, the same wherever it opens (user, 2026-10-22: "всі панелі не залежно від місця мали
     виглядати однаково!"); only the handlers come from the page.
       h(IK.MetricDetails, { metric, onOpenChange, …options })   a Sheet; metric null → closed — it keeps the last one, and its
                                                              options, while it slides out
       h(IK.MetricDetails, { metric, inline: true, style, …options })   in place (stories, the concept page)
     options: what IK.metricDetails(metric, options) takes (above) */
  IK.MetricDetails = function MetricDetails(p) {
    var last = R.useRef(null);
    var o = Object.assign({}, p);
    ['metric', 'onOpenChange', 'inline', 'style', 'className'].forEach(function (x) { delete o[x]; });
    if (p.metric) last.current = { it: p.metric, o: o };
    if (!last.current) return null;
    var props = IK.metricDetails(last.current.it, p.metric ? o : last.current.o);
    if (p.inline) return h(IK.DetailsPanel, Object.assign({ inline: true, style: p.style, className: p.className }, props));
    return h(IK.DetailsPanel, Object.assign({ open: !!p.metric, onOpenChange: p.onOpenChange }, props));
  };
})();
