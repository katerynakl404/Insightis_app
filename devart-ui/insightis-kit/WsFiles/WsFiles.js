/* WsFiles — files shared in a workspace, as the Files page lists them — no search, as Files has none (user, 2026-10-23:
   "з файлів пошук забери"),
   FilterChips All · Artifacts · Uploaded, DevartUI ListSelectionBar (the count · Select all; once a file
   is ticked "N selected" + the bulk actions), IK.DsFilesTable, 20 at a time + Load more, "No matches
   found" (user, 2026-10-19: "бракує балкових екшенів та пошуку").

     owner   a workspace page's Files tab, as Files (user, 2026-10-22: "⋮ і клітинки як на власних сторінках"):
             ⋮ Add to Chat · Share via Workspace · Download · Remove from Workspace · Delete; bulk Share via
             Workspace · Download · Remove from Workspace · Delete; shareLocked → Share via Workspace locked (Free)
     member  a workspace a person was invited to, and the Shared tab of Files: ⋮ View · Add to Chat ·
             Download, bulk Download only (no bulk Add to Chat, as Files and the owner); caption: true → a Workspaces column (which
             workspaces it comes from — rows keep one height; user, 2026-10-19). A file with locked (unavailable on the plan) or muted (a Blocked
             workspace) can't be ticked and has no ⋮; with none usable there is no bar, no checkbox column and
             no Actions column (user, 2026-11-23).
     Both: the open file's row marked (previewId), and on a phone the bar sorts by date (Newest / Oldest), as Files.

   h(IK.WsFiles, { files: [{ id, name, type, origin, size, date, time, by, wsName, locked, muted }],
     owner: bool, caption: bool, ownerCol: bool, previewId, shareLocked, onAction(action, ids) })   ownerCol — who shared each
     action: view | add-to-chat | share | download | stop-sharing | delete */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;
  var PAGE = 20;

  IK.WsFiles = function WsFiles(p) {
    var owner = !!p.owner, all = p.files || [];
    var fs = R.useState('all'), filter = fs[0], setFilter = fs[1];
    var ss = R.useState([]), sel = ss[0], setSel = ss[1];
    var ps = R.useState(PAGE), shown = ps[0], setShown = ps[1];
    var sd = R.useState('desc'), sortDir = sd[0], setSortDir = sd[1];
    var phone = D.useMaxWidth(768);
    R.useEffect(function () { setShown(PAGE); setSel([]); }, [filter]);

    var vis = all.filter(function (f) {
      return filter === 'all' || f.origin === filter;
    }).sort(function (a, b) { var d = (a.time || 0) - (b.time || 0); return sortDir === 'asc' ? d : -d; });
    var pickable = vis.filter(function (f) { return !f.locked && !f.muted; });
    var picked = sel.filter(function (id) { return pickable.some(function (f) { return f.id === id; }); });
    var allSel = pickable.length > 0 && picked.length === pickable.length;
    var page = vis.slice(0, shown).map(function (f) { return Object.assign({}, f, { selected: picked.indexOf(f.id) >= 0 }); });
    function run(a) { var ids = picked; setSel([]); p.onAction(a, ids); }
    function bulkBtn(key, label, icon, variant) {
      return h(D.Button, { key: key, variant: variant || 'tertiary', size: 'sm', type: 'button', leftSlot: h(IK.Icon, { name: icon }), onClick: function () { run(key); } }, label);
    }

    /* no bulk Add to Chat — a chat takes one file, and neither Files nor the owner has one (user, 2026-11-27) */
    var bulk = owner
      ? [h(IK.Locked, { key: 'share', feature: 'workspaces', locked: !!p.shareLocked, surface: 'modal', tip: 'Available on Pro' }, bulkBtn('share', 'Share via Workspace', 'ws-share')),
         bulkBtn('download', 'Download', 'download'), bulkBtn('stop-sharing', 'Remove from Workspace', 'ws-remove', 'destructiveTertiary'),
         bulkBtn('delete', 'Delete', 'delete', 'destructiveTertiary')]
      : [bulkBtn('download', 'Download', 'download')];
    var bar = !vis.length || !pickable.length ? null : h(D.ListSelectionBar, { selectAllLabel: 'Select all', deselectAllLabel: 'Deselect all',  /* link-style: Sentence case (user, 2026-12-07) */
     
      title: vis.length + (vis.length === 1 ? ' file' : ' files'),
      selectedText: picked.length + ' selected', selectedCount: picked.length, allSelected: allSel,
      exitSelectionLabel: 'Exit selection',
      onSelectAll: function () { setSel(pickable.map(function (f) { return f.id; })); },
      onClearSelection: function () { setSel([]); },
      rightSlot: picked.length ? h(IK.Fragment, null, bulk)
        /* a phone has no Modified header to sort by: the bar sorts, as on Files */
        : phone ? h(IK.Tip, { tip: 'Sort by date' },
            h('button', { type: 'button', 'aria-label': 'Sort by date', className: IK.cx('inline-flex items-center gap-1 rounded text-xs text-ink-secondary', D.focusRing),
              onClick: function () { setSortDir(sortDir === 'asc' ? 'desc' : 'asc'); } }, sortDir === 'asc' ? 'Oldest' : 'Newest',
              h(IK.Icon, { name: 'chevron-down', size: 12, style: sortDir === 'asc' ? { transform: 'rotate(180deg)' } : undefined })))
        : undefined
    });
    var left = vis.length - page.length;
    return h('div', { className: 'flex flex-col gap-3' },
      h('div', { className: 'flex flex-col gap-2' },
        h(D.FilterChips, {
          value: filter, onValueChange: function (v) { if (v) setFilter(v); },
          items: [{ value: 'all', label: 'All' }, { value: 'artifact', label: 'Artifacts' }, { value: 'uploaded', label: 'Uploaded' }]
        }),
        bar,
        vis.length ? h(IK.DsFilesTable, {
          files: page,
          /* none usable (a Blocked workspace, or the person's plan): no checkbox and no Actions column — the whole
             list decides, not the page shown */
          selectable: pickable.length > 0, actions: pickable.length > 0, editing: picked.length > 0,
          allState: allSel ? true : picked.length ? 'indeterminate' : false,
          onToggle: function (id) { setSel(picked.indexOf(id) >= 0 ? picked.filter(function (x) { return x !== id; }) : picked.concat([id])); },
          onToggleAll: function () { setSel(allSel ? [] : pickable.map(function (f) { return f.id; })); },
          sortDir: sortDir, onSort: function () { setSortDir(sortDir === 'asc' ? 'desc' : 'asc'); },
          menuItems: owner ? ['add-to-chat', 'share', 'download', 'stop-sharing', 'delete'] : ['view', 'add-to-chat', 'download'],
          menuLock: owner && p.shareLocked ? { share: { feature: 'workspaces', locked: true } } : undefined,
          previewId: p.previewId,
          wsCol: !!p.caption, ownerCol: !!p.ownerCol, tag: p.tag, ownerMark: p.ownerMark,
          onAction: function (a, id) { p.onAction(a, [id]); },
          /* a row opens the file's preview, as on Files (user, 2026-10-19: "файл натискається але нічого не відбувається") */
          onOpen: p.onOpen
        }) : h(D.StatusView, { size: 'lg', surface: 'embedded', withIconHalo: false, role: 'status', icon: h(D.EmptyStateIllustration), title: 'No matches found',
          description: 'No files match this filter — switch back to All to see every file' }),
        h(IK.LoadMore, { left: left, onClick: function () { setShown(shown + PAGE); } })));
  };
})();
