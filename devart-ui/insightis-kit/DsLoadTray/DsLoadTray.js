/* DsLoadTray — what is loading, in the corner: DevartUI's ActivityTray, docked bottom-right by DevartUI itself
   (`placement`, §228), one row per load, as the Files page shows its uploads (user, 2026-12-06: "мав бути як в файлах при
   завантаженні"; "компонент який кріпиться в правий нижній кут та показує завантаження і їх прогрес"). The same header
   ("2 loading" → "2 loads complete" / "1 of 2 loads failed"), the same spinner / tick / alert glyphs, Retry on a failure,
   the tick when done. A dataset's load and a metric's load both go in (user, 2026-12-14: «коли в нас метрика
   завантажується, або коли датасет завантажується … воно має туди додаватися»); it opens collapsed — the page passes
   open false first — and unfolds on the header.

   The time of a dataset's or a metric's load is not known, so its row shows no percentage: DevartUI's indeterminate bar
   (ActivityTrayItem hasProgress with no progress, §226) and, on the right of the title where a percentage would stand,
   what is happening now in words that change (IK.LoadWords — the kit's one status line; the kind's own IK.LOAD_STEPS, or
   the row's steps) (user, 2026-12-14: «не може бути незрозуміло, скільки часу … лоадінг з змінними словами»). A row with
   pct (a file's upload) keeps its bar and percentage. progress 'words': the words alone, no bar.

   It holds no timer for the progress: the page moves it (IK.LoadsTray — the app's one tray and its list — does). Once
   every load is done and none failed, it calls onDismiss after autoHide ms (4000) — the loaded toast and the list already
   said so.

     h(IK.DsLoadTray, {
       items: [{ id, title: 'deals', kind: 'dataset' | 'metric' | 'file', icon, pct, steps: [3 × '…'], state: 'loading' | 'done' | 'failed', error }],
       progress: 'bar' | 'words',        // bar (default): a file's % bar, the indeterminate bar for the rest; words: no bar
       noun: ['load', 'loads'],          // the header's word — default load / loads
       verb: 'loading',                  // "2 loading"
       progressLabel: function (it) {},  // the bar's accessible name — default 'Loading <title>'
       open, onOpenChange, onDismiss, onRetry: function (it) {},
       placement: 'bottom-end',          // DevartUI ActivityTray's: a corner (default bottom-right) or 'inline' — in the flow
       strategy: 'fixed',                //   (the states page); strategy 'absolute' — the corner of a positioned parent
       autoDismiss: false,               // true: a row that is done leaves by itself, the tray with the last one (IK.LoadsTray)
       label: 'Loads'                    // the region's name
     })                                                                                                        */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* verbatim from the Files page's tray (the original's UPL_CHECK / UPL_ALERT); dlt-metric — a metric's glyph */
  IK.defineIcons({
    'dlt-check': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'dlt-alert': '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    'dlt-file': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
    'dlt-table': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>',
    'dlt-metric': '<path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z"/><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/>'
  });

  function kindOf(u) { return u.kind === 'metric' ? 'metric' : u.kind === 'file' ? 'file' : 'dataset'; }

  IK.DsLoadTray = function DsLoadTray(p) {
    var items = p.items || [];
    /* every load done, none failed: nothing left to watch — the tray goes by itself after a moment (user, 2026-12-07:
       «якщо ж закрилось то нашо тут»); a failure stays until it is retried or dismissed */
    var allDone = items.length > 0 && items.every(function (u) { return u.state === 'done'; });
    R.useEffect(function () {
      if (p.autoDismiss || !allDone || !p.onDismiss) return;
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
    return h(D.ActivityTray, {
      headerTitle: title,
      headerIcon: status === 'loading'
        ? h(D.Spinner, { size: 'xs', color: 'inherit', 'aria-hidden': true })   /* DevartUI Spinner, not a spun glyph */
        : status === 'failed' ? h(D.StatusMark, { variant: 'error' }) : h(IK.Icon, { name: 'dlt-check' }),
      open: p.open, onOpenChange: p.onOpenChange,
      placement: p.placement || 'bottom-end', strategy: p.strategy,
      /* autoDismiss — as LinkAI's tray: a row that is done leaves by itself (DevartUI's own exit), and with the last one the
         tray goes (user, 2026-12-14: «одразу після того, як воно завантажилося … як у LinkAI») */
      autoDismiss: !!p.autoDismiss, autoDismissDelay: p.autoDismiss ? 900 : undefined,
      onDismiss: p.onDismiss, dismissLabel: 'Dismiss ' + noun[1],
      toggleLabel: p.open ? 'Hide the ' + noun[1] : 'Show the ' + noun[1],
      'aria-label': p.label || 'Loads', role: 'region'
    }, items.map(function (u) {
      /* the bar runs the row's full length — a file's own percentage, DevartUI's indeterminate bar for the rest; where the
         percentage stood, on the right of the title, what it is doing now in words going round — for every row, a file too
         (user, 2026-12-14: «є прогрес бар він лишається а там де самі відсотки на файлі на сеті і метриках мав змінюватись
         текст»; «прогрес мав бути в усю довжину»); progress 'words': no bar */
      var up = u.state === 'loading', bad = u.state === 'failed', bar = up && p.progress !== 'words';
      var known = bar && typeof u.pct === 'number';
      /* a file: its name, its percentage on the right and its bar filling to it; a dataset or a metric: its name and DevartUI's
         indeterminate bar, no words beside it (user, 2026-12-15: «для метрики і сорса без відсотків і без тексту … для файлів
         відсотки лиши»). progress 'words' (the states page's switch) still puts the words in, no bar */
      var words = up && typeof u.pct === 'number' ? h('span', { className: 'shrink-0 text-xs tabular-nums text-ink-secondary' }, Math.round(u.pct) + '%')
        : up && p.progress === 'words' ? h(IK.LoadWords, { words: u.steps || IK.LOAD_STEPS[kindOf(u)], align: 'end' }) : null;
      return h(D.ActivityTrayItem, {
        /* the words go in the title's own line, on its right — not in DevartUI's rightSlot, which stands beside the bar and
           cuts it short */
        key: u.id || u.title,
        title: words ? h('span', { className: 'flex w-full min-w-0 items-center justify-between gap-3' }, h('span', { className: 'min-w-0 truncate' }, u.title), words) : u.title,
        icon: u.icon || h(IK.Icon, { name: kindOf(u) === 'metric' ? 'dlt-metric' : kindOf(u) === 'file' ? 'dlt-file' : 'dlt-table' }),
        dismissible: !!p.autoDismiss && u.state === 'done',
        /* no pct: DevartUI's indeterminate bar (hasProgress, no progress — дизайн DevartUI §226) */
        hasProgress: bar, progress: known ? u.pct : undefined,
        progressLabel: p.progressLabel ? p.progressLabel(u) : 'Loading ' + u.title,
        errorText: bad ? u.error : undefined,
        rightSlot: bad && p.onRetry ? h(D.LinkButton, { asChild: true },
          h('button', { type: 'button', onClick: function (e) { e.stopPropagation(); p.onRetry(u); } }, 'Retry')) : undefined,
        trailingIcon: up ? undefined : bad
          ? h(IK.Icon, { name: 'dlt-alert', label: 'Failed', className: 'text-fb-red-text' })
          : h(IK.Icon, { name: 'dlt-check', label: 'Done', className: 'text-fb-green' })
      });
    }));
  };
})();
