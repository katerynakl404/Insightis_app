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
   IK.WsAddConnectionsDialog — "Add connections" / "Link connections to <ws>": what is already there is not
     offered; rows = the name the person gave it, "Salesforce · 12 metrics · Shared in Support" (no new login).
     When the picks carry metrics, one line under the list says they go with them — no second step (user,
     2026-10-20). Add Connection / Add N Connections; nothing left → Create Connection (the Catalog).
     { open, onOpenChange, ws, connections, where: function (connId) → [names], onAdd(conns) }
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
      lead: 'Add connections, metrics and files to it, then invite colleagues by email to use them in their own chats',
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

  IK.WsAddConnectionsDialog = function WsAddConnectionsDialog(p) {
    var ps = R.useState([]), picks = ps[0], setPicks = ps[1];
    var qs = R.useState(''), q = qs[0], setQ = qs[1];
    /* p.datasetsOf(c): its tables, to leave some out. Out of a connection added whole they are exceptions
       ({ not: [...] }), so tables made later still come (user, 2026-12-16: «усі, крім цієї») */
    var xs = R.useState({}), out = xs[0], setOut = xs[1];
    var os = R.useState({}), opens = os[0], setOpens = os[1];
    R.useEffect(function () { if (p.open) { setPicks([]); setQ(''); setOut({}); setOpens({}); } }, [p.open]);
    var w = p.ws || { connections: [] };
    var inWs = {}; w.connections.forEach(function (c) { inWs[c.id] = true; });
    var offer = (p.connections || []).filter(function (c) { return !inWs[c.id]; });
    var chosen = offer.filter(function (c) { return picks.indexOf(c.id) >= 0; });
    var metrics = chosen.reduce(function (s, c) { return s + (c.metrics || 0); }, 0);
    var tables = !p.datasetsOf ? 0 : chosen.reduce(function (s, c) {
      var list = p.datasetsOf(c) || [], off = out[c.id] || [];
      return s + list.filter(function (d) { return off.indexOf(d.id) < 0; }).length;
    }, 0);
    function close() { p.onOpenChange(false); }
    function add() {
      var pick = {};
      if (p.datasetsOf) chosen.forEach(function (c) {
        var list = p.datasetsOf(c), off = (out[c.id] || []).filter(function (id) { return list.some(function (d) { return d.id === id; }); });
        if (off.length) pick[c.label || c.name] = { not: off };
      });
      p.onAdd(chosen, pick);
    }
    function next() { if (chosen.length) add(); }
    /* a tree, not a card with checkboxes tucked inside it (user, 2026-12-17: «зроби як акордіонну ієрархію, як
       дерево, а не як плашки, в яких там щось додається»): the connection on its row, its tables indented under
       it, every checkbox in the same leading column. Open follows the pick until the person opens one themself. */
    function setOpen(id, v) { setOpens(function (o) { var n = Object.assign({}, o); n[id] = v; return n; }); }
    function tableRows(c, list, on) {
      var off = out[c.id] || [];
      /* every tick is live: ticking one table takes the connection in with that table alone, unticking the last
         one takes the connection back out — nothing is shown ticked that cannot be unticked (user, 2026-12-17:
         «чому не можна відімкнути чекбокси? щоб перестати шерити якийсь connection, якийсь датасет») */
      function tickTable(d, v) {
        var kept = list.filter(function (x) { return x.id !== d.id && (on ? off.indexOf(x.id) < 0 : false); }).map(function (x) { return x.id; });
        if (v === true) kept = kept.concat([d.id]);
        var offNext = list.filter(function (x) { return kept.indexOf(x.id) < 0; }).map(function (x) { return x.id; });
        setOut(function (o) { var n = Object.assign({}, o); n[c.id] = offNext; return n; });
        setPicks(toggle(picks, c.id, kept.length > 0));
      }
      return h('div', { key: c.id + '-ds', role: 'group', 'aria-label': 'Tables of ' + (c.label || c.name) + ' to share',
        className: 'flex flex-col gap-1 pb-1 ps-10' },
        list.map(function (d) {
          var kept = on && off.indexOf(d.id) < 0;
          return h('label', { key: d.id, className: 'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 hover:bg-state-hover' },
            h(D.Checkbox, { checked: kept, 'data-bridge-size': 'sm', 'aria-label': d.id,
              onCheckedChange: function (v) { tickTable(d, v === true); } }),
            h(D.Typography, { element: 'span', textStyle: 'body14', textColor: kept ? 'primary' : 'secondary', className: 'min-w-0 truncate' }, d.id));
        }),
        /* nothing else in the branch: what the pick carries is said once, in the alert at the foot (user,
           2026-12-17: «чому інформація про every table? це взагалі зайве … замість цього треба проапдейтити
           оцей нижній alert») */);
    }
    function connRow(c) {
      var list = p.datasetsOf ? p.datasetsOf(c) : [];
      var on = picks.indexOf(c.id) >= 0;
      var open = opens[c.id] === undefined ? on : !!opens[c.id];
      var off = out[c.id] || [];
      /* all of it, part of it, or none — the box says which (user, 2026-12-17) */
      var state = !on ? false : off.length && off.length < list.length ? 'indeterminate' : off.length ? false : true;
      function tick(v) {
        setPicks(toggle(picks, c.id, v === true));
        setOut(function (o) { var n = Object.assign({}, o); n[c.id] = []; return n; });   /* the whole connection, or none of it */
        if (v === true && opens[c.id] === undefined) setOpen(c.id, true);
      }
      return h('div', { key: c.id, className: 'flex flex-col' },
        /* two lines in the row, so the chevron and the box line up with the FIRST one, not with the pair
           (user, 2026-12-17: «тут невірне вирівнювання, ми ж вирівнюємо з першим рядком чекбокс») */
        h('div', { className: 'flex items-start gap-2 rounded-lg px-2 py-1.5 hover:bg-state-hover' },
          /* the branch's chevron, as a connection unfolds into its datasets on Data Sources (IK.DsDatasetToggle) */
          list.length ? h(IK.DsDatasetToggle, { open: open, name: c.label || c.name, onToggle: function () { setOpen(c.id, !open); } })
            : h('span', { className: 'size-5 flex-none', 'aria-hidden': 'true' }),
          h('label', { className: 'flex min-w-0 flex-1 cursor-pointer items-start gap-2' },
            h('span', { className: 'flex h-5 flex-none items-center' },
              h(D.Checkbox, { checked: state, 'aria-label': c.label || c.name, onCheckedChange: tick })),
            h('span', { className: 'flex min-w-0 flex-col' },
              h(D.Typography, { element: 'span', textStyle: 'title14', textColor: 'primary', className: 'min-w-0 truncate' }, c.label || c.name),
              h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' }, sub(c))))),
        open && list.length ? tableRows(c, list, on) : null);
    }
    /* what comes with it, in numbers: its tables and its metrics (user, 2026-12-17: «інформацію про те, що
       кількість датасетів і кількість метрик») */
    function sub(c) {
      var also = p.where ? p.where(c.id) : [];
      /* no count of the tables: the chevron shows them (user, 2026-12-17: «не прописуй кількість датасетів,
         якщо вони сховані, тобто їх можна розгорнути і показати») */
      return [c.name, c.metrics ? plural(c.metrics, 'metric', 'metrics') : null,
        also.length ? 'Shared in ' + IK.wsJoin(also) : null].filter(Boolean).join(' · ');
    }
    var shown = offer.filter(function (c) { return matches(q, [c.label, c.name]); });

    var body = h('div', { className: 'flex min-h-0 flex-col gap-3' },
      offer.length ? search(q, setQ, 'Search connections…') : null,
      !offer.length ? nothing('Nothing left to add', 'Every connection you have is already in this workspace', toPage('Create Connection', 'connections', CATALOG))
        : !shown.length ? nothing('No connection matches “' + q.trim() + '”', 'Try a different term, or connect a new data source', toPage('Create Connection', 'connections', CATALOG))
        : pickList(h('div', { role: 'tree', 'aria-label': 'Your connections', className: 'flex flex-col' }, shown.map(connRow)), 'Your connections'),
      /* what the pick carries, as an alert and not a line of small print: the tables and the metrics that go
         with it now, and the ones made later (user, 2026-12-17: «зробити його як alert, а не як просто текст
         припису … писати інформацію і про метрики, і про датасети, які будуть зашарені автоматично потім при
         створенні») */
      chosen.length ? h(IK.Alert, { variant: 'info', size: 'sm',
        title: 'What goes with ' + (chosen.length === 1 ? 'it' : 'them') + ': ' + [tables ? plural(tables, 'table', 'tables') : null,
          metrics ? plural(metrics, 'metric', 'metrics') : null].filter(Boolean).join(' and '),
        description: 'Members read them and use the metrics in their chats, but can’t edit them. Tables and metrics added to '
          + (chosen.length === 1 ? 'this connection' : 'these connections') + ' later are shared the same way.' }) : null);
    var foot = footer(close, h(D.Button, { variant: 'primary', size: 'sm', type: 'button', disabled: !chosen.length, onClick: next }, addLabel(chosen.length)));
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md' },
        /* a short title; the workspace's name in the line under it (user, 2026-10-19: the title read too long) */
        head('Add connections', 'Link connections to ' + w.name),
        body, foot));
  };

  /* ── Share files ───────────────────────────────────────────────────────────────────────────── */
  function fileDesc(f) { return [String(f.type || '').toUpperCase(), f.size].filter(Boolean).join(' · '); }
  /* the Files table's origin badge, beside the name */
  function originBadge(f) { return h(IK.DsOriginBadge, { origin: f.kind }); }

  /* files → this workspace: the person's own files not shared here yet */
  /* ── Add datasets — the Owner's own tables that this workspace does not have yet, under their connections.
     A table whose connection is not in the workspace brings the connection with it, carrying that table only
     (user, 2026-12-16: «Чому ми не шаримо connection, якщо був пошарений датасет?») ── */
  IK.WsAddDatasetsDialog = function WsAddDatasetsDialog(p) {
    var ps = R.useState([]), picks = ps[0], setPicks = ps[1];
    var qs = R.useState(''), q = qs[0], setQ = qs[1];
    R.useEffect(function () { if (p.open) { setPicks([]); setQ(''); } }, [p.open]);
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
            shown.forEach(function (d) { if (!by[d.connection]) { by[d.connection] = []; keys.push(d.connection); } by[d.connection].push(d); });
            return keys.map(function (k) {
              var first = by[k][0], has = (p.hasConnection || function () { return true; })(k);
              return h('div', { key: k, role: 'group', 'aria-label': first.connector + ' · ' + k, className: 'flex flex-col gap-2' },
                h('div', { className: 'flex items-center gap-2 pt-1' }, h(IK.ConnectorMark, { connector: first.connector, size: 'xs' }),
                  h(D.Typography, { element: 'span', textStyle: 'label12', textColor: 'secondary', className: 'font-semibold' }, first.connector + ' · ' + k),
                  has ? null : h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, '· its connection comes too')),
                by[k].map(function (d) {
                  return h(D.ChoiceCard, { key: d.id, indicator: 'checkbox', indicatorSide: 'leading', selected: picks.indexOf(d.id) >= 0, title: d.id,
                    description: [d.origin && d.origin !== d.id ? 'from ' + d.origin : null,
                      d.rows != null ? Number(d.rows).toLocaleString('en-US') + ' rows' : null,
                      d.metrics && d.metrics.length ? plural(d.metrics.length, 'metric', 'metrics') : null].filter(Boolean).join(' · '),
                    onSelect: function (on) { setPicks(toggle(picks, d.id, on)); } });
                }));
            });
          })(), 'Your datasets'));
    var foot = footer(close, h(D.Button, { variant: 'primary', size: 'sm', type: 'button', disabled: !chosen.length, onClick: function () { if (chosen.length) p.onAdd(chosen); } },
      chosen.length > 1 ? 'Add ' + chosen.length + ' Datasets' : 'Add Dataset'));
    return h(D.Modal, { open: !!p.open, onOpenChange: p.onOpenChange },
      h(D.ModalContent, { size: 'md' }, head('Add datasets', 'Share tables with ' + w.name), body, foot));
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
            shown.forEach(function (m) { if (!by[m.connection]) { by[m.connection] = []; keys.push(m.connection); } by[m.connection].push(m); });
            return keys.map(function (k) {
              var first = by[k][0], has = (p.hasConnection || function () { return true; })(k);
              return h('div', { key: k, role: 'group', 'aria-label': first.source + ' · ' + k, className: 'flex flex-col gap-2' },
                h('div', { className: 'flex items-center gap-2 pt-1' }, h(IK.ConnectorMark, { connector: first.source, size: 'xs' }),
                  h(D.Typography, { element: 'span', textStyle: 'label12', textColor: 'secondary', className: 'font-semibold' }, first.source + ' · ' + k),
                  has ? null : h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, '· its connection comes too')),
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
    /* p.dataset — one table: it goes with its connection, which joins the workspace if it is not there yet,
       carrying this table only (user, 2026-12-16). p.tables: every table id of that connection, to read the
       workspace's pick with. */
    if (p.dataset !== undefined) {
      var d = p.dataset || {};
      return h(AddToWorkspaces, { open: p.open, onOpenChange: p.onOpenChange, workspaces: p.workspaces, taken: p.taken, onCreate: p.onCreate, createLocked: p.createLocked,
        title: 'Share ' + (d.id || 'the dataset'),
        has: function (w) { return IK.wsPickIds(w, d.connection, p.tables || [d.id]).indexOf(d.id) >= 0
          && w.connections.some(function (x) { return (x.label || x.name) === d.connection; }); },
        sub: function (w) { return plural(w.members.length, 'member', 'members') + ' · ' + plural(w.connections.length, 'connection', 'connections'); },
        subtitle: d.connection + ' goes with it — the workspace reads this table' +
          (d.metrics && d.metrics.length ? ' and the ' + plural(d.metrics.length, 'metric', 'metrics') + ' on it' : ' and nothing else'),
        onAdd: function (added) { p.onAdd(added, []); } });
    }
    /* p.metric — one metric: its connection and the tables it reads go with it */
    if (p.metric !== undefined) {
      var m = p.metric || {}, tb = p.tables || [];
      return h(AddToWorkspaces, { open: p.open, onOpenChange: p.onOpenChange, workspaces: p.workspaces, taken: p.taken, onCreate: p.onCreate, createLocked: p.createLocked,
        title: 'Share ' + (m.name || 'the metric'),
        has: function (w) { return (w.metrics || []).some(function (x) { return (x.id || x) === (m.id || m.name); }); },
        sub: function (w) { return plural(w.members.length, 'member', 'members') + ' · ' + plural(w.connections.length, 'connection', 'connections'); },
        subtitle: 'Its connection, ' + (m.connection || m.conn || 'its source') + ', goes with it — carrying ' +
          (tb.length ? (tb.length === 1 ? 'the table it reads' : 'the ' + tb.length + ' tables it reads') : 'what it reads') +
          '. Members read it; they cannot edit it',
        onAdd: function (added) { p.onAdd(added, []); } });
    }
    var c = p.connection || {};
    return h(AddToWorkspaces, { open: p.open, onOpenChange: p.onOpenChange, workspaces: p.workspaces, taken: p.taken, onCreate: p.onCreate, createLocked: p.createLocked,
      title: 'Share ' + (c.label || 'the connection'),
      has: function (w) { return w.connections.some(function (x) { return x.id === c.id; }); },
      sub: function (w) { return plural(w.members.length, 'member', 'members') + ' · ' + plural(w.connections.length, 'connection', 'connections'); },
      subtitle: c.metrics > 0 ? 'Its ' + plural(c.metrics, 'metric', 'metrics') + ' go with it — members can use them in their chats, but can’t edit them' : null,
      onAdd: function (added) { p.onAdd(added, []); } });
  };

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
      : 'You’ll lose access to its connections, metrics and files. To rejoin, ask ' + ((list[0] && list[0].owner.name) || 'its owner') + ' to invite you';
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
