/* MxChatFix — the way into the chat to fix a metric (Metrics → Verify → Fix in Chat / Update in Chat): the chat opens with
   the metric attached and says plainly what to give it, so it can work out a better definition for the person to verify
   (user, 2026-12-10: «вхід в чат має бути теж більш очевидним … які дані можеш надати … кілька концепцій»).
   CONCEPTS for review — the chat landing's ReviewBar "Fix entry" flips them:
     'cards'    four things to give, as the chat's suggestion pills (the figure you trust · a report or export · a screenshot ·
                the rule in words); a pill starts the composer with its phrase
     'compare'  what Insightis reads beside an empty "You expect" slot — the gap to close, as a picture
     'text'     the same as a short list under the composer — no new shapes
   After the chat has worked it out, its answer ends with IK.MxChatVerifyCard — the updated metric and Verify Metric.

     h(IK.MxChatFix, { concept, metric: { name, alias, value }, onPick(text) })   — over the composer ('cards', 'compare')
     IK.mxChatFixTitle(metric)                                                      — the hero title for the fix entry
     h(IK.MxChatFixNote)                                                            — 'text': the list under the composer
     h(IK.MxChatVerifyCard, { metric, before, after, change, onVerify, onOpen })    — the chat's suggestion to verify   */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  IK.defineIcons({
    'mcf-hash': '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
    'mcf-file': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/>',
    'mcf-image': '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    'mcf-text': '<path d="M17 6.1H3"/><path d="M21 12.1H3"/><path d="M15.1 18H3"/>'
  });
  var GIVE = [
    { icon: 'mcf-hash', title: 'The figure you trust', text: 'The value you expect, and for which period', start: 'The right value is ' },
    { icon: 'mcf-file', title: 'A report or export', text: 'XLSX, CSV or PDF this metric should match', start: 'It should match the attached report: ' },
    { icon: 'mcf-image', title: 'A screenshot', text: 'A dashboard where the number is right', start: 'It should show what this screenshot shows: ' },
    { icon: 'mcf-text', title: 'The rule in words', text: 'What to count and what to leave out', start: 'It should count ' }];

  IK.mxChatFixTitle = function (m) {
    /* short, an invitation, no lone word on a second line (user, 2026-12-11: «help us fix або давай покращимо») */
    return ['Let’s fix ', h(IK.ChatKeyword, { key: 'k' }, (m && m.name) || 'this metric')];
  };

  function act(fn) {
    return { role: 'button', tabIndex: 0, onClick: fn, onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } } };
  }

  IK.MxChatFix = function MxChatFix(p) {
    var m = p.metric || {};
    if (p.concept === 'text') return null;
    if (p.concept === 'compare') return h('div', { className: 'ik-mcf-cmp' },
      h(D.Card, { variant: 'outline', className: 'ik-mcf-side' },
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Insightis reads'),
        h(D.Typography, { element: 'span', textStyle: 'title24', textColor: 'primary', className: 'tabular-nums' }, m.value || '—'),
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, '@' + (m.alias || 'metric') + ' · last 3 months')),
      h('span', { className: 'ik-mcf-vs', 'aria-hidden': true }, 'vs'),
      h('div', Object.assign({ className: 'ik-mcf-side is-yours', 'aria-label': 'Say what you expect' }, act(function () { p.onPick(GIVE[0].start); })),
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'You expect'),
        h(D.Typography, { element: 'span', textStyle: 'title24', textColor: 'secondary' }, '?'),
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Type it, or attach where it comes from')));
    /* what to give, as the chat landing's own suggestion pills (IK.ChatSuggestions) — not four tiles and a line over them
       (user, 2026-12-10: «це дивно і забагато місця забрало»); a pill starts the composer with its phrase */
    return h(IK.ChatSuggestions, { items: GIVE.map(function (g) { return { label: g.title, icon: g.icon }; }),
      onPick: function (label) { p.onPick(GIVE.filter(function (g) { return g.title === label; })[0].start); } });
  };

  IK.MxChatFixNote = function MxChatFixNote() {
    return h('div', { className: 'ik-mcf-note' },
      h(D.Typography, { element: 'p', textStyle: 'label14', textColor: 'primary', className: 'm-0' }, 'What helps the chat get it right'),
      h('ul', { className: 'ik-mcf-list' }, GIVE.map(function (g) {
        return h('li', { key: g.icon }, h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'body' }, g.title + ' — ' + g.text.charAt(0).toLowerCase() + g.text.slice(1)));
      })),
      h(D.Typography, { element: 'p', textStyle: 'body12', textColor: 'secondary', className: 'm-0' }, 'It shows the new definition and its value; you verify it before it replaces the old one'));
  };

  /* the chat's answer ends with the metric it changed and the way to verify it (user, 2026-12-10: «в чаті в тебе має бути
     якась пропозиція, типу verify цієї метрики»); the kit's GlowEdge marks it as the new thing to check until verified */
  IK.MxChatVerifyCard = function MxChatVerifyCard(p) {
    var m = p.metric || {};
    var vs = R.useState(false), done = vs[0], setDone = vs[1];
    return h(D.Card, { variant: 'outline', className: 'relative flex flex-col gap-3 p-4' },
      h(IK.GlowEdge, { active: !done }),
      h('div', { className: 'flex flex-wrap items-start justify-between gap-3' },
        h('div', { className: 'flex min-w-0 flex-col gap-0.5' },
          h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Updated metric · @' + (m.alias || '')),
          h(D.Typography, { element: 'span', textStyle: 'title16', textColor: 'primary' }, m.name)),
        /* Not verified does what it does everywhere — verifies, as the card's Verify Metric (user, 2026-12-15: «мав би поводитись однаково») */
        h(IK.MxVerifyBadge, { verified: done ? { by: 'Kateryna K.', at: 'Today' } : null, name: m.name, onVerify: function () { setDone(true); if (p.onVerify) p.onVerify(m); } })),
      h('div', { className: 'flex items-baseline gap-3' },
        h(D.Typography, { element: 'span', textStyle: 'title24', textColor: 'primary', className: 'tabular-nums' }, p.after),
        p.before ? h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'secondary', lineThrough: true, className: 'tabular-nums' }, p.before) : null),
      p.change ? h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'body', className: 'm-0' }, p.change) : null,
      h('div', { className: 'flex flex-wrap gap-2' },
        done ? null : h(D.Button, { variant: 'primary', size: 'sm', leftSlot: h(IK.Icon, { name: 'mxr-verified', size: 14 }), onClick: function () { setDone(true); if (p.onVerify) p.onVerify(m); } }, 'Verify Metric'),
        h(D.Button, { variant: 'secondary', size: 'sm', onClick: p.onOpen }, 'Open in Metrics')));
  };
})();
