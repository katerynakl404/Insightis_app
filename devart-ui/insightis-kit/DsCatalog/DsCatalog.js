/* DsCatalog — the Data Sources catalog (Connections page, Catalog tab): search, category chips with
   live counts, and the grid of connector tiles. Port of #ds-search + #ds-cats + #ds-grid in
   pages/approved/data-sources_connections-landing.html; locked rules in
   page-changes/data-sources_connections-landing.md (2, 3, 4, 7, "Catalog cards", "Free plan").

   DevartUI underneath: InputGroup (lg) for the search, FilterChips for the categories (it scrolls
   sideways below 768px with its own ScrollShadow), IconCard for every tile (the popular flame in
   its badge slot), StatusView + EmptyStateIllustration for "No matches found", Skeleton for the
   loading state.

   Behaviour (from the original):
     · the search matches the connector NAME; every chip's count follows the query live; all chips
       stay visible (0 included) so the row never reflows; if the ACTIVE category drops to 0 the
       selection falls back to All (rule 7)
     · the grid shows 18 tiles and loads the next 18 when a sentinel under it comes within 200px
       of the scroller's edge (lazy pages, reset to 1 on every filter change)
     · a popular connector carries the flame mark on its logo (IK.DsCatalogTile)
     · touch (hover: none), where IconCard draws its Connect scrim (from 1024px): the first tap on a
       tile reveals the scrim instead of connecting; Connect then connects; tapping the scrim again
       — or another tile — collapses it. Narrower, IconCard has no scrim and a tap connects.
     · Free plan: every tile is locked (IK.Locked, surface modal, click-only, no marker) — a tap
       opens the UpgradeModal for 'connections'

   h(IK.DsCatalog, {
     connectors: [{ name: 'PostgreSQL', cats: ['IT Operations'], popular: true }, …],
     categories: ['All', 'Business Intelligence', …],      // 'All' first (rule 2)
     category, onCategoryChange,                            // optional — uncontrolled otherwise
     query, onQueryChange,                                  // optional — uncontrolled otherwise
     defaultCategory, defaultQuery,                         // uncontrolled starting values
     onConnect: function (name) {},
     loading: false,                                        // skeleton chips + tiles (search stays)
     locked: undefined,                                     // default IK.usePlan()[0] === 'free'
     entering: 'Stripe',                                    // tile that animates in (after a disconnect)
     pageSize: 18,
     scroll: 'inner'                                        // the grid scrolls in its own box (max 26rem)
   })

   connectors may carry sprite + dark (the app sprite id, IK.ConnectorMark's fallback).
   IK.DsCatalogTile { connector, name, sprite, spriteDark, popular, onConnect, locked, active, onActivate, className }
     one tile: D.IconCard (IK.ConnectorMark, the flame as its badge) + the touch reveal + the lock.
   IK.DsFlame — the flame mark alone (18px disc, Surface/Card ring).
   IK.DS_CATEGORIES / IK.DS_CONNECTORS — Data Sources' catalog (categories, { name, cats, popular }).
   IK.DsConnectFirst — the first state while nothing is connected (Data Sources): a search over the whole
     catalog, popular sources first as tiles (18), Browse all. Not a placeholder (user, 2026-12-09: «емпті стейт має
     бути краще - більш інтерактивно»;).
     h(IK.DsConnectFirst, { connectors, query, onQueryChange, defaultQuery, title, description, locked,
       onConnect(name), onBrowse(query), max: 18 })                                                 */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  IK.defineIcons({
    'ds-search': '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    'ds-clear': '<path d="M18 6 6 18M6 6l12 12"/>',
    /* the link glyph Create Connection carries, for kit parts outside Data Sources (Metrics' Connect <Source>) */
    /* a source that is connected (Metrics' library cards) — a plug, not the link glyph, which reads as a link */
    'ds-plug': '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
    'ds-link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'ds-flame': { fill: true, inner: '<path d="M12 2c0 0-5 4.5-5 9a5 5 0 0 0 10 0c0-2-1-3.5-2-4.5 0 2-1.5 3-1.5 3C13.5 8 12 5 12 2z"/>' },
    /* verbatim from the original's PLUS_SVG_SM (the tile's Connect action) */
    'ds-plus': '<path d="M5 12h14"/><path d="M12 5v14"/>'
  });

  IK.DS_CATEGORIES = ['All', 'Business Intelligence', 'Commerce', 'Communication', 'IT Operations', 'Marketing', 'Productivity', 'Sales & CRM', 'Storage & Files', 'Support', 'Other'];
  /* Data Sources' catalog — verbatim from the original's CONNECTORS (name, categories, popular). */
  IK.DS_CONNECTORS = [
    ['PostgreSQL', ['IT Operations'], true], ['MySQL', ['IT Operations'], true], ['Snowflake', ['IT Operations', 'Business Intelligence'], true],
    ['BigQuery', ['IT Operations', 'Business Intelligence']], ['Redshift', ['IT Operations']], ['MongoDB', ['IT Operations']],
    ['MariaDB', ['IT Operations']], ['Oracle', ['IT Operations']], ['SQL Server', ['IT Operations']],
    ['Elasticsearch', ['IT Operations', 'Business Intelligence']], ['Databricks', ['IT Operations', 'Business Intelligence']],
    ['GitHub', ['IT Operations'], true], ['GitLab', ['IT Operations']], ['Bitbucket', ['IT Operations']],
    ['Salesforce', ['Sales & CRM', 'Business Intelligence'], true], ['HubSpot', ['Sales & CRM', 'Marketing'], true],
    ['Pipedrive', ['Sales & CRM']], ['Zoho CRM', ['Sales & CRM']], ['Freshsales', ['Sales & CRM', 'Support']],
    ['Insightly', ['Sales & CRM']], ['Keap', ['Sales & CRM', 'Marketing']], ['SugarCRM', ['Sales & CRM']],
    ['Mailchimp', ['Marketing'], true], ['Marketo', ['Marketing']], ['ActiveCampaign', ['Marketing', 'Sales & CRM']],
    ['Constant Contact', ['Marketing']], ['Google Ads', ['Marketing', 'Business Intelligence']], ['LinkedIn Ads', ['Marketing']],
    ['TikTok Ads', ['Marketing']], ['Microsoft Ads', ['Marketing']], ['Pinterest', ['Marketing']], ['SendPulse', ['Marketing']],
    ['Stripe', ['Commerce', 'Business Intelligence'], true], ['QuickBooks', ['Commerce']], ['Xero', ['Commerce']],
    ['FreshBooks', ['Commerce']], ['Shopify', ['Commerce', 'Business Intelligence'], true], ['WooCommerce', ['Commerce']],
    ['Magento', ['Commerce']], ['BigCommerce', ['Commerce']], ['NetSuite', ['Commerce']], ['Sage Accounting', ['Commerce']],
    ['Google Analytics', ['Business Intelligence', 'Marketing'], true], ['Looker Studio', ['Business Intelligence']],
    ['Amplitude', ['Business Intelligence']], ['Zoho Analytics', ['Business Intelligence']],
    ['Zendesk', ['Support'], true], ['Intercom', ['Support', 'Sales & CRM']], ['Freshdesk', ['Support']], ['ServiceNow', ['Support', 'IT Operations']],
    ['Jira', ['Productivity', 'IT Operations'], true], ['Asana', ['Productivity'], true], ['Monday.com', ['Productivity']],
    ['Notion', ['Productivity']], ['SmartSuite', ['Productivity']], ['BambooHR', ['Productivity']], ['SurveyMonkey', ['Productivity']],
    ['Slack', ['Communication'], true], ['Zoom', ['Communication'], true], ['Yammer', ['Communication']],
    ['Amazon S3', ['Storage & Files'], true], ['Google Drive', ['Storage & Files']], ['OneDrive', ['Storage & Files']],
    ['Dropbox', ['Storage & Files']], ['Box', ['Storage & Files']], ['SharePoint Files', ['Storage & Files']],
    ['Google Sheets', ['Storage & Files', 'Business Intelligence']], ['Excel Online', ['Storage & Files']], ['Azure Blob Storage', ['Storage & Files']],
    ['Airtable', ['Other', 'Productivity'], true], ['OpenAI', ['Other']], ['Gemini', ['Other']], ['WordPress', ['Other']],
    ['REST API', ['Other']], ['GraphQL', ['Other']], ['OData', ['Other']]
  ].map(function (r) { return { name: r[0], cats: r[1], popular: !!r[2] }; });

  var noHover = function () { return window.matchMedia && window.matchMedia('(hover: none)').matches; };

  IK.DsFlame = function DsFlame(p) {
    return h('span', { className: IK.cx('ik-dsc-flame', p.className), style: p.style, role: 'img', 'aria-label': 'Popular' },
      h(IK.Icon, { name: 'ds-flame', size: 18 }));
  };

  IK.DsCatalogTile = function DsCatalogTile(p) {
    var tile = R.useRef(null), tap = R.useRef(null);
    var plan = IK.usePlan()[0];
    var locked = p.locked != null ? !!p.locked : plan === 'free';
    var card = h(D.IconCard, {
      /* a flex box: an inline-flex mark in IconCard's block slot would bring a line box with it
         (47px instead of 40), pushing the name 2px down and the logo 5px up */
      icon: h('span', { className: 'flex' }, h(IK.ConnectorMark, { connector: p.connector || p.name, sprite: p.sprite, spriteDark: p.spriteDark, size: 'md' })),
      label: p.name,
      badge: p.popular ? h(IK.DsFlame) : undefined,
      actionLabel: 'Connect', actionIcon: h(IK.Icon, { name: 'ds-plus' }),
      /* where the tap landed — IconCard's onActivate carries no event */
      onClickCapture: function (e) { tap.current = e.target; },
      onActivate: function () {
        var scrim = tile.current && tile.current.querySelector('[role="button"] > [aria-hidden="true"]');
        if (noHover() && scrim && getComputedStyle(scrim).display !== 'none') {
          var action = scrim.firstElementChild;
          var onAction = !!(action && tap.current && action.contains(tap.current));
          if (!p.active) { if (p.onActivate) p.onActivate(true); return; }
          if (!onAction) { if (p.onActivate) p.onActivate(false); return; }
        }
        if (p.onConnect) p.onConnect(p.name);
      }
    });
    return h('div', { ref: tile, className: IK.cx('ik-dsc-tile', p.active && 'is-active', p.className), role: 'listitem' },
      locked ? h(IK.Locked, { feature: 'connections', surface: 'modal', clickOnly: true, marker: 'none', locked: true }, card) : card);
  };

  function counts(connectors, categories, q) {
    var pool = q ? connectors.filter(function (c) { return c.name.toLowerCase().indexOf(q) !== -1; }) : connectors;
    var out = {};
    categories.forEach(function (cat) {
      out[cat] = cat === 'All' ? pool.length : pool.filter(function (c) { return (c.cats || [c.cat]).indexOf(cat) !== -1; }).length;
    });
    return out;
  }

  function scrollParent(el) {
    for (var n = el && el.parentElement; n; n = n.parentElement) {
      var o = getComputedStyle(n).overflowY;
      if (o === 'auto' || o === 'scroll') return n;
    }
    return null;
  }

  var SKEL_CHIPS = ['4rem', '6rem', '5rem', '6.5rem', '5.5rem', '4.5rem'];
  var SKEL_NAMES = ['4rem', '5rem', '3.5rem', '4.5rem', '4rem', '5.5rem', '3.5rem', '4.5rem', '4rem', '5.5rem', '3.5rem', '4.5rem',
                    '5rem', '4rem', '3.5rem', '4.5rem', '5.5rem', '4rem', '3.5rem', '4.5rem', '5rem', '4rem', '3.5rem', '4.5rem'];

  IK.DsCatalogSkeleton = function DsCatalogSkeleton() {
    return h('div', { className: 'flex flex-col gap-4', 'aria-hidden': 'true' },
      h('div', { className: 'ik-dsc-chips flex flex-wrap items-center gap-1.5' },
        SKEL_CHIPS.map(function (w, i) { return h(D.Skeleton, { key: i, rounded: 'full', className: 'h-7 flex-none', style: { width: w } }); })),
      h('div', { className: 'ik-dsc-grid' },
        SKEL_NAMES.map(function (w, i) {
          return h('div', { key: i, className: 'flex h-32 flex-col items-center justify-center gap-2 rounded-lg border border-stroke bg-surface-card p-4 shadow-rest' },
            h(D.Skeleton, { rounded: 'lg', className: 'size-10' }),
            h(D.Skeleton, { rounded: 'sm', className: 'h-3.5', style: { width: w } }));
        })));
  };

  /* scroll: 'inner' — the grid scrolls in its own box (the onboarding card); the search and the chips stay put */
  function wrapScroll(mode, grid) { return mode === 'inner' ? h('div', { className: 'ik-dsc-scroll' }, grid) : grid; }

  IK.DsConnectFirst = function DsConnectFirst(p) {
    var connectors = p.connectors || IK.DS_CONNECTORS || [], max = p.max || 18;
    var qs = R.useState(p.defaultQuery || ''), qU = qs[0], setQU = qs[1];
    var query = p.query != null ? p.query : qU;
    function setQuery(v) { if (p.onQueryChange) p.onQueryChange(v); if (p.query == null) setQU(v); }
    /* the category chips (user, 2026-12-10: «показували коннектори все-таки з чіпсами … кидати людину на ту категорію»): we know the
       person's field before they land (sign-up), so the state opens on it — category / defaultCategory; All shows the popular ones */
    var categories = p.categories || IK.DS_CATEGORIES || ['All'];
    var cs = R.useState(p.defaultCategory || 'All'), catU = cs[0], setCatU = cs[1];
    var cat = p.category != null ? p.category : catU;
    function setCat(v) { if (p.onCategoryChange) p.onCategoryChange(v); if (p.category == null) setCatU(v); }
    var q = query.trim().toLowerCase();
    var n = counts(connectors, categories, q);
    var effCat = cat !== 'All' && !n[cat] ? 'All' : cat;   /* rule 7, as the catalog: a category never hides the matches behind a zero */
    var pool = effCat === 'All' ? connectors : connectors.filter(function (c) { return (c.cats || [c.cat]).indexOf(effCat) !== -1; });
    var hits = q ? pool.filter(function (c) { return c.name.toLowerCase().indexOf(q) !== -1; })
      : pool.filter(function (c) { return c.popular; }).concat(pool.filter(function (c) { return !c.popular; }));
    function browse() { if (p.onBrowse) p.onBrowse(query.trim(), effCat); }
    return h('div', { className: IK.cx('mx-auto flex w-full max-w-3xl flex-col items-center gap-4 py-8', p.className) },
      h(D.StatusView, { surface: 'embedded', size: 'lg', className: 'p-0', title: p.title || 'Connect your first data source', description: p.description }),
      h(D.InputGroup, { size: 'lg', role: 'search', className: 'w-full' },
        h(D.InputGroupAddon, { align: 'inline-start' }, h(IK.Icon, { name: 'ds-search', size: 16 })),
        h(D.InputGroupInput, { type: 'search', value: query, placeholder: 'Search ' + connectors.length + ' data sources…', 'aria-label': 'Search data sources',
          onChange: function (e) { setQuery(e.target.value); }, onKeyDown: function (e) { if (e.key === 'Enter') browse(); } })),
      h('div', { className: 'w-full min-w-0 pb-0.5' }, h(D.FilterChips, { value: effCat, onValueChange: function (v) { if (v) setCat(v); },
        items: categories.map(function (c) { return { value: c, label: c, count: n[c] }; }) })),
      hits.length ? h('div', { className: 'ik-dsc-grid w-full', role: 'list', 'aria-label': q ? 'Matching data sources' : effCat === 'All' ? 'Popular data sources' : effCat + ' data sources' },
        hits.slice(0, max).map(function (c) {
          return h(IK.DsCatalogTile, { key: c.name, name: c.name, connector: c.connector || c.name, sprite: c.sprite, spriteDark: c.dark, popular: c.popular, locked: p.locked, onConnect: p.onConnect });
        }))
        : h(D.Typography, { element: 'p', textStyle: 'body14', textColor: 'secondary' }, 'No data sources match “' + query.trim() + '”'),
      p.onBrowse ? h(D.Button, { variant: 'primaryTertiary', size: 'sm', type: 'button', onClick: browse },
        hits.length > max ? 'See all ' + hits.length + (q ? ' matches' : effCat === 'All' ? ' sources' : ' in ' + effCat) : 'Browse all ' + connectors.length + ' sources') : null);
  };

  IK.DsCatalog = function DsCatalog(p) {
    var categories = p.categories || ['All'];
    var connectors = p.connectors || [];
    var pageSize = p.pageSize || 18;
    var cs = R.useState(p.defaultCategory || 'All'), catU = cs[0], setCatU = cs[1];
    var qs = R.useState(p.defaultQuery || ''), qU = qs[0], setQU = qs[1];
    var cat = p.category != null ? p.category : catU;
    var query = p.query != null ? p.query : qU;
    function setCat(v) { if (p.onCategoryChange) p.onCategoryChange(v); if (p.category == null) setCatU(v); }
    function setQuery(v) { if (p.onQueryChange) p.onQueryChange(v); if (p.query == null) setQU(v); }
    var ps = R.useState(1), page = ps[0], setPage = ps[1];
    var as = R.useState(null), active = as[0], setActive = as[1];
    var sentinelRef = R.useRef(null);

    var q = query.trim().toLowerCase();
    var n = counts(connectors, categories, q);
    /* Rule 7: the active category never hides the matches behind a zero. */
    var effCat = cat !== 'All' && !n[cat] ? 'All' : cat;
    R.useEffect(function () { if (effCat !== cat) setCat('All'); }, [effCat, cat]);
    R.useEffect(function () { setPage(1); }, [effCat, q]);

    var filtered = connectors.filter(function (c) {
      if (effCat !== 'All' && (c.cats || [c.cat]).indexOf(effCat) === -1) return false;
      return !q || c.name.toLowerCase().indexOf(q) !== -1;
    });
    var shown = filtered.slice(0, page * pageSize);
    var more = shown.length < filtered.length;

    R.useEffect(function () {
      if (!more || !sentinelRef.current || !window.IntersectionObserver) return;
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) setPage(function (x) { return x + 1; });
      }, { root: scrollParent(sentinelRef.current), rootMargin: '200px' });
      io.observe(sentinelRef.current);
      return function () { io.disconnect(); };
    }, [more, page, effCat, q]);

    /* Touch: a tap outside every tile collapses the revealed one. */
    R.useEffect(function () {
      if (active == null) return;
      function off(e) { if (!e.target.closest || !e.target.closest('.ik-dsc-tile')) setActive(null); }
      document.addEventListener('click', off);
      return function () { document.removeEventListener('click', off); };
    }, [active]);

    return h('div', { className: IK.cx('flex flex-col gap-4', p.className) },
      h(D.InputGroup, { size: 'md', role: 'search' },
        h(D.InputGroupAddon, { align: 'inline-start' }, h(IK.Icon, { name: 'ds-search', size: 16 })),
        h(D.InputGroupInput, {
          type: 'search', value: query, placeholder: 'Search data sources…', 'aria-label': 'Search data sources',
          onChange: function (e) { setQuery(e.target.value); }
        }),
        query ? h(D.InputGroupAddon, { align: 'inline-end' },
          h(IK.Tip, { tip: 'Clear search' },
            h(D.InputGroupAction, { 'aria-label': 'Clear search', onClick: function () { setQuery(''); } },
              h(IK.Icon, { name: 'ds-clear', size: 16 })))) : null),
      p.loading ? h(IK.DsCatalogSkeleton) : h(IK.Fragment, null,
        /* 2px under the chips — the original .chip-row's own padding */
        h('div', { className: 'min-w-0 pb-0.5' },
          h(D.FilterChips, {
            value: effCat,
            /* pressing the selected chip again keeps it (the single-select group would clear it) */
            onValueChange: function (v) { if (v) setCat(v); },
            items: categories.map(function (c) { return { value: c, label: c, count: n[c] }; })
          })),
        wrapScroll(p.scroll, h('div', { className: 'ik-dsc-grid', role: 'list', 'aria-label': 'Available data sources' },
          shown.length ? shown.map(function (c) {
            return h(IK.DsCatalogTile, {
              key: c.name, name: c.name, connector: c.connector || c.name, sprite: c.sprite, spriteDark: c.dark, popular: c.popular,
              locked: p.locked, onConnect: p.onConnect,
              className: p.entering === c.name ? 'is-entering' : null,
              active: active === c.name,
              onActivate: function (on) { setActive(on ? c.name : null); }
            });
          }) : h('div', { className: 'col-span-full' },
            h(D.StatusView, {
              size: 'lg', surface: 'embedded', withIconHalo: false, icon: h(D.EmptyStateIllustration),
              title: 'No matches found',
              description: 'No data sources match your search or filters — try a different term or clear them'
            })),
          more ? h('div', { ref: sentinelRef, className: 'ik-dsc-sentinel', 'aria-hidden': 'true' }) : null))));
  };
})();
