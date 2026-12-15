(function () {
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;

  /* The stubs fill whatever box they are given — in the product that box is the window (the root
     stub) or the main column (the in-app 404). Here each story hands them one. */
  function Frame(p) {
    return h('div', {
      className: IK.cx('w-full overflow-hidden rounded-lg border border-stroke', p.className),
      style: { height: p.height || '420px' }
    }, p.children);
  }

  var kinds = [
    { kind: 'server', statusCode: 500, title: 'Server error', description: '500 and up: the request reached the server and it failed. Try Again · Go Home.' },
    { kind: 'network', statusCode: null, title: 'No connection', description: 'The fetch never left the browser, so there is no code and the title carries none. Try Again alone.' },
    { kind: 'auth', statusCode: 403, title: 'Access denied', description: '401 and 403 share one screen. Sign in again is the primary; Go home is beside it.' },
    { kind: 'not_found', statusCode: 404, title: 'Page not found', description: 'The root stub’s 404 — shown when the app could not come up at all. One way out.' },
    { kind: 'unknown', statusCode: null, title: 'Something went wrong', description: 'The fallback for anything classify-error.ts cannot name. Try Again · Go Home.' }
  ];

  kinds.forEach(function (s) {
    IK.story('ErrorPage', {
      title: 'Root — ' + s.title,
      description: s.description,
      render: function () {
        return h(Frame, null, h(IK.ErrorPage, { kind: s.kind, statusCode: s.statusCode }));
      }
    });
  });

  IK.story('ErrorPage', {
    title: 'Root — on a phone',
    description: 'The card keeps its 24px gutter and the buttons wrap onto two lines rather than shrink.',
    render: function () {
      return h(Frame, { height: '480px' }, h(IK.ErrorPage, { kind: 'server', statusCode: 503 }));
    }
  });

  IK.story('ErrorPage', {
    title: 'In-app 404',
    description: 'The app is up and the address is not: the sidebar stays, so this fills the main column only. The light behind it is the shell’s (IK.AppShell glow), reproduced here with the same class.',
    render: function () {
      return h(Frame, { className: 'ik-shell-glow' }, h(IK.NotFoundPage, {}));
    }
  });

  IK.story('ErrorPage', {
    title: 'In-app 404 — no light behind it',
    description: 'On a page whose shell carries no glow, the numeral and the gradient read the same on the bare page surface.',
    render: function () {
      return h(Frame, { className: 'bg-surface-page' }, h(IK.NotFoundPage, {}));
    }
  });

  IK.story('ErrorPage', {
    title: 'Route error — inside the page',
    description: 'The third stub of the set, and the only one that needs no kit component: a route whose loader threw falls back to DevartUI StatusView itself (RouteErrorBoundary.tsx), inside the column that failed.',
    render: function () {
      return h(Frame, { height: '320px', className: 'bg-surface-page' },
        h('div', { className: 'flex size-full flex-1 items-center justify-center p-6' },
          h(D.StatusView, {
            tone: 'error', surface: 'embedded', size: 'lg',
            /* the SAME artwork and the SAME glyph as the unknown kind above, only smaller for a
               block inside a working page; StatusView's own halo is off because this one brings
               its own. Its retry is a pill by default — rounded through the component's own
               retryButton prop, so the three surfaces end on one button. */
            icon: h(IK.AuthIllustration, { glyph: 'triangle-alert', tone: 'error', size: 64 }),
            withIconHalo: false,
            title: IK.ErrorPage.COPY.unknown.title,
            description: IK.ErrorPage.COPY.unknown.descriptionNoCode,
            retryLabel: 'Try Again',
            retryButton: { rounded: 'md', size: 'md' },
            onRetry: function () {}
          })));
    }
  });
})();
