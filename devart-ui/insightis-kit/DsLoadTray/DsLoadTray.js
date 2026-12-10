/* DsLoadTray — what is loading, in the corner: DevartUI's ActivityTray docked bottom-right, one row per
   load with its progress, as the Files page shows its uploads (user, 2026-12-06: "мав бути як в файлах
   при завантаженні"; "компонент який кріпиться в правий нижній кут та показує завантаження і їх
   прогрес"). The same header ("2 loading" → "2 loads complete" / "1 of 2 loads failed"), the same
   spinner / tick / alert glyphs, the percentage while it runs, Retry on a failure, the tick when done.

   It holds no timer for the progress: the page moves it (as the Files page does its uploads). Once every load is done
   and none failed, it calls onDismiss after autoHide ms (4000) — the loaded toast and the list already said so.

     h(IK.DsLoadTray, {
       items: [{ id, title: 'deals', icon, pct: 46, state: 'loading' | 'done' | 'failed', error }],
       noun: ['load', 'loads'],          // the header's word — default load / loads
       verb: 'loading',                  // "2 loading"
       progressLabel: function (it) {},  // the bar's accessible name — default 'Loading <title>'
       open, onOpenChange, onDismiss, onRetry: function (it) {},
       label: 'Dataset loads'            // the region's name
     })

   The Files page still draws its own tray inline (pages/approved/data-sources_files-landing.html); it is
   the same shape and can move onto this one.                                                         */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* verbatim from the Files page's tray (the original's UPL_SPIN / UPL_CHECK / UPL_ALERT) */
  IK.defineIcons({
    'dlt-spin': '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    'dlt-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'dlt-alert': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'dlt-table': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>'
  });

  IK.DsLoadTray = function DsLoadTray(p) {
    var items = p.items || [];
    /* every load done, none failed: nothing left to watch — the tray goes by itself after a moment (user, 2026-12-07:
       «якщо ж закрилось то нашо тут»); a failure stays until it is retried or dismissed */
    var allDone = items.length > 0 && items.every(function (u) { return u.state === 'done'; });
    R.useEffect(function () {
      if (!allDone || !p.onDismiss) return;
      var t = setTimeout(p.onDismiss, p.autoHide || 4000);
      return function () { clearTimeout(t); };
    }, [allDone, items.length]);
    if (!items.length) return null;
    var noun = p.noun || ['load', 'loads'];
    var running = items.filter(function (u) { return u.state === 'loading'; }).length;
    var failed = items.filter(function (u) { return u.state === 'failed'; }).length;
    var status = running ? 'loading' : failed ? 'failed' : 'complete';
    var title = running ? running + ' ' + (p.verb || 'loading')
      : failed ? failed + ' of ' + items.length + ' ' + (items.length === 1 ? noun[0] : noun[1]) + ' failed'
      : items.length + ' ' + (items.length === 1 ? noun[0] : noun[1]) + ' complete';
    /* docked bottom-right, as the Files page docks its uploads (.pg-upl-dock): DsLoadTray.css */
    return h('div', { className: 'ik-dlt-dock' }, h(D.ActivityTray, {
      headerTitle: title,
      headerIcon: status === 'loading'
        ? h(D.Spinner, { size: 'xs', color: 'inherit', 'aria-hidden': true })   /* DevartUI Spinner, not a spun glyph */
        : status === 'failed' ? h(D.StatusMark, { variant: 'error' }) : h(IK.Icon, { name: 'dlt-check' }),
      open: p.open, onOpenChange: p.onOpenChange,
      onDismiss: p.onDismiss, dismissLabel: 'Dismiss ' + noun[1],
      toggleLabel: p.open ? 'Hide the ' + noun[1] : 'Show the ' + noun[1],
      'aria-label': p.label || 'Loads', role: 'region'
    }, items.map(function (u) {
      var up = u.state === 'loading', bad = u.state === 'failed';
      return h(D.ActivityTrayItem, {
        key: u.id || u.title, title: u.title, icon: u.icon || h(IK.Icon, { name: 'dlt-table' }),
        hasProgress: up, progress: up ? u.pct : undefined,
        progressLabel: p.progressLabel ? p.progressLabel(u) : 'Loading ' + u.title,
        errorText: bad ? u.error : undefined,
        rightSlot: up ? Math.round(u.pct) + '%' : bad && p.onRetry ? h(D.LinkButton, { asChild: true },
          h('button', { type: 'button', onClick: function (e) { e.stopPropagation(); p.onRetry(u); } }, 'Retry')) : undefined,
        trailingIcon: up ? undefined : bad
          ? h(IK.Icon, { name: 'dlt-alert', label: 'Failed', className: 'text-fb-red-text' })
          : h(IK.Icon, { name: 'dlt-check', label: 'Done', className: 'text-fb-green' })
      });
    })));
  };
})();
