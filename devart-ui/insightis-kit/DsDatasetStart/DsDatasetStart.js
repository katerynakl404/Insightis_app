/* DsDatasetStart — "Create Dataset": which connection the dataset loads from. The mockup's "Where is your data?" is the
   person's connections (user, 2026-12-07: the first take, a source then an account, with "you choose one next" lines
   and dead options, "просто виглядає дивно і не відповідає юх практикам") — so: ONE step, the connections themselves.

     the list     the connections a dataset can come from (their source has tables here, IK.dsCatalogOf), as DevartUI
                  ChoiceCards with no radio, each a button: one step, so a click IS the choice and the builder opens on
                  it — no radio and no Continue (single choice inline = no radio; user, 2026-12-08: «чому радіо а не
                  просто клікабельна плашка»). The connection's name, its source's mark, "<source> · Last check …".
     can't load   a connection whose last check failed stays in the list as a row of its own — the cards' anatomy, no
                  radio, "<source> · Last check failed" — with Reauthorize beside it (onReauth(c)): the way back is
                  on the row, not a sentence under the list (user, 2026-12-07: «виглядає дивно»)
     new source   "Connect a New Source" (the footer's left, a secondary button): onConnect() — the page opens its
                  catalog (the Catalog tab, or the New connection page); once connected, the builder opens on it
     no list      nothing connected yet that has tables: an empty state with the same Connect a New Source
     step 2       with onForMetric: what the dataset is for (user, 2026-12-09: «другим кроком … чи для конкретної метрики чи
                  кастомний дата сет (з поясненням що для метрик він сам автоматично створить)») — two ChoiceCards, a
                  click each, as step 1: For a Metric → onForMetric(c) (a metric makes the datasets it reads itself) ·
                  Custom Dataset → onPick(c) (the builder). Back returns to the connections.

     h(IK.DsDatasetStart, { open, onOpenChange, connections: [{ name: 'HubSpot', label, lastSync, status }], onPick(c),
       onConnect(), onReauth(c), onForMetric(c),
       source: 'HubSpot' })   // optional — only that source's connections ("Which HubSpot account?"), no new source   */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  IK.DsDatasetStart = function DsDatasetStart(p) {
    /* with many connections the list ran past the window (user, 2026-12-17: «бракує пошуку в цьому попапі») —
       the same search the pickers have, over the name the person gave it and its source */
    var qs = R.useState(''), q = qs[0], setQ = qs[1];
    var every = (p.connections || []).filter(function (c) { return (!p.source || c.name === p.source) && IK.dsCatalogOf(c.name).length; });
    var needle = String(q || '').trim().toLowerCase();
    var all = !needle ? every : every.filter(function (c) { return ((c.label || '') + ' ' + c.name).toLowerCase().indexOf(needle) >= 0; });
    var usable = all.filter(function (c) { return c.status !== 'error'; });
    var broken = all.filter(function (c) { return c.status === 'error'; });
    function keyOf(c) { return c.label || c.name; }
    function brokenRow(c) {
      /* one line, as the cards above it: the mark, the name, its source, the failed check, Reauthorize at the end */
      return h('div', { key: keyOf(c), role: 'listitem', className: 'flex w-full items-center gap-2 px-3 py-2 rounded-lg border border-stroke bg-surface-card' },
        h('span', { className: 'flex min-w-0 flex-1 items-center gap-2' },
          h(IK.ConnectorMark, { connector: c.name, size: 'xs' }), h('span', { className: 'truncate text-sm font-medium text-ink-primary' }, keyOf(c)),
          h('span', { className: 'flex-none text-xs text-ink-secondary' }, c.name),
          h('span', { className: 'ms-auto flex-none' }, h(IK.DsLastCheck, { lastSync: c.lastSync, status: 'error', error: c.error }))),
        /* a plain secondary button, no coloured glyph in it (user, 2026-12-08: «це кнопка з дизайн системи?») */
        p.onReauth ? h(D.Button, { variant: 'secondary', size: 'xs', className: 'flex-none', onClick:function () { p.onOpenChange(false); p.onReauth(c); } }, 'Reauthorize') : null);
    }
    function connectNew() { p.onOpenChange(false); if (p.onConnect) p.onConnect(); }
    var st = R.useState(null), chosen = p.open ? st[0] : null, setChosen = st[1];
    R.useEffect(function () { if (!p.open) { setChosen(null); setQ(''); } }, [p.open]);
    /* with onForMetric the next window is the page's (a metric's library with Custom Dataset first — user, 2026-12-09) */
    /* no library metric reads this source: no metric step to offer — straight to the builder (user, 2026-12-10: «не питає про
       метрики, якщо метрик немає в цьому конекшені, щоб запропонувати») */
    function hasLibrary(c) { return (IK.MXR_METRICS || []).some(function (m) { return m.source === c.name; }); }
    function pick(c) { if (p.onForMetric && hasLibrary(c)) { p.onOpenChange(false); p.onForMetric(c); } else p.onPick(c); }
    function purpose(icon, title, desc, go) {
      return h('div', { role: 'listitem' }, h(D.ChoiceCard, { indicator: 'none', icon: h(IK.Icon, { name: icon, size: 20 }), title: title, description: desc, onSelect: go }));
    }
    var step2 = chosen ? h('div', { className: 'flex flex-col gap-2 py-1', role: 'list', 'aria-label': 'What the dataset is for' },
      purpose('metrics', 'For a Metric', 'Pick a metric — the datasets it reads are created and loaded for you', function () { var c = chosen; p.onOpenChange(false); p.onForMetric(c); }),
      purpose('dsd-dataset', 'Custom Dataset', 'Choose the tables and columns yourself, to ask about in chats', function () { var c = chosen; p.onOpenChange(false); p.onPick(c); })) : null;

    var search = every.length > 5 ? h(D.SearchInput, { size: 'sm', variant: 'outline', value: q, placeholder: 'Search connections…',
      'aria-label': 'Search connections', onValueChange: setQ, onClear: function () { setQ(''); } }) : null;
    var body = usable.length
      ? h('div', { className: 'flex flex-col gap-3' }, search,
          /* py-1: the focused card's ring (2px + 2px offset) inside the scrolling body, not cut at its top */
          h('div', { className: 'flex flex-col gap-2 py-1', role: 'list', 'aria-label': 'Connections' },
            usable.map(function (c) {
              return h('div', { key: keyOf(c), role: 'listitem' }, h(D.ChoiceCard, { indicator: 'none', onSelect: function () { pick(c); },
                /* the logo beside the name, square as every connector mark — not in ChoiceCard's icon slot, whose round
                   brand plate is for a glyph (user, 2026-12-08: «звідки взялись кружечки») */
                /* one line (user, 2026-12-09: «скоротимо ці картки у висоту»): the mark, the name, its source quiet after it,
                   the Last check pill at the end */
                title: h('span', { className: 'flex w-full min-w-0 items-center gap-2' }, h(IK.ConnectorMark, { connector: c.name, size: 'xs' }),
                  h('span', { className: 'truncate' }, keyOf(c)),
                  c.label && c.label !== c.name ? h('span', { className: 'flex-none text-xs font-normal text-ink-secondary' }, c.name) : null,
                  c.lastSync ? h('span', { className: 'ms-auto flex flex-none font-normal' }, h(IK.DsLastCheck, { lastSync: c.lastSync, status: c.status === 'error' ? 'error' : 'active', error: c.error })) : null) }));
            })),
          broken.length ? h('div', { className: 'flex flex-col gap-2', role: 'list', 'aria-label': 'Connections to reauthorize' }, broken.map(brokenRow)) : null)
      : broken.length ? h('div', { className: 'flex flex-col gap-3' }, search,
          h('div', { className: 'flex flex-col gap-2', role: 'list', 'aria-label': 'Connections to reauthorize' }, broken.map(brokenRow)))
      : needle ? h('div', { className: 'flex flex-col gap-3' }, search,
          h(D.StatusView, { surface: 'embedded', size: 'md', title: 'No connection matches “' + q.trim() + '”', description: 'Try a different term' }))
      : h(D.StatusView, { surface: 'embedded', size: 'md', title: p.source ? 'No ' + p.source + ' connection to load from' : 'No connection to load from yet',
          description: 'Connect a source with tables — its data comes in as datasets' });

    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: p.onForMetric ? 'lg' : 'md' },
        h(D.ModalHeader, p.onForMetric ? { className: 'mb-2.5' } : null,
          h(D.ModalTitle, null, chosen ? 'What is it for?' : p.source ? 'Which ' + p.source + ' account?' : 'Where is your data?'),
          h(D.ModalDescription, null, chosen ? 'A dataset from ' + keyOf(chosen) : 'The dataset loads a table from this connection')),
        /* no stepper: whether a metric step follows depends on the connection picked (user, 2026-12-10: «степера не треба саме тому») */
        h(D.ModalBody, null, chosen ? step2 : body),
        h(D.ModalFooter, null,
          chosen ? h(D.Button, { variant: 'secondary', size: 'sm', className: 'me-auto', onClick: function () { setChosen(null); } }, 'Back') : null,
          !chosen && !p.source && p.onConnect ? h(D.Button, { variant: 'secondary', size: 'sm', className: 'me-auto', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }), onClick: connectNew }, 'Connect a New Source') : null,
          h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { p.onOpenChange(false); } }, 'Cancel'))));
  };
})();
