/* MxVerifyStep — how a metric is verified when it is created or edited (Metrics + Datasets redesign, VARIANTS for review,
   not approved yet). The person looks at the data once more and says one of three things, each a button of its own:
     Verify and Save · Save Without Verifying · Update in Chat (the metric is saved unverified, the chat opens with it attached).
   A verified metric whose data changed (dataset, measure, dimensions, date) loses its mark unless verified again —
   said in a warning over the decision (Metabase, ThoughtSpot: an edit to the query ends the verification).

     Continue goes to the check at its own address (pages/concept/metric-verify.html), the draft in sessionStorage so a
     reload keeps it — a page only, no popup (user, 2026-12-10: «попапу геть не мало лишитись тільки сторінкою»).
     The check (IK.MxVerifyCheck): the question with Fix in Chat on top (the kit's GlowEdge), the trend with Start · Now ·
     Lowest · Highest and Chart · Table · SQL, How it's counted (Accordion); Back · Save Without Verifying ·
     Verify and Save. Preview, Decision bar and Checklist were dropped (user, 2026-12-10: «тут зайве»).

     var step = IK.useMxVerifyStep({ existing, onSave })
     step.active                     always true (the editor's Verified switch is gone — user, 2026-12-09)
     step.open(metric, ctx)          Continue: the check page; ctx = { dataset, measure, dims, date, cols }
     step.decide(metric, how)        'verify' | 'plain' | 'chat' — what the bar's buttons call (after the editor's own checks)
     step.footer(onCancel, commit)   the editor's footer: Cancel · Continue
     step.dialog                     null (kept for the editor's slot)

   Verify Metric on a saved one (My metrics, Metric details): IK.mxVerifyOpenPage(m, datasets, conns) — the same page;
   IK.mxVerifyTake() reads its answer back.                                                                           */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* the check is a page only — the Popup variant is gone (user, 2026-12-10: «попапу геть не мало лишитись тільки сторінкою») */

  var ME = { by: 'Kateryna K.', at: 'Today' };

  IK.defineIcons({
    'mxv-check': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>'
  });

  /* did what the metric reads change since it was verified? */
  function dataChanged(existing, m) {
    if (!existing) return true;
    var a = existing.def || {}, b = m.def || {};
    return (existing.tables || [])[0] !== (m.tables || [])[0] || a.measure !== b.measure || a.date !== b.date
      || JSON.stringify((a.dimOff || []).slice().sort()) !== JSON.stringify((b.dimOff || []).slice().sort());
  }

  /* the chat opened to fix a metric: it attached, the fix entry up (chat-landing ?fix=1) */
  function chatHref(m, ask) { return IK.wsHref ? IK.wsHref('approved/chat-landing.html', { attach: '@' + m.alias, fix: '1', ask: ask || null, w: null, tab: null }) : '#'; }   /* ask: the starter's sentence, begun in the composer */
  IK.mxFixChatHref = chatHref;

  /* what it reads, as Metric details lists it — label and value, one per line */
  function Reads(p) {
    var c = p.ctx || {};
    var rows = [['Dataset', c.dataset], ['Measure', c.measure], ['Dimensions', c.dims && c.dims.length ? c.dims.join(', ') : 'None'], ['Over time', c.date ? 'By ' + c.date : 'By load time']]
      .filter(function (r) { return r[1]; });
    /* p.stacked: in a details panel, its rows' own look — the label (Body/12) over the value, as the panel's other properties */
    return h('dl', { className: 'ik-mxv-reads' + (p.stacked ? ' is-stacked' : '') }, rows.map(function (r) {
      return h(IK.Fragment, { key: r[0] },
        h(D.Typography, { element: 'dt', textStyle: p.stacked ? 'body12' : 'body14', textColor: 'secondary' }, r[0]),
        h(D.Typography, { element: 'dd', textStyle: 'body14', textColor: 'primary', className: 'm-0 min-w-0 break-words' }, r[1]));
    }));
  }

  /* the window that checks a metric, one body for the popup (A), the page (A2) and Verify Metric on a saved one: the
     banner first — check the numbers; disagree, and the chat works it out from what you give it (user, 2026-12-10:
     «банер на початку … якщо не погоджуєшся … ти можеш надати всі артефакти, і ми вирахуємо за тебе») — then the
     value with Chart · Table · SQL beside what it reads and its rows, so the numbers can be compared */
  /* the question first, said as one (user, 2026-12-10: «банер неочевидний … вікно слабеньке»): does the number look right?
     If not, the chat — with what it can take — is the one way to fix it; the footer only saves */
  /* the way to the chat when the numbers are off: ONE way out — the chat (user, 2026-12-10: «вихід має бути простим — будь
     що через чат»). DevartUI Banner, diagonalAiry — the AI gradient the product's banners already use, so it reads as the
     thing to do, not a note (user, 2026-12-10: «не очевидно» about a plain white card). */
  function Ask(p) {
    /* p.lift: a plain card lifted off the panel by a soft shadow — not the add's green glow (user, 2026-12-15: «лишимо звичайну
       картку, але додамо якусь тінь. Без оцього зеленого глоу») */
    return AskBanner(p);
  }
  function AskBanner(p) {
    return h(D.Banner, { variant: p.stack ? 'default' : 'diagonalAiry' /* the page's rail: the white one (user, 2026-12-10: «на сторінці ж мала бути біла») */, size: 'sm' /* the 40px icon tile everywhere; the rail's title one step up in the CSS (user, 2026-12-10: «іконку меншу а тайтл більший») */, role: 'note', className: 'ik-mxv-ask' + (p.stack ? ' is-stack' : '') + (p.lift ? ' ik-mxv-ask-lift' : ''),
      /* the Banner's own icon tile (user, 2026-12-10: «бракує зображення»); at size sm it is 40px, the same as the text's two
         lines, so the row is no taller than without it */
      /* the icon tile stays (user, 2026-12-10: a version without it was tried — «з іконкою однозначно виглядало краще») */
      icon: h(IK.Icon, { name: 'sparkles' }),
      title: 'Numbers don’t match yours?',   /* says what to check against: the figures the person knows (user, 2026-12-10: «перепиши тайтл») */
      description: 'Tell the chat what is wrong or attach a report, and it fixes the metric',
      /* in the page's rail Fix in Chat runs across the card (user, 2026-12-10: «може кнопку на всю все-таки») — the Banner's own
         actionClassName names its slot; the width rule is in the CSS (rail and phone only) */
      actionClassName: p.stack ? 'ik-mxv-ask-act' : undefined,
      action: p.onChat ? h(D.Button, { variant: 'secondary', size: 'sm', fullWidth: !!p.stack, leftSlot: h(IK.Icon, { name: 'sparkles', size: 14 }), onClick: function () { p.onChat(); } }, 'Fix in Chat') : null });
  }
  /* what it reads: one quiet line, open for the whole list (user, 2026-12-10: «деталі про метрику можна заховати») */
  /* the query in its own window: DevartUI Modal lg, the CodeBlock with its copy */
  function SqlPopup(p) {
    var o = R.useState(false), open = o[0], setOpen = o[1];
    return h(IK.Fragment, null,
      h(D.Button, { variant: 'secondary', size: p.size || 'sm', fullWidth: !!p.fullWidth, leftSlot: h(IK.Icon, { name: 'mxr-code', size: p.size === 'xs' ? 14 : undefined }), onClick: function () { setOpen(true); } }, 'View SQL'),
      h(D.Modal, { open: open, onOpenChange: setOpen },
        h(D.ModalContent, { size: 'lg' },
          h(D.ModalHeader, null, h(D.ModalTitle, null, 'SQL'), h(D.ModalDescription, null, 'How ' + (p.metric.name || 'this metric') + ' is counted')),
          h(D.ModalBody, null, h(D.CodeBlock, { code: IK.mxrSql(p.metric, '3m'), copyLabel: 'Copy SQL', wrap: true })),
          h(D.ModalFooter, null, h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { setOpen(false); } }, 'Close')))));
  }
  function HowCounted(p) {
    /* p.open — the check's rail: room enough, so the block is open, a card of its own under Fix in Chat's — no accordion to
       press (user, 2026-12-15: «на всій сторінці спокійно … можна розгорнути. Немає сенсу в згорнутому вигляді»). Edit at the
       title's end, where a section is changed; View SQL across the card as Fix in Chat is above it — not two buttons hung
       on the left (user: «виглядає абсолютно незбалансовано») */
    /* not a second card under the banner: the banner is the call, this is the details — a section of the rail under its rule
       (user, 2026-12-15: «розділи — вверху банер, а деталі знизу як деталі, а не одноманітний леяут») */
    /* no rule over it: the banner's own border already parts them — space is enough (user, 2026-12-15: «зайвий divider … достатньо space») */
    if (p.open) return h('section', { className: 'mt-2 flex flex-col gap-3' },
      h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0' }, 'How this metric is counted'),
      h(Reads, { ctx: p.ctx || {} }),
      p.metric && p.sqlAs !== 'popup' ? h(D.CodeBlock, { code: IK.mxrSql(p.metric, '3m'), copyLabel: 'Copy SQL', wrap: true, className: 'w-full' }) : null,
      /* the actions under the list, as before — Edit beside View SQL, halves of one row so neither hangs on the left (user,
         2026-12-15: «кнопки внизу виглядали краще»; Edit at the title's end was tried the same day) */
      /* compact, hugging their words — two small tools under the list, not two halves of a slab (user, 2026-12-15: «чому кнопки
         View SQL і Edit величезні … більш гармонійно»); xs, the size of the section's other quiet controls */
      (p.metric && p.sqlAs === 'popup') || p.onEdit ? h('div', { className: 'flex flex-wrap items-center gap-2' },
        p.metric && p.sqlAs === 'popup' ? h(SqlPopup, { metric: p.metric, size: 'xs' }) : null,
        p.onEdit ? h(D.Button, { variant: 'secondary', size: 'xs', leftSlot: h(IK.Icon, { name: 'rename', size: 14 }), onClick: p.onEdit }, 'Edit') : null) : null);
    /* DevartUI Accordion, divided — not a button that opens a list (user, 2026-12-10: «нашо то кнопка а не акордеон») */
    /* open where the metric is still being chosen — the library's, not yet added (p.open): how it is counted is
       how a person picks it (user, 2026-12-17: «на нових метриках не варто ховати, як вони калькулюються»). One
       of their own, or one shared with them, they already know: it opens folded, a press away */
    return h(D.Accordion, { type: 'single', collapsible: true, defaultValue: p.open ? 'how' : undefined, className: 'ik-mxv-how' },
      h(D.AccordionItem, { value: 'how' },
        /* in a details panel (p.inPanel) the block keeps the panel's edge — no inset of the Accordion's own, so its words line up
           with the properties above (user, 2026-12-10: «з'їхав текст») */
        h(D.AccordionTrigger, { className: p.inPanel ? 'px-0' : undefined }, 'How this metric is counted'),   /* longer reads better than Definition (user, 2026-12-10: «довший текст виглядав краще») */   /* the metric's definition: what it reads, as the editor sets it (user, 2026-12-10: «інша назва треба» for How it’s counted) */
        h(D.AccordionContent, { className: p.inPanel ? 'px-0' : undefined }, h('div', { className: 'flex flex-col items-start gap-3 pb-3' }, h(Reads, { ctx: p.ctx || {}, stacked: p.inPanel }),
          /* the query too: how it is counted, here and not a view beside the chart (user, 2026-12-10: «sql … під кнопку як калькулюється») */
          /* two ways for review (p.sqlAs): 'inline' — the query right here; 'popup' — a View SQL button opening it in a
             window, as a long query would crowd the rail (user, 2026-12-10: «додай варіант одразу + варіант на кнопку попап — sql може бути багато») */
          p.metric && p.sqlAs !== 'popup' ? h(D.CodeBlock, { code: IK.mxrSql(p.metric, '3m'), copyLabel: 'Copy SQL', wrap: true, className: 'w-full' }) : null,
          /* the way to change what it reads, where it is read (user, 2026-12-10: «бракує кнопки едит») */
          /* the block's actions on one row — View SQL beside Edit, never a button over a button (user, 2026-12-10: «кнопка над кнопкою це дурня») */
          (p.metric && p.sqlAs === 'popup') || p.onEdit ? h('div', { className: 'flex flex-wrap items-center gap-2 mt-2' /* 12 + 8 = 20px over the buttons: they close the block, apart from its last line (user, 2026-12-10: «перед кнопками хотілось більше простору») */ },
            p.metric && p.sqlAs === 'popup' ? h(SqlPopup, { metric: p.metric }) : null,
            p.onEdit ? h(D.Button, { variant: 'secondary', size: 'sm', leftSlot: h(IK.Icon, { name: 'rename' }), onClick: p.onEdit }, 'Edit') : null) : null))));
  }
  IK.MxHowCounted = HowCounted;   /* Metric details too: one block wherever a metric says how it is counted */
  /* one line on what the numbers are: the measure, where from, over what — the check's subtitle */
  function readsLine(c) {
    c = c || {};
    var what = !c.measure || c.measure === 'Number of rows' ? 'Number of rows' : c.measure;
    return what + (c.dataset ? ' in ' + c.dataset : '') + ', ' + (c.date ? 'by ' + c.date : 'by load time') + (c.dims && c.dims.length ? ' · split by ' + c.dims.length + (c.dims.length === 1 ? ' field' : ' fields') : '');
  }
  IK.mxVerifyReadsLine = readsLine;
  function Check(p) {
    var c = p.ctx || {}, m = p.metric;
    /* no grid of the rows it reads: raw rows say nothing about whether the number is right — the Table view holds the
       values to compare (user, 2026-12-10: «може ця інформація тут теж не дуже треба?») */
    /* full screen: no form here — the data takes the most of the layer, as the preview did on the step before; the call
       to action and How this metric is counted on a panel on the RIGHT (user, 2026-12-15: «тут же ж нема форми … віддай
       більшу частину для прев'ю. А на правій стороні лиши … заклик до дії і how to calculate»); the decision is in the head */
    if (p.layout === 'screen') return h('div', { className: 'ik-mxe-body' },
      h('main', { className: 'ik-dsb-main ik-mxv-main' }, h(IK.MxValue, { metric: m, lead: 'trend', wide: true, onRefresh: p.onRefresh, refreshing: p.refreshing })),
      h('aside', { className: 'ik-mxe-side ik-mxv-side' }, p.status || null, h(Ask, { stack: true, lift: true, onChat: p.onChat }),
        h(HowCounted, { open: true, ctx: c, metric: m, sqlAs: p.sqlAs, onEdit: p.onEdit })));
    if (p.layout === 'page') return h('div', { className: 'ik-mxv-pagegrid' },
      h('div', { className: 'flex min-w-0 flex-col gap-6' }, h(IK.MxValue, { metric: m, lead: 'trend' })),
      h('aside', { className: 'ik-mxv-rail' }, p.status || null, h(Ask, { stack: true, onChat: p.onChat }), p.decide || null, h(HowCounted, { ctx: c, metric: m, sqlAs: p.sqlAs, onEdit: p.onEdit })));
    return h('div', { className: 'flex flex-col gap-5' }, h(Ask, { onChat: p.onChat }), p.status || null, h(IK.MxValue, { metric: m, lead: 'trend' }), h(HowCounted, { ctx: c, metric: m, sqlAs: p.sqlAs, onEdit: p.onEdit }));
  }

  IK.MxVerifyCheck = Check;
  IK.MxVerifyStatus = function (p) { return h(Status, p); };
  /* the check as a page of its own, with its own address (user, 2026-12-10: «окремий URL, щоб можна було оновлювати»):
     the draft rides in sessionStorage, so a reload keeps it; ?m=<alias> opens a catalog metric without one */
  IK.MX_VERIFY_PAGE = 'concept/metric-verify.html';
  /* ?dsform rides along: the check opens as the form did — Full screen or In page (user, 2026-12-15: «верифікація … через full page») */
  IK.mxVerifyPageHref = function (m) { var f = new URLSearchParams(location.search).get('dsform'); return IK.pageHref(IK.MX_VERIFY_PAGE + '?m=' + encodeURIComponent(m.alias || m.id || '') + (f ? '&dsform=' + encodeURIComponent(f) : '')); };

  /* the verified metric whose data changed / the one still verified */
  function Status(p) {
    var ex = p.existing;
    if (!ex || !ex.verified) return null;
    return p.changed
      ? h(IK.Alert, { variant: 'warning', size: 'sm', icon: h(IK.Icon, { name: 'warning' }), title: 'The data this metric reads changed',
          description: ex.verified.by + ' verified it ' + String(ex.verified.at).toLowerCase() + '. Saved without verifying, it loses the mark' })
      : h(D.StatusLine, { variant: 'neutral' }, 'Verified by ' + ex.verified.by + ' · ' + ex.verified.at + '. Its data did not change');
  }

  /* what a saved metric reads: its dataset's columns (or the catalog table's), as Metric details says it (IK.mxrDetails) */
  function savedCtx(m, datasets, conns) {
    var r = IK.mxrReadiness(m, datasets || [], conns || []), d0 = r.tables[0] && r.tables[0].dataset;
    var cat = !d0 && m.tables[0] ? IK.dsTable(m.tables[0]) : null, cols = d0 ? IK.mxeColumnsOf(d0) : cat ? cat.cols : [];
    var def = m.def || {}, role = function (c) { return IK.dsRoleOf(c); };
    var measure = def.measure === '__rows' ? 'Number of rows' : def.measure || (cols.filter(function (c) { return role(c) === 'value'; })[0] || {}).n || 'Number of rows';
    var dims = cols.filter(function (c) { return role(c) === 'dim' && c.t === 'text' && (def.dimOff || []).indexOf(c.n) === -1; });
    var date = def.date != null ? def.date : (cols.filter(function (c) { return role(c) === 'time'; })[0] || {}).n;
    var shown = cols.filter(function (c) { return c.n === date; }).concat(dims).concat(cols.filter(function (c) { return c.n === measure; }));
    return { dataset: d0 ? d0.id : m.tables[0], measure: measure, dims: dims.map(function (c) { return c.n; }), date: date, cols: shown,
      preview: h('div', { className: 'flex flex-col gap-4' },
        h(D.Card, { className: 'p-4' }, h(IK.MxValue, { preview: true, metric: m })),
        shown.length ? h(IK.DataPreviewGrid, { label: 'Rows ' + m.name + ' reads', columns: shown, rows: 8 }) : null) };
  }
  /* Verify Metric on a saved one (Metrics: the Not verified badge, the row ⋮, Metric details) opens the check at its own
     address, not a popup (user, 2026-12-10: «верифікацію робим окремим вікном», «чому з таблиці відкриває все ще попап а не
     сторінку»): the metric, what it reads and where to come back with it go with it (sessionStorage insightis.mxverify,
     saved: true); the page hands the answer back under insightis.mxverified ({ id, verified }) or insightis.mxedit (id) */
  IK.mxVerifyOpenPage = function (m, datasets, conns) {
    try { sessionStorage.setItem('insightis.mxverify', JSON.stringify({ metric: m, ctx: Object.assign({}, savedCtx(m, datasets, conns), { preview: null }), back: location.href, saved: true })); } catch (e) {}
    location.assign(IK.mxVerifyPageHref(m));
  };
  IK.mxVerifyTake = function () {   /* the page's answer, once */
    var out = {};
    try { out.verified = JSON.parse(sessionStorage.getItem('insightis.mxverified') || 'null'); out.edit = sessionStorage.getItem('insightis.mxedit'); out.back = sessionStorage.getItem('insightis.mxback');
      sessionStorage.removeItem('insightis.mxback');
      sessionStorage.removeItem('insightis.mxverified'); sessionStorage.removeItem('insightis.mxedit'); } catch (e) {}
    return out;
  };
  IK.useMxVerifyStep = function (o) {
    o = o || {};
    var existing = o.existing || null;

    function decide(m, how, ask) {
      var out = Object.assign({}, m);
      var keep = existing && existing.verified && !dataChanged(existing, m);
      out.verified = how === 'verify' ? Object.assign({}, ME) : how === 'plain' && keep ? existing.verified : null;   /* saved as it is: an unchanged verified metric stays verified */
      o.onSave(out);
      if (how === 'chat') location.assign(chatHref(out, ask));   /* saved, then the chat with it attached */
    }
    function start(m, ctx) {   /* the check at its own address — the draft and where to come back with it */
      try { sessionStorage.setItem('insightis.mxverify', JSON.stringify({ metric: m, ctx: Object.assign({}, ctx, { preview: null }), back: location.href, existing: existing })); } catch (e) {}
      location.assign(IK.mxVerifyPageHref(m));
    }

    return {
      active: true,
      open: start,
      decide: decide,
      dialog: null,
      stage: function (formBody) { return formBody; },   /* the form stays the form; the check opens at its own address */
      /* Continue opens the check (user, 2026-12-10: «після створення метрики кнопка Continue, яка відкриває вікно … дані») */
      footer: function (cancel, commit) {
        return [h(D.Button, { key: 'c', variant: 'secondary', size: 'sm', onClick: cancel }, 'Cancel'),
          h(D.Button, { key: 'n', variant: 'primary', size: 'sm', onClick: function () { commit(); } }, 'Continue')];
      }
    };
  };
})();
