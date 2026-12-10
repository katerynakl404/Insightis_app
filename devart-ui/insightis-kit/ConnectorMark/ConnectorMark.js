/* ConnectorMark — the brand mark for a data-source connector. Use it EVERYWHERE instead of
   D.ConnectorLogo; it takes the same props.

     h(IK.ConnectorMark, { connector: 'Stripe', size: 'xs'|'sm'|'md'|'lg', label?, className?, slug? })

   DevartUI's ConnectorLogo ships marks for 29 connectors and draws a letter tile for every
   other one. Decided 2026-10-08: where DevartUI HAS the mark it is used as it ships; where it
   does not, the original prototype's logo (pages/assets/logos, copied to ./assets) is drawn in
   the very same frame (connectorLogoVariants: size, rounded-md, object-contain) — so the
   page keeps every brand logo the original showed. Only a connector with neither falls back
   to DevartUI's letter tile — except where the original drew its own brand monogram tile
   (MONOGRAMS below: Azure DevOps), which is reproduced. A catalog tile (D.IconCard) is handed a
   ConnectorMark as its icon, so it draws the same logo.
   `slug` forces a specific asset file name (without .svg).
   AI assistants: Claude (./assets/claude.svg — Simple Icons, CC0, its brand colour; its viewBox padded so the
   glyph covers ~70% of the frame, as the OpenAI mark does — the two read the same size) and ChatGPT (the
   OpenAI mark, ./assets/openai.svg, black: it inverts in the dark theme — INK_ASSETS).
   `sprite` (+ `spriteDark`) — the connector's id in the APP's own logo sprite (./sprite.svg, the
   product's public/connectors/sprite.svg): used when neither DevartUI nor ./assets has its logo,
   before the letter tile. The onboarding catalog passes it for all 204 of its sources.
   DevartUI's gap is recorded for the library in working/devart-compare/DIFFERENCES.md (A32). */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;
  var BASE = document.currentScript ? document.currentScript.src.replace(/ConnectorMark\.js(\?.*)?$/, '') : '';

  /* the original logo files, ./assets/<name>.svg */
  var ASSETS = [
    "actito", "activecampaign", "acuityscheduling", "acumatica", "airtable", "alloydb", "amazonrds", "amazons3",
    "amplitude", "asana", "avalara", "azureblobstorage", "azuredatalakestorage", "azuredwh", "azurefilestorage", "backup",
    "bamboohr", "bigcommerce", "bigquery", "bitbucket", "box", "claude", "constantcontact", "csv", "d365businesscentral",
    "database", "databricks", "dbt-streamline", "dearinventory", "demo", "drip", "dropbox", "dynamics",
    "dynamics365finops", "dynamicscrm", "elasticsearch", "emailoctopus", "exactonline", "exacttarget", "excelonline", "facebookads",
    "facebookpages", "firefliesai", "freshbooks", "freshcaller", "freshdesk", "freshsales", "ftp", "gemini",
    "github", "gitlab", "google", "googleads", "googleanalytics", "googleanalytics_v4", "googleapps", "googlecloudsqlmysql",
    "googlecloudsqlpostgresql", "googlecloudsqlserver", "googledrive", "googlesheets", "graphql", "grok", "heymarket", "hubdb",
    "hubspot", "insightly", "intercom", "jira", "jira_new", "keap", "linkedinads", "logger",
    "looker-studio", "magento", "mailchimp", "mailjet", "mariadb", "marketo", "mcp", "microsoft",
    "microsoftads", "mondaycom", "mongodb", "myob", "mysql", "netsuite", "netsuite_v2", "notion",
    "odata", "odbc", "onedrive", "openai", "oracle", "pinterest", "pipedrive", "podio",
    "postgresql", "quickbooks", "quickbooksdesktop", "redshift", "rest", "rocketchat", "sageaccounting", "salesforce",
    "scoro", "sdk", "sendpulse", "servicenow", "sftp", "sharepointfiles", "sharepointlists", "shiphero",
    "shipstation", "shopify", "shopify_v2", "slack", "smartsuite", "snowflake", "sql-api", "sqlazure",
    "sqlserver", "streak", "stripe", "sugar", "surveymonkey", "tiktokads", "timely", "twitterads",
    "upload", "woocommerce", "wordpress", "xero", "yammer", "zendesk", "zoho", "zohoanalytics",
    "zohobooks", "zohocreator", "zohodesk", "zohoinventory", "zohoinvoice", "zohopeople", "zohosprints", "zohoworkdrive",
    "zoom", "zuora"
  ];

  /* DevartUI's own name → mark resolution (ConnectorLogo: toSlug + ALIASES), mirrored so we
     know BEFORE rendering whether DevartUI has the mark. */
  var toSlug = function (s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); };
  var DS_ALIASES = {
    postgres: 'postgresql', pg: 'postgresql', s3: 'amazons3', aws3: 'amazons3', sfdc: 'salesforce',
    mssql: 'sqlserver', microsoftsqlserver: 'sqlserver', dynamics365: 'dynamics', dynamicscrm: 'dynamics',
    quickbooksonline: 'quickbooks', sugarcrm: 'sugar', zohocrm: 'zoho'
  };
  /* product names whose original file is named differently */
  var ASSET_ALIASES = {
    googleanalytics4: 'googleanalytics_v4', ga4: 'googleanalytics_v4', lookerstudio: 'looker-studio',
    zohocrm: 'zoho', sugarcrm: 'sugar', postgres: 'postgresql', mssql: 'sqlserver',
    microsoftsqlserver: 'sqlserver', azuresql: 'sqlazure', monday: 'mondaycom', twitter: 'twitterads',
    tiktok: 'tiktokads', facebook: 'facebookads', excel: 'excelonline', sharepoint: 'sharepointfiles',
    metaads: 'facebookads', meta: 'facebookads', restapi: 'rest',
    /* AI assistants (Settings → Authorized apps, the consent screen): ChatGPT wears the OpenAI mark */
    chatgpt: 'openai', anthropic: 'claude'
  };
  /* optical balance of the logo files (user, 2026-12-09: «іконки якось все ще погано збалансовуються — наче не зовсім вірно
     вирізаються»): each file carries its own padding, so in one frame a solid tile (Stripe) reads heavier and a wide
     cloud (Salesforce) wider than an outline mark. Measured from the files' ink (2026-12-09): each glyph is scaled so its
     longest side is at most 70% of the frame and a solid one covers no more than ~24% of it, and its ink centred —
     [scale, x %, y %]; a file not listed is balanced as it is. Re-measure when a file is added. */
  var MARK_FIT = {
    'actito': [1.05,0,0], 'activecampaign': [0.88,0,0], 'acuityscheduling': [1.14,0,0], 'acumatica': [0.95,0,0],
    'airtable': [1.11,0,0], 'alloydb': [1.06,0,0], 'amazonrds': [0.81,0,0], 'amplitude': [0.88,0,0],
    'asana': [1.08,0,1.8], 'avalara': [1.12,0,0], 'azureblobstorage': [0.85,0,0], 'azuredatalakestorage': [0.91,0,0],
    'azuredwh': [1.08,0,0], 'azurefilestorage': [0.94,0,0], 'backup': [0.89,0,0], 'bamboohr': [0.94,3.1,0],
    'bigcommerce': [1.06,3.5,3.5], 'bigquery': [0.85,0,0], 'bitbucket': [0.96,0,-1.6], 'box': [0.92,0,3],
    'constantcontact': [1.11,0,2.3], 'csv': [0.98,0,2.1], 'd365businesscentral': [0.88,0,0], 'databricks': [1.05,0,0],
    'dbt-streamline': [0.80,0,0], 'dearinventory': [1.11,0,0], 'demo': [0.83,-3.5,-3.5], 'drip': [1.12,0,0],
    'dropbox': [1.00,0,-1.7], 'dynamics': [1.09,-1.9,0], 'dynamics365finops': [0.88,0,0], 'dynamicscrm': [1.09,-1.9,0],
    'exactonline': [1.13,0,0], 'exacttarget': [0.99,0,-2.5], 'excelonline': [0.96,2.8,0], 'facebookads': [0.88,0,0],
    'facebookpages': [0.88,0,0], 'firefliesai': [1.18,0,0], 'freshbooks': [0.89,0,0], 'freshcaller': [0.92,0,0],
    'freshdesk': [0.86,0,0], 'freshsales': [0.86,0,0], 'ftp': [0.96,0,2.4], 'gemini': [1.08,0,0], 'github': [0.88,0,0],
    'gitlab': [1.04,0,0], 'google': [1.20,0,0], 'googleads': [1.14,0,0], 'googleanalytics': [1.11,0,0],
    'googleanalytics_v4': [1.11,0,0], 'googleapps': [1.11,0,0], 'googlecloudsqlmysql': [1.09,0,0],
    'googlecloudsqlpostgresql': [0.90,0,0], 'googlecloudsqlserver': [0.85,0,0], 'googledrive': [0.93,0,0],
    'googlesheets': [0.94,0,0], 'graphql': [0.89,0,0], 'grok': [0.85,0,0], 'heymarket': [0.90,0,0],
    'hubdb': [1.09,0,0], 'hubspot': [1.09,0,0], 'insightly': [0.88,0,0], 'jira': [1.15,0,0], 'jira_new': [1.15,0,0],
    'keap': [0.80,0,0], 'linkedinads': [0.87,0,0], 'logger': [0.87,0,0], 'looker-studio': [1.11,0,0],
    'mailjet': [0.87,0,-1.8], 'mariadb': [0.95,0,1.6], 'marketo': [1.08,0,0], 'mcp': [0.89,0,0],
    'microsoft': [0.92,0,0], 'microsoftads': [0.92,0,0], 'mondaycom': [1.08,0,0], 'mongodb': [0.80,0,-1.7],
    'myob': [0.80,0,0], 'mysql': [1.09,0,0], 'netsuite': [1.04,0,0], 'netsuite_v2': [1.04,0,0], 'notion': [0.80,0,0],
    'odata': [0.87,0,0], 'onedrive': [1.00,0,2.1], 'pinterest': [0.95,0,0], 'pipedrive': [0.88,0,0],
    'postgresql': [0.92,0,-4.6], 'quickbooks': [0.89,0,0], 'quickbooksdesktop': [0.89,0,0], 'redshift': [0.86,0,0],
    'rest': [0.89,0,0], 'rocketchat': [0.90,0,0], 'sageaccounting': [0.80,0,0], 'salesforce': [0.89,0,0],
    'scoro': [1.17,0,0], 'sdk': [0.89,0,0], 'sendpulse': [1.12,0,0], 'servicenow': [1.10,0,0], 'sftp': [0.95,2,2.4],
    'sharepointfiles': [0.90,0,0], 'sharepointlists': [0.81,0,0], 'shiphero': [0.80,0,0], 'shipstation': [1.11,0,0],
    'shopify': [0.93,0,2.3], 'shopify_v2': [0.93,0,2.3], 'slack': [1.24,0,0], 'smartsuite': [1.14,0,0],
    'snowflake': [1.17,0,0], 'sql-api': [0.89,0,0], 'sqlazure': [1.00,-1.7,0], 'sqlserver': [1.00,-1.7,0],
    'stripe': [0.87,0,0], 'sugar': [1.04,0,0], 'surveymonkey': [0.82,0,2.4], 'tiktokads': [1.17,0,0],
    'timely': [0.88,0,0], 'twitterads': [1.20,0,0], 'upload': [0.89,0,1.5], 'woocommerce': [1.00,0,-1.7],
    'wordpress': [1.11,0,0], 'xero': [0.89,0,0], 'yammer': [1.25,-3.1,0], 'zendesk': [1.20,0,0],
    'zohoanalytics': [1.11,0,0], 'zohobooks': [1.31,0,0], 'zohocreator': [1.05,0,0], 'zohoinventory': [1.14,0,0],
    'zohoinvoice': [1.27,0,0], 'zohopeople': [1.20,0,0], 'zohosprints': [1.09,0,0], 'zohoworkdrive': [1.08,0,0],
    'zoom': [0.91,0,0], 'zuora': [1.27,0,0]
  };
  /* logo files drawn in black: in the dark theme they invert (hue kept), as the sprite's .is-dark ones do */
  var INK_ASSETS = { openai: true };
  /* product names the pages use for a connector whose mark is filed under a shorter name — resolved
     FIRST, so DevartUI's own mark is found too (the Metrics original draws Jira's logo beside
     "Jira Software Cloud", HubSpot's beside "HubSpot CRM") */
  var NAME_ALIASES = { jirasoftwarecloud: 'Jira', hubspotcrm: 'HubSpot' };
  function canon(connector) { return NAME_ALIASES[toSlug(connector)] || connector; }
  var byNorm = {};
  ASSETS.forEach(function (f) { byNorm[toSlug(f)] = f; });

  /* DevartUI's OWN marks. */
  var MARKS = D.CONNECTOR_LOGOS || {};
  var OWN = {};
  Object.keys(MARKS).forEach(function (k) { OWN[k] = true; });
  function dsHas(connector) {
    var s = toSlug(connector);
    return !!OWN[DS_ALIASES[s] || s];
  }

  function assetFor(connector, slug) {
    if (slug && ASSETS.indexOf(slug) >= 0) return slug;
    var s = toSlug(connector);
    return ASSET_ALIASES[s] || byNorm[s] || null;
  }

  /* Connectors the originals show NEITHER a DevartUI mark NOR a logo file for, but their own
     brand-coloured monogram tile: metrics-landing's MX_PROV_META points Azure DevOps at a Simple
     Icons image that does not exist, so its onerror fallback is what the original shows — the
     initials in white, 9px bold, on the brand colour. Reproduced (README rule 1a); raw by design,
     it is a third-party brand mark. */
  var MONOGRAMS = {
    azuredevops: { text: 'Az', bg: '#0078D4' } // ik-allow-raw — Azure DevOps brand blue
  };
  var MONO_INK = '#ffffff'; // ik-allow-raw — the original fallback tile's text

  IK.ConnectorMark = function ConnectorMark(p) {
    var name = canon(p.connector);
    if (name !== p.connector) p = Object.assign({}, p, { connector: name });
    if (dsHas(p.connector)) { var own = Object.assign({}, p); delete own.sprite; delete own.spriteDark; return h(D.ConnectorLogo, own); }
    var file = assetFor(p.connector, p.slug);
    var mono = file ? null : MONOGRAMS[toSlug(p.slug || p.connector)];
    var rest = Object.assign({}, p);
    delete rest.connector; delete rest.slug; delete rest.size; delete rest.label; delete rest.className;
    delete rest.sprite; delete rest.spriteDark;
    if (!file && !mono && p.sprite) {
      var spriteCls = 'ik-sprite ik-sprite-' + p.sprite + (p.spriteDark ? ' is-dark' : '');
      return h('span', Object.assign({
        className: (D.cn || IK.cx)(D.connectorLogoVariants({ size: p.size }), spriteCls, p.className)
      }, p.label ? { role: 'img', 'aria-label': p.label } : { 'aria-hidden': true }, rest));
    }
    if (!file && !mono) { var ds = Object.assign({}, p); delete ds.sprite; delete ds.spriteDark; return h(D.ConnectorLogo, ds); }
    return h('span', Object.assign({
      /* D.cn (tailwind-merge), as ConnectorLogo does: a size class passed in (size-3.5) must REPLACE
         the variant's size-6, not sit beside it */
      className: (D.cn || IK.cx)(D.connectorLogoVariants({ size: p.size }), file && INK_ASSETS[file] && 'ik-mark-ink', p.className),
      style: mono ? { background: mono.bg, color: MONO_INK, fontSize: '.5625rem', fontWeight: 700 } : undefined
    }, p.label ? { role: 'img', 'aria-label': p.label } : { 'aria-hidden': true }, rest),
      mono ? mono.text : h('img', { alt: '', className: 'h-full w-full object-contain', src: BASE + 'assets/' + file + '.svg',
        style: MARK_FIT[file] ? { transform: 'translate(' + MARK_FIT[file][1] + '%, ' + MARK_FIT[file][2] + '%) scale(' + MARK_FIT[file][0] + ')' } : undefined }));
  };
  IK.connectorAsset = function (connector, slug) { var f = assetFor(canon(connector), slug); return f ? BASE + 'assets/' + f + '.svg' : null; };
  IK.connectorHasDsMark = function (connector) { return dsHas(canon(connector)); };
})();
