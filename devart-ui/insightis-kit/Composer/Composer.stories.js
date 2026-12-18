(function () {
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  IK.UPGRADE_NAVIGATES = false;

  /* Room above the trigger: every composer menu opens upward. Every overlay a story opens is portalled
     INTO its own stage (D.PortalContainerProvider — a transformed box, so the menu is positioned and
     clipped inside it): an open menu never floats over the storybook page once its story scrolls away. */
  function Stage(p) { return h(D.PortalContainerProvider, { className: 'flex flex-col justify-end' }, p.children); }
  function Room(p) { return h(D.PortalContainerProvider, { className: 'flex flex-col justify-end pt-80' }, p.children); }
  function Tools(p) { return h(Room, null, h('div', { className: 'flex items-center gap-1' }, p.children)); }

  function ModelDemo(p) {
    var m = R.useState(p.model || 'Insightis Light'), t = R.useState(p.thinking !== false), e = R.useState('Medium');
    return h(IK.ComposerModel, {
      defaultOpen: p.open, plan: p.plan, icon: p.icon, model: m[0], thinking: t[0], effort: e[0],
      onModel: m[1], onThinking: t[1], onEffort: e[1]
    });
  }

  /* ── The card ── */
  IK.story('Composer', { title: 'Landing — empty (Send disabled)', wide: true,
    description: 'prompt "rich", rows 2 — @ lists the metrics here too (own, then shared from workspaces). Hover: border Field/Hover; focus-within: Input/Focus (no hover border while focused). Below 480px the trigger labels and "Send" go icon-only.',
    render: function () { return h(Stage, null, h(IK.Composer, { plan: 'paid', prompt: 'rich', rows: 2 })); } });
  IK.story('Composer', { title: 'Landing — typed (Send enabled)', wide: true,
    description: 'value / onValueChange on the rich prompt: a value set from outside (a suggestion) replaces the text.',
    render: function () {
      function Typed() { var s = R.useState('Show key trends'); return h(IK.Composer, { plan: 'paid', prompt: 'rich', rows: 2, value: s[0], onValueChange: s[1] }); }
      return h(Stage, null, h(Typed));
    } });
  IK.story('Composer', { title: 'File attached — chip above the prompt, Attach disabled', wide: true,
    description: 'One file only: Attach goes aria-disabled and tips "Only one file allowed". The chip’s ✕ removes the file.',
    render: function () { return h(Stage, null, h(IK.Composer, { plan: 'paid', attachment: 'Q3-revenue.csv' })); } });
  IK.story('Composer', { title: 'In a conversation — @-mentions, Send keeps its fill', wide: true,
    description: 'prompt "rich", seed ["mrr"], sendIdle "filled", sendLabelCollapse false, modelIcon "model-brain". Type "@" to reference a metric.',
    render: function () { return h(Stage, null, h(IK.Composer, { plan: 'paid', prompt: 'rich', seed: ['mrr'], sendIdle: 'filled', sendLabelCollapse: false, modelIcon: 'model-brain' })); } });
  IK.story('Composer', { title: 'In a conversation — empty', wide: true,
    description: 'An empty prompt keeps Send’s brand fill but makes it inert (the chat page).',
    render: function () { return h(Stage, null, h(IK.Composer, { plan: 'paid', prompt: 'rich', sendIdle: 'filled', sendLabelCollapse: false, modelIcon: 'model-brain' })); } });
  IK.story('Composer', { title: 'A reply is running — Stop on an empty field', wide: true,
    description: 'streaming, actionSlot (the message queue): ONE control, two faces — Stop (secondary, square glyph, "Stop the reply") while the field is empty; type and it is Send again (it queues the message). Below 768px either face is a 40×40 icon-only square.',
    render: function () { return h(Stage, null, h(IK.Composer, { plan: 'paid', prompt: 'rich', streaming: true, actionSlot: true, placeholder: 'Ask a follow-up — it will wait its turn', modelIcon: 'model-brain' })); } });
  IK.story('Composer', { title: 'Text-only @-mention rows (mentionLogos false)', wide: true,
    description: 'The charts chat’s older copy of the list: no source logo. Type "@" to open it.',
    render: function () { return h(Room, null, h(IK.Composer, { plan: 'paid', prompt: 'rich', mentionLogos: false, sendIdle: 'filled', sendLabelCollapse: false, modelIcon: 'model-brain' })); } });
  IK.story('Composer', { title: 'Free plan', wide: true,
    description: 'Connections reads disabled with the padlock in its glyph slot; hover or click opens the connections upgrade popover and the menu never opens. Medium / Pro are locked rows in the model menu. Attach, the prompt and Send are untouched.',
    render: function () { return h(Stage, null, h(IK.Composer, { plan: 'free' })); } });

  /* ── Attach ── */
  ['filled', 'loading', 'empty', 'scroll'].forEach(function (st) {
    IK.story('Composer', { title: 'Attach menu — ' + st,
      description: st === 'loading' ? 'Skeleton rows; Choose File and the heading stay.' : st === 'scroll' ? 'Twelve files in a scroller capped to the room above the trigger.' : st === 'empty' ? 'StatusView xs inside the menu; Choose File is the action.' : 'Choose File (accent row) · Recent files.',
      render: function () { return h(Tools, null, h(IK.ComposerAttach, { popState: st, defaultOpen: true })); } });
  });
  IK.story('Composer', { title: 'Attach — disabled (a file is attached)', description: 'Hover: "Only one file allowed".',
    render: function () { return h(Tools, null, h(IK.ComposerAttach, { disabled: true })); } });

  /* ── Datasets ── */
  ['filled', 'loading', 'empty', 'scroll'].forEach(function (st) {
    IK.story('Composer', { title: 'Datasets menu — ' + st,
      description: st === 'filled' ? 'A row toggles its Switch; the menu stays open. Manage Datasets is the footer.' : null,
      render: function () { return h(Tools, null, h(IK.ComposerConnections, { kind: 'datasets', plan: 'paid', popState: st, defaultOpen: true })); } });
  });
  IK.story('Composer', { title: 'Datasets menu — search (over five)', description: 'More than five datasets: a search field sits above the list and stays put while the rows scroll.',
    render: function () { return h(Tools, null, h(IK.ComposerConnections, { kind: 'datasets', plan: 'paid', popState: 'scroll', defaultOpen: true })); } });
  IK.story('Composer', { title: 'Datasets — Free trigger (locked)', description: 'Hover after 300 ms or click: the connections upgrade popover.',
    render: function () { return h(Tools, null, h(IK.ComposerConnections, { kind: 'datasets', plan: 'free' })); } });
  IK.story('Composer', { title: 'Connections menu (not in the chat)', description: 'The same menu over connections — the composer no longer carries it; kept for the pages that still list connections.',
    render: function () { return h(Tools, null, h(IK.ComposerConnections, { plan: 'paid', popState: 'filled', defaultOpen: true })); } });

  /* ── Model (archived — not in the chat) ── */
  IK.story('Composer', { title: 'Model menu — archived', description: 'Archived 2026-12-18: the chat no longer shows the picker (pass modelPicker to bring it back). Light checked · Thinking on · Effort Medium.',
    render: function () { return h(Tools, null, h(ModelDemo, { plan: 'paid', open: true })); } });
  IK.story('Composer', { title: 'Model menu — Thinking off', description: 'Effort disabled in place (Text/Inactive), tip "Turn on Thinking to set effort"; the trigger drops the level.',
    render: function () { return h(Tools, null, h(ModelDemo, { plan: 'paid', open: true, thinking: false })); } });
  IK.story('Composer', { title: 'Model menu — Free (locked rows)', description: 'Medium / Pro: padlock trails, label Text/Secondary, each opens its own upgrade popover.',
    render: function () { return h(Tools, null, h(ModelDemo, { plan: 'free', open: true })); } });

  /* ── Parts ── */
  IK.story('Composer', { title: 'File chip', render: function () {
    return h('div', { className: 'flex flex-col gap-2' },
      h(IK.ComposerFileChip, { name: 'Q3-revenue.csv' }),
      h(IK.ComposerFileChip, { name: 'customers-export-with-a-very-long-name.xlsx' }));
  } });
  IK.story('Composer', { title: 'Send — disabled · ready · idle with fill', render: function () {
    return h('div', { className: 'flex items-center gap-2' },
      h(IK.ComposerSend, { ready: false }), h(IK.ComposerSend, { ready: true }), h(IK.ComposerSend, { ready: false, idle: 'filled', collapse: false }));
  } });
  IK.story('Composer', { title: 'Onboarding — only what step 3 brought', wide: true,
    description: 'connections: the source just connected (on) · files: the uploaded file · [] → its empty state (IK.OnbTour, step 5).',
    render: function () {
      return h('div', { className: 'flex flex-col gap-4' },
        h(IK.Composer, { connections: [{ logo: 'HubSpot', name: 'HubSpot', on: true }], files: [] }),
        h(IK.Composer, { connections: [], files: ['sales_pipeline_q3_2026.xlsx'] }));
    } });
  IK.story('Composer', { title: 'Attachment — the chip while the file is being resolved', wide: true,
    description: 'IK.ComposerFileChipSkeleton (DevartUI’s own FileSkeleton in the chip’s box). A file taken from Recent files arrives as an id, so the product shows this until its name and size are in — pick one from Recent files in the live composer below to see it.',
    render: function () {
      return h('div', { className: 'flex flex-col gap-4' },
        h(IK.ComposerFileChipSkeleton),
        h(IK.Composer, { attachment: 'quarterly-report.csv', attachmentPending: true, onAttachmentChange: function () {} }),
        h(IK.Composer));
    } });
})();
