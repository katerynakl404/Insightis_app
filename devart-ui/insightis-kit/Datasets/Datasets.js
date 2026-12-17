/* Datasets — the data and the rules behind a dataset: the tables a connection offers, the roles
   and types of their columns, how much history to load, how often to refresh, and the invented
   rows a preview reads. Ported from Pavel Shytkov's Datasets + Metrics mockup (insightis-frontend,
   Issues/PavelSh/datasets-metrics-mockup, 369fd18d, app/data/tables.ts + app/lib/dataset-utils.ts).
   The data is invented. No component here: the builder, the editor and the load tray read it.

   A dataset is ONE table of ONE connection, loaded into Insightis storage (queried as prep.<id>).

     IK.dsCatalogOf(connector)   → the tables a connector offers ('HubSpot', 'Stripe', 'Google Ads'),
                                   [] for a connector with no catalog here (no Create Dataset there)
     IK.dsTable(id)              → one table, or null
     IK.dsIsLocked(col)          → the primary key and the change column: always in, never unticked
     IK.dsRoleOf(col)            → 'value' | 'key' | 'time' | 'dim'  — IK.DS_GROUPS names them
     IK.dsTypeOf(col.t)          → 'number' | 'date' | 'text' | 'boolean' | 'json' (IK.DataTypeMark)
     IK.dsDateColumn(cols)       → the column "Load data for" filters by (the change column, else a date)
     IK.dsFilteredRows(t, hist)  → the rows left after "Load data for"
     IK.dsStrategy(t)            → { kind: 'cursor' | 'full', reason } — chosen by the system, never shown as a setting
     IK.dsCellValue(col, i)      → an invented value for row i
     IK.DS_HIST, IK.DS_RATES     → "Load data for" and "Refresh rate" options; IK.dsHistLabel / IK.dsRateLabel
     IK.DS_SEED_DATASETS         → the demo's datasets, per connection label; IK.DS_STATUS_NAMES                                     */
