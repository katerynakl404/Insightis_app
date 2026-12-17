/* WsDialogs — the dialogs of shared workspaces (rules: pages/approved/workspace.rules.md). DevartUI
   Modal for every shell (ModalContent / ModalHeader + ModalTitle / ModalFooter, its own ✕, Esc and
   scrim close), the composition of the LinkAI workspaces prototype where it fits.

   IK.WsCreateDialog — "Create workspace" (md): Workspace name, Description (optional — what it is used for,
     DevartUI TextArea, 500 characters with a counter; user, 2026-10-19), Cancel · Create. Enter in the name
     submits. An empty name or one the person already uses for a workspace is refused under the field
     (InputGroup errorText); after a refusal the field re-checks as they type. Names stop at IK.WS_NAME_MAX.
     { open, onOpenChange, taken: function (name) → bool, onCreate: function (name, description) {} }

   IK.WsEditDialog — the same dialog, "Edit workspace": the name and the description, Save (user, 2026-10-21: "едіт мав міняти і текст і опис", "едіт а не ренейм").
     { open, onOpenChange, name, desc, taken, onSave: function (name, description) {} }

   IK.WsInviteDialog — "Invite members" (sm): one email, no role picker (everyone invited is a
     Member). Refused under the field: not an email, already a member, already invited (IK.wsInviteCheck).
     { open, onOpenChange, ws, check: function (email) → null | 'member' | 'invited', onInvite }

   Pickers — the LinkAI prototype's picker dialogs as they are: a title and a sentence under
   it, DevartUI SearchInput sm (focused on open), DevartUI ChoiceCard rows (checkbox indicator, description
   under it), Cancel · the counted action; empty → DevartUI StatusView with the way to what is missing.
   IK.WsShareFilesDialog — "Add files" / "Add files to <ws>" (its trigger is Add Files): the person's own files not
     there yet ("CSV · 2.4 MB" + the origin badge, IK.DsOriginBadge), Add File / Add N Files; nothing left → Upload Files.
     { open, onOpenChange, ws, files, onShare(files) }
   IK.WsShareFileDialog — "Share <file>" / "Share N files": every workspace of the person's; the ones it is in
     already ticked and disabled ("Already in it"), a Blocked one disabled with the reason under it. It only ADDS
     (user, 2026-10-20) — taking it out is a workspace's ⋮ or a details panel's × (IK.useWsRemoveConfirm).
     + Create Workspace at the footer's leading edge: an in-dialog step with Back (name and description), the new
     one comes back ticked. Add, with the count when more than one is ticked: Add (2).
     { open, onOpenChange, file | files: [several], workspaces, onShare(addIds), onCreate(name, desc) → id, taken(name), createLocked }
   IK.WsAddToWorkspacesDialog — the same picker for a connection (its ⋮ on Data Sources, Connection details):
     "Share <label>"; when it carries metrics, the line under the title says they go with it.
     { open, onOpenChange, connection: { id, name, label, metrics }, workspaces, onAdd(addIds), onCreate, taken, createLocked }

   IK.WsDeleteConfirm / IK.WsLeaveConfirm — one confirm (DevartUI ConfirmationDialog, destructive) wherever a
     workspace is deleted or left: the list (one or several), its page, the Overview's last row; their text is
     IK.wsDeleteText(n) / IK.wsLeaveText(list), which the Overview's row says too.
     { open, onOpenChange, list: [w, …], onConfirm }
   Every other confirm is DevartUI ConfirmationDialog on the page (Remove member, Revoke invitation), or
   IK.useWsRemoveConfirm (Workspaces.js) for Remove from Workspace.                                    */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* DevartUI's ModalHeader keeps no room for the Modal's own ✕, so a long title (a long workspace
     name) ran under it; 32px at the end of the header clears it — a gap reported for дизайн DevartUI */
  var HEAD = 'pe-8';

  /* a dialog of choice cards opens with the focus on the dialog itself: moving it onto the first card's
     checkbox lit two rings at once (the card's and the box's) before anyone pressed a key */
  function quietFocus(e) { e.preventDefault(); if (e.currentTarget && e.currentTarget.focus) e.currentTarget.focus(); }

  function focusLater(ref) {
    return function (e) { e.preventDefault(); setTimeout(function () { if (ref.current) ref.current.focus(); }, 50); };
  }
  function lead(text) {
    return h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'secondary', className: 'm-0 break-words' }, text);
  }
  function footer(cancel, main) {
    return h(D.ModalFooter, null,
      h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', onClick: cancel }, 'Cancel'), main);
  }

  /* ── Create / Edit ───────────────────────────────────────────────────────────────────────── */
  var DESC_MAX = 500;
  function NameDialog(p) {
    var vs = R.useState(''), val = vs[0], setVal = vs[1];
    var ds = R.useState(''), desc = ds[0], setDesc = ds[1];
    var es = R.useState(null), err = es[0], setErr = es[1];
    var tried = R.useRef(false), ref = R.useRef(null);
    R.useEffect(function () { if (p.open) { setVal(p.name || ''); setDesc(p.desc || ''); setErr(null); tried.current = false; } }, [p.open]);
    function check(v) {
      var n = String(v).trim();
      if (!n) return 'Enter a workspace name';
      if (n.toLowerCase() !== String(p.name || '').trim().toLowerCase() && p.taken && p.taken(n)) return 'You already have a workspace with this name';
      return null;
    }
    function submit(e) {
      if (e) e.preventDefault();
      tried.current = true;
      var problem = check(val);
      setErr(problem);
      if (problem) { if (ref.current) ref.current.focus(); return; }
      p.onDone(String(val).trim().replace(/\s+/g, ' '), String(desc).trim());
    }
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md', onOpenAutoFocus: focusLater(ref) },
        h('form', { className: 'contents', noValidate: true, onSubmit: submit },
          h(D.ModalHeader, { className: HEAD }, h(D.ModalTitle, null, p.title)),
          h(D.ModalBody, { className: 'gap-4' },
            p.lead ? lead(p.lead) : null,
            h(D.InputGroup, { label: 'Workspace name', inputId: 'ik-ws-name', isInvalid: !!err, errorText: err || undefined },
              h(D.InputGroupInput, {
                id: 'ik-ws-name', ref: ref, value: val, placeholder: 'e.g. Sales', autoComplete: 'off', maxLength: IK.WS_NAME_MAX,
                'aria-invalid': err ? 'true' : undefined,
                onChange: function (e) { setVal(e.target.value); if (tried.current) setErr(check(e.target.value)); }
              })),
            /* what it is used for (user, 2026-10-19): optional, DevartUI TextArea with its counter */
            p.withDesc ? h(D.TextArea, {
              id: 'ik-ws-desc', rows: 3, maxLength: DESC_MAX, showCount: true, value: desc,
              label: h(IK.Fragment, null, 'Description', h('span', { className: 'font-normal text-ink-secondary' }, ' (optional)')),
              placeholder: 'What is this workspace used for?',
              onChange: function (e) { setDesc(e.target.value); }
            }) : null),
          footer(function () { p.onOpenChange(false); },
            h(D.Button, { variant: 'primary', size: 'sm', type: 'submit' }, p.action)))));
  }

  IK.WsCreateDialog = function WsCreateDialog(p) {
    return h(NameDialog, {
      open: p.open, onOpenChange: p.onOpenChange, taken: p.taken, name: '',
      title: 'Create workspace', action: 'Create', withDesc: true,
      lead: 'Add datasets, metrics and files to it, then invite colleagues by email to use them in their own chats',
      onDone: p.onCreate
    });
  };
  /* the name and the description, both — not a rename (user, 2026-10-21: "едіт мав міняти і текст і опис", "едіт а не ренейм") */
  IK.WsEditDialog = function WsEditDialog(p) {
    return h(NameDialog, {
      open: p.open, onOpenChange: p.onOpenChange, taken: p.taken, name: p.name, desc: p.desc,
      title: 'Edit workspace', action: 'Save', withDesc: true, onDone: p.onSave
    });
  };

  /* ── Invite ─────────────────────────────────────────────────────────────────────────────────── */
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  IK.WsInviteDialog = function WsInviteDialog(p) {
    var vs = R.useState(''), val = vs[0], setVal = vs[1];
    var es = R.useState(null), err = es[0], setErr = es[1];
    var tried = R.useRef(false), ref = R.useRef(null);
    R.useEffect(function () { if (p.open) { setVal(''); setErr(null); tried.current = false; } }, [p.open]);
    function check(v) {
      var e = String(v).trim();
      if (!EMAIL.test(e)) return 'Enter a valid email address';
      var hit = p.check ? p.check(e.toLowerCase()) : null;
      if (hit === 'member') return 'This person is already a member';
      if (hit === 'invited') return 'This person is already invited — resend the invitation from the list';
      return null;
    }
    function submit(e) {
      e.preventDefault();
      tried.current = true;
      var problem = check(val);
      setErr(problem);
      if (problem) { if (ref.current) ref.current.focus(); return; }
      p.onInvite(String(val).trim().toLowerCase());
    }
    var w = p.ws || {};
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'sm', onOpenAutoFocus: focusLater(ref) },
        h('form', { className: 'contents', noValidate: true, onSubmit: submit },
          h(D.ModalHeader, { className: HEAD }, h(D.ModalTitle, null, 'Invite members')),
          h(D.ModalBody, { className: 'gap-4' },
            lead(h(IK.Fragment, null, 'They join ', h('span', { className: 'font-medium text-ink-primary' }, w.name),
              ' as members and use what is shared there, read-only. They get an email with a link to join.')),
            h(D.InputGroup, { label: 'Email', inputId: 'ik-ws-email', isInvalid: !!err, errorText: err || undefined },
              h(D.InputGroupInput, {
                id: 'ik-ws-email', ref: ref, type: 'email', value: val, placeholder: 'name@company.com', autoComplete: 'off',
                'aria-invalid': err ? 'true' : undefined,
                onChange: function (e) { setVal(e.target.value); if (tried.current) setErr(check(e.target.value)); }
              }))),
          footer(function () { p.onOpenChange(false); },
            h(D.Button, { variant: 'primary', size: 'sm', type: 'submit' }, 'Send Invitation')))));
  };

  /* ── Pickers ──────────────────────────────────────────────────────────────────────────────────
     The LinkAI prototype's picker dialogs, as they are (user, 2026-10-19 — "той самий
     елемент, як в конектівіті"): the title + a sentence under it, a search (DevartUI SearchInput sm,
     focused on open), a list of DevartUI ChoiceCard (the checkbox indicator, the description under it),
     then the footer — Cancel · the counted action (disabled until a pick). What is already there
     is not offered. Empty: "Nothing left to …" / "No … matches “q”". */
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function head(title, sub, back) {
    return h(D.ModalHeader, { className: HEAD },
      h('div', { className: 'flex flex-col gap-1' },
        back ? h('div', { className: 'flex min-w-0 items-center gap-1' },
          h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Back', tooltip: true, onClick: back }, h(IK.Icon, { name: 'chevron-left' })),
          h(D.ModalTitle, { className: 'break-words' }, title))
          : h(D.ModalTitle, { className: 'break-words' }, title),
        sub ? h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'secondary', className: 'm-0 break-words' }, sub) : null));
  }
  function search(q, setQ, placeholder) {
    return h(D.SearchInput, { size: 'sm', variant: 'outline', autoFocus: true, placeholder: placeholder, 'aria-label': placeholder.replace('…', ''),
      value: q, onValueChange: setQ, onClear: function () { setQ(''); } });
  }
  function matches(q, parts) { q = String(q || '').trim().toLowerCase(); return !q || parts.join(' ').toLowerCase().indexOf(q) >= 0; }
  /* the LinkAI picker's empty state: StatusView, transparent, the illustration, and the way to
     what is missing as a secondary action */
  function nothing(title, description, action) {
    return h(D.StatusView, { size: 'sm', surface: 'embedded', tone: 'transparent', withIconHalo: false, icon: h(D.EmptyStateIllustration),
      title: title, description: description, actions: action || undefined });
  }
  function toPage(label, icon, rel) {
    return h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: icon }),
      onClick: function () { location.assign(IK.wsHref(rel, { w: null, tab: null, do: null })); } }, label);
  }
  var CATALOG = 'approved/data-sources_connections-landing.html', FILES = 'approved/data-sources_files-landing.html';
  /* the column of cards, 8px apart, scrolling inside the dialog when long — the search above it stays put. It is
     DevartUI's ModalBody: the bar in the dialog's own right padding, against its edge, the cards inset alike on both
     sides (§176) */
  /* p-px inside the scroller: a selected card's ring is 2px and the body clips at its own edge, so the first
     one lost a side (user, 2026-12-17: «вирізається бордер від першого вибраної») */
  function pickList(rows, label) {
    return h(D.ModalBody, { className: 'gap-2', role: 'group', 'aria-label': label },
      h('div', { className: 'flex flex-col gap-2 p-px' }, rows));
  }
  function toggle(list, id, on) { return on ? list.concat([id]) : list.filter(function (x) { return x !== id; }); }

  /* ── Add connections (their metrics said in one line) ───────────────────────────────────────────────── */
  function addLabel(n) { return n > 1 ? 'Add ' + n + ' Connections' : 'Add Connection'; }

  /* ── Add datasets — the Owner's own tables that this workspace does not have yet, under their connections.
     A table whose connection is not in the workspace brings the connection with it, carrying that table only
     (user, 2026-12-16: «Чому ми не шаримо connection, якщо був пошарений датасет?») ── */
  IK.WsAddDatasetsDialog = function WsAddDatasetsDialog(p) {
    var ps = R.useState([]), picks = ps[0], setPicks = ps[1];
    var qs = R.useState(''), q = qs[0], setQ = qs[1];
    var wm = R.useState(true), withMx = wm[0], setWithMx = wm[1];   /* the metrics on them come too, unless unticked */
    R.useEffect(function () { if (p.open) { setPicks([]); setQ(''); setWithMx(true); } }, [p.open]);
    var w = p.ws || { name: '' };
    var inWs = p.inWs || [];
    var offer = (p.datasets || []).filter(function (d) { return inWs.indexOf(d.id) < 0 && d.status !== 'disconnected'; });
    var chosen = offer.filter(function (d) { return picks.indexOf(d.id) >= 0; });
    function close() { p.onOpenChange(false); }
    var shown = offer.filter(function (d) { return matches(q, [d.id, d.connection, d.connector, d.origin]); });
    var create = p.onCreate ? h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'plus' }), onClick: p.onCreate }, 'Create Dataset') : null;
    var body = h('div', { className: 'flex min-h-0 flex-col gap-3' },
      offer.length ? search(q, setQ, 'Search datasets…') : null,
      !offer.length ? nothing('Nothing left to add', 'Every table you have is already in this workspace', create)
        : !shown.length ? nothing('No dataset matches “' + q.trim() + '”', 'Try a different term, or create a new one', create)
        /* grouped under their connection, as the Datasets tab heads its groups; a group the workspace does
           not have yet says so once, over its tables */
        : pickList((function () {
            var keys = [], by = {};
            shown.forEach(function (d) { if (!by[d.connector]) { by[d.connector] = []; keys.push(d.connector); } by[d.connector].push(d); });
            return keys.map(function (k) {
              var first = by[k][0];
              return h('div', { key: k, role: 'group', 'aria-label': first.connector, className: 'flex flex-col gap-2' },
                h('div', { className: 'flex items-center gap-2 pt-1' }, h(IK.ConnectorMark, { connector: first.connector, size: 'xs' }),
                  h(D.Typography, { element: 'span', textStyle: 'label12', textColor: 'secondary', className: 'font-semibold' }, first.connector)),
                by[k].map(function (d) {
                  return h(D.ChoiceCard, { key: d.id, indicator: 'checkbox', indicatorSide: 'leading', selected: picks.indexOf(d.id) >= 0, title: d.id,
                    description: [d.origin && d.origin !== d.id ? 'from ' + d.origin : null,
                      d.rows != null ? Number(d.rows).toLocaleString('en-US') + ' rows' : null,
                      d.metrics && d.metrics.length ? plural(d.metrics.length, 'metric', 'metrics') : null].filter(Boolean).join(' · '),
                    onSelect: function (on) { setPicks(toggle(picks, d.id, on)); } });
                }));
            });
          })(), 'Your datasets'));
    var nMx = chosen.reduce(function (n, d) { return n + ((d.metrics || []).length ? d.metrics.length : 0); }, 0);
    var opt = nMx ? h('div', { className: 'flex items-center gap-2 border-t border-stroke px-6 pt-3' },
      h(D.Checkbox, { checked: withMx, onCheckedChange: setWithMx, labelPosition: 'left',
        label: nMx === 1 ? 'Share the 1 metric on it' : 'Share the ' + nMx + ' metrics on them' }),
      h(IK.Tip, { tip: 'A metric you write later stays yours until you share it' },
        h('span', { className: 'inline-flex flex-none text-ink-secondary', tabIndex: 0, role: 'note',
          'aria-label': 'A metric you write later stays yours until you share it' }, h(IK.Icon, { name: 'info', size: 14 })))) : null;
    var foot = footer(close, h(D.Button, { variant: 'primary', size: 'sm', type: 'button', disabled: !chosen.length, onClick: function () { if (chosen.length) p.onAdd(chosen, nMx ? withMx : false); } },
      chosen.length > 1 ? 'Add ' + chosen.length + ' Datasets' : 'Add Dataset'));
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md' }, head('Add datasets', 'Share data with ' + w.name), body, opt, foot));
  };

  /* ── Add metrics — the Owner's own metrics this workspace does not have yet, under their connections.
     A metric never travels alone: its connection joins if it is not here, carrying the tables it reads
     (rule 29). The Metrics tab's own picker, so a metric can be given from the workspace as well as
     from the Metrics page (user, 2026-12-16) ── */
  IK.WsAddMetricsDialog = function WsAddMetricsDialog(p) {
    var ps = R.useState([]), picks = ps[0], setPicks = ps[1];
    var qs = R.useState(''), q = qs[0], setQ = qs[1];
    R.useEffect(function () { if (p.open) { setPicks([]); setQ(''); } }, [p.open]);
    var w = p.ws || { name: '' };
    var inWs = p.inWs || [];
    function key(m) { return m.connection + '|' + m.alias; }
    var offer = (p.metrics || []).filter(function (m) { return inWs.indexOf(key(m)) < 0; });
    var chosen = offer.filter(function (m) { return picks.indexOf(m.id) >= 0; });
    function close() { p.onOpenChange(false); }
    var shown = offer.filter(function (m) { return matches(q, [m.name, m.alias, m.connection, m.source].concat(m.tables || [])); });
    var create = p.onCreate ? h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: 'plus' }), onClick: p.onCreate }, 'Create Metric') : null;
    var body = h('div', { className: 'flex min-h-0 flex-col gap-3' },
      offer.length ? search(q, setQ, 'Search metrics…') : null,
      !offer.length ? nothing('Nothing left to add', 'Every metric you have is already in this workspace', create)
        : !shown.length ? nothing('No metric matches “' + q.trim() + '”', 'Try a different term, or create a new one', create)
        /* under their connection, as the Metrics tab heads its groups */
        : pickList((function () {
            var keys = [], by = {};
            shown.forEach(function (m) { if (!by[m.source]) { by[m.source] = []; keys.push(m.source); } by[m.source].push(m); });
            return keys.map(function (k) {
              var first = by[k][0];
              return h('div', { key: k, role: 'group', 'aria-label': first.source, className: 'flex flex-col gap-2' },
                h('div', { className: 'flex items-center gap-2 pt-1' }, h(IK.ConnectorMark, { connector: first.source, size: 'xs' }),
                  h(D.Typography, { element: 'span', textStyle: 'label12', textColor: 'secondary', className: 'font-semibold' }, first.source)),
                by[k].map(function (m) {
                  var tb = m.tables || [];
                  return h(D.ChoiceCard, { key: m.id, indicator: 'checkbox', indicatorSide: 'leading', selected: picks.indexOf(m.id) >= 0, title: m.name,
                    /* what it reads, because that is what the workspace gains with it */
                    description: [m.custom ? 'Custom' : null, tb.length ? 'reads ' + tb.join(' · ') : m.desc || null].filter(Boolean).join(' · '),
                    onSelect: function (on) { setPicks(toggle(picks, m.id, on)); } });
                }));
            });
          })(), 'Your metrics'));
    var foot = footer(close, h(D.Button, { variant: 'primary', size: 'sm', type: 'button', disabled: !chosen.length, onClick: function () { if (chosen.length) p.onAdd(chosen); } },
      chosen.length > 1 ? 'Add ' + chosen.length + ' Metrics' : 'Add Metric'));
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md' }, head('Add metrics', 'Share metrics with ' + w.name + ' — with the tables they read'), body, foot));
  };

  function fileDesc(f) { return [String(f.type || '').toUpperCase(), f.size].filter(Boolean).join(' \u00b7 '); }
  /* Artifact / Uploaded, the Files table's own badge */
  function originBadge(f) { return h(IK.DsOriginBadge, { origin: f.kind }); }

  IK.WsShareFilesDialog = function WsShareFilesDialog(p) {
    var ps = R.useState([]), picks = ps[0], setPicks = ps[1];
    var qs = R.useState(''), q = qs[0], setQ = qs[1];
    R.useEffect(function () { if (p.open) { setPicks([]); setQ(''); } }, [p.open]);
    var w = p.ws || { files: [] };
    var here = {}; w.files.forEach(function (f) { here[f.id] = true; });
    var offer = (p.files || []).filter(function (f) { return !here[f.id]; });
    var chosen = offer.filter(function (f) { return picks.indexOf(f.id) >= 0; });
    var shown = offer.filter(function (f) { return matches(q, [f.name]); });
    function close() { p.onOpenChange(false); }
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md' },
        head('Add files', 'Add files to ' + w.name),
        h('div', { className: 'flex min-h-0 flex-col gap-3' },
          offer.length ? search(q, setQ, 'Search files…') : null,
          !offer.length ? nothing('Nothing left to share', 'Every file you have is already shared here', toPage('Upload Files', 'ds-upload', FILES))
            : !shown.length ? nothing('No file matches “' + q.trim() + '”', 'Try a different term, or upload a new file', toPage('Upload Files', 'ds-upload', FILES))
            : pickList(shown.map(function (f) {
                /* the origin is a Badge of its own (Artifact / Uploaded), not ChoiceCard's primary tag: it goes in the title */
                return h(D.ChoiceCard, { key: f.id, indicator: 'checkbox', indicatorSide: 'leading', selected: picks.indexOf(f.id) >= 0,
                  title: h(IK.Fragment, null, h('span', { className: 'min-w-0 break-words' }, f.name), originBadge(f)), description: fileDesc(f),
                  onSelect: function (on) { setPicks(toggle(picks, f.id, on)); } });
              }), 'Your files')),
        footer(close, h(D.Button, { variant: 'primary', size: 'sm', type: 'button', disabled: !chosen.length,
          onClick: function () { p.onShare(chosen); } }, chosen.length > 1 ? 'Add ' + chosen.length + ' Files' : 'Add File'))));
  };

  /* one file → the person's workspaces, LinkAI's "Add workspaces". A Blocked workspace can't take it:
     its row is disabled and says why. */
  /* Adding to workspaces — one picker for a file (or the Files selection) and a connection (user, 2026-10-20:
     "це розраховувалось як екшн додати в воркспейс — а не керувати наявністю в них"): it only ADDS. Every
     workspace is listed; the ones that already have it are ticked and disabled — "Already in it" — and taking
     it out is elsewhere (a workspace's tab ⋮ Remove from Workspace, a details panel's ×). The button counts what is added: Add to
     Workspace / Add (N). + Create Workspace at the footer's leading edge: the same name and
     description as Create workspace (user: "чому створення без опису"), and the new one comes back ticked. */
  function AddToWorkspaces(p) {
    var ps = R.useState([]), picks = ps[0], setPicks = ps[1];
    /* a workspace just created in place lands at the end of a long list, ticked — scrolled into view once */
    var reveal = R.useCallback(function (el) { if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, []);
    var qs = R.useState(''), q = qs[0], setQ = qs[1];
    var vs = R.useState('pick'), view = vs[0], setView = vs[1];
    var ns = R.useState(''), name = ns[0], setName = ns[1];
    var ds = R.useState(''), desc = ds[0], setDesc = ds[1];
    var es = R.useState(null), err = es[0], setErr = es[1];
    var fr = R.useState(null), fresh = fr[0], setFresh = fr[1];
    var all = p.workspaces || [];
    R.useEffect(function () { if (p.open) { setPicks([]); setQ(''); setView('pick'); setName(''); setDesc(''); setErr(null); setFresh(null); } }, [p.open]);
    var shown = all.filter(function (w) { return matches(q, [w.name]); });
    var added = all.filter(function (w) { return picks.indexOf(w.id) >= 0 && !p.has(w); });
    function close() { p.onOpenChange(false); }
    function create(e) {
      if (e) e.preventDefault();
      var n = name.trim().replace(/\s+/g, ' ');
      if (!n) { setErr('Enter a workspace name'); return; }
      if (p.taken && p.taken(n)) { setErr('You already have a workspace with this name'); return; }
      var id = p.onCreate(n, desc.trim());
      setPicks(picks.concat([id])); setName(''); setDesc(''); setErr(null); setView('pick'); setQ(''); setFresh(id);
    }
    if (view === 'create') return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md' },
        h('form', { className: 'contents', noValidate: true, onSubmit: create },
          head('Create workspace', null, function () { setView('pick'); }),
          h(D.ModalBody, { className: 'gap-4' },
            h(D.InputGroup, { label: 'Workspace name', inputId: 'ik-ws-new', isInvalid: !!err, errorText: err || undefined },
              h(D.InputGroupInput, { id: 'ik-ws-new', autoFocus: true, value: name, placeholder: 'e.g. Sales', autoComplete: 'off', maxLength: IK.WS_NAME_MAX,
                onChange: function (e) { setName(e.target.value); if (err) setErr(null); } })),
            h(D.TextArea, {
              id: 'ik-ws-new-desc', rows: 3, maxLength: DESC_MAX, showCount: true, value: desc,
              label: h(IK.Fragment, null, 'Description', h('span', { className: 'font-normal text-ink-secondary' }, ' (optional)')),
              placeholder: 'What is this workspace used for?',
              onChange: function (e) { setDesc(e.target.value); }
            })),
          footer(function () { setView('pick'); }, h(D.Button, { variant: 'primary', size: 'sm', type: 'submit' }, 'Create')))));
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md' },
        /* what goes with it, under the title (user, 2026-10-20: "чому не під тайтлом") */
        head(p.title, p.subtitle || null),
        h('div', { className: 'flex min-h-0 flex-col gap-3' },
          all.length ? search(q, setQ, 'Search workspaces…') : null,
          !all.length ? nothing('No workspace yet', 'Create one to share with your team')
            : !shown.length ? nothing('No workspace matches “' + q.trim() + '”', 'Try a different term, or create a new workspace')
            : pickList(shown.map(function (w) {
                var blocked = w.status === 'blocked', there = p.has(w);
                return h(D.ChoiceCard, { key: w.id, ref: w.id === fresh ? reveal : undefined, indicator: 'checkbox', indicatorSide: 'leading', selected: there || picks.indexOf(w.id) >= 0, title: w.name, disabled: blocked || there,
                  description: there ? 'Already in it' : blocked ? 'Unavailable until you upgrade to Pro' : p.sub(w),
                  onSelect: function (on) { setPicks(toggle(picks, w.id, on)); } });
              }), 'Your workspaces')),
        /* what else travels, decided here: the metrics already written on this table (user, 2026-12-17:
           «коли шариш датасет, просто додай галочку "Пошарити метрики в ньому"»). One written later
           stays with its author until they share it. */
        p.option ? h('div', { className: 'flex items-center gap-2 border-t border-stroke px-6 pt-3' },
          h(D.Checkbox, { checked: !!p.option.checked, onCheckedChange: p.option.onChange, labelPosition: 'left', label: p.option.label }),
          p.option.hint ? h(IK.Tip, { tip: p.option.hint },
            h('span', { className: 'inline-flex flex-none text-ink-secondary', tabIndex: 0, role: 'note', 'aria-label': p.option.hint },
              h(IK.Icon, { name: 'info', size: 14 }))) : null) : null,
        h(D.ModalFooter, null,
          p.onCreate ? h(IK.Locked, { feature: 'workspaces', locked: !!p.createLocked, surface: 'modal', tip: 'Available on Pro' },
            h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', className: 'me-auto', leftSlot: h(IK.Icon, { name: 'plus' }),
              onClick: function () { setView('create'); } }, 'Create Workspace')) : null,
          h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', onClick: close }, 'Cancel'),
          /* nothing new ticked — the tick marks it is already in those, so Add has nothing to do and says so on
             hover, instead of standing dead with no reason (user, 2026-12-17: «чому тут задізейблено? Яка в цьому
             взагалі логіка?») */
          added.length ? h(D.Button, { variant: 'primary', size: 'sm', type: 'button',
              onClick: function () { p.onAdd(ids(added)); } }, added.length > 1 ? 'Add (' + added.length + ')' : 'Add')
            : h(IK.Tip, { tip: 'Tick a workspace it is not in yet' },
                h('span', { className: 'inline-flex' },
                  h(D.Button, { variant: 'primary', size: 'sm', type: 'button', disabled: true }, 'Add'))))));
  }
  function ids(list) { return list.map(function (w) { return w.id; }); }

  /* a file, or several (the Files page's selection) → workspaces; it is "in" one that has every one of them */
  IK.WsShareFileDialog = function WsShareFileDialog(p) {
    var list = p.files || (p.file ? [p.file] : []), f = list[0] || {};
    return h(AddToWorkspaces, { open: p.open, onOpenChange: p.onOpenChange, workspaces: p.workspaces, taken: p.taken, onCreate: p.onCreate, createLocked: p.createLocked,
      title: 'Share ' + (list.length > 1 ? list.length + ' files' : (f.name || 'the file')),
      has: function (w) { return list.every(function (x) { return w.files.some(function (y) { return y.id === x.id; }); }); },
      sub: function (w) { return plural(w.members.length, 'member', 'members') + ' · ' + plural(w.files.length, 'file', 'files'); },
      onAdd: function (added) { p.onShare(added, []); } });
  };

  /* a connection → workspaces; its metrics go with it — said under the list once one is picked */
  IK.WsAddToWorkspacesDialog = function WsAddToWorkspacesDialog(p) {
    /* p.dataset — one table on its own: a connection is never shared, so nothing else of it travels
       (user, 2026-12-17). p.tables: every table id of that source, to read the workspace's pick with.
       The metrics already on it come along when the box is ticked; p.onAdd(ids, out, withMetrics). */
    if (p.dataset !== undefined) {
      var d = p.dataset || {}, nMx = (d.metrics || []).length;
      var mx = R.useState(true), withMx = mx[0], setWithMx = mx[1];
      return h(AddToWorkspaces, { open: p.open, onOpenChange: p.onOpenChange, workspaces: p.workspaces, taken: p.taken, onCreate: p.onCreate, createLocked: p.createLocked,
        title: 'Share ' + (d.id || 'the dataset'),
        has: function (w) { return IK.wsPickIds(w, d.connection, p.tables || [d.id]).indexOf(d.id) >= 0
          && w.connections.some(function (x) { return (x.label || x.name) === d.connection; }); },
        sub: wsSub,
        subtitle: 'Members read this data in their chats. Nothing else of ' + (d.connector || 'its source') + ' goes with it',
        option: nMx ? { checked: withMx, onChange: setWithMx,
          label: 'Share the ' + plural(nMx, 'metric', 'metrics') + ' on it',
          hint: 'A metric you write later stays yours until you share it' } : null,
        onAdd: function (added) { p.onAdd(added, [], nMx ? withMx : false); } });
    }
    /* p.metric — one metric, shared on its own: the table it reads goes with it, since there is nothing
       to read it without (user, 2026-12-17: «під час шерінгу ми попереджаємо, що датасет буде поширений разом з нею») */
    var m = p.metric || {}, tb = p.tables || [];
    return h(AddToWorkspaces, { open: p.open, onOpenChange: p.onOpenChange, workspaces: p.workspaces, taken: p.taken, onCreate: p.onCreate, createLocked: p.createLocked,
      title: 'Share ' + (m.name || 'the metric'),
      has: function (w) { return (w.metrics || []).some(function (x) { return (x.id || x) === (m.id || m.name); }); },
      sub: wsSub,
      subtitle: (tb.length === 1 ? 'The data it reads, ' + tb[0] + ', goes with it' : tb.length ? 'The ' + tb.length + ' datasets it reads go with it' : 'What it reads goes with it')
        + ' — members read it, they cannot edit it',
      onAdd: function (added) { p.onAdd(added, []); } });
  };
  /* what a workspace is, in one line under its name: who reads it — never its connections, which are not shared */
  function wsSub(w) { return plural((w.members || []).length, 'member', 'members'); }

  /* ── Delete · Leave ── one text and one confirm wherever a workspace is deleted or left: the list (one or several),
     its page, and the Overview's last row (IK.wsDeleteText / IK.wsLeaveText, without the full stop a description drops)
       h(IK.WsDeleteConfirm, { open, onOpenChange, list: [w], onConfirm }) · h(IK.WsLeaveConfirm, { … }) */
  IK.wsDeleteText = function (n) {
    /* one line in the Overview's row (user, 2026-12-08: «текст скороти в один рядок»); invitations go with the
       workspace, "your data" covers connections, metrics and files alike */
    return 'Members lose access to what is shared in ' + (n > 1 ? 'them' : 'it') + '. Your data stays yours';
  };
  IK.wsLeaveText = function (list) {
    return list.length > 1 ? 'You’ll lose access to everything in them. To rejoin, ask their owners to invite you'
      : 'You’ll lose access to its datasets, metrics and files. To rejoin, ask ' + ((list[0] && list[0].owner.name) || 'its owner') + ' to invite you';
  };
  IK.WsDeleteConfirm = function WsDeleteConfirm(p) {
    var l = p.list || [], one = l.length === 1;
    return h(D.ConfirmationDialog, { open: !!p.open && l.length > 0, onOpenChange: p.onOpenChange, variant: 'destructive', cancelLabel: 'Cancel',
      title: one ? 'Delete ' + l[0].name + '?' : 'Delete ' + l.length + ' workspaces?', description: IK.wsDeleteText(l.length) + '.',
      confirmLabel: one ? 'Delete Workspace' : 'Delete ' + l.length + ' Workspaces', onConfirm: p.onConfirm });
  };
  IK.WsLeaveConfirm = function WsLeaveConfirm(p) {
    var l = p.list || [], one = l.length === 1;
    return h(D.ConfirmationDialog, { open: !!p.open && l.length > 0, onOpenChange: p.onOpenChange, variant: 'destructive', cancelLabel: 'Cancel',
      title: one ? 'Leave ' + l[0].name + '?' : 'Leave ' + l.length + ' workspaces?', description: IK.wsLeaveText(l) + '.',
      confirmLabel: one ? 'Leave Workspace' : 'Leave ' + l.length + ' Workspaces', onConfirm: p.onConfirm });
  };
})();
