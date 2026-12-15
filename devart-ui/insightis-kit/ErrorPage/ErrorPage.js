/* ErrorPage — the product's stub pages: what Insightis shows when the screen that was asked for
   cannot be drawn. Read off insightis-frontend (frontend/apps/web/src/shared/containers/
   RootErrorPage/ + NotFoundPage/, copy from public/locales/en/common.json `error_page.*`), not
   invented here. The product has TWO, because the two answer different questions.

   IK.ErrorPage — the ROOT stub: the app itself did not come up. It is the whole window (Sentry's
     boundary and the router's both fall back to it), a card on the page surface: the halo
     illustration of the kind, the title, the message, one or two buttons. Five kinds, exactly as
     RootErrorPage/error-configs.ts declares them:

       kind        glyph           accent  code  buttons (the primary is drawn LAST)
       not_found   search-x        info    —     Go Home
       auth        shield-alert    error   —     Go Home · Sign In Again
       server      server-crash    error   quote Go Home · Try Again
       network     wifi-off        info    —     Try Again
       unknown     triangle-alert  error   quote Go Home · Try Again

     THE GLYPH CARRIES THE MEANING, and the code never does (locked 2026-12-14, after a numeral
     version was tried and dropped the same day): «не треба цифру ставити в основу, не всі знають
     цифри». So every kind has its illustration, whatever the server sent.

     IT IS DRAWN AS THE HALO, 104px — IK.AuthIllustration, the artwork the auth flow already
     uses, with three glyphs added to its set for these kinds (2026-12-14, after looking at how
     Metabase, Hex and ThoughtSpot draw theirs: none of them puts a small icon in a chip). The
     product's own 56px tinted chip is the one piece of it not reproduced. The illustration's
     component is called AuthIllustration only because auth needed it first; the halo is the
     product's one illustration language, and when this moves to дизайн DevartUI the two should
     land as a single general Illustration.

     THE ACCENT IS NOT THE PRODUCT'S "attention": the halo has three — error, info, success — so
     info (brand) carries what is not broken and the person can simply walk away from (a missing
     page, a dropped connection), and error (red) what failed or was refused.

     THE CODE IS SPENT, NOT DISPLAYED (locked 2026-12-15, after "Access denied (403)" was tried
     and dropped: «для чого код зазначати в дужках до тайтлу. Я щось не бачила ніколи в дужках
     саме його»). Two earlier forms failed for the same underlying reason — a bare 403 in 12px
     («оце маленька взагалі не зрозуміло, як виглядає») and a parenthetical after the title both
     put the number somewhere without giving it a job. So it travels inside the sentence that
     sends someone to support, which is the only place it does any work — "If it keeps happening,
     quote error 500 to support", the way Elastic EUI writes it too. On a 404 or a 403 nothing the
     person does next involves the number, so it is not shown at all.

     One glyph is not the product's: `auth` takes shield-alert where the product draws the sign-in
     arrow. The glyph says what happened — you are blocked — and the arrow is already on the button
     that says what to do about it.

     classify-error.ts picks the kind: 404 → not_found, 401/403 → auth, ≥500 → server, a fetch
     that never left the browser → network, anything else → unknown. `statusCode` is the code the
     server actually sent, and there is none when the request never got that far — then the title
     simply carries no code, rather than reading "0".

   IK.NotFoundPage — the IN-APP 404: the app is up, the address is not. It replaces the main
     column INSIDE IK.AppShell, so the sidebar stays and the shell's light shows through — give
     that AppShell `glow: true`, which paints what the product paints with `bg-chat-glow`.
     The 404 is D.Typography `textStyle="display"`, the rung дизайн DevartUI added for this very
     thing ("standalone numerals that are the page (the 404 code)"), with the brand gradient
     clipped to its glyphs.

     THE BIG NUMERAL LIVES HERE AND NOWHERE ELSE (locked 2026-12-14). IK.ErrorPage above leads
     with a glyph even for 404, because it is the whole window and has to say what happened in
     words first. This screen keeps the numeral: the app is alive around it, the sidebar is
     beside it, and the 404 is a brand moment rather than the only thing on the page. The two
     are deliberately not the same screen — see pages/concept/error-pages.rules.md, rule 3.

   h(IK.ErrorPage, {
     kind: 'server',                  // not_found | auth | server | network | unknown (default)
     statusCode: 500,                 // the code over the title; omit or null → no code line
     title, description,              // override the product's copy; omit for the kind's own
     onTryAgain, onGoHome, onSignIn   // the buttons; a kind only renders the ones it lists
   })

   h(IK.NotFoundPage, { onGoBack, onNewChat })

   Two readings differ from the product on purpose, both of them DevartUI's own (README rule 1b):
   the title is `title20` (the ladder's 600) where the product adds bold over `lead` (700), and
   the 404 is the `display` rung (clamp 5.5–8.25rem at 8vw, 500) where the product hard-codes the
   same clamp at 16vw and 600. The DS rung wins: it is the one these stubs are meant to land on.

   ONE DEFECT FOUND IN дизайн DevartUI ALONG THE WAY (2026-12-14, measured in the browser):
   `textStyle="display"` does not survive Typography. `text-display` is a custom utility, so
   tailwind-merge reads it as a colour rather than a size, and Typography's own textColor — which
   it applies even when the caller asks for none — drops it; the element falls back to the default
   variant's `text-sm` and the 404 renders at 14px. ErrorPage.css restates the rung's two tokens
   until that is fixed, and the call still asks for the rung, so the fix needs no change here.
   This is very likely why the product hard-codes `text-[clamp(...)]` instead of using the rung.
*/
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;

  /* Only the BUTTON icons live here — lucide 0.562, verbatim (README rule 7). The glyph of the
     error itself is artwork, not an icon, so it lives with the halo in IK.AuthIllustration. */
  IK.defineIcons({
    'errp-log-in': '<path d="m10 17 5-5-5-5"/><path d="M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>',
    'errp-refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'errp-home': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    'errp-arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'errp-circle-plus': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>'
  });

  /* Every message is TWO SENTENCES, and they are the same two every time: first the likely
     cause the person can check themselves, then the fallback for when that was not it. The shape
     is Elastic EUI's (docs/patterns/error-messages/examples) and the National Archives' error
     pattern — "error details" then "suggested next steps" — and it is why a one-line message like
     "This page could not be loaded." looked stunted next to the others (user, 2026-12-15: «в тебе
     description якісь дивні… зазвичай вони трошечки довші, там хоча б в 2 рядка»).

     Each one is measured to break into exactly two lines in the 384px column at 14px DM Sans,
     with no orphan word on the second line. Changing a word means measuring again.

     {code} is replaced with the status code; descriptionNoCode is the same sentence for a failure
     that never got a code back. The number travels INSIDE the sentence that sends someone to
     support, which is the only place it does any work — EUI writes it the same way. */
  var COPY = {
    not_found: {
      title: 'Page not found',
      description: 'If you typed the address, check it is correct. If you followed a link, it may be out of date by now.'
    },
    auth: {
      title: 'Access denied',
      description: 'You do not have permission to view this page. Ask an administrator for access, or sign in with another account.'
    },
    server: {
      title: 'Server error',
      description: 'The request reached Insightis but could not be completed. If it keeps happening, quote error {code} to support.',
      descriptionNoCode: 'The request reached Insightis but could not be completed. If it keeps happening, contact support.'
    },
    network: {
      title: 'No connection',
      description: 'Your device is not connected, or Insightis cannot be reached. Check the connection and try again.'
    },
    unknown: {
      title: 'Something went wrong',
      description: 'The page could not be loaded, and we are not sure why. If it keeps happening, quote error {code} to support.',
      descriptionNoCode: 'The page could not be loaded, and we are not sure why. Try again — if it keeps happening, contact support.'
    }
  };

  var KINDS = {
    /* tone is the halo's accent: info (brand) where nothing is broken and the person can simply
       go on, error (red) where something failed or was refused */
    not_found: { glyph: 'search-x', tone: 'info', actions: ['go_home'], primary: 'go_home' },
    /* the shield, not the product's sign-in arrow: the glyph says what HAPPENED (you are blocked),
       and the arrow is already on the button that says what to DO about it */
    auth: { glyph: 'shield-alert', tone: 'error', actions: ['sign_in_again', 'go_home'], primary: 'sign_in_again' },
    server: { glyph: 'server-crash', tone: 'error', actions: ['try_again', 'go_home'], primary: 'try_again' },
    network: { glyph: 'wifi-off', tone: 'info', actions: ['try_again'], primary: 'try_again' },
    unknown: { glyph: 'triangle-alert', tone: 'error', actions: ['try_again', 'go_home'], primary: 'try_again' }
  };

  /* Buttons are Title Case, headings and messages Sentence case — README rule 6. The product's
     own strings are Sentence case throughout ("Go to home", "Try again"); they are recased here,
     and "Go to home" loses its stray "to". */
  var ACTIONS = {
    try_again: { icon: 'errp-refresh-cw', label: 'Try Again', prop: 'onTryAgain' },
    go_home: { icon: 'errp-home', label: 'Go Home', prop: 'onGoHome' },
    sign_in_again: { icon: 'errp-log-in', label: 'Sign In Again', prop: 'onSignIn' }
  };

  IK.ErrorPage = function ErrorPage(p) {
    var key = KINDS[p.kind] ? p.kind : 'unknown';
    var cfg = KINDS[key], copy = COPY[key];
    var code = p.statusCode == null ? null : String(p.statusCode);
    /* the product draws the primary LAST, whatever order the config lists */
    var order = cfg.actions.filter(function (a) { return a !== cfg.primary; }).concat([cfg.primary]);

    return h('div', {
      className: IK.cx('flex size-full min-h-0 flex-col items-center justify-center overflow-hidden bg-surface-page px-4', p.className)
    },
      /* No card. The two full-window stubs are composed the same way — illustration, title,
         message, buttons, centred on the page surface — because they are one screen in two
         places, and a box around one of them made them read as two unrelated designs (user,
         2026-12-15: «чому якісь помилки на білих таких плашках, якісь без фону»). */
      h('div', { className: 'flex w-full max-w-md flex-col items-center gap-5 text-center' },
        /* The GLYPH carries the meaning, always — a number cannot (user, 2026-12-14: «не треба
           цифру ставити в основу, не всі знають цифри»). Every kind gets its illustration,
           whether or not the server sent a code — the halo the auth flow already draws, which is
           the product's one illustration language, not a second one invented here. */
        h(IK.AuthIllustration, { glyph: cfg.glyph, tone: cfg.tone, size: 104 }),

        h('div', { className: 'flex flex-col gap-2' },
          h(D.Typography, { element: 'h1', textStyle: 'title20', textColor: 'primary', align: 'center' },
            p.title || copy.title),
          h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'secondary', align: 'center', leading: 'relaxed', className: 'max-w-sm' },
            p.description || (code ? copy.description.replace('{code}', code) : (copy.descriptionNoCode || copy.description)))),

        h('div', { className: 'flex flex-wrap items-center justify-center gap-2' },
          order.map(function (name) {
            var a = ACTIONS[name];
            return h(D.Button, {
              /* DevartUI's default size and radius — the in-app 404 below draws the same, and
                 so does the route error's retry. One family, one button. */
              key: name, variant: name === cfg.primary ? 'primary' : 'secondary',
              onClick: p[a.prop], leftSlot: h(IK.Icon, { name: a.icon, size: 16 })
            }, a.label);
          }))));
  };

  IK.NotFoundPage = function NotFoundPage(p) {
    return h('div', {
      className: IK.cx('relative flex size-full min-h-0 flex-1 flex-col items-center justify-center overflow-hidden p-6', p.className)
    },
      h('div', { className: 'relative flex flex-col items-center gap-5 text-center' },
        h(D.Typography, {
          element: 'p', textStyle: 'display', align: 'center', 'aria-hidden': true,
          className: 'ik-errp-code bg-primary-gradient tabular-nums'
        }, '404'),

        h('div', { className: 'flex max-w-md flex-col items-center gap-1.5' },
          h(D.Typography, { element: 'h1', textStyle: 'title20', textColor: 'primary', align: 'center' }, COPY.not_found.title),
          h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'secondary', align: 'center', leading: 'relaxed' }, COPY.not_found.description)),

        h('div', { className: 'flex flex-wrap items-center justify-center gap-2' },
          h(D.Button, { variant: 'secondary', leftSlot: h(IK.Icon, { name: 'errp-arrow-left', size: 16 }), onClick: p.onGoBack }, 'Go Back'),
          h(D.Button, { variant: 'primary', leftSlot: h(IK.Icon, { name: 'errp-circle-plus', size: 16 }), onClick: p.onNewChat }, 'Go to New Chat'))));
  };

  IK.ErrorPage.KINDS = KINDS;
  IK.ErrorPage.COPY = COPY;
})();