(function () {
  'use strict';
  var IK = window.InsightisKit;

  var CATALOG = [
    /* the rest of HubSpot's usual objects, beyond the mockup's seven, so an account with a few datasets still has tables to
       choose from (user, 2026-12-08: «а може треба взяти інші таблички?») */
    {id:'owners',source:'hubspot',src:'Owners',desc:'The users who own records',rows:24,key:'Id',change:null,cols:[{n:'Id',t:'bigint',k:'key'},{n:'Email',t:'text'},{n:'FirstName',t:'text'},{n:'LastName',t:'text'},{n:'Team',t:'text'},{n:'Archived',t:'boolean'},{n:'CreatedAt',t:'timestamp'}]},
    {id:'calls',source:'hubspot',src:'Calls',desc:'Logged calls',rows:48210,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Title',t:'text'},{n:'Direction',t:'text'},{n:'Outcome',t:'text'},{n:'Duration_Ms',t:'integer'},{n:'Owner_Id',t:'bigint'},{n:'Contact_Id',t:'bigint'},{n:'CreatedAt',t:'timestamp'},{n:'UpdatedAt',t:'timestamp',k:'change'}]},
    {id:'meetings',source:'hubspot',src:'Meetings',desc:'Booked and logged meetings',rows:9730,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Title',t:'text'},{n:'Outcome',t:'text'},{n:'Start_Time',t:'timestamp'},{n:'End_Time',t:'timestamp'},{n:'Owner_Id',t:'bigint'},{n:'Contact_Id',t:'bigint'},{n:'UpdatedAt',t:'timestamp',k:'change'}]},
    {id:'tasks',source:'hubspot',src:'Tasks',desc:'Sales and support tasks',rows:15420,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Subject',t:'text'},{n:'Status',t:'text'},{n:'Priority',t:'text'},{n:'Type',t:'text'},{n:'Due_Date',t:'date'},{n:'Owner_Id',t:'bigint'},{n:'UpdatedAt',t:'timestamp',k:'change'}]},
    {id:'quotes',source:'hubspot',src:'Quotes',desc:'Quotes sent on deals',rows:1840,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Title',t:'text'},{n:'Amount',t:'numeric'},{n:'Status',t:'text'},{n:'Expiration_Date',t:'date'},{n:'Deal_Id',t:'bigint'},{n:'CreatedAt',t:'timestamp'},{n:'UpdatedAt',t:'timestamp',k:'change'}]},
    {id:'pipelines',source:'hubspot',src:'Pipelines',desc:'Deal and ticket pipelines and their stages',rows:6,key:'Id',change:null,cols:[{n:'Id',t:'bigint',k:'key'},{n:'Label',t:'text'},{n:'Object_Type',t:'text'},{n:'Display_Order',t:'integer'},{n:'Stages',t:'jsonb',k:'json'}]},
    {id:'tickets',source:'hubspot',src:'Tickets',desc:'Support tickets',rows:5812,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Subject',t:'text'},{n:'Content',t:'text'},{n:'Pipeline',t:'text'},{n:'Pipeline_Stage',t:'text'},{n:'Priority',t:'text'},{n:'Owner_Id',t:'bigint'},{n:'CreatedAt',t:'timestamp'},{n:'UpdatedAt',t:'timestamp',k:'change'},{n:'Properties',t:'jsonb',k:'json'}]},
    {id:'line_items',source:'hubspot',src:'LineItems',desc:'Products attached to deals',rows:9330,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Name',t:'text'},{n:'Quantity',t:'integer'},{n:'Price',t:'numeric'},{n:'Amount',t:'numeric'},{n:'DealId',t:'bigint'},{n:'CreatedAt',t:'timestamp'},{n:'UpdatedAt',t:'timestamp',k:'change'}]},
    {id:'emails',source:'hubspot',src:'Emails',desc:'Logged email engagements',rows:212040,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Subject',t:'text'},{n:'Direction',t:'text'},{n:'From_Email',t:'text'},{n:'To_Email',t:'text'},{n:'ContactId',t:'bigint'},{n:'Sent_At',t:'timestamp'},{n:'UpdatedAt',t:'timestamp',k:'change'},{n:'Metadata',t:'jsonb',k:'json'},{n:'LegacyScore',t:'text',k:'fallback'}]},
    {id:'products',source:'hubspot',src:'Products',desc:'Your product library',rows:96,key:'Id',change:null,cols:[{n:'Id',t:'bigint',k:'key'},{n:'Name',t:'text'},{n:'Description',t:'text'},{n:'Price',t:'numeric'},{n:'Sku',t:'text'},{n:'Archived',t:'boolean'}]},
    {id:'ad_groups',source:'googleads',src:'AdGroups',desc:'Ad groups inside campaigns',rows:1240,key:'Id',change:null,cols:[{n:'Id',t:'bigint',k:'key'},{n:'Name',t:'text'},{n:'Status',t:'text'},{n:'CampaignId',t:'bigint'},{n:'Cpc_Bid',t:'numeric'},{n:'Type',t:'text'}]},
    {id:'keywords',source:'googleads',src:'Keywords',desc:'Keywords and match types',rows:38900,key:'Id',change:null,cols:[{n:'Id',t:'bigint',k:'key'},{n:'Text',t:'text'},{n:'Match_Type',t:'text'},{n:'Status',t:'text'},{n:'AdGroupId',t:'bigint'},{n:'Quality_Score',t:'integer'},{n:'Final_Urls',t:'jsonb',k:'json'}]},
    {id:'search_terms',source:'googleads',src:'SearchTermView',desc:'What people typed before seeing your ads',rows:904310,key:null,change:null,cols:[{n:'Search_Term',t:'text'},{n:'Campaign_Name',t:'text'},{n:'Date',t:'date'},{n:'Impressions',t:'integer'},{n:'Clicks',t:'integer'},{n:'Cost',t:'numeric'},{n:'Conversions',t:'numeric'}]},
    {id:'ad_stats',source:'googleads',src:'AdStats',desc:'Daily performance by ad',rows:310550,key:'Id',change:'Date',cols:[{n:'Id',t:'bigint',k:'key'},{n:'AdId',t:'bigint'},{n:'Campaign_Name',t:'text'},{n:'Date',t:'date',k:'change'},{n:'Impressions',t:'integer'},{n:'Clicks',t:'integer'},{n:'Cost',t:'numeric'},{n:'Conversions',t:'numeric'},{n:'Device',t:'text'},{n:'Network',t:'text'}]},
    {id:'invoices',source:'stripe',src:'Invoices',desc:'Invoices and their payment status',rows:28440,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Customer_Id',t:'text'},{n:'Status',t:'text'},{n:'Currency',t:'text'},{n:'Amount_Due',t:'integer'},{n:'Amount_Paid',t:'integer'},{n:'Created',t:'timestamp',k:'change'},{n:'Due_Date',t:'date'},{n:'Lines',t:'jsonb',k:'json'}]},
    {id:'refunds',source:'stripe',src:'Refunds',desc:'Refunds issued on charges',rows:1904,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Charge_Id',t:'text'},{n:'Amount',t:'integer'},{n:'Currency',t:'text'},{n:'Reason',t:'text'},{n:'Status',t:'text'},{n:'Created',t:'timestamp',k:'change'}]},
    {id:'payouts',source:'stripe',src:'Payouts',desc:'Transfers to your bank account',rows:612,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Amount',t:'integer'},{n:'Currency',t:'text'},{n:'Status',t:'text'},{n:'Arrival_Date',t:'date'},{n:'Created',t:'timestamp',k:'change'},{n:'Method',t:'text'}]},
    {id:'stripe_products',source:'stripe',src:'Products',desc:'Products you sell',rows:88,key:'Id',change:null,cols:[{n:'Id',t:'text',k:'key'},{n:'Name',t:'text'},{n:'Active',t:'boolean'},{n:'Description',t:'text'},{n:'Created',t:'timestamp'},{n:'Metadata',t:'jsonb',k:'json'}]},
    {id:'contacts',source:'hubspot',src:'Contacts',desc:'People in your CRM',rows:18420,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Email',t:'text'},{n:'Firstname',t:'text'},{n:'Lastname',t:'text'},{n:'Lifecycle_Stage',t:'text'},{n:'Owner_Name',t:'text'},{n:'Company',t:'text'},{n:'CreatedAt',t:'timestamp'},{n:'UpdatedAt',t:'timestamp',k:'change'},{n:'Properties',t:'jsonb',k:'json'}]},
    {id:'companies',source:'hubspot',src:'Companies',desc:'Organizations you work with',rows:2310,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Name',t:'text'},{n:'Domain',t:'text'},{n:'Industry',t:'text'},{n:'Annual_Revenue',t:'numeric'},{n:'Owner_Id',t:'bigint'},{n:'CreatedAt',t:'timestamp'},{n:'UpdatedAt',t:'timestamp',k:'change'}]},
    {id:'deals',source:'hubspot',src:'Deals',desc:'Sales opportunities and their stages',rows:3905,key:'Id',change:'UpdatedAt',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Deal_Name',t:'text'},{n:'Deal_Stage',t:'text'},{n:'Pipeline',t:'text'},{n:'Amount',t:'numeric'},{n:'Close_Date',t:'date'},{n:'Owner_Name',t:'text'},{n:'CreatedAt',t:'timestamp'},{n:'UpdatedAt',t:'timestamp',k:'change'}]},
    {id:'campaigns_report',source:'googleads',src:'CampaignsReport',desc:'Daily performance by campaign',rows:46880,key:'Id',change:'Date',cols:[{n:'Id',t:'bigint',k:'key'},{n:'Campaign_Name',t:'text'},{n:'Date',t:'date',k:'change'},{n:'Impressions',t:'integer'},{n:'Clicks',t:'integer'},{n:'Cost',t:'numeric'},{n:'Conversions',t:'numeric'},{n:'Network',t:'text'}]},
    {id:'campaign_budgets',source:'googleads',src:'CampaignBudgets',desc:'Daily budgets of your campaigns',rows:86,key:'Id',change:null,cols:[{n:'Id',t:'bigint',k:'key'},{n:'Name',t:'text'},{n:'Amount',t:'numeric'},{n:'Delivery_Method',t:'text'},{n:'Status',t:'text'}]},
    {id:'charges',source:'stripe',src:'Charges',desc:'Payments taken from customers',rows:61204,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Customer_Id',t:'text'},{n:'Amount',t:'integer'},{n:'Currency',t:'text'},{n:'Payment_Method',t:'text'},{n:'Paid',t:'boolean'},{n:'Refunded',t:'boolean'},{n:'Created',t:'timestamp',k:'change'},{n:'Description',t:'text'}]},
    {id:'customers',source:'stripe',src:'Customers',desc:'People and companies you bill',rows:12730,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Email',t:'text'},{n:'Name',t:'text'},{n:'Currency',t:'text'},{n:'Delinquent',t:'boolean'},{n:'Created',t:'timestamp',k:'change'}]},
    {id:'subscriptions',source:'stripe',src:'Subscriptions',desc:'Recurring plans of your customers',rows:4118,key:'Id',change:null,cols:[{n:'Id',t:'text',k:'key'},{n:'Customer_Id',t:'text'},{n:'Status',t:'text'},{n:'Currency',t:'text'},{n:'Cancel_At_Period_End',t:'boolean'},{n:'Current_Period_Start',t:'timestamp'},{n:'Current_Period_End',t:'timestamp'},{n:'Created',t:'timestamp'}]},
    {id:'subscription_items',source:'stripe',src:'SubscriptionItems',desc:'Prices and quantities inside a subscription',rows:5230,key:'Id',change:null,cols:[{n:'Id',t:'text',k:'key'},{n:'Subscription_Id',t:'text'},{n:'Price_Id',t:'text'},{n:'Quantity',t:'integer'},{n:'Created',t:'timestamp'}]},
    {id:'prices',source:'stripe',src:'Prices',desc:'How much and how often you charge',rows:164,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Product_Id',t:'text'},{n:'Unit_Amount',t:'integer'},{n:'Currency',t:'text'},{n:'Recurring_Interval',t:'text'},{n:'Active',t:'boolean'},{n:'Created',t:'timestamp',k:'change'}]},
    {id:'balance_transactions',source:'stripe',src:'BalanceTransactions',desc:'Every movement on your Stripe balance',rows:148300,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Type',t:'text'},{n:'Amount',t:'integer'},{n:'Fee',t:'integer'},{n:'Net',t:'integer'},{n:'Currency',t:'text'},{n:'Created',t:'timestamp',k:'change'}]},
    {id:'payment_intents',source:'stripe',src:'PaymentIntents',desc:'Attempts to collect a payment',rows:66120,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Customer_Id',t:'text'},{n:'Amount',t:'integer'},{n:'Currency',t:'text'},{n:'Status',t:'text'},{n:'Created',t:'timestamp',k:'change'}]},
    {id:'plans',source:'stripe',src:'Plans',desc:'Legacy recurring plans',rows:22,key:'Id',change:null,cols:[{n:'Id',t:'text',k:'key'},{n:'Product_Id',t:'text'},{n:'Amount',t:'integer'},{n:'Interval',t:'text'},{n:'Active',t:'boolean'}]},
    {id:'coupons',source:'stripe',src:'Coupons',desc:'Discounts you offer',rows:31,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Name',t:'text'},{n:'Percent_Off',t:'numeric'},{n:'Amount_Off',t:'integer'},{n:'Duration',t:'text'},{n:'Created',t:'timestamp',k:'change'}]},
    {id:'tax_rates',source:'stripe',src:'TaxRates',desc:'Tax rates applied to invoices',rows:9,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Display_Name',t:'text'},{n:'Percentage',t:'numeric'},{n:'Active',t:'boolean'},{n:'Created',t:'timestamp',k:'change'}]},
    {id:'invoice_line_items',source:'stripe',src:'InvoiceLineItems',desc:'Lines on your invoices',rows:74210,key:'Id',change:null,cols:[{n:'Id',t:'text',k:'key'},{n:'Invoice_Id',t:'text'},{n:'Description',t:'text'},{n:'Amount',t:'integer'},{n:'Quantity',t:'integer'},{n:'Period_Start',t:'timestamp'}]},
    {id:'invoice_payments',source:'stripe',src:'InvoicePayments',desc:'Payments applied to invoices',rows:27900,key:'Id',change:'Created',cols:[{n:'Id',t:'text',k:'key'},{n:'Invoice_Id',t:'text'},{n:'Amount_Paid',t:'integer'},{n:'Status',t:'text'},{n:'Created',t:'timestamp',k:'change'}]},
    /* Salesforce and a PostgreSQL database: the concept's other connections had datasets but no tables to add more from
       (user, 2026-12-08: «чому немає кнопки додати датасет») */
    {id:'accounts',source:'salesforce',src:'Account',desc:'Companies you sell to',rows:4210,key:'Id',change:'LastModifiedDate',cols:[{n:'Id',t:'text',k:'key'},{n:'Name',t:'text'},{n:'Industry',t:'text'},{n:'Type',t:'text'},{n:'BillingCountry',t:'text'},{n:'AnnualRevenue',t:'numeric'},{n:'NumberOfEmployees',t:'integer'},{n:'Owner_Id',t:'text'},{n:'CreatedDate',t:'timestamp'},{n:'LastModifiedDate',t:'timestamp',k:'change'}]},
    {id:'opportunities',source:'salesforce',src:'Opportunity',desc:'Deals in your pipeline',rows:2904,key:'Id',change:'LastModifiedDate',cols:[{n:'Id',t:'text',k:'key'},{n:'Name',t:'text'},{n:'StageName',t:'text'},{n:'Amount',t:'numeric'},{n:'Probability',t:'integer'},{n:'CloseDate',t:'date'},{n:'IsWon',t:'boolean'},{n:'IsClosed',t:'boolean'},{n:'Account_Id',t:'text'},{n:'Owner_Id',t:'text'},{n:'LastModifiedDate',t:'timestamp',k:'change'}]},
    {id:'campaign_stats',source:'salesforce',src:'CampaignMember',desc:'Who each campaign reached',rows:15880,key:'Id',change:'LastModifiedDate',cols:[{n:'Id',t:'text',k:'key'},{n:'Campaign_Id',t:'text'},{n:'Lead_Id',t:'text'},{n:'Status',t:'text'},{n:'HasResponded',t:'boolean'},{n:'FirstRespondedDate',t:'date'},{n:'LastModifiedDate',t:'timestamp',k:'change'}]},
    {id:'leads',source:'salesforce',src:'Lead',desc:'People not yet qualified',rows:9310,key:'Id',change:'LastModifiedDate',cols:[{n:'Id',t:'text',k:'key'},{n:'Company',t:'text'},{n:'Status',t:'text'},{n:'LeadSource',t:'text'},{n:'Industry',t:'text'},{n:'IsConverted',t:'boolean'},{n:'CreatedDate',t:'timestamp'},{n:'LastModifiedDate',t:'timestamp',k:'change'}]},
    {id:'sf_contacts',source:'salesforce',src:'Contact',desc:'People at your accounts',rows:12840,key:'Id',change:'LastModifiedDate',cols:[{n:'Id',t:'text',k:'key'},{n:'Account_Id',t:'text'},{n:'Title',t:'text'},{n:'Department',t:'text'},{n:'MailingCountry',t:'text'},{n:'CreatedDate',t:'timestamp'},{n:'LastModifiedDate',t:'timestamp',k:'change'}]},
    {id:'cases',source:'salesforce',src:'Case',desc:'Support cases',rows:6120,key:'Id',change:'LastModifiedDate',cols:[{n:'Id',t:'text',k:'key'},{n:'Subject',t:'text'},{n:'Status',t:'text'},{n:'Priority',t:'text'},{n:'Origin',t:'text'},{n:'Account_Id',t:'text'},{n:'ClosedDate',t:'timestamp'},{n:'CreatedDate',t:'timestamp'},{n:'LastModifiedDate',t:'timestamp',k:'change'}]},
    {id:'campaigns',source:'salesforce',src:'Campaign',desc:'Marketing campaigns',rows:140,key:'Id',change:'LastModifiedDate',cols:[{n:'Id',t:'text',k:'key'},{n:'Name',t:'text'},{n:'Type',t:'text'},{n:'Status',t:'text'},{n:'BudgetedCost',t:'numeric'},{n:'ActualCost',t:'numeric'},{n:'StartDate',t:'date'},{n:'EndDate',t:'date'},{n:'LastModifiedDate',t:'timestamp',k:'change'}]},
    {id:'orders',source:'postgres',src:'orders',desc:'Orders placed in the app',rows:248300,key:'Id',change:'updated_at',cols:[{n:'Id',t:'bigint',k:'key'},{n:'customer_id',t:'bigint'},{n:'status',t:'text'},{n:'total',t:'numeric'},{n:'currency',t:'text'},{n:'placed_at',t:'timestamp'},{n:'updated_at',t:'timestamp',k:'change'}]},
    {id:'order_items',source:'postgres',src:'order_items',desc:'The lines of each order',rows:612900,key:'Id',change:'updated_at',cols:[{n:'Id',t:'bigint',k:'key'},{n:'order_id',t:'bigint'},{n:'product_id',t:'bigint'},{n:'quantity',t:'integer'},{n:'unit_price',t:'numeric'},{n:'updated_at',t:'timestamp',k:'change'}]},
    {id:'app_users',source:'postgres',src:'users',desc:'Accounts in the app',rows:31200,key:'Id',change:'updated_at',cols:[{n:'Id',t:'bigint',k:'key'},{n:'email',t:'text'},{n:'plan',t:'text'},{n:'country',t:'text'},{n:'signed_up_at',t:'timestamp'},{n:'updated_at',t:'timestamp',k:'change'}]},
    {id:'events',source:'postgres',src:'events',desc:'Product events',rows:4820000,key:'Id',change:'created_at',cols:[{n:'Id',t:'bigint',k:'key'},{n:'user_id',t:'bigint'},{n:'name',t:'text'},{n:'properties',t:'jsonb',k:'json'},{n:'created_at',t:'timestamp',k:'change'}]}
  ];

  /* the connectors the catalog knows, by the name the Connections page uses */
  var SOURCE_OF = { HubSpot: 'hubspot', Stripe: 'stripe', 'Google Ads': 'googleads', Salesforce: 'salesforce', PostgreSQL: 'postgres' };

  /* a source the catalog has no tables for (71 of the 76): tables made for it once, so every connection comes with its
     datasets (user, 2026-12-09: «повністю пропрацюй з емпті стану як додається конекшн» — MySQL connected with nothing).
     A database (IT Operations) gets the app tables the PostgreSQL one has; any other service three tables of its own. */
  var GENERIC = [
    { id: 'records', src: 'Records', desc: 'Its main records', rows: 12480, key: 'Id', change: 'UpdatedAt',
      cols: [{ n: 'Id', t: 'text', k: 'key' }, { n: 'Name', t: 'text' }, { n: 'Status', t: 'text' }, { n: 'Owner', t: 'text' }, { n: 'Amount', t: 'numeric' }, { n: 'CreatedAt', t: 'timestamp' }, { n: 'UpdatedAt', t: 'timestamp', k: 'change' }] },
    { id: 'users', src: 'Users', desc: 'People in the account', rows: 840, key: 'Id', change: 'UpdatedAt',
      cols: [{ n: 'Id', t: 'text', k: 'key' }, { n: 'Email', t: 'text' }, { n: 'Name', t: 'text' }, { n: 'Role', t: 'text' }, { n: 'CreatedAt', t: 'timestamp' }, { n: 'UpdatedAt', t: 'timestamp', k: 'change' }] },
    { id: 'activity', src: 'Activity', desc: 'What happened, day by day', rows: 96300, key: 'Id', change: 'CreatedAt',
      cols: [{ n: 'Id', t: 'text', k: 'key' }, { n: 'User_Id', t: 'text' }, { n: 'Type', t: 'text' }, { n: 'Value', t: 'numeric' }, { n: 'CreatedAt', t: 'timestamp', k: 'change' }] }
  ];
  function madeFor(connector) {
    var k = (IK.DS_CONNECTORS || []).filter(function (c) { return c.name === connector; })[0];
    if (!k) return null;
    var slug = connector.toLowerCase().replace(/[^a-z0-9]+/g, '');
    var db = (k.cats || []).indexOf('IT Operations') !== -1;
    var base = db ? CATALOG.filter(function (t) { return t.source === 'postgres'; }) : GENERIC;
    base.forEach(function (t) { CATALOG.push(Object.assign({}, t, { id: slug + '_' + t.id, base: t.id, source: slug }));   /* base: the dataset's name, without the source */ });
    SOURCE_OF[connector] = slug;
    return slug;
  }
  IK.dsCatalogOf = function (connector) {
    var s = SOURCE_OF[connector] || madeFor(connector);
    return s ? CATALOG.filter(function (t) { return t.source === s; }) : [];
  };
  /* the sources a dataset can come from here, in the order the picker shows them */
  IK.DS_SOURCES = Object.keys(SOURCE_OF);
  IK.dsTable = function (id) { return CATALOG.filter(function (t) { return t.id === id; })[0] || null; };

  IK.dsIsLocked = function (c) { return c.k === 'key' || c.k === 'change'; };
  function isNumber(t) { return t === 'bigint' || t === 'integer' || t === 'numeric'; }
  function isDate(t) { return t === 'date' || t === 'timestamp'; }
  IK.dsIsNumber = isNumber;
  IK.dsTypeOf = function (t) {
    if (isNumber(t)) return 'number';
    if (isDate(t)) return 'date';
    if (t === 'boolean') return 'boolean';
    if (t === 'jsonb') return 'json';
    return 'text';
  };

  /* Columns are grouped only to find them: measures (numbers), keys, time, dimensions (the rest). */
  IK.DS_GROUPS = [['value', 'Measures'], ['key', 'Keys'], ['time', 'Time'], ['dim', 'Dimensions']];
  IK.dsRoleOf = function (c) {
    if (c.k === 'key') return 'key';
    if (isDate(c.t)) return 'time';
    if (isNumber(c.t) && !/(^|_)id$/i.test(c.n) && !/[a-z]Id$/.test(c.n)) return 'value';
    return 'dim';
  };

  /* "Load data for": [value, label, share of the rows that remain]; "Refresh rate": [value, label, on this plan] */
  IK.DS_HIST = [['1', 'Last month', 0.02], ['3', 'Last 3 months', 0.05], ['6', 'Last 6 months', 0.1],
    ['12', 'Last 12 months', 0.2], ['24', 'Last 24 months', 0.4], ['all', 'All data', 1]];
  IK.DS_RATES = [['never', 'Never', true], ['15m', 'Every 15 minutes', false], ['30m', 'Every 30 minutes', false],
    ['1h', 'Every hour', false], ['2h', 'Every 2 hours', false], ['3h', 'Every 3 hours', false],
    ['4h', 'Every 4 hours', true], ['12h', 'Every 12 hours', true], ['24h', 'Every 24 hours', true]];
  IK.DS_LARGE_LOAD = 200000;
  /* a dataset is queried as prep.<id>: the same table of a second account takes that connection's name, on every page
     that saves one (Data Sources, Metrics) */
  IK.dsUniqueId = function (id, connection, datasets) {
    /* another connection's table of the same name → its connection as a suffix; a second dataset of the same table → _2, _3 */
    var ids = (datasets || []).map(function (x) { return x.id; });
    var other = (datasets || []).some(function (x) { return x.id === id && x.connection !== connection; });
    var base = other ? id + '_' + String(connection).toLowerCase().replace(/[^a-z0-9]+/g, '_') : id;
    if (ids.indexOf(base) === -1) return base;
    for (var n = 2; ids.indexOf(base + '_' + n) !== -1; n++);
    return base + '_' + n;
  };

  IK.dsDateColumn = function (cols) {
    return cols.filter(function (c) { return c.k === 'change' && isDate(c.t); })[0] ||
      cols.filter(function (c) { return isDate(c.t); })[0] || null;
  };
  IK.dsFilteredRows = function (t, hist) {
    var h = IK.DS_HIST.filter(function (x) { return x[0] === hist; })[0];
    var share = IK.dsDateColumn(t.cols) && h ? h[2] : 1;
    return Math.max(1, Math.round(t.rows * share));
  };
  IK.dsStrategy = function (t) {
    if (t.key && t.change) return { kind: 'cursor' };
    return { kind: 'full', reason: t.key ? 'No change column' : 'No primary key' };
  };

  IK.DS_DESCRIPTIONS = {
    Id: 'Unique identifier of the record', CreatedAt: 'When the record was created',
    UpdatedAt: 'When the record last changed at the source', Created: 'When the record was created',
    Date: 'Day the figures belong to', Cost: 'Spend in the account currency', Properties: 'Extra properties as JSON',
    Email: 'Email address', Amount: 'Amount in the record’s currency',
    Impressions: 'How many times an ad was shown', Clicks: 'Clicks on the ad', Conversions: 'Conversions attributed by Google',
    Lifecycle_Stage: 'Where the contact is in your funnel', Subject: 'Subject line', Paid: 'True once the charge succeeded',
    Metadata: 'Extra fields as JSON', LegacyScore: 'Old scoring value'
  };

  /* ── the datasets the demo starts with, per connection label (the Connections page seed) ──
     mode: auto — made by Insightis for the built-in metrics of a source, as it connects; manual — Create Dataset.
     status: ready · loading (pct) · queued · failed (error) · stale (the source changed its schema; a full reload
     is queued). last: when the last load finished, as text ('Never'); lastAt: as a time — shown as the connections' Last
     check is (IK.dsLast → IK.dsRelTime), so one format */
  var NOW = Date.now(), MIN = 60e3, HR = 3600e3, DAY = 24 * HR;
  function TODAY(hh, mm) { var t = new Date(); t.setHours(hh, mm, 0, 0); return t.getTime(); }
  IK.DS_SEED_DATASETS = [
    { id: 'contacts', connection: 'Marketing Hub', connector: 'HubSpot', origin: 'Contacts', rows: 18420, cols: 10, mode: 'auto', status: 'ready', last: '2 hours ago', lastAt: NOW - HR * 2, rate: '24h', hist: '12', metrics: ['Contacts created', 'Lead to customer rate'] },
    { id: 'companies', connection: 'Marketing Hub', connector: 'HubSpot', origin: 'Companies', rows: 2310, cols: 8, mode: 'auto', status: 'loading', pct: 62, last: 'Nov 24', lastAt: NOW - DAY * 14, rate: '24h', hist: 'all', metrics: [] },
    { id: 'deals', connection: 'Marketing Hub', connector: 'HubSpot', origin: 'Deals', rows: 3905, cols: 6, mode: 'manual', status: 'stale', last: 'Today, 03:21', lastAt: TODAY(3, 21), rate: '24h', hist: '12', metrics: ['Pipeline value'], note: 'HubSpot added the property hs_forecast_amount. A full reload is queued for the next run' },
    { id: 'charges', connection: 'Stripe Payments', connector: 'Stripe', origin: 'Charges', rows: 61204, cols: 9, mode: 'auto', status: 'failed', last: '1 day ago', lastAt: NOW - HR * 26, rate: '24h', hist: '24', metrics: ['Revenue', 'Refund rate', 'Average order value'], error: 'Stripe rejected the request: API key expired or revoked (HTTP 401)',
      errors: [{ at: 'Today, 03:20', msg: 'Stripe rejected the request: API key expired or revoked (HTTP 401)' }, { at: 'Yesterday, 03:20', msg: 'Stripe rejected the request: API key expired or revoked (HTTP 401)' }] },
    { id: 'customers', connection: 'Stripe Payments', connector: 'Stripe', origin: 'Customers', rows: 12730, cols: 6, mode: 'auto', status: 'ready', last: '1 day ago', lastAt: NOW - HR * 26, rate: '24h', hist: 'all', metrics: ['New customers'] },
    { id: 'subscriptions', connection: 'Stripe Payments', connector: 'Stripe', origin: 'Subscriptions', rows: 4118, cols: 8, mode: 'auto', status: 'ready', last: 'Nov 22', lastAt: NOW - DAY * 16, rate: 'never', hist: 'all', metrics: ['MRR', 'Churn rate', 'Active subscriptions', 'ARPU'] },
    { id: 'accounts', connection: 'Main CRM', connector: 'Salesforce', origin: 'Account', rows: 4210, cols: 14, mode: 'auto', status: 'ready', last: '32 min ago', lastAt: NOW - MIN * 32, rate: '24h', hist: 'all', metrics: ['Accounts by industry', 'New accounts'] },
    { id: 'opportunities', connection: 'Main CRM', connector: 'Salesforce', origin: 'Opportunity', rows: 2904, cols: 18, mode: 'auto', status: 'ready', last: '32 min ago', lastAt: NOW - MIN * 32, rate: '24h', hist: '12', metrics: ['Pipeline value', 'Win rate', 'Deals closed', 'Average deal size', 'Sales cycle'] },
    { id: 'tickets', connection: 'Support Hub', connector: 'HubSpot', origin: 'Tickets', rows: 5812, cols: 10, mode: 'auto', status: 'ready', last: '40 min ago', lastAt: NOW - MIN * 40, rate: '24h', hist: '12', metrics: ['Tickets opened', 'Time to first reply'] },
    /* a database's tables, made as it connected — no connection is without datasets (user, 2026-12-08: «не може такого бути») */
    { id: 'orders', connection: 'Production DB', connector: 'PostgreSQL', origin: 'orders', rows: 248300, cols: 7, mode: 'auto', status: 'ready', last: '2 hours ago', lastAt: NOW - HR * 2, rate: '12h', hist: '12', metrics: [] },
    { id: 'app_users', connection: 'Production DB', connector: 'PostgreSQL', origin: 'users', rows: 31200, cols: 6, mode: 'auto', status: 'ready', last: '2 hours ago', lastAt: NOW - HR * 2, rate: '12h', hist: 'all', metrics: [] },
    { id: 'campaign_stats', connection: 'Main CRM', connector: 'Salesforce', origin: 'CampaignMember', rows: 15880, cols: 7, mode: 'manual', status: 'queued', last: 'Never', rate: '12h', hist: '6', metrics: [] }
  ];
  /* the datasets of the connections others shared with the person (IK.wsSharedConnections — the workspaces' seed), by
     their connection's label: the owner's, read-only here, never in the person's store (user, 2026-12-09: «чому в тебе в
     датасетах і метриках нема прикладів пошерених айтемів?»). Ids of their own, so none meets one of the person's.
       IK.dsSharedDatasets(rows) → the datasets of those shared rows (none for a row not in the seed) */
  IK.DS_SHARED_DATASETS = [
    { id: 'campaign_contacts', tableId: 'contacts', connection: 'Campaigns HubSpot', connector: 'HubSpot', origin: 'Contacts', rows: 9640, cols: 10, mode: 'auto', status: 'ready', lastAt: NOW - MIN * 40, rate: '24h', hist: '12', metrics: ['New contacts'] },
    { id: 'marketing_emails', connection: 'Campaigns HubSpot', connector: 'HubSpot', origin: 'Marketing Emails', rows: 1284, cols: 8, mode: 'auto', status: 'ready', lastAt: NOW - MIN * 40, rate: '24h', hist: '12', metrics: ['Email open rate'] },
    { id: 'campaign_deals', tableId: 'deals', connection: 'Campaigns HubSpot', connector: 'HubSpot', origin: 'Deals', rows: 2170, cols: 6, mode: 'manual', status: 'ready', lastAt: NOW - MIN * 40, rate: '24h', hist: '24', metrics: ['Revenue', 'MRR growth'] },
    { id: 'web_sessions', connection: 'Website analytics', connector: 'Google Analytics', origin: 'Sessions', rows: 412800, cols: 7, mode: 'auto', status: 'ready', lastAt: NOW - HR * 3, rate: '12h', hist: '12', metrics: ['Sessions'] },
    { id: 'web_conversions', connection: 'Website analytics', connector: 'Google Analytics', origin: 'Conversions', rows: 18350, cols: 6, mode: 'auto', status: 'ready', lastAt: NOW - HR * 3, rate: '12h', hist: '12', metrics: ['Conversion rate'] },
    { id: 'jira_issues', connection: 'Campaign tasks', connector: 'Jira Software Cloud', origin: 'Issues', rows: 3920, cols: 12, mode: 'auto', status: 'ready', lastAt: NOW - MIN * 20, rate: '1h', hist: 'all', metrics: ['Overdue tasks'] },
    { id: 'jira_sprints', connection: 'Campaign tasks', connector: 'Jira Software Cloud', origin: 'Sprints', rows: 148, cols: 6, mode: 'auto', status: 'ready', lastAt: NOW - MIN * 20, rate: '1h', hist: 'all', metrics: ['Sprint velocity'] },
    { id: 'qb_invoices', connection: 'Company books', connector: 'QuickBooks', origin: 'Invoice', rows: 7215, cols: 11, mode: 'auto', status: 'ready', lastAt: NOW - HR * 9, rate: '24h', hist: '24', metrics: ['Invoices paid', 'Accounts receivable'] },
    { id: 'qb_payments', connection: 'Company books', connector: 'QuickBooks', origin: 'Payment', rows: 6480, cols: 7, mode: 'manual', status: 'ready', lastAt: NOW - HR * 9, rate: '24h', hist: '24', metrics: [] }
  ];
  /* ── the Many world (the review switch Data = Many, wdata= in the URL). ONE world, not a workspace's own: a
     connection a workspace shows in Many is the person's own connection on Data Sources, or one shared with them
     there — never something that lives in a workspace alone (user, 2026-12-17: «Так не може бути, що якісь
     дата-сервіси живуть тільки в workspaces»). The switch is live, so every read asks the URL. */
  IK.dsMany = function () {
    try { return new URLSearchParams(location.search).get('wdata') === 'many'; } catch (e) { return false; }
  };
  function originOf(t) { return t.replace(/_/g, ' ').replace(/^./, function (m) { return m.toUpperCase(); }); }
  /* [source, the name a team gives the account, its tables] */
  var MANY_OWN = [
    ['Redshift', 'EU replica', ['orders_eu', 'customers_eu', 'refunds_eu', 'shipments']],
    ['Snowflake', 'Warehouse — finance', ['gl_entries', 'invoices_wh', 'budget_lines']],
    ['BigQuery', 'Product events', ['events_daily', 'sessions_bq', 'funnels', 'retention', 'feature_use']],
    ['Zendesk', 'Support desk', ['tickets_all', 'satisfaction', 'agents']],
    ['Jira Software Cloud', 'Delivery board', ['issues_own', 'sprints_own', 'releases']],
    ['Shopify', 'Online store', ['store_orders', 'products', 'store_customers', 'discounts']],
    ['Google Ads', 'Search campaigns', ['ad_spend', 'keywords', 'ad_groups']],
    ['Mailchimp', 'Newsletters', ['campaigns_sent', 'audience', 'clicks']],
    ['MySQL', 'Legacy billing', ['subscriptions_old', 'payments_old', 'plans_old']],
    ['Amazon S3', 'Exports bucket', ['exports_csv', 'archives']],
    ['Notion', 'Team wiki', ['pages', 'tasks']],
    ['Amplitude', 'Product analytics', ['amp_events', 'amp_cohorts', 'amp_funnels']],
    ['Intercom', 'In-app messages', ['conversations', 'contacts_ic']]
  ];
  var MANY_SHARED = [
    ['Pipedrive', 'Partner pipeline', ['partner_accounts', 'partner_deals', 'partner_leads']],
    ['QuickBooks', 'Books — EU entity', ['qb_invoices_eu', 'qb_expenses_eu']],
    ['Airtable', 'Campaign tracker', ['campaign_rows', 'assets']],
    ['Asana', 'Marketing plan', ['asana_tasks', 'asana_projects']],
    ['Google Analytics', 'Site — EMEA', ['ga_sessions_emea', 'ga_pages_emea', 'ga_sources']],
    ['Slack', 'Team channels', ['messages', 'channels']],
    ['WooCommerce', 'Store billing', ['store_charges', 'store_payouts', 'store_disputes']],
    ['Marketo', 'Partner marketing', ['partner_contacts', 'partner_emails']],
    ['Zoom', 'Webinars', ['webinars', 'attendees']]
  ];
  /* one metric definition per table of the first two tables — what a shared connection brings with it */
  function manyDefs(c) {
    return c[2].slice(0, c[2].length > 2 ? 2 : 1).map(function (t) {
      return { name: originOf(t) + ' count', alias: '@' + t + '_count', desc: 'Rows in ' + t + ' in the period' };
    });
  }
  var MANY_BROKEN = 'Zendesk rejected the request: the token expired (HTTP 401)';
  IK.DS_MANY_CONNECTIONS = MANY_OWN.map(function (c, i) {
    var broken = i === 3;
    return { name: c[0], label: c[1], status: broken ? 'error' : 'active',
      desc: 'Added when the team grew — ' + c[2].length + (c[2].length === 1 ? ' table' : ' tables'),
      lastSync: NOW - (i + 1) * 2 * HR, willFail: broken || undefined, error: broken ? MANY_BROKEN : undefined };
  });
  /* the connections the Marketing owner shares in the Many world — the shape a workspace's connection has */
  IK.DS_MANY_SHARED_CONNECTIONS = MANY_SHARED.map(function (c, i) {
    return { id: 'mshared-' + i, name: c[0], label: c[1], lastSync: NOW - (i + 2) * 3 * HR,
      desc: 'Shared with the EMEA team — ' + c[2].length + (c[2].length === 1 ? ' table' : ' tables'),
      metrics: manyDefs(c) };
  });
  function manyRows(defs, shared) {
    var out = [];
    defs.forEach(function (c, i) {
      var names = shared ? manyDefs(c).map(function (m) { return m.name; }) : [];
      c[2].forEach(function (t, j) {
        var loading = !shared && i === 2 && j === 1, failed = !shared && i === 3;
        out.push({ id: t, connection: c[1], connector: c[0], origin: originOf(t),
          rows: 1200 + i * 830 + j * 117, cols: 5 + ((i + j) % 9), mode: j % 3 === 0 ? 'manual' : 'auto',
          status: loading ? 'loading' : failed ? 'failed' : 'ready', pct: loading ? 48 : undefined,
          last: failed ? '1 day ago' : (j + 1) * 3 + ' hours ago', lastAt: NOW - (failed ? 26 : (j + 1) * 3) * HR,
          error: failed ? MANY_BROKEN : undefined, rate: '12h', hist: '12',
          metrics: names[j] ? [names[j]] : [] });
      });
    });
    return out;
  }
  IK.DS_MANY_DATASETS = manyRows(MANY_OWN, false);
  IK.DS_MANY_SHARED_DATASETS = manyRows(MANY_SHARED, true);
  /* what those connections are there to measure: the person's own metrics, in the very store Metrics writes — a
     Many world has more to count, not only more tables (user, 2026-12-17: «Так, додай»). Two connections bring
     none (a bucket of exports, a wiki): a connection without a metric is a real state and stays visible.
     [connection, name, alias, category, kind, table, value, trend, definition, added (false → in the library only)] */
  var MANY_MX = [
    ['EU replica', 'Orders — EU', 'orders_eu_count', 'Sales', 'Count', 'orders_eu', '8,420', 9, 'Orders placed in the EU entity in the period.', true],
    ['EU replica', 'Refund rate — EU', 'refund_rate_eu', 'Finance', 'Percentage', 'refunds_eu', '1.2%', 3, 'Refunded amount, of everything charged in the EU entity.', true],
    ['EU replica', 'Shipments sent', 'shipments_sent', 'Sales', 'Count', 'shipments', null, 6, 'Shipments that left the warehouse in the period.', false],
    ['Warehouse — finance', 'Budget variance', 'budget_variance', 'Finance', 'Percentage', 'budget_lines', '-3.4%', 4, 'Spend against the budget for the period.', true],
    ['Warehouse — finance', 'Invoices posted', 'invoices_posted', 'Finance', 'Count', 'invoices_wh', null, 7, 'Invoices posted to the ledger in the period.', false],
    ['Product events', 'Daily active users', 'daily_active_users', 'Product', 'Count', 'events_daily', '24,118', 13, 'People who used the product on an average day.', true],
    ['Product events', 'Feature adoption', 'feature_adoption', 'Product', 'Percentage', 'feature_use', '38%', 5, 'Active users who used the feature at least once.', true],
    ['Product events', '30-day retention', 'retention_30d', 'Product', 'Percentage', 'retention', null, 8, 'People still active 30 days after signing up.', false],
    ['Support desk', 'Tickets solved', 'tickets_solved', 'Support', 'Count', 'tickets_all', '1,204', 10, 'Tickets closed in the period.', true],
    ['Support desk', 'Customer satisfaction', 'csat', 'Support', 'Percentage', 'satisfaction', '92%', 2, 'Positive answers, of every answer to the survey.', true],
    ['Delivery board', 'Sprint velocity', 'sprint_velocity_own', 'Product', 'Count', 'sprints_own', '38', 6, 'Story points finished per sprint.', true],
    ['Delivery board', 'Open issues', 'open_issues', 'Product', 'Count', 'issues_own', null, 9, 'Issues not yet closed.', false],
    ['Online store', 'Store revenue', 'store_revenue', 'Finance', 'Value', 'store_orders', '$96.4K', 12, 'Paid orders in the store, net of refunds.', true],
    ['Online store', 'Basket size', 'basket_size', 'Sales', 'Value', 'store_orders', null, 5, 'The mean amount of a paid order.', false],
    ['Search campaigns', 'Ad spend', 'ad_spend_total', 'Marketing', 'Value', 'ad_spend', '$18.2K', 8, 'What the campaigns cost in the period.', true],
    ['Search campaigns', 'Cost per lead', 'cost_per_lead', 'Marketing', 'Value', 'ad_spend', null, 4, 'Spend divided by the leads it brought.', false],
    ['Newsletters', 'Click-through rate', 'newsletter_ctr', 'Marketing', 'Percentage', 'clicks', '3.1%', 3, 'Clicks as a share of delivered emails.', true],
    ['Newsletters', 'Audience growth', 'audience_growth', 'Marketing', 'Percentage', 'audience', null, 5, 'Month-over-month change in subscribers.', false],
    ['Legacy billing', 'Legacy MRR', 'legacy_mrr', 'Finance', 'Value', 'subscriptions_old', '$12.8K', 7, 'Monthly recurring revenue still on the old system.', true],
    ['Product analytics', 'Funnel conversion', 'funnel_conversion', 'Product', 'Percentage', 'amp_funnels', '12.6%', 6, 'People who finished the funnel, of those who started it.', true],
    ['Product analytics', 'Cohort retention', 'cohort_retention', 'Product', 'Percentage', 'amp_cohorts', null, 4, 'A cohort still active at the end of the period.', false],
    ['In-app messages', 'Conversations started', 'conversations_started', 'Support', 'Count', 'conversations', '643', 11, 'Conversations people opened in the app.', true]
  ];
  /* verified by the person who owns that part of the data, as the seeded ones are */
  var MANY_MX_VERIFIED = { tickets_solved: { by: 'Oksana Lysenko', at: 'Dec 11' }, store_revenue: { by: 'Andrii Melnyk', at: 'Dec 9' } };
  var manyMx = null;
  IK.dsManyMetrics = function () {
    if (manyMx) return manyMx;
    manyMx = MANY_MX.map(function (r) {
      var conn = MANY_OWN.filter(function (c) { return c[1] === r[0]; })[0];
      return { id: r[2], name: r[1], alias: r[2], source: conn ? conn[0] : r[0], connection: r[0], category: r[3], kind: r[4],
        tables: [r[5]], added: r[9] !== false, active: r[9] !== false, value: r[6] || undefined,
        trend: IK.mxrTrend ? IK.mxrTrend(r[7]) : undefined, desc: r[8],
        fav: r[2] === 'daily_active_users' || undefined, verified: MANY_MX_VERIFIED[r[2]] || undefined };
    });
    return manyMx;
  };
  /* every read of what others shared goes through here, so the Many world reaches Data Sources, Metrics and the
     workspaces alike */
  IK.dsSharedPool = function () {
    return IK.dsMany() ? IK.DS_SHARED_DATASETS.concat(IK.DS_MANY_SHARED_DATASETS) : IK.DS_SHARED_DATASETS;
  };

  /* what a member actually has of a shared connection: the tables its workspaces gave him. With no
     workspaces to read (the approved build), every table of it, as before. Two workspaces sharing the
     same connection add up — the wider pick wins (user, 2026-12-16). */
  IK.dsSharedDatasets = function (rows, list) {
    var out = [];
    (rows || []).forEach(function (c) {
      var k = c.label || c.name;
      var all = IK.dsSharedPool().filter(function (d) { return d.connection === k; });
      var from = { shared: true, by: (c.shared && c.shared.by) || c.by, muted: !!c.muted };
      if (!list) { out = out.concat(all.map(function (d) { return Object.assign({}, from, d); })); return; }
      var ids = {}, every = all.map(function (d) { return d.id; });
      list.forEach(function (w) {
        if (w.role !== 'member' || !w.connections.some(function (x) { return (x.label || x.name) === k; })) return;
        IK.wsPickIds(w, k, every).forEach(function (id) { ids[id] = true; });
      });
      out = out.concat(all.filter(function (d) { return ids[d.id]; }).map(function (d) { return Object.assign({}, from, d); }));
    });
    return out;
  };
  /* the person's own connections in the concept, as Data Sources shows them with its Datasets switch on (for Metrics) */
  var CNOW = Date.now();
  IK.DS_DEMO_CONNECTIONS = [
    { name: 'PostgreSQL', label: 'Production DB', status: 'active', desc: 'Main analytics warehouse, syncs every 6 h', lastSync: CNOW - 2 * 3600e3 },
    { name: 'Salesforce', label: 'Main CRM', status: 'active', desc: 'Deals, contacts & pipeline metrics', lastSync: CNOW - 32 * 60e3 },
    { name: 'Stripe', label: 'Stripe Payments', status: 'error', desc: 'Revenue and subscription data', lastSync: CNOW - 26 * 3600e3, willFail: true, error: 'API key expired or revoked (HTTP 401)' },
    { name: 'HubSpot', label: 'Marketing Hub', status: 'active', desc: 'Campaign performance & lead scoring', lastSync: CNOW - 5 * 3600e3 },
    { name: 'HubSpot', key: 'HubSpot · Support Hub', label: 'Support Hub', status: 'active', desc: 'Tickets, SLAs and the support pipeline', lastSync: CNOW - 40 * 60e3 }
  ];
  /* ── one stored world for the concept (sessionStorage, as the workspaces keep theirs): a dataset added on Data Sources
     is on Metrics, a metric added on Metrics stays after a move — every page of the tab reads and writes the same.
       var st = IK.useShared('datasets', seedFn);  st[0] the value, st[1](next | fn) sets it everywhere
       IK.dsResetData()  back to the sample (Reset Data) */
  var SKEY = 'insightis.ds1.', subs = [], caches = { one: {}, many: {} };
  /* a world of its own for Many (its own store, its own cache): flipping the switch is moving to that world, not
     seeing this one half-filled — and what was changed here is still here on the way back */
  function cacheNow() { return caches[IK.dsMany && IK.dsMany() ? 'many' : 'one']; }
  function skey(k) { return SKEY + (IK.dsMany && IK.dsMany() ? 'many.' : '') + k; }
  function readShared(k, seed) {
    var cache = cacheNow();
    if (k in cache) return cache[k];
    try { var v = JSON.parse(sessionStorage.getItem(skey(k)) || 'null'); if (v) return (cache[k] = v); } catch (e) {}
    return (cache[k] = seed());
  }
  function writeShared(k, v) {
    cacheNow()[k] = v;
    try { sessionStorage.setItem(skey(k), JSON.stringify(v)); } catch (e) {}
    subs.slice().forEach(function (f) { f(k); });
  }
  /* which metrics read a dataset is not stored on it: it is the person's metrics (the shared 'metrics' store, the same
     one Metrics changes) that read its table from its source — so a dataset's "N metrics" is always the list its link
     opens (user, 2026-12-07) */
  IK.useDatasetsWithMetrics = function (datasets) {
    var mx = IK.useShared('metrics', IK.mxSeedMetrics)[0];
    return datasets.map(function (d) {
      return Object.assign({}, d, { metrics: mx.filter(function (m) { return m.added && m.source === d.connector && m.tables.indexOf(d.id) !== -1; }).map(function (m) { return m.name; }) });
    });
  };
  IK.useShared = function (k, seed) {
    var R = window.React, s = R.useState(0), bump = s[1];
    R.useEffect(function () {
      function on(key) { if (key === k) bump(function (n) { return n + 1; }); }
      subs.push(on);
      return function () { subs.splice(subs.indexOf(on), 1); };
    }, [k]);
    var v = readShared(k, seed);
    return [v, function (next) { writeShared(k, typeof next === 'function' ? next(readShared(k, seed)) : next); }];
  };
  /* the same store outside a component (the loads tray's ticker): read, and write a value or a function of the current one */
  IK.sharedRead = function (k, seed) { return readShared(k, seed); };
  IK.sharedWrite = function (k, next, seed) { writeShared(k, typeof next === 'function' ? next(readShared(k, seed)) : next); };
  IK.dsResetData = function () {
    try { Object.keys(sessionStorage).forEach(function (x) { if (x.indexOf(SKEY) === 0) sessionStorage.removeItem(x); }); } catch (e) {}
    caches = { one: {}, many: {} };
  };
  /* ── ONE source of truth for the person's own metrics (user, 2026-12-08: «Yes, unify»): the stored 'metrics' (what
     Metrics adds and removes) over the stored 'datasets' and the stored 'connections'. Every "N metrics" of an own
     connection — Data Sources, a workspace, its dialogs and toasts — and every workspace's Metrics tab count from here.
       IK.ownConnectionOf(m, conns, datasets)  the account a metric reads: its own .connection, else the one whose dataset
                                               holds a table it reads, else the source's first account
       IK.ownMetricsOf(label)                  the added metrics that read that connection
       IK.ownMetricCount(label)                their number
       IK.connMetricN(c, own)                  a connection's count: own → ownMetricCount; another person's → its list */
  IK.ownConnectionOf = function (m, conns, datasets) {
    var labels = (conns || []).filter(function (c) { return c.name === m.source; }).map(function (c) { return c.label || c.name; });
    if (m.connection && labels.indexOf(m.connection) !== -1) return m.connection;
    var d = (datasets || []).filter(function (x) { return (m.tables || []).indexOf(IK.mxrTableOf ? IK.mxrTableOf(x) : x.id) !== -1 && labels.indexOf(x.connection) !== -1; })[0];
    return d ? d.connection : labels[0] || m.source;
  };
  function seedMetrics() { return IK.mxSeedMetrics(); }
  IK.ownMetricsOf = function (label) {
    var mx = readShared('metrics', seedMetrics), ds = readShared('datasets', IK.dsSeedDatasets);
    var cs = IK.ownConnections();
    return mx.filter(function (m) { return m.added && IK.ownConnectionOf(m, cs, ds) === label; });
  };
  IK.ownMetricCount = function (label) { return IK.ownMetricsOf(label).length; };
  IK.connMetricN = function (c, own) {
    if (!c) return 0;
    return own ? IK.ownMetricCount(c.label || c.name) : Array.isArray(c.metrics) ? c.metrics.length : (c.metrics || 0);
  };
  /* ── the person's own connections, stored like the metrics and datasets (user, 2026-12-08: «Yes, unify status»): Data
     Sources writes them (Create, Edit, Disconnect, Reauthorize, a check), Metrics and the workspaces read them — so a
     Reauthorize there is a working account here.
       var cs = IK.useConnections();   cs[0] the list, cs[1](next | fn) sets it everywhere
       IK.ownConnections()             the list now, outside a component */
  IK.dsSeedConnections = function () {
    return IK.DS_DEMO_CONNECTIONS.concat(IK.dsMany() ? IK.DS_MANY_CONNECTIONS : []).map(function (c) { return Object.assign({}, c); });
  };
  IK.useConnections = function () { return IK.useShared('connections', IK.dsSeedConnections); };
  IK.ownConnections = function () { return readShared('connections', IK.dsSeedConnections); };
  /* a stored connection by its label (status, error, lastSync), for a copy kept elsewhere (a workspace's) */
  IK.ownConnectionByLabel = function (label) { return IK.ownConnections().filter(function (c) { return (c.label || c.name) === label; })[0] || null; };
  IK.dsSeedDatasets = function () {
    return IK.DS_SEED_DATASETS.concat(IK.dsMany() ? IK.DS_MANY_DATASETS : []).map(function (d) { return Object.assign({}, d); });
  };

  IK.DS_STATUS_NAMES = { ready: 'Loaded', loading: 'Loading', queued: 'Not loaded yet', failed: 'Last load failed', stale: 'Full reload queued' };
  IK.dsRateLabel = function (v) { var r = IK.DS_RATES.filter(function (x) { return x[0] === v; })[0]; return r ? r[1] : 'Never'; };
  IK.dsHistLabel = function (v) { var r = IK.DS_HIST.filter(function (x) { return x[0] === v; })[0]; return r ? r[1] : 'All data'; };

  var TEXTS = {
    Subject: 'Re: pricing question', Content: 'Customer asks about annual billing.', Pipeline: 'Support',
    Pipeline_Stage: 'Waiting on us', Priority: 'HIGH', Name: 'Starter plan', Description: 'Monthly subscription',
    Direction: 'INCOMING', From_Email: 'dana@northwind.com', To_Email: 'sales@acme.com', Sku: 'ST-100',
    Search_Term: 'crm for small teams', Campaign_Name: 'Brand — Search', Text: 'crm software', Match_Type: 'PHRASE',
    Type: 'SEARCH_STANDARD', Customer_Id: 'cus_Qx81nAa2', Charge_Id: 'ch_3Pq81Zk', Currency: 'USD',
    Reason: 'requested_by_customer', Method: 'standard', Device: 'MOBILE', Network: 'SEARCH',
    Firstname: 'Dana', Lastname: 'Whitfield', Company: 'Northwind Traders',
    Deal_Name: 'Northwind renewal', Payment_Method: 'card', LegacyScore: '12|a'
  };
  var ROTATING = {
    Owner_Name: ['Dana Whitfield', 'Omar Haddad', 'Lena Novak'],
    Email: ['dana.whitfield@acme.com', 'omar.haddad@northwind.com', 'lena.novak@globex.io'], Lifecycle_Stage: ['lead', 'customer', 'opportunity'],
    Deal_Stage: ['qualified', 'closedwon', 'proposal'], Status: ['active', 'pending', 'active'],
    Campaign_Name: ['Brand — Search', 'Retargeting', 'Summer promo']
  };
  function pad(n) { return n < 10 ? '0' + n : String(n); }
  IK.dsCellValue = function (c, i) {
    var rot = ROTATING[c.n];
    if (rot) return rot[i % 3];
    if (c.k === 'key' && c.t === 'text') return 'in_' + (1000 + i * 7);
    switch (c.t) {
      case 'bigint': return String(10240 + i * 7);
      case 'integer': return (2 + i * 3).toLocaleString('en-US');
      case 'numeric': return (49.9 + i * 12.5).toFixed(2);
      case 'timestamp': return '2026-11-' + pad(24 - i) + ' 09:' + pad(12 + i * 4);
      case 'date': return '2026-11-' + pad(24 - i);
      case 'boolean': return i % 3 ? 'false' : 'true';
      case 'jsonb': return '{…}';
      default: return TEXTS[c.n] || c.n + ' ' + (i + 1);
    }
  };
})();
