/* DsLastCheck — the "Last check" status of a saved connection (Connections table, mobile card,
   detail panel). Port of dsSyncHtml() in pages/approved/data-sources_connections-landing.html;
   locked design: page-changes/data-sources_connections-landing.md → "Last check + Test
   connection". A listed connection IS connected, so there is no connected / synced badge: the
   relative time is the anchor, and a glyph carries the outcome of the last check.

     healthy  DevartUI Badge (secondary, sm, pill) — success circle-tick + "2 hours ago";
              tooltip = the exact time ("Oct 8, 2:14 PM")
     failed   the same Badge in error, and the whole pill is a BUTTON: circle-✕ + time; tooltip
              "Check failed: <reason> · <exact time>"; a click opens the error toast (onDetails)
     testing  the same pill with a spinner, "Testing…" — same height, so the row cannot jump
     warning  the pill in warning, the triangle — something queued, not broken (a dataset's full reload)

   noun: 'load' — the same pill for a dataset's / a metric's Last load (user, 2026-12-08: «чому ласт чек це бейдж а тут
   текст??», «чому досі не беджи??»): "Load failed: …" in the tooltip; error / note carry the why

   h(IK.DsLastCheck, {
     lastSync: 1696760000000,          // ms timestamp of the last check
     status: 'active' | 'error',
     error: 'API key expired or revoked (HTTP 401)',
     busy: false,                      // a check is running
     onDetails: function () {},        // failed pill click → the page's error toast
     onTest: function () {}            // the re-test icon beside the pill (omit → none: Free, shared)
   })

   The re-test icon is a DevartUI IconButton, tertiary 2xs (24px, the kebab's step), on every own
   row, card and the panel — the locked design: always one click away, never a separate button.
   While a check runs it is invisible but keeps its place, so the pill turning into Testing…
   moves nothing.

   Helpers (shared with the page and the panel):
     IK.dsRelTime(ts)  → 'just now' · '32 min ago' · '2 hours ago' · '1 day ago' · 'Oct 2'
     IK.dsAbsTime(ts)  → 'Oct 8, 2:14 PM'
     IK.dsFailReason(c)→ '<error> · <abs time>'                                                      */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;

  /* The same two paths the toast uses (kit-kit.js TOAST_ICONS) — the pill and the toast it opens
     read as one status. */
  IK.defineIcons({
    'ds-ok': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    'ds-err': '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>'
  });

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  IK.dsRelTime = function (ts) {
    var s = Math.max(0, Math.floor((Date.now() - ts) / 1000));
    if (s < 60) return 'just now';
    var m = Math.floor(s / 60);
    if (m < 60) return m + ' min ago';
    var hr = Math.floor(m / 60);
    if (hr < 24) return hr + (hr === 1 ? ' hour ago' : ' hours ago');
    var d = Math.floor(hr / 24);
    if (d < 7) return d + (d === 1 ? ' day ago' : ' days ago');
    var dt = new Date(ts);
    return MONTHS[dt.getMonth()] + ' ' + dt.getDate();
  };
  IK.dsAbsTime = function (ts) {
    var dt = new Date(ts), hh = dt.getHours(), mm = dt.getMinutes();
    var ap = hh >= 12 ? 'PM' : 'AM', h12 = hh % 12 || 12;
    return MONTHS[dt.getMonth()] + ' ' + dt.getDate() + ', ' + h12 + ':' + (mm < 10 ? '0' + mm : mm) + ' ' + ap;
  };
  IK.dsFailReason = function (c) { return (c.error || 'Unknown error') + ' · ' + IK.dsAbsTime(c.lastSync); };

  IK.DsLastCheck = function DsLastCheck(p) {
    var time = IK.dsRelTime(p.lastSync);
    var pill;
    if (p.busy) {
      pill = h(D.Badge, { variant: 'secondary', size: 'sm', rounded: 'full', leftSlot: h(D.Spinner, { size: 'xs', color: 'accent', label: 'Testing' }) }, 'Testing…');
    } else if (p.status === 'warning') {
      pill = h(IK.Tip, { tip: (p.note || 'Queued') + ' · ' + IK.dsAbsTime(p.lastSync) },
        h(D.Badge, { variant: 'attention' /* DevartUI Badge's amber (it has no 'warning': that drew a grey outline) */, size: 'sm', rounded: 'full', leftSlot: h(IK.Icon, { name: 'warning', size: 12 }) }, time));
    } else if (p.status === 'error') {
      var errBadge = h(D.Badge, { variant: 'error', size: 'sm', rounded: 'full', leftSlot: h(IK.Icon, { name: 'ds-err', size: 12 }) }, time);
      /* a button only when it opens something (p.onDetails); else the badge with its tooltip — no button that does nothing */
      pill = h(IK.Tip, { tip: (p.noun === 'load' ? 'Load failed: ' : 'Check failed: ') + IK.dsFailReason(p) }, !p.onDetails ? errBadge :
        h('button', {
          type: 'button', className: IK.cx('ik-dslc-btn', D.focusRing),
          'aria-label': (p.noun === 'load' ? 'Last load failed ' : 'Last check failed ') + time + (p.onDetails ? ' — view details' : ''),
          onClick: function (e) { e.stopPropagation(); p.onDetails(); }
        }, errBadge));
    } else {
      pill = h(IK.Tip, { tip: IK.dsAbsTime(p.lastSync) },
        h(D.Badge, { variant: 'secondary', size: 'sm', rounded: 'full', leftSlot: h(IK.Icon, { name: 'ds-ok', size: 12 }) }, time));
    }
    var test = p.onTest ? h(IK.Tip, { tip: 'Test connection' },
      h(D.IconButton, {
        variant: 'tertiary', size: '2xs', type: 'button', 'aria-label': 'Test connection',
        disabled: !!p.busy, className: p.busy ? 'invisible' : undefined,
        onClick: function (e) { e.stopPropagation(); p.onTest(); }
      }, h(IK.Icon, { name: 'test-conn' }))) : null;
    return h('div', { className: IK.cx('ik-dslc', p.className) }, pill, test);
  };
  /* DsLoadPill — a dataset's (or a metric's) Last load, ONE pill for every state, wherever it shows (user, 2026-12-08:
     «ну то зроби перевикористовувані компоненти в кіті раз пропускаєш» — after plain words slipped in beside the pills
     in My metrics, Datasets and the dataset form). The Last check pill's recipe (DevartUI Badge sm, rounded full, its
     glyph in front, why in its tooltip):
       h(IK.DsLoadPill, { at, state, pct, text, tip, error, note })
       at      a time stamp → IK.DsLastCheck noun load (state 'failed' red, 'stale' amber, else the tick)
       state   'loading' (spinner, pct % or Loading…) · 'queued' (Not loaded yet) · 'missing' (No dataset, amber — not «Not loaded», too close to «Not loaded yet»)
               · 'failed' (Last load failed, red) · 'removed' (its connection was removed: ⓘ, the time in words)
       text    the words when there is no time (Never), quiet */
  IK.DsLoadPill = function DsLoadPill(p) {
    var st = p.state;
    if (p.at && st !== 'removed' && st !== 'loading' && st !== 'queued' && st !== 'missing')
      return h(IK.DsLastCheck, { noun: 'load', lastSync: p.at, status: st === 'failed' ? 'error' : st === 'stale' ? 'warning' : 'active',
        error: p.error || 'Last load failed', note: p.note || 'A full reload is queued' });
    function pill(variant, lead, word, tip, cls) {
      return h(D.Badge, { variant: variant, size: 'sm', rounded: 'full', leftSlot: lead, tooltip: tip, className: cls }, word);
    }
    if (st === 'loading') return pill('secondary', h(D.Spinner, { size: 'xs', color: 'accent', label: 'Loading' }),
      p.pct != null ? Math.round(p.pct) + '%' : 'Loading…', p.tip || 'Values appear when its first load finishes', 'tabular-nums');
    if (st === 'queued') return pill('secondary', undefined, 'Not loaded yet', p.tip || 'The first load starts on the next scheduled run');
    if (st === 'missing') return pill('attention', h(IK.Icon, { name: 'warning', size: 12 }), 'No dataset', p.tip || 'A table it reads has no dataset yet');
    /* failed with no stamp but a time in words (Nov 22): that time, red — a failed load always says when */
    if (st === 'failed') return pill('error', h(IK.Icon, { name: 'ds-err', size: 12 }), p.text && p.text !== 'Never' ? p.text : 'Last load failed', p.tip || p.error);
    if (st === 'removed') return pill('secondary', h(IK.Icon, { name: 'info', size: 12 }), p.at ? IK.dsRelTime(p.at) : p.text || 'Never', p.tip);
    /* a time in words with no stamp (a date like "Nov 22") is still a load that went fine: the same tick as the timed pill */
    return pill('secondary', p.text && p.text !== 'Never' ? h(IK.Icon, { name: 'ds-ok', size: 12 }) : undefined, p.text || 'Never', p.tip);
  };
})();
