/* WsOverview — a workspace page's first tab, the LinkAI prototype's Overview carried over
   (GeneralCard · StatTile row), on DevartUI Card, StatTile, IconButton and Button.

     General      the name (title16) + Edit (pencil, the Owner only — the name and the description) · the description
                  · who made it / who shared it.
                  No status line: Active needs no words, and Blocked is the page's IK.WsNotice
     tiles        Connections · Files · Members — DevartUI StatTiles sm, in the tabs' order, one row (one column on a
                  phone), each with a line only when it says something: the invitations pending (no names, no "Just
                  you" — user, 2026-10-22), when a file was last added; none, and the tile is shorter.
                  The Owner's carry a "+" (rightSlot) that adds one in place — always, no gear to manage
                  (user, 2026-10-21: "завжди + не треба налаштувань"); locked while Blocked (addLocked), the + stays a
                  + with the padlock's tooltip. A Member's none ("забери стрілки").
     (no Metrics tile and no Connections list — user, 2026-10-20: "метрики забери, конекшени забери":
      their tabs hold them; no Members list — user, 2026-10-19: "не приносить користі")
     last         the Owner: Delete workspace; a Member: Leave workspace — the same destructive row
                  (IK.wsDeleteText / IK.wsLeaveText, as the confirms say it)
   Read-only for a Member: no pencil, no "+" — absent, not disabled.

   h(IK.WsOverview, { ws, me, owner: bool, onEdit, onInvite, onAdd, onShareFiles, addLocked, onDelete, onLeave })        */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;

  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  /* a tile's own action (StatTile rightSlot, as the LinkAI Connections tile has): "+" adds one in place,
     whatever is in it already — no gear to manage it, its tab does that (user, 2026-10-21: "завжди + не треба
     налаштувань") — locked while Blocked */
  function tileAction(label, onClick, icon, locked) {
    var add = icon === 'plus';
    var btn = h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': label, onClick: onClick, className: '-my-1 -mr-1' /* the glyph as far from the right edge as from the top: 18 and 18 (user, 2026-12-09: «до права більше ніж до верху») */ }, h(IK.Icon, { name: icon }));
    /* locked, the + stays a + — an icon-only button that turned into a padlock no longer says what it does (user,
       2026-10-21: 'якщо іконка була - вона не мала змінитись на замок'); its tooltip and the upgrade popover say why */
    /* the 24px button in a box the label's 16px tall, centred on it — LinkAI's tile action (workspaces.jsx), so the + stands on the label's line and the tile does not grow (user, 2026-12-09: «іконка чомусь не вирівняна з тайтлом») */
    return h('span', { className: 'flex h-4 items-center' }, add && locked ? h(IK.Locked, { feature: 'workspaces', locked: true, surface: 'modal', tip: 'Available on Pro', marker: 'none' }, btn) : h(IK.Tip, { tip: label }, btn));
  }

  IK.WsOverview = function WsOverview(p) {
    var w = p.ws, owner = !!p.owner;
    var general = h(D.Card, { variant: 'outline', className: 'flex flex-col gap-4 p-6' },
      h('div', { className: 'flex flex-col gap-1' },
        h('div', { className: 'flex min-w-0 items-center gap-1' },
          h(D.Typography, { element: 'h2', textStyle: 'title16', textColor: 'primary', className: 'm-0 min-w-0 break-words' }, w.name),
          owner ? h(IK.Tip, { tip: 'Edit' },
            h(D.IconButton, { variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Edit ' + w.name, onClick: p.onEdit },
              h(IK.Icon, { name: 'rename', size: 14 }))) : null),
        /* what it is used for, as written when it was created (user, 2026-10-19) */
        w.desc ? h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'body', className: 'm-0 break-words' }, w.desc) : null,
        h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'secondary', className: 'm-0 break-words' },
          owner ? 'Created by you' + (w.created ? ' on ' + IK.wsFmtDate(w.created) : '')
                : 'Shared with you by ' + w.owner.name)));

    /* the tiles are DevartUI StatTile sm — the dense row of tiles under a heading (user, 2026-10-19: 'компактніше') */
    /* a tile's action: the Owner adds (+), always; a Member none — the tabs are right above (user, 2026-10-21: 'забери стрілки') */
    function act(tab, addLabel, onAdd) {
      if (!owner) return undefined;
      return tileAction(addLabel, onAdd, 'plus', p.addLocked);
    }
    var tMembers = h(D.StatTile, { size: 'sm', label: 'Members', value: w.members.length, rightSlot: act('members', 'Invite Members', p.onInvite),
      /* no names and no 'Just you' — the count says it, the Members tab lists them; only what waits: invitations
         (user, 2026-10-22: 'нема сенсу в підпису тільки ти', 'перераховувати мемберів теж не треба') */
      description: owner && w.invites.length ? plural(w.invites.length, 'invitation', 'invitations') + ' pending' : undefined });
    var lastFile = w.files.reduce(function (t, f) { return Math.max(t, f.date || 0); }, 0);
    var tFiles = h(D.StatTile, { size: 'sm', label: 'Files', value: w.files.length, rightSlot: act('files', 'Add Files', p.onShareFiles),
      description: lastFile ? 'Last added ' + IK.wsAgo(lastFile).toLowerCase() : undefined });
    function tConns(desc) {
      return h(D.StatTile, { size: 'sm', label: 'Connections', value: w.connections.length, rightSlot: act('connections', 'Add Connection', p.onAdd),
        description: w.connections.length ? desc : undefined });
    }
    /* Metrics and the Connections list are gone from here (user, 2026-10-20: "метрики забери, конекшени забери") —
       their own tabs hold them; three counts stay, in one row (one column on a phone) */
    /* the redesign: the tables the workspace has, between its connections and its files — its own tile,
       with the Owner's + (user, 2026-12-16) */
    var tDatasets = p.datasets == null ? null : h(D.StatTile, { size: 'sm', label: 'Datasets', value: p.datasets,
      rightSlot: act('datasets', 'Add Datasets', p.onAddDatasets),
      description: p.datasets ? undefined : 'The tables of its connections show here' });
    var tiles = h('div', { className: IK.cx('grid gap-4', tDatasets ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3') },
      /* in the tabs' order — Connections · Datasets · Files · Members, the data first, the people last
         (user, 2026-10-19: 'не логічний порядок'); the Connections tile only counts (user, 2026-10-19: 'компактніше') */
      tConns(undefined),
      tDatasets,
      tFiles, tMembers);

    /* the Owner's last section: Delete — what it does, and the destructive outline action (as Connection
       Details' Disconnect) */
    /* the same row as Account's 'Delete my account' (IK.AcctSection row): title, what happens, the
       destructive outline action at the end (user, 2026-10-19: 'щось подібне') */
    /* on a card like every Overview section (user, 2026-10-19: 'чому не на плашці?'), one centred row */
    /* a Member leaves from the same place, the same destructive row (user, 2026-10-19: "покинути на тому ж
       місці що і видалення", "дія деструктивна") */
    function lastRow(title, text, label, onClick) {
      /* DevartUI's card of one act (CardHeader actionsAlign="center", §162), as LinkAI's delete card: the button
         on the middle of the title and the text, and under the text when it no longer fits beside (user,
         2026-10-22: 'кнопка мала опускатись під' — the rule this row had built by hand, now the library's,
         2026-11-04). The title is CardTitle's 16, as General's above it. */
      return h(D.Card, { variant: 'outline', className: 'p-6' },
        h(D.CardHeader, {
          actionsAlign: 'center',
          actions: h(D.Button, { variant: 'destructiveOutline', size: 'sm', type: 'button', onClick: onClick }, label)
        },
          h(D.CardTitle, { element: 'h3' }, title),
          h(D.CardDescription, null, text)));
    }
    var danger = owner
      ? (p.onDelete ? lastRow('Delete workspace', IK.wsDeleteText(1), 'Delete Workspace', p.onDelete) : null)
      : (p.onLeave ? lastRow('Leave workspace', IK.wsLeaveText([w]), 'Leave Workspace', p.onLeave) : null);
    return h('div', { className: 'flex flex-col gap-4' }, general, tiles, danger);
  };
})();
