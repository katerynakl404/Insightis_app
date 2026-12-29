/* WsList — the Workspaces list (approved/workspaces.html), the LinkAI prototype's list row
   carried over (its WorkspacesIndex): DevartUI Table, fixed layout, no Card around it (Table is
   one), the empty states INSIDE the table so the header, the field and the button stay put.

     ☐            a checkbox column whenever the list has actions (below)
     Name         the workspace name — the link that opens it — and, beside it, the row's one mark: a Blocked
                  workspace's warning glyph opening IK.StatusMark — why, and the way back: one's own → Upgrade to
                  Pro; an invited one → Ask Owner to Renew (Request Sent once asked; IK.WsUnavailableMark). Long
                  names truncate, the whole name in a tooltip.
     Owner        "You", or the Owner's name (the person invited you)
     Members      how many people are in it (the LinkAI list's Contributors)
     Datasets     the LinkAI list's cell: "2 datasets ⌄" (tertiary xs) opens a menu of
                  them — mark, name, metrics — each opening Dataset details in place (onDataset; without it,
                  the workspace's Datasets tab), "Add Datasets" (accent) at the foot on the person's own;
                  none → "+ Add Datasets" (primaryTertiary xs, brand); invited and none → "—". Locked while Blocked.
     Last activity  "1 minute ago", "4 hours ago" (secondary)
     Actions      the Insightis row menu — ⋮ (DevartUI RowMenuButton) revealed on row hover / focus /
                  while open, always shown below 768px. Own: Invite Members · Add Connection — locked while
                  Blocked — then Edit · Delete (danger). Invited: Ask Owner to Renew while Blocked (→ Request
                  Sent), then Leave Workspace (danger, onLeave). No column when no row has actions.
   No Files column (user, 2026-10-20: "забери файли") — a workspace's files are on its Files tab.
   A row opens the workspace's own page (IK.wsHrefFor) — the Owner's view of it, or the read-only
   one for a workspace the person was invited to. Own and invited rows sit in one list: the role is
   the workspace's, not the person's.
   phone   below 768px the table becomes the card stack every other list turns into (Files, Connections,
           Datasets, Metrics) — user, 2026-12-29: "так, на картки". The card carries what the row carries:
           the name and its mark, "You · 3 members" under it, then the Datasets cell ITSELF (the count that
           opens them, or "+ Add Datasets" — unreachable while the column was merely hidden) with the last
           activity at its right, and the ⋮ in the corner. Tick, tint and ⋮ are the row's, written once.
           The tick is not on the card at rest (as Files): the bar's Select all starts the selection and
           the column slides in; Exit selection takes it away again.
           layout: 'table' | 'cards' forces one (the storybook); by default the viewport decides.
   compact (the file preview takes the right of the screen) keeps the table, with Owner / Members /
           Datasets folded into one line under the name.
   many    20 rows at a time, then IK.LoadMore under the table; a search starts over
   empty   no table: p.intro — the page gives IK.WsIntro, what a workspace is for on the person's own data and Create
           Workspace (user, 2026-10-23: the banner and the three-step StatusView did not say why); without it a StatusView
   noMatch DevartUI StatusView "No matches found" — the Insightis copy (Chats, Files, Catalog), no buttons

   select  with onLeave every row can be picked — one's own to delete, an invited one to leave (header: all of
           them on the page); without it only one's own, an invited row's checkbox disabled with its reason in a
           tooltip ("Only the owner can delete it"). The page keeps the ids and shows DevartUI ListSelectionBar.

   Invite Members / Add Connection call onAct('invite' | 'add', w): the page opens that dialog where the person
   is; without onAct the workspace page opens with it (?do=).

   h(IK.WsList, { workspaces, columnsOf, query, createButton, compact, selected: [ids], onSelect(ids), onEdit(w),
     onDelete(w), onLeave(w), onRenew(w), onConnection(w, c), onAct(kind, w) }) */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  var PAGE = 20;

  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function stop(e) { e.stopPropagation(); }
  function fit(text, cls) {
    return h(D.TruncatedTitleTooltip, { title: text, getTruncationTarget: function (t) { return t; } },
      h('span', { className: IK.cx('min-w-0 truncate', cls) }, text));
  }
  /* a workspace's page on a tab, optionally opening a dialog there (do: add | invite) */
  function to(w, tab, act) { return IK.wsHref('approved/workspaces.html', { w: w.id, tab: tab || null, do: act || null }); }
  function go(href) { return function () { location.assign(href); }; }
  /* an act on a workspace: the page opens its dialog in place (onAct) and only then goes to the
     workspace; without onAct, the workspace page opens with that dialog */
  function act(p, kind, w, tab) { return p && p.onAct ? function () { p.onAct(kind, w); } : go(to(w, tab, kind)); }
  function num(n) { return h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'body', className: 'tabular-nums' }, n); }
  /* absence is a quiet dash, as every Workspaces column (user, 2026-10-19: 'відсутність позначали -') */
  function none() { return h('span', { className: 'text-ink-inactive', 'aria-label': 'None' }, '—'); }
  function quiet(t) { return h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'secondary' }, t); }
  /* The LinkAI list's cells (its ConnectionsCell, CountDisclosure, CellAction — unified with
     them, user 2026-10-20): the count is a tertiary xs Button with a 14px chevron that opens the menu of what is in it — each row leads to that
     tab of the workspace — with the next step at its foot (accent); nothing in it → the step itself,
     a brand primaryTertiary xs Button "+ Add Connection" (14px glyph). Both pulled back by -mx-2 (their side padding) so the column
     keeps one left edge. While Blocked the step is locked; an invited workspace with none says so. */
  function disclosure(label, rows, foot) {
    return h(D.DropdownMenu, null,
      h(D.DropdownMenuTrigger, { asChild: true },
        h(D.Button, { variant: 'tertiary', size: 'xs', type: 'button', flush: true, onClick: stop,
          rightSlot: h(IK.Icon, { name: 'chevron-down', size: 14 }) }, label)),
      h(D.DropdownMenuContent, { align: 'start', className: 'w-72', onClick: stop },
        rows, foot ? h(D.DropdownMenuSeparator, null) : null, foot || null));
  }
  function cellAction(label, onClick, blocked, icon) {
    var b = h(D.Button, { variant: 'primaryTertiary', size: 'xs', type: 'button', flush: true, onClick: function (e) { e.stopPropagation(); onClick(); },
      leftSlot: h(IK.Icon, { name: icon || 'plus', size: 14 }) }, label);
    return blocked ? h(IK.Locked, { feature: 'workspaces', locked: true, surface: 'modal', tip: 'Available on Pro' }, b) : b;
  }
  function footItem(label, icon, onSelect, blocked) {
    var it = h(D.DropdownMenuItem, { variant: 'accent', onSelect: onSelect }, h(IK.Icon, { name: icon, size: 16 }), label);
    return blocked ? h(IK.Locked, { feature: 'workspaces', locked: true }, it) : it;
  }
  /* what the workspace holds: its tables, each naming its source — a connection is never shared, so the
     column that counted connections is gone (user, 2026-12-17: «забери з воркспейсів») */
  function dsCell(w, own, blocked, p) {
    var list = IK.wsDatasets(w), n = list.length;
    if (!n) return own ? cellAction('Add Datasets', act(p, 'datasets', w, 'datasets'), blocked, 'plus') : none();
    return disclosure(plural(n, 'dataset', 'datasets'), list.slice(0, 8).map(function (d) {
      return h(D.DropdownMenuItem, { key: d.id, onSelect: go(to(w, 'datasets')) },
        h(IK.ConnectorMark, { connector: d.connector, size: 'xs' }),
        h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'body', className: 'min-w-0 flex-1 truncate' }, d.id),
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'shrink-0' }, d.connector));
    }), own ? footItem('Add Datasets', 'plus', act(p, 'datasets', w, 'datasets'), blocked) : null);
  }
  function item(label, icon, onSelect, blocked, danger) {
    var it = h(D.DropdownMenuItem, { key: label, variant: danger ? 'danger' : undefined, onSelect: onSelect }, h(IK.Icon, { name: icon, size: 16 }), label);
    return blocked ? h(IK.Locked, { key: label, feature: 'workspaces', locked: true }, it) : it;
  }

  /* a Blocked workspace: the same warning popover as a shared connection's or metric's (IK.StatusMark — user,
     2026-10-22: "як можуть бути різні тултіпи - на пошерених мав бути поповер як на сторінках метрик та сорсів"): why,
     and the way back — one's own: Upgrade to Pro; an invited one: Ask Owner to Renew (Request Sent once asked), and on
     Free that the person needs Starter too */
  function mark(w, p) {
    if (w.status !== 'blocked') return null;
    if (w.role === 'owner') return h(IK.StatusMark, { name: w.name,
      problems: [{ kind: 'warning', text: 'Your plan no longer includes Workspaces, so its members can’t use it' }],
      action: h(IK.Locked, { feature: 'workspaces', clickOnly: true, marker: 'none', locked: true },
        h(D.Button, { variant: 'secondary', size: 'sm', type: 'button' }, 'Upgrade to Pro')) });
    return h(IK.WsUnavailableMark, { name: w.name, by: w.owner.name, noun: 'workspaces', feature: 'workspaces', withAction: true,
      renewal: { blocked: true, owners: [w.owner.name], requested: !!w.requested, request: p.onRenew ? function () { p.onRenew(w); } : null } });
  }

  IK.WsList = function WsList(p) {
    /* compact: the file preview takes the right of the screen, so the list is as narrow as a phone's and
       uses its layout — the name with one line under it, the counts' columns gone (user, 2026-10-19: 'виглядає поламаним') */
    var phone = D.useMaxWidth(768), small = phone || !!p.compact, hideCol = p.compact ? 'hidden' : 'max-md:hidden';
    var list = p.workspaces || [], q = String(p.query || '').trim();
    var rows = q ? list.filter(function (w) { return w.name.toLowerCase().indexOf(q.toLowerCase()) >= 0; }) : list;
    /* 20 at a time + Load more, as Files: a search starts again from the first page */
    var sh = R.useState(PAGE), shown = sh[0], setShown = sh[1];
    R.useEffect(function () { setShown(PAGE); }, [q, list.length > PAGE]);
    var page = rows.slice(0, shown), remaining = rows.length - page.length;
    /* an Actions column when some row has actions: one's own (manage), an invited one (Leave, Ask to Renew);
       columnsOf — the whole list the columns follow, so a filtered view keeps the same grid */
    var acts = !!p.onLeave || (p.columnsOf || list).some(function (w) { return w.role === 'owner'; });
    /* selection, as Files */
    var sel = p.selected || [];
    /* every row can be picked: one's own to delete, an invited one to leave (user, 2026-10-19: "але ти можеш покинути") */
    var mine = p.onLeave ? page : page.filter(function (w) { return w.role === 'owner'; });
    var allMine = mine.length > 0 && mine.every(function (w) { return sel.indexOf(w.id) >= 0; });
    var someMine = !allMine && mine.some(function (w) { return sel.indexOf(w.id) >= 0; });
    var empty = !rows.length ? (q
      ? h(D.StatusView, {
          size: 'lg', surface: 'embedded', withIconHalo: false, role: 'status', icon: h(D.EmptyStateIllustration),
          title: 'No matches found', description: 'No workspaces match "' + q + '" — try a different search'
        })
      : h(D.StatusView, {
          size: 'lg', surface: 'embedded', withIconHalo: false, icon: h(D.EmptyStateIllustration),
          title: 'No workspaces yet', description: 'Create one to share datasets, metrics and files with colleagues',
          actions: p.createButton
        })) : null;

    /* no workspace at all: the kit's empty state (StatusView) with what a workspace is for, in three steps (user, 2026-10-23:
       the first-run banner was 'жахливий'; 2026-10-19: the bare 'No workspaces yet' did not draw anyone in, the three tiles
       looked foreign) — and Create Workspace, the page's only one while it is empty */
    if (!list.length && !q) return p.intro || h(D.StatusView, { size: 'lg', surface: 'embedded', withIconHalo: false, icon: h(D.EmptyStateIllustration),
      title: 'No workspaces yet', actions: p.createButton });

    /* the checkbox and the ⋮ are the same in the table and on a card — written once, placed twice */
    function cbFor(w, own, on) {
      if (own || p.onLeave) return h(IK.Checkbox, { 'aria-label': 'Select ' + w.name, checked: on,
        onCheckedChange: function (v) { p.onSelect(v === true ? sel.concat([w.id]) : sel.filter(function (x) { return x !== w.id; })); } });
      /* an invited workspace can't be picked (only its Owner deletes it): its checkbox is there,
         disabled, and says why — the column stays whole */
      return h(IK.Tip, { tip: 'Only the owner can delete it', wrap: true },
        h(IK.Checkbox, { 'aria-label': w.name + ' — only ' + w.owner.name + ' can delete it', checked: false, disabled: true }));
    }
    function menuFor(w, own, blocked) {
      if (own) return h(D.RowMenuButton, { reveal: false },
        item('Invite Members', 'ws-users', act(p, 'invite', w, 'members'), blocked),
        item('Add Datasets', 'plus', act(p, 'datasets', w, 'datasets'), blocked),
        /* no Add Files here (user, 2026-10-20: "додавання файлу забери") — the Files tab and Files' ⋮ add them */
        h(D.DropdownMenuSeparator, null),
        item('Edit', 'rename', function () { p.onEdit(w); }),
        item('Delete', 'delete', function () { p.onDelete(w); }, false, true));
      /* an invited workspace: Leave Workspace; while it is Blocked, Ask its Owner to Renew first */
      if ((blocked && p.onRenew) || p.onLeave) return h(D.RowMenuButton, { reveal: false },
        blocked && p.onRenew ? (w.requested ? h(D.DropdownMenuItem, { key: 'rs', disabled: true }, h(IK.Icon, { name: 'check', size: 16 }), 'Request Sent')
          : item('Ask Owner to Renew', 'ws-send', function () { p.onRenew(w); })) : null,
        blocked && p.onRenew && p.onLeave ? h(D.DropdownMenuSeparator, { key: 'sep' }) : null,
        p.onLeave ? item('Leave Workspace', 'ws-leave', function () { p.onLeave(w); }, false, true) : null);
      return null;
    }
    /* the whole row (or card) opens the workspace — a click on a control in it does its own thing */
    function openOn(href) {
      return function (e) { if (!e.target.closest('a, button, [role="img"], [role="menu"], [role="menuitem"], [role="checkbox"]')) location.assign(href); };
    }

    var table = h(D.Table, { layout: 'fixed', 'aria-label': 'Workspaces' },
      h(D.TableHeader, null, h(D.TableRow, null,
        acts ? h(D.TableHead, { width: 'control' },
          h(IK.Checkbox, { 'aria-label': p.onLeave ? 'Select all workspaces' : 'Select all your workspaces', checked: allMine ? true : someMine ? 'indeterminate' : false, disabled: !mine.length,
            onCheckedChange: function (v) { p.onSelect(v === true ? mine.map(function (w) { return w.id; }) : []); } })) : null,
        /* fixed layout in proportion to what each column holds (as Data Sources' My Connections sets its
           COLS): the name the widest, a count the narrowest, the cell actions ("+ Add Connection") whole at 1280px, the ⋮ its own small column */
        /* compact: the name takes what the hidden columns leave */
        /* no Files column (user, 2026-10-20: "забери файли") — a workspace's files are on its Files tab */
        /* narrow (a phone, or the preview open): the name takes all the hidden columns leave — at 26% the rest went to
           the checkbox column (user, 2026-10-22: 'що це таке - в першу чергу виправ респонсив') */
        /* the name takes what the rest leaves, as on Data Sources: percentages for the others and a fixed Actions — at 8%
           its head no longer fitted at 1024 and the table ran past its frame (user, 2026-10-22: 'стовпчик екшнз не мав врізатись') */
        h(D.TableHead, null, 'Name'),
        h(D.TableHead, { style: { width: '15%' }, className: hideCol }, 'Owner'),
        h(D.TableHead, { style: { width: '9%' }, className: hideCol }, 'Members'),
        h(D.TableHead, { style: { width: '19%' }, className: hideCol }, 'Datasets'),
        h(D.TableHead, { style: { width: '14%' }, className: hideCol }, 'Last activity'),
        /* narrow: the column is the ⋮ and its insets, its head for the screen reader only (a clipped 'Action' read broken) */
        acts ? h(D.TableHead, { style: { width: small ? '3.5rem' : '5.5rem' }, className: 'text-right' }, small ? h('span', { className: 'sr-only' }, 'Actions') : 'Actions') : null)),
      h(D.TableBody, null, empty
        ? h(D.TableRow, null, h(D.TableCell, { colSpan: acts ? 7 : 5, className: 'py-12' }, empty))
        : page.map(function (w) {
            var own = w.role === 'owner', href = IK.wsHrefFor(w), on = sel.indexOf(w.id) >= 0, blocked = w.status === 'blocked';
            var owner = own ? 'You' : w.owner.name;
            return h(D.TableRow, {
              key: w.id, 'data-interactive': '', 'data-state': on ? 'selected' : undefined,
              /* the whole row opens the workspace — a click on a control in it (a link, a button, a menu) does its own thing */
              onClick: openOn(href)
            },
              acts ? h(D.TableCell, { onClick: stop }, cbFor(w, own, on)) : null,
              h(D.TableCell, { className: 'max-w-0' },
                h('div', { className: 'flex min-w-0 flex-col gap-0.5' },
                  h('div', { className: 'flex min-w-0 items-center gap-2' },
                    /* the tooltip's wrapper fills its parent: a content-wide parent keeps the mark beside the name */
                    h('span', { className: 'flex min-w-0' },
                      h(D.TruncatedTitleTooltip, { title: w.name, getTruncationTarget: function (t) { return t; } },
                        h('a', { href: href, className: IK.cx('min-w-0 truncate rounded-sm text-sm font-medium text-ink-primary', D.focusRing) }, w.name))),
                    mark(w, p)),
                  small ? h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'flex min-w-0' },
                    fit(owner + ' · ' + plural(w.members.length, 'member', 'members') + ' · ' + plural(IK.wsDatasets(w).length, 'dataset', 'datasets'))) : null)),
              h(D.TableCell, { className: hideCol + ' max-w-48' },
                h(D.Typography, { element: 'span', textStyle: 'body14', textColor: 'body', className: 'flex min-w-0' }, fit(owner))),
              h(D.TableCell, { className: hideCol + ' whitespace-nowrap' }, num(w.members.length)),
              h(D.TableCell, { className: hideCol + ' whitespace-nowrap' }, dsCell(w, own, blocked, p)),
              h(D.TableCell, { className: hideCol + ' whitespace-nowrap' }, quiet(IK.wsAgo(w.active || w.created))),
              /* the Insightis row menu: ⋮ revealed on row hover / focus / while open, always shown on a phone */
              acts ? h(D.TableActionsCell, { reveal: !phone, onClick: stop }, menuFor(w, own, blocked)) : null);
          })));

    /* ── the card form, under 768px ─────────────────────────────────────────────────
       Every list in the product turns into cards on a phone (Files, Connections, Datasets, Metrics);
       this one hid its columns instead and lost them — Add Datasets among them (user, 2026-12-29:
       "так, на картки"). The card carries what the row carries: the name and its mark, the owner and
       the member count under it, then the Datasets cell itself — the one that opens them, or adds the
       first — with the last activity at its right, and the ⋮ in the corner. */
    /* the tick, as on Files: a card has none at rest — it slides in once the bar's Select all starts
       the selection, and a picked card keeps its own (user, 2026-12-29: "в файлах їх не було") */
    var cards = h('div', { className: IK.cx('ik-wsl-cards', sel.length && 'is-editing'), role: 'list' }, page.map(function (w) {
      var own = w.role === 'owner', href = IK.wsHrefFor(w), on = sel.indexOf(w.id) >= 0, blocked = w.status === 'blocked';
      var owner = own ? 'You' : w.owner.name, menu = acts ? menuFor(w, own, blocked) : null;
      return h('div', {
        key: w.id, role: 'listitem',
        className: IK.cx('ik-listcard ik-wsl-card', acts && 'has-cb', on && 'is-selected'),
        onClick: openOn(href)
      },
        acts ? h('span', { className: 'ik-wsl-cb', onClick: stop }, cbFor(w, own, on)) : null,
        h('div', { className: 'ik-wsl-body' },
          h('div', { className: 'flex min-w-0 items-center gap-2' },
            h('span', { className: 'flex min-w-0' },
              h(D.TruncatedTitleTooltip, { title: w.name, getTruncationTarget: function (t) { return t; } },
                h('a', { href: href, className: IK.cx('min-w-0 truncate rounded-sm text-sm font-medium text-ink-primary', D.focusRing) }, w.name))),
            mark(w, p)),
          h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'flex min-w-0' },
            fit(owner + ' · ' + plural(w.members.length, 'member', 'members'))),
          h('div', { className: 'ik-wsl-foot', onClick: stop },
            h('span', { className: 'flex min-w-0' }, dsCell(w, own, blocked, p)),
            h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'shrink-0' }, IK.wsAgo(w.active || w.created)))),
        menu ? h('span', { className: 'ik-wsl-act', onClick: stop }, menu) : null);
    }));

    /* the empty and no-match states stay the table's: they are the page's own frame, not a card */
    var view = empty || p.layout === 'table' || (!phone && p.layout !== 'cards') ? table : cards;
    return remaining > 0 ? h('div', { className: 'flex flex-col gap-2' }, view,
      h(IK.LoadMore, { left: remaining, onClick: function () { setShown(shown + PAGE); } })) : view;
  };
})();
