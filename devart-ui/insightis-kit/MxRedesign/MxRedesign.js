/* MxRedesign — the Metrics page as Pavel Shytkov's Datasets + Metrics mockup draws it (insightis-frontend,
   Issues/PavelSh/datasets-metrics-mockup, 369fd18d — metrics/my, metrics/library, metrics/details), on the kit's own
   parts. Concept, 2026-12-06: it replaces the approved page behind the ReviewBar's "Version" (status In redesign).

   A metric reads TABLES; a table is a dataset of one of the source's connections (IK.Datasets). A metric has values
   once every table it reads is loaded — "Data needed" in its details says which is missing, loading or failing, and
   New Dataset opens the builder (IK.DatasetBuilder) on that table.

     My metrics  the metrics the person has, grouped by SOURCE (the locked rule 11 of Metrics: a built-in metric is
                 only ever on its source — the mockup grouped by connection): Active switch · name and "Uses <tables>" ·
                 the value with its sparkline (DevartUI Sparkline) or "No data" · Last load (the time, or the badge when something is wrong) · ⋮ (Edit · Duplicate ·
                 Delete). The group's table is a DevartUI Table whose frame is the card (the Metrics / datasets recipe).
     Library     every built-in metric, by source: search, the categories as chips (FilterChips), each card its kind,
                 Add / Added — or "Not connected" where the source is not
     Details     the kit's Metric details (IK.metricDetails on IK.DetailsPanel) with "Data needed" after it (`extra`)

   Kit parts: IK.ListPage's tabs → DevartUI Tabs; Table; Switch; Badge; Button; SearchInput; FilterChips; FilterMenu; RowMenuButton;
   StatusLine and CountDisclosure (ds-bridge until the bundle ships them); IK.ConnectorMark, IK.DsDatasetStatus,
   IK.MetricDetails' builder, IK.MxMetricPicker + IK.MxMetricEditor (Add a metric, Create your own, Edit — the mockup's full screen), IK.DatasetBuilder,
   DevartUI Sparkline. Adding a metric whose source is connected makes the datasets it needs (Auto) and starts their loads.

     h(IK.MxRedesign, { mode: 'filled' | 'none', connections: [{ name, label }], datasets, builder: 'list' | 'tree',
       // My metrics are grouped by connection, and Add Metric is a menu — both settled, so neither is a prop any
       // more (user, 2026-12-16: «оці сегмент-контролі виглядають взагалі зайвими, і треба почистити код»)
       library: 'cards' | 'table',        // the Library as the mockup's grid of cards (default) or tables by source
       shared: IK.mxrSharedOf(ws.list),   // what others shared: read-only groups, one per connection, the Owner filter
       createTick: n, onSaveDataset(d), onDatasets(fn) — the page's setter (Auto datasets, metric links), onLoads(ids) — its tray,
       connectionPanel(c) → { connection: {…known of it}, free, onTest, onAddToWorkspace, … } — the page's own Connection details acts })
       datasets — the page owns them (a load started here shows in the page's tray); createTick — the page's Create Metric                       */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  /* twelve months that read like a metric: a slow drift with a season and a little noise, seeded by n (the old
     generator repeated one sawtooth every five points) */
  function T(n) { var a = []; for (var i = 0; i < 24; i++) { a.push(Math.max(1, n * (1 + .035 * i) + Math.sin(i * .9 + n) * n * .09 + Math.cos(i * 2.3 + n * 1.7) * n * .04)); } return a; }

  /* the built-in metrics of the sources the concept knows; added — the person has it in My metrics */
  IK.MXR_METRICS = [
    { id: 'contacts_created', fav: true, name: 'Contacts created', alias: 'contacts_created', source: 'HubSpot', category: 'Marketing', kind: 'Count', tables: ['contacts'], added: true, active: true, value: '1,284', trend: T(8), desc: 'New contacts added to HubSpot in the period.' },
    { id: 'lead_to_customer', name: 'Lead to customer rate', alias: 'lead_conversion', source: 'HubSpot', category: 'Marketing', kind: 'Percentage', tables: ['contacts'], added: true, active: true, value: '4.2%', trend: T(5), desc: 'Share of leads that became customers.' },
    { id: 'pipeline_value', name: 'Pipeline value', alias: 'pipeline_value', source: 'HubSpot', category: 'Sales', kind: 'Value', tables: ['deals'], added: true, active: true, value: '$1.24M', trend: T(12), desc: 'The amount of every open deal.' },
    { id: 'avg_deal_size', name: 'Average deal size', alias: 'avg_deal_size', source: 'HubSpot', category: 'Sales', kind: 'Value', tables: ['deals', 'line_items'], added: true, active: true, value: '$18.4K', trend: T(9), desc: 'The mean amount of won deals, with their line items.' },
    { id: 'deals_won', name: 'Deals won', alias: 'deals_won', source: 'HubSpot', category: 'Sales', kind: 'Count', tables: ['deals'], added: false, desc: 'Deals moved to Closed won in the period.' },
    { id: 'units_sold', name: 'Units sold', alias: 'units_sold', source: 'HubSpot', category: 'Sales', kind: 'Count', tables: ['line_items'], added: false, desc: 'Quantity of every product on won deals.' },
    { id: 'tickets_opened', name: 'Tickets opened', alias: 'tickets_opened', source: 'HubSpot', category: 'Support', kind: 'Count', tables: ['tickets'], added: true, active: true, value: '312', trend: T(6) /* no definition: it is optional (user, 2026-12-09) */ },
    { id: 'revenue', name: 'Revenue', alias: 'revenue', source: 'Stripe', category: 'Finance', kind: 'Value', tables: ['charges'], added: true, active: true, value: '$412K', trend: T(14), desc: 'Successful charges, net of refunds.' },
    { id: 'mrr', fav: true, name: 'MRR', alias: 'mrr', source: 'Stripe', category: 'Finance', kind: 'Value', tables: ['subscriptions'], added: true, active: true, value: '$86.2K', trend: T(11), desc: 'Monthly recurring revenue of active subscriptions.' },
    { id: 'churn_rate', name: 'Churn rate', alias: 'churn_rate', source: 'Stripe', category: 'Finance', kind: 'Percentage', tables: ['subscriptions', 'customers'], added: true, active: true, value: '2.1%', trend: T(4), desc: 'Customers who cancelled, of all at the start of the period.' },
    { id: 'refund_rate', name: 'Refund rate', alias: 'refund_rate', source: 'Stripe', category: 'Finance', kind: 'Percentage', tables: ['charges', 'refunds'], added: true, active: true, value: '0.8%', trend: T(3), desc: 'Refunded amount, of everything charged.' },
    { id: 'refunds_issued', name: 'Refunds issued', alias: 'refunds_issued', source: 'Stripe', category: 'Finance', kind: 'Value', tables: ['refunds'], added: false, desc: 'The amount refunded in the period.' },
    { id: 'new_customers', name: 'New customers', alias: 'new_customers', source: 'Stripe', category: 'Finance', kind: 'Count', tables: ['customers'], added: false, desc: 'Customers created in the period.' },
    { id: 'win_rate', name: 'Win rate', alias: 'win_rate', source: 'Salesforce', category: 'Sales', kind: 'Percentage', tables: ['opportunities'], added: true, active: true, value: '27%', trend: T(7), desc: 'Won opportunities, of all closed.' },
    { id: 'sales_cycle', name: 'Sales cycle length', alias: 'sales_cycle', source: 'Salesforce', category: 'Sales', kind: 'Value', tables: ['deals_archive'], added: true, active: true, custom: true, orphan: true, value: '—', desc: 'Days from first touch to a closed deal.' },
    { id: 'repeat_buyers', name: 'Repeat buyers', alias: 'repeat_buyers', source: 'HubSpot', category: 'Marketing', kind: 'Count', tables: ['campaign_contacts'], added: true, active: true, custom: true, orphan: true, orphanBy: 'Olena Petrenko', value: '—', desc: 'Contacts that bought more than once.' },
    { id: 'accounts_by_industry', name: 'Accounts by industry', alias: 'accounts_by_industry', source: 'Salesforce', category: 'Sales', kind: 'Breakdown', tables: ['accounts'], added: false, desc: 'Accounts split by their industry.' },
    { id: 'cpc', name: 'Cost per click', alias: 'cpc', source: 'Google Ads', category: 'Marketing', kind: 'Value', tables: ['campaigns_report'], added: false, desc: 'Spend divided by clicks.' },
    { id: 'conversions', name: 'Conversions', alias: 'conversions', source: 'Google Ads', category: 'Marketing', kind: 'Count', tables: ['campaigns_report'], added: false, desc: 'Conversions Google attributes to your ads.' }
  ];

  /* a table's dataset, from any connection of the metric's source; its state for a metric */
  /* the catalog table a dataset holds: its id, or — a second connection's copy of a table, its id made unique
     (IK.dsUniqueId: deals_support_hub) — the tableId it keeps */
  IK.mxrTableOf = function (d) { return d.tableId || d.id; };
  function datasetOf(datasets, conns, source, table, pin) {
    var labels = conns.filter(function (c) { return c.name === source; }).map(function (c) { return c.label || c.name; });
    var hits = datasets.filter(function (d) { return IK.mxrTableOf(d) === table && labels.indexOf(d.connection) !== -1; });
    /* a metric added for one connection (Group by Connection's Add Metric) reads that connection's table */
    return (pin && hits.filter(function (d) { return d.connection === pin; })[0]) || hits[0] || null;
  }
  /* when a table last loaded, said as the connections' Last check says it (IK.dsRelTime): a time stamp is formatted, a
     word the data already carries (Never, a date) is kept */
  IK.mxrWhen = function (d) {
    /* the Datasets tab's own words for it (IK.dsLast) — one wording on both pages */
    return d ? IK.dsLast(d) || 'Never' : 'Never';
  };
  function tableState(d) {
    if (!d) return 'missing';
    if (d.status === 'queued' || (d.status === 'loading' && d.last === 'Never')) return 'waiting';
    return d.status === 'failed' ? 'failing' : 'ok';
  }
  IK.mxrReadiness = function (m, datasets, conns) {
    /* shared with the person (IK.mxrSharedOf): the owner's data — nothing of the person's to wait for or fix,
       but the table it reads is named all the same (user, 2026-12-17: «в метриці поширеній не вказано датасет») */
    if (m.shared) {
      var st = (m.tables || []).map(function (t) {
        var d = (IK.dsSharedPool ? IK.dsSharedPool() : IK.DS_SHARED_DATASETS || []).filter(function (x) {
          return x.connection === m.connection && (x.tableId === t || x.id === t);
        })[0] || null;
        /* it is the owner's: whatever opens it reads it and nothing more */
        if (d) d = Object.assign({ shared: true, by: m.shared && m.shared.by, muted: !!(m.shared && m.shared.muted) }, d);
        return { table: t, dataset: d, state: 'ok' };
      }).filter(function (x) { return x.dataset; });
      return { connected: true, ready: true, failing: false, tables: st };
    }
    var connected = conns.some(function (c) { return c.name === m.source; });
    var states = m.tables.map(function (t) { var d = datasetOf(datasets, conns, m.source, t, m.connection); return { table: t, dataset: d, state: tableState(d) }; });
    var ready = connected && states.every(function (s) { return s.state === 'ok' || s.state === 'failing'; });
    return { connected: connected, ready: ready, failing: states.some(function (s) { return s.state === 'failing'; }), tables: states };
  };

  /* the rest of the library — the mockup's 110 built-in metrics (data/metrics.ts), its categories folded into the
     four the page names (user, 2026-12-08: «в бібліотеці їх мало бути значно більше»); none of them added at the start */
  IK.MXR_METRICS = IK.MXR_METRICS.concat([["HubSpot","ARR","hs_saas_arr","Finance","Annual recurring revenue: the total annual contract value across deals.","Value",["deals"]],["HubSpot","Average ACV per deal","hs_saas_avg_acv","Finance","Average annual contract value per deal.","Value",["deals"]],["HubSpot","ACV realization rate","hs_acv_realization_rate","Finance","How much of the headline deal amount turns into annual contract value.","Percentage",["deals"]],["HubSpot","Probability-weighted pipeline value","hs_weighted_pipeline","Sales","Value of open deals weighted by their probability to close.","Value",["deals"]],["HubSpot","Value-weighted win probability","hs_value_weighted_win_probability","Sales","Average win probability of open deals, weighted by deal size.","Percentage",["deals"]],["HubSpot","Pipeline amount-vs-weighted gap","hs_amount_weighted_gap","Sales","The gap between the total value of open deals and their weighted value.","Value",["deals"]],["HubSpot","High-probability pipeline value","hs_high_prob_pipeline","Sales","Value of open deals with a win probability of 80% or more.","Value",["deals"]],["HubSpot","Qualified pipeline value (ACV)","hs_qualified_pipeline_value","Sales","Annual contract value of deals that are past the first meeting.","Value",["deals"]],["HubSpot","Late-stage pipeline value","hs_late_stage_pipeline_value","Sales","Value of deals in the two stages just before close.","Value",["deals"]],["HubSpot","Late-stage share of pipeline value","hs_late_stage_value_share","Sales","Share of the open pipeline value that sits in late stages.","Percentage",["deals"]],["HubSpot","Pipeline scheduled to close in period","hs_pipeline_closing_in_period","Sales","Total value of deals due to close in the selected period.","Value",["deals"]],["HubSpot","Lead-to-customer conversion rate","hs_lead_to_customer_conversion_rate","Sales","Share of all contacts that became customers.","Percentage",["contacts"]],["HubSpot","MQL-or-beyond rate","hs_mql_or_beyond_rate","Sales","Share of contacts that reached marketing qualified lead or further.","Percentage",["contacts"]],["HubSpot","SQL-or-beyond rate","hs_sql_or_beyond_rate","Sales","Share of contacts that reached sales qualified lead or further.","Percentage",["contacts"]],["HubSpot","Opportunity-or-beyond rate","hs_opportunity_or_beyond_rate","Sales","Share of contacts that reached the opportunity stage or further.","Percentage",["contacts"]],["HubSpot","MQL-to-SQL cohort conversion","hs_mql_to_sql_beyond_conversion","Sales","Of the contacts that became MQL, how many went on to SQL or further.","Percentage",["contacts"]],["HubSpot","Contacts in Lead stage","hs_lead_stage_contact_count","Sales","Number of contacts that are currently in the lead stage.","Count",["contacts"]],["HubSpot","Top-deal concentration","hs_top_deal_concentration","Sales","Share of the open pipeline value held by the single largest deal.","Percentage",["deals"]],["HubSpot","Pipeline HHI concentration","hs_pipeline_hhi_concentration","Sales","How concentrated the open pipeline is across deals, from 0 to 10,000.","Index",["deals"]],["HubSpot","Total company annual revenue","hs_total_company_annual_revenue","Sales","Combined annual revenue of the companies in your HubSpot.","Value",["companies"]],["HubSpot","Average company annual revenue","hs_avg_company_annual_revenue","Sales","Average annual revenue per company.","Value",["companies"]],["HubSpot","Largest company by annual revenue","hs_largest_customer_by_annual_revenue","Sales","The company with the highest annual revenue.","Breakdown",["companies"]],["HubSpot","Top open-ticket priority","hs_top_open_ticket_priority","Support","The priority that most open support tickets have.","Breakdown",["tickets"]],["HubSpot","High-priority open-ticket share","hs_high_priority_ticket_share","Support","Share of open support tickets that have high priority.","Percentage",["tickets"]],["Google Ads","Total ad spend","gads_total_cost","Marketing","Total advertising cost.","Value",["campaigns_report"]],["Google Ads","Total conversions value","gads_total_conversions_value","Marketing","Total value attributed to conversions.","Value",["campaigns_report"]],["Google Ads","Average cost per click (CPC)","gads_avg_cpc","Marketing","Average cost per click.","Value",["campaigns_report"]],["Google Ads","Cost per conversion (CPA)","gads_cost_per_conversion","Marketing","Average cost of one conversion.","Value",["campaigns_report"]],["Google Ads","Search channel spend","gads_search_channel_cost","Marketing","Spend on Search campaigns.","Value",["campaigns_report"]],["Google Ads","Performance Max spend","gads_pmax_channel_cost","Marketing","Spend on Performance Max campaigns.","Value",["campaigns_report"]],["Google Ads","Total daily budget","gads_total_daily_budget","Marketing","Sum of the daily budgets you have set.","Value",["campaign_budgets"]],["Google Ads","Total impressions","gads_total_impressions","Marketing","How many times your ads were shown.","Value",["campaigns_report"]],["Google Ads","Total clicks","gads_total_clicks","Marketing","Total clicks on your ads.","Value",["campaigns_report"]],["Google Ads","Total conversions","gads_total_conversions","Marketing","Total conversions from your ads.","Value",["campaigns_report"]],["Google Ads","Total interactions","gads_total_interactions","Marketing","Clicks and other engagements with your ads.","Value",["campaigns_report"]],["Google Ads","Enabled campaign count","gads_enabled_campaign_count","Marketing","Number of campaigns that are enabled.","Count",["campaigns_report"]],["Google Ads","Search channel impressions","gads_search_impressions","Marketing","Impressions on Search campaigns.","Value",["campaigns_report"]],["Google Ads","Distinct search terms","gads_distinct_search_terms","Marketing","Number of different search terms that triggered your ads.","Count",["search_term_view"]],["Google Ads","Click-through rate (CTR %)","gads_ctr_pct","Marketing","Share of impressions that led to a click.","Percentage",["campaigns_report"]],["Google Ads","Conversion rate","gads_conversion_rate_pct","Marketing","Share of clicks that led to a conversion.","Percentage",["campaigns_report"]],["Google Ads","Interaction rate","gads_interaction_rate_pct","Marketing","Share of impressions that led to an interaction.","Percentage",["campaigns_report"]],["Google Ads","Search share of clicks","gads_search_click_share_pct","Marketing","Share of clicks that come from Search campaigns.","Percentage",["campaigns_report"]],["Google Ads","Performance Max share of clicks","gads_pmax_click_share_pct","Marketing","Share of clicks that come from Performance Max.","Percentage",["campaigns_report"]],["Google Ads","Performance Max share of spend","gads_pmax_cost_share_pct","Marketing","Share of spend that goes to Performance Max.","Percentage",["campaigns_report"]],["Google Ads","Search share of impressions","gads_search_impression_share_of_total_pct","Marketing","Share of impressions that come from Search campaigns.","Percentage",["campaigns_report"]],["Google Ads","Top campaign by spend","gads_top_campaign_by_cost","Marketing","The campaign with the highest spend.","Breakdown",["campaigns_report"]],["Google Ads","Top channel by clicks","gads_top_channel_by_clicks","Marketing","The advertising channel with the most clicks.","Breakdown",["campaigns_report"]],["Google Ads","Top campaign by conversions","gads_top_campaign_by_conversions","Marketing","The campaign with the most conversions.","Breakdown",["campaigns_report"]],["Google Ads","Top search term by clicks","gads_top_search_term_by_clicks","Marketing","The search term that drove the most clicks.","Breakdown",["search_term_view"]],["Stripe","MRR (monthly recurring revenue)","str_mrr","Finance","Monthly recurring revenue from active subscriptions.","Value",["subscription_items","subscriptions"]],["Stripe","ARR (annual recurring revenue)","str_arr","Finance","Annual recurring revenue: monthly recurring revenue times 12.","Value",["subscription_items","subscriptions"]],["Stripe","ARPU (avg MRR per active customer)","str_arpu","Finance","Average monthly recurring revenue per active customer.","Value",["subscription_items","subscriptions"]],["Stripe","MRR including trialing subscriptions","str_mrr_including_trials","Finance","Monthly recurring revenue, also counting subscriptions that are still in trial.","Value",["subscription_items","subscriptions"]],["Stripe","MRR concentration in top subscription","str_mrr_concentration","Finance","Share of recurring revenue that comes from the single largest subscription.","Percentage",["subscription_items","subscriptions"]],["Stripe","Share of MRR from annual plans","str_share_mrr_annual_plans","Finance","Share of recurring revenue that comes from yearly plans.","Percentage",["subscription_items","subscriptions"]],["Stripe","Gross payment volume","str_gross_payment_volume","Finance","Total value of successful charges.","Value",["charges"]],["Stripe","Net revenue (succeeded - refunds)","str_net_revenue","Finance","Successful charges minus refunds.","Value",["charges"]],["Stripe","Net revenue margin","str_net_revenue_margin","Finance","Net revenue as a share of the gross payment volume.","Percentage",["charges"]],["Stripe","Total refunds","str_total_refunds","Finance","Total value of refunds.","Value",["refunds"]],["Stripe","Refund rate by amount","str_refund_rate_amount","Finance","Refunded amount as a share of the amount charged.","Percentage",["charges"]],["Stripe","Refund rate by count","str_refund_rate_count","Finance","Share of charges that were refunded.","Percentage",["charges"]],["Stripe","Payment success rate","str_payment_success_rate","Finance","Share of charges that succeeded.","Percentage",["charges"]],["Stripe","Failed payment rate","str_failed_payment_rate","Finance","Share of charges that failed.","Percentage",["charges"]],["Stripe","Average order value (succeeded)","str_average_order_value","Finance","Average value of a successful charge.","Value",["charges"]],["Stripe","Top charge concentration","str_top_charge_concentration","Finance","Share of payment volume held by the single largest charge.","Percentage",["charges"]],["Stripe","Invoice collection rate","str_invoice_collection_rate","Finance","Share of invoiced value that has been paid.","Percentage",["invoices"]],["Stripe","Outstanding invoice amount","str_outstanding_invoice_amount","Finance","Total value of invoices that are still unpaid.","Value",["invoices"]],["Stripe","Paid invoice total","str_paid_invoice_total","Finance","Total value of paid invoices.","Value",["invoices"]],["Stripe","Average paid invoice value","str_avg_paid_invoice","Finance","Average value of a paid invoice.","Value",["invoices"]],["Stripe","Paid invoice share by count","str_paid_invoice_share","Finance","Share of invoices that are paid.","Percentage",["invoices"]],["Stripe","Trialing subscription share","str_trialing_subscription_share","Finance","Share of subscriptions that are in a trial.","Percentage",["subscriptions"]],["Stripe","Revenue per customer","str_revenue_per_customer","Finance","Payment volume divided by the number of customers.","Value",["charges"]],["Stripe","Average refund value","str_average_refund_value","Finance","Average value of a refund.","Value",["refunds"]],["Stripe","Top refund reason","str_top_refund_reason","Finance","The most common reason for a refund.","Breakdown",["refunds"]],["Stripe","Charges","str_basic_charges_total","Finance","Number of charges.","Count",["charges"]],["Stripe","Customers","str_basic_customers_total","Finance","Number of customers.","Count",["customers"]],["Stripe","Invoices","str_basic_invoices_total","Finance","Number of invoices.","Count",["invoices"]],["Stripe","Subscriptions","str_basic_subscriptions_total","Finance","Number of subscriptions.","Count",["subscriptions"]],["Stripe","Products","str_basic_products_total","Finance","Number of products.","Count",["products"]],["Stripe","Prices","str_basic_prices_total","Finance","Number of prices.","Count",["prices"]],["Stripe","Plans","str_basic_plans_total","Finance","Number of plans.","Count",["plans"]],["Stripe","Refunds","str_basic_refunds_total","Finance","Number of refunds.","Count",["refunds"]],["Stripe","Payment intents","str_basic_payment_intents_total","Finance","Number of payment intents.","Count",["payment_intents"]],["Stripe","Balance transactions","str_basic_balance_transactions_total","Finance","Number of balance transactions.","Count",["balance_transactions"]],["Stripe","Coupons","str_basic_coupons_total","Finance","Number of coupons.","Count",["coupons"]],["Stripe","Tax rates","str_basic_tax_rates_total","Finance","Number of tax rates.","Count",["tax_rates"]],["Stripe","Invoice line items","str_basic_invoice_line_items_total","Finance","Number of invoice line items.","Count",["invoice_line_items"]],["Stripe","Invoice payments","str_basic_invoice_payments_total","Finance","Number of invoice payments.","Count",["invoice_payments"]],["Stripe","Successful charges","str_basic_charges_succeeded","Finance","Number of successful charges.","Count",["charges"]],["Stripe","Failed charges","str_basic_charges_failed","Finance","Number of failed charges.","Count",["charges"]],["Stripe","Captured charges","str_basic_charges_captured","Finance","Number of charges where the funds were captured.","Count",["charges"]],["Stripe","Charges with a refund","str_basic_charges_with_refund","Finance","Number of charges that were refunded in full or in part.","Count",["charges"]],["Stripe","Paid invoices","str_basic_invoices_paid","Finance","Number of paid invoices.","Count",["invoices"]],["Stripe","Draft invoices","str_basic_invoices_draft","Finance","Number of invoices that are still drafts.","Count",["invoices"]],["Stripe","Auto-charged invoices","str_basic_invoices_auto_collected","Finance","Number of invoices charged automatically from a saved payment method.","Count",["invoices"]],["Stripe","Recurring prices","str_basic_prices_recurring","Finance","Number of recurring prices.","Count",["prices"]],["Stripe","One-off prices","str_basic_prices_onetime","Finance","Number of one-off prices.","Count",["prices"]],["Stripe","Charge volume (all statuses)","str_basic_charge_volume_all_statuses","Finance","Total value of all charge attempts, including failed ones.","Value",["charges"]],["Stripe","Amount refunded (on charges)","str_basic_amount_refunded_total","Finance","Total amount refunded across charges.","Value",["charges","refunds"]],["Stripe","Refund value (from refunds)","str_basic_refund_value_total","Finance","Total value of refund records.","Value",["refunds"]],["Stripe","Invoiced amount due","str_basic_invoice_due_total","Finance","Total amount due across all invoices.","Value",["invoices"]],["Stripe","Invoiced amount paid","str_basic_invoice_paid_total","Finance","Total amount actually paid across all invoices.","Value",["invoices"]],["Stripe","Invoiced amount outstanding","str_basic_invoice_remaining_total","Finance","Total amount still outstanding across all invoices.","Value",["invoices"]],["Stripe","Stripe fees","str_basic_stripe_fees_total","Finance","Total fees charged by Stripe.","Value",["balance_transactions"]],["Stripe","Net settled to balance","str_basic_net_settled_total","Finance","Net amount settled to your Stripe balance after fees.","Value",["balance_transactions"]],["Stripe","Settled balance transactions","str_basic_txns_available","Finance","Number of balance transactions that have settled.","Count",["balance_transactions"]],["Stripe","Currencies in use","str_basic_distinct_currencies","Finance","Number of currencies you have charged in.","Count",["charges"]],["Stripe","Customers with a charge","str_basic_paying_customers","Finance","Number of customers with at least one charge.","Count",["charges"]],["Stripe","Billing intervals in use","str_basic_billing_intervals","Finance","Number of billing intervals in use.","Count",["prices"]]].map(function (r) {
    return { id: r[2], name: r[1], alias: r[2], source: r[0], category: r[3], kind: r[5], tables: r[6], added: false, desc: r[4] };
  }));
  /* a metric reads ONE dataset — never two (user, 2026-12-09: «це ж неможливий кейс, коли 2 датасета в одній метриці»): the
     library seed keeps the first table it named */
  IK.MXR_METRICS.forEach(function (m) { if (m.tables && m.tables.length > 1) m.tables = m.tables.slice(0, 1); });
  /* a metric's 24-point trend, for data made elsewhere (the Many world's) */
  IK.mxrTrend = T;
  /* THE seed of the person's metrics — every page and panel that opens the 'metrics' store takes it from here, so
     none of them seeds a different set (user, 2026-12-17). The Many world's come with it. */
  IK.mxSeedMetrics = function () {
    var base = IK.MXR_METRICS.map(function (m) { return Object.assign({}, m); });
    if (!(IK.dsMany && IK.dsMany() && IK.dsManyMetrics)) return base;
    return base.concat(IK.dsManyMetrics().map(function (m) { return Object.assign({}, m); }));
  };

  function stop(e) { e.stopPropagation(); }
  function sourcesOf(list) { var out = []; list.forEach(function (m) { if (out.indexOf(m.source) === -1) out.push(m.source); }); return out; }
  /* one order of sources on both tabs — My metrics' (the order the person's metrics come in); one it does not have, after */
  IK.mxrInOrder = function (list, order) {
    order = order || [];
    function at(s) { var i = order.indexOf(s); return i === -1 ? order.length : i; }
    return list.slice().sort(function (a, b) { return at(a) - at(b); });
  };
  /* nothing matches the search or the filters: the approved Metrics page's "No matches found" (its StatusView) */
  IK.mxrNoMatch = function (o) {
    o = o || {};
    return { size: o.size || 'lg', surface: 'embedded', role: 'status', withIconHalo: false, icon: h(D.EmptyStateIllustration), title: 'No matches found',
      description: o.description || 'No metrics match your search or filters — try a different term or clear them', actions: o.actions };
  };

  /* ── Metric details, past the kit's own rows: what the metric reads and how, as more of the panel's label · value rows
     (user, 2026-12-08: «превью метрики виглядає дуже складно») — no value card, no chart, no section heads, no table.
     The value, the measure, its dimensions and date, each table it reads (a link to its dataset, the last load; the
     row's own icon action fixes it: Create Dataset / Refresh Now / Reauthorize), whether it is verified. One status line
     under them when something keeps the value from being current. ── */
  IK.mxrDetails = function (m, r, o) {
    o = o || {};
    /* the columns: its dataset's, or (nothing loaded yet) the catalog table's; neither: no Measure / Dimensions / Date */
    var d0 = r.tables[0] && r.tables[0].dataset, cat = !d0 && m.tables[0] ? IK.dsTable(m.tables[0]) : null;
    /* a metric shared with the person reads a table of the person who shared it: its columns are in the shared
       pool, not among one's own datasets and not always in the catalog — without them the panel had no
       "How this metric is counted" at all (user, 2026-12-17: «в пошереній метриці ти досі не додав секцію
       про те, як воно калькулюється») */
    var shd = !d0 && !cat && m.tables[0] && IK.dsSharedPool
      ? IK.dsSharedPool().filter(function (x) { return (x.tableId || x.id) === m.tables[0]; })[0] : null;
    var cols = d0 ? IK.mxeColumnsOf(d0) : cat ? cat.cols : shd ? IK.mxeColumnsOf(shd) : null;
    var def = m.def || {}, known = !!cols || !!m.def;
    cols = cols || [];
    var measure = def.measure === '__rows' ? 'Number of rows' : def.measure || (cols.filter(function (c) { return IK.dsRoleOf(c) === 'value'; })[0] || {}).n || 'Number of rows';
    var dims = cols.filter(function (c) { return IK.dsRoleOf(c) === 'dim' && c.t === 'text' && (def.dimOff || []).indexOf(c.n) === -1; }).map(function (c) { return c.n; });
    var date = def.date != null ? def.date : (cols.filter(function (c) { return IK.dsRoleOf(c) === 'time'; })[0] || {}).n;
    /* every value in the row's one ink, as the panel's other rows (user, 2026-12-08: «все не уніфіковано, написано різними кольорами») */
    function quiet(t) { return t; }
    var rows = [
      /* short ones in pairs (half), the list of dimensions full width: Value · Measure, Date · …, then Dimensions */
    ].filter(Boolean).concat([].concat.apply([], r.tables.map(function (t) {
      var d = t.dataset;
      var cn = d && (o.connections || []).filter(function (c) { return (c.label || c.name) === d.connection; })[0];
      var broken = cn && cn.status === 'error';
      /* its status as the table's Last load says it — the kit's one pill (IK.DsLoadPill), not a sentence under the panel
         (user, 2026-12-08: «дай просто статус такий самий в деталях як і в таблиці») */
      /* none yet: said in words, not a table name beside a No dataset pill that read as the dataset's own (user, 2026-12-09:
         «чому раптом іконка датасету? що вона означає? що це за бейдж?») */
      if (!d) return { label: 'Dataset', half: true, value: 'None yet', muted: true,
        action: r.connected && o.onNew ? { icon: 'plus', label: 'Create Dataset', onClick: function () { o.onNew(m.source, t.table); } } : null };
      /* the dataset by its own name (d.id), as its row on Data Sources; the table only while there is none */
      var name = o.onDataset ? IK.dpLink(d.id, function () { o.onDataset(d); }) : d.id;
      /* the dataset it reads (user, 2026-12-08: «тейбл ?» — the link opens a dataset, not a table) */
      var by = d.by || (d.shared && d.shared.by);
      return [{ label: 'Dataset', half: true, value: h('span', { className: 'flex min-w-0 flex-col gap-0.5' },
        h('span', { className: 'flex min-w-0 flex-wrap items-center gap-2 break-words' }, name,
          t.state === 'failing' && broken && o.onReauth
            ? h(IK.DsLoadPill, { at: IK.dsLastAt(d), state: 'failed', text: IK.dsLast(d),
                error: (cn.error || d.error || 'Last load failed') + ' \u00b7 reauthorize ' + (cn.label || cn.name) + ' in Data Sources' })
            : h(IK.DsLoadPill, { at: IK.dsLastAt(d), state: d.status === 'failed' ? 'failed' : undefined, text: IK.dsLast(d), error: d.error })),
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' },
          by ? 'Shared with you by ' + by : 'Yours')) }];
    /* who verified it and when, or nothing when no one has — read only: a metric is verified on save, in the editor's
       verify step (IK.MxVerifyStep), no switch here (user, 2026-12-09: «позабирай тогли верифікації»). Not verified opens the
       check, as the same badge does in the table (user, 2026-12-15: «не клікабельний з усіх місць … мав би поводитись однаково») */
    })), m.added ? [{ label: 'Verification', value: h('span', { className: 'flex flex-wrap items-center gap-2' }, h(IK.MxVerifyBadge, { verified: m.verified, name: m.name, onVerify: o.onVerify ? function () { o.onVerify(m); } : null }), m.verified ? h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, m.verified.by + ' · ' + m.verified.at) : null) }] : []);
    /* one state, one name (Not loaded, Loading…, Last load failed), as its row and its mark say it; not connected is
       said by the panel's Connect foot alone when it has one (o.connectFoot) */
    /* said as one band flush with the panel's bottom (DetailsPanel footNotice): a DevartUI Alert, bleed — what is wrong and
       the way out in words; the fix itself is the Dataset row's action above (user, 2026-12-08: «дай просто впритик
       червоний меседж») */
    function band(variant, text) { return h(IK.AlertBand, { variant: variant, size: 'sm', description: text }); }
    /* the Dataset rows' pills say loading, not loaded and failed, the row's action fixes it; only a source that is not
       connected (no dataset row to carry it) keeps a band */
    var note = !r.connected && !o.connectFoot ? band('warning', m.source + ' is not connected. Connect it to load the tables this metric reads.') : null;
    /* Measure, Date, Dimensions and the SQL: one block, the verify window's How this metric is counted — not rows and a
       Show SQL link (user, 2026-12-10: «не то — мав блок буде, подивись як воно працює чи щось таке») */
    var how = known && IK.MxHowCounted ? h(IK.MxHowCounted, { metric: m, open: !m.added && !m.shared, ctx: { measure: measure, date: date, dims: dims }, inPanel: true, sqlAs: 'popup' /* the query behind View SQL, not open in the panel (user, 2026-12-10: «домовлялись sql додати в схований варіант а не одразу») */ }) : null;
    return { rows: rows, note: note, how: how };
  };

  IK.defineIcons({
    'mxr-verified': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>'
  });
  /* verification as a status of its own, said either way (user, 2026-12-10: «окремим статусом … або верифікована, або не
     верифікована»): DevartUI Badge sm — success with the mark when verified (who and when in its tooltip), secondary when not */
  IK.MxVerifyBadge = function MxVerifyBadge(p) {
    if (!p.verified) {
      /* the STATUS stays a status — Not verified, never a "Verify" button (user, 2026-12-15: «тут мав бути статус не
         верифіковано, а не клікабельна Verify … це бред»); onVerify makes the status itself the way in: a plain button round
         it opens the check, its tooltip says so (user, 2026-12-10: «зроби клікабельним для веріфай») */
      var nb = h(D.Badge, { variant: 'secondary', size: 'sm', rounded: 'full' }, 'Not verified');
      return p.onVerify ? h(IK.Tip, { tip: 'Verify Metric' }, h('button', { type: 'button', className: 'ik-mxr-verbtn', 'aria-label': 'Not verified — verify ' + (p.name || 'metric'),
        onClick: function (e) { e.stopPropagation(); p.onVerify(); } }, nb)) : nb;
    }
    /* who checked it and when: the Badge's own tooltip */
    return h(D.Badge, { variant: 'success', size: 'sm', rounded: 'full', tooltip: 'Checked by ' + p.verified.by + ' · ' + p.verified.at,
      leftSlot: h(IK.Icon, { name: 'mxr-verified', size: 12 }) /* the Badge's slot, its own gap (user, 2026-12-10: «щось з відступами») */ }, 'Verified');
  };
  IK.MxVerifiedMark = function MxVerifiedMark(p) {
    if (!p.verified) return null;
    /* a title and who checked it when, on two lines (user, 2026-12-09: «треба гарніший і більш структурований») — the tooltip's own type, no colours of its own */
    return h(IK.Tip, { tip: h('span', { className: 'flex flex-col gap-0.5 py-0.5' },
        h('span', { className: 'font-semibold' }, 'Verified metric'),
        h('span', null, 'Checked by ' + p.verified.by + ' · ' + p.verified.at)) },
      h('span', { className: 'inline-flex shrink-0 text-fb-green', role: 'img', 'aria-label': 'Verified by ' + p.verified.by }, h(IK.Icon, { name: 'mxr-verified', size: 14 })));
  };

  /* ── The value over time, back in Metric details (user, 2026-12-08: «куди дівся графік … ми ще додавали селектор по
     тому, за який період дані відображаються») — the mockup's MetricValue: the value, then the 12 months under it.
     DevartUI LineChart (§217) under a 3M · 6M · 12M switch (DevartUI SegmentedControl sm): every month named at 3 and 6,
     every other one at 12, counted back from the current month so the ticks stay evenly spaced; the tooltip's value in
     the metric's own words (prefix, unit, precision — IK.mxrScale against the current point). ── */
  /* the value is today's, so the last point is the current month and the change is against last month — in December "vs Nov" (user, 2026-12-09: «чому з жовтня?» — a full-month rule read as a stale comparison) */
  function monthBack(back) { var t = new Date(); return new Date(t.getFullYear(), t.getMonth() - back, 1); }
  function monthName(d) { return d.toLocaleString('en-US', { month: 'short' }); }
  /* a rate of churn or refunds is better down */
  var LOWER_IS_BETTER = ['churn_rate', 'refunds_issued', 'refund_rate', 'failed_payments', 'tickets_opened', 'cpc', 'cost_per_conversion'];
  /* the value scaled by r, said as the value is ('$1.24M' · 0.9 → '$1.12M', '4.2%' → '3.8%', '1,284' → '1,156') */
  IK.mxrScale = function (value, r) {
    var m = /^([^0-9]*)([0-9][0-9,]*(?:.[0-9]+)?)(.*)$/.exec(String(value || ''));
    if (!m || !isFinite(r)) return String(value || '');
    var n = parseFloat(m[2].replace(/,/g, '')) * r, dec = (m[2].split('.')[1] || '').length;
    return m[1] + (/,/.test(m[2]) || (!dec && !m[3]) ? Math.round(n).toLocaleString('en-US') : n.toFixed(dec)) + m[3];
  };
  /* the change over the period shown — from its first month to now — as DevartUI DeltaBadge's props (§216); the chart
     and the badge say the same span (user, 2026-12-09: «а не логічніше від стартової точки? там де 3, 6, 12M + додати
     all») */
  IK.mxrDeltaOf = function (m, n) {
    var t = (m.trend || []).slice(-(n || 12));
    if (t.length < 2) return null;
    var v = D.percentChange(t[0], t[t.length - 1]);
    return v == null ? null : { value: v, goodWhen: LOWER_IS_BETTER.indexOf(m.id) === -1 ? 'up' : 'down', from: monthBack(t.length - 1), ratio: t[0] / t[t.length - 1] };
  };
  IK.MxDelta = function MxDelta(p) {
    var d = IK.mxrDeltaOf(p.metric, p.months);
    if (!d) return null;
    var thisYear = d.from.getFullYear() === new Date().getFullYear();
    /* the exact start on hover: the date the period begins and the value then → now (user, 2026-12-09: «сінс якого числа
       можна на ховер») — DevartUI Badge's own tooltip, through DeltaBadge */
    var start = d.from.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    var tip = h('span', { className: 'flex flex-col gap-0.5 py-0.5' },
      h('span', { className: 'font-semibold' }, start + ' – today'),
      p.metric.value ? h('span', { className: 'tabular-nums' }, IK.mxrScale(p.metric.value, d.ratio) + ' → ' + p.metric.value) : null);
    return h(D.DeltaBadge, { value: d.value, goodWhen: d.goodWhen, muted: p.muted, tooltip: tip }, 'since ' + monthName(d.from) + (thisYear ? '' : ' ' + d.from.getFullYear()));
  };
  /* the periods (user, 2026-12-09: «графік ми показуємо за 3 місяці, за місяць і за тиждень») */
  /* shortest to longest, 3M at the right end and the default (user, 2026-12-10: «3 місяці – це найдовший період, тож він мав розташовуватись з правого боку») */
  /* the breakdown is one step finer than the period, never finer (user, 2026-12-14: «не бажано брати тижні, краще місяці … мають бути
     дані мінімум за 3 місяці для впевненої оцінки. розбивка зараз занадто деталізована», «тижні є сенс тоді коли ми обираєм по місячну
     розбивку», «і якщо тиждень то в днях»): 3M by month, 1M by week, 1W by day.
     `count` is the number of points, the period's own number: 3M = 3 months, the current one to date (user, 2026-12-14: «місяцями
     пишемо 3, а показуємо 4?») — 1M = 4 weeks, 1W = 7 days */
  var MXV_PERIODS = [{ v: '1w', label: '1W', name: 'Last 7 days', unit: 'day', count: 7, interval: '7 days', head: 'Day' },
    { v: '1m', label: '1M', name: 'Last 4 weeks', unit: 'week', count: 4, interval: '4 weeks', head: 'Week of' },
    { v: '3m', label: '3M', name: 'Last 3 months', unit: 'month', count: 3, interval: '3 months', head: 'Month' }];
  function periodOf(v) { return MXV_PERIODS.filter(function (x) { return x.v === v; })[0] || MXV_PERIODS[2]; }
  function dayBack(back) { var t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate() - back); }
  /* the k-th point back in the period's unit */
  function pointBack(unit, k) { var t = new Date();
    return unit === 'month' ? new Date(t.getFullYear(), t.getMonth() - k, t.getDate()) : dayBack(unit === 'week' ? k * 7 : k); }
  function dayName(d) { return d.toLocaleString('en-US', { month: 'short', day: 'numeric' }); }
  /* a point's name in its unit: Sep (a month) or Dec 14 (a day, a week's first day) — the short one under the line, the long one with the year */
  function pointName(d, unit, long) { return unit === 'month' ? d.toLocaleString('en-US', long ? { month: 'short', year: 'numeric' } : { month: 'short' })
    : dayName(d) + (long ? ', ' + d.getFullYear() : ''); }
  /* the metric's days: the monthly trend's last four points laid on day -90 · -60 · -30 · today, the days between them
     drawn straight with a small steady ripple (seeded by the metric, so a reload draws the same line); today = the value */
  IK.mxrSeries = function (m, period) {
    var o = periodOf(period);
    var t = (m.trend || []).slice(-4); if (t.length < 2) return [];
    while (t.length < 4) t.unshift(t[0]);
    var seed = 0; String(m.id).split('').forEach(function (c) { seed = (seed * 31 + c.charCodeAt(0)) % 9973; });
    var out = [], today = dayBack(0);
    for (var k = o.count - 1; k >= 0; k--) {
      var at = pointBack(o.unit, k), back = Math.round((today - at) / 86400000);
      var x = Math.max(0, (90 - back) / 30), i = Math.min(2, Math.floor(x)), fr = x - i;
      var base = t[i] + (t[i + 1] - t[i]) * fr;
      var noise = back === 0 ? 0 : Math.sin((back + seed) * 1.7) * 0.025 + Math.sin((back + seed) * 0.43) * 0.02;
      out.push({ at: at, value: base * (1 + noise) });
    }
    return out;
  };
  /* the query the value is read with, as the metric defines it: its measure, its table, its date, the period */
  IK.mxrSql = function (m, period) {
    var o = periodOf(period);
    var table = (m.tables || [])[0] || 'source_table', date = (m.def && m.def.date) || 'created_at';
    var agg = m.def && m.def.measure ? (m.def.measure === '__rows' ? 'COUNT(*)' : 'SUM(' + m.def.measure + ')')
      : m.kind === 'Count' ? 'COUNT(*)' : m.kind === 'Percentage' ? "AVG(CASE WHEN status = 'succeeded' THEN 1.0 ELSE 0 END) * 100" : 'SUM(amount)';
    return ['SELECT', "  DATE_TRUNC('" + o.unit + "', " + date + ') AS period,', '  ' + agg + ' AS ' + (m.alias || 'value'),
      'FROM ' + table, 'WHERE ' + date + " >= CURRENT_DATE - INTERVAL '" + o.interval + "'", 'GROUP BY 1', 'ORDER BY 1;'].join('\n');
  };
  /* the value block: the value, its change and the period switch on one line, "Value" under the number (user,
     2026-12-09: «сегмент контролю вище, підпис value опусти під низ, щоб вони вирівнювалися на одному рядку»); then the
     view — Chart · Chart & Table · SQL (user, 2026-12-09: «кілька варіацій візуалізації метрики. Графік, таблиця з графіком або SQL») */
  /* the view as icons under the period switch, on the Value caption's line — no tab row of its own (user, 2026-12-09:
     «виглядає дуже дивно» about a Tabs row between the value and the chart) */
  IK.defineIcons({ 'mxr-code': '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>' });
  var MXV_VIEWS = [{ v: 'chart', icon: 'onb-chart-line', name: 'Chart', tab: 'Chart' }, { v: 'table', icon: 'dsb-table', name: 'Table', tab: 'Table' } /* the chart and the table apart (user, 2026-12-09: «може окремо чарт окремо тейбл») */];   /* no SQL view: the query is how it is counted, not a way to look at the numbers — it sits under How this metric is counted / the details' SQL row (user, 2026-12-10: «sql треба засунути кудись під кнопку як калькулюється а не на рівень вью») */
  /* the view switch: a DevartUI SegmentedControl with each view's icon — not Tabs (user, 2026-12-10: «перемикач між вью це не
     таби а сегмент контрол і додай іконки»); its size the period's beside it */
  IK.MxViewSwitch = function MxViewSwitch(p) {
    var views = MXV_VIEWS.filter(function (o) { return !(p.noTable && o.v === 'table'); });
    return h(D.SegmentedControl, { value: p.value, onValueChange: function (v) { if (v) p.onChange(v); }, size: p.size || 'md' },
      h(D.SegmentedControlList, { 'aria-label': 'View' }, views.map(function (o) {
        return h(D.SegmentedControlTrigger, { key: o.v, value: o.v }, h(IK.Icon, { name: o.icon, size: 14 }), o.name); })));
  };
  var PTS_BESIDE = 5;   /* the rows beside the chart on Full screen's check — as tall as the chart */
  IK.MxValue = function MxValue(p) {
    var m = p.metric;
    var pv = R.useState('3m'), period = pv[0], setPeriod = pv[1];   /* before any return: one hook order whichever way it renders */
    var vv = R.useState('chart'), view = p.view || vv[0], setView = vv[1];
    /* Full screen's md switches drop to sm on a phone, where the pair would not fit on one line (user, 2026-12-15: «готуй респонсив») */
    var phoneQ = R.useMemo(function () { return window.matchMedia('(max-width: 639px)'); }, []);
    var ph = R.useState(phoneQ.matches), phone = ph[0], setPhone = ph[1];
    R.useEffect(function () { function on() { setPhone(phoneQ.matches); } phoneQ.addEventListener('change', on); return function () { phoneQ.removeEventListener('change', on); }; }, []);   /* p.view: the view chosen outside (the editor's tabs over its preview) */
    /* every metric is charted (user, 2026-12-10): no value-only branch any more */
    var pts = IK.mxrSeries(m, period), last = pts.length ? pts[pts.length - 1].value : 0, unit = periodOf(period).unit;
    function say(v) { return IK.mxrScale(m.value, last ? v / last : 1); }
    var delta = pts.length > 1 ? D.percentChange(pts[0].value, last) : null;
    var deltaTip = pts.length > 1 ? h('span', { className: 'flex flex-col gap-0.5 py-0.5' },
      h('span', { className: 'font-semibold' }, pointName(pts[0].at, unit) + ' – today'), h('span', { className: 'tabular-nums' }, say(pts[0].value) + ' → ' + m.value)) : null;
    var step = Math.max(1, Math.ceil((pts.length - 1) / 4)), ticks = [];   /* about five dates under the line — more ran together in the editor's narrow preview */
    for (var t = pts.length - 1; t >= 0; t -= step) ticks.unshift(t);
    var chart = pts.length > 1 ? h(D.LineChart, { key: period, ticks: ticks, label: (m.name || 'Value') + ' — ' + periodOf(period).name,
      variant: p.muted ? 'muted' : 'brand', format: say,
      data: pts.map(function (x) { return { label: pointName(x.at, unit, true), tick: pointName(x.at, unit), value: x.value }; }) }) : null;
    /* no box of its own: the panel around it is the one (user, 2026-12-10: «скільки тут завих коробок?»); no scroller either —
       the table runs its full length and the page scrolls (user, 2026-12-10: «виглядає дуже зле таблиця в контейнері зі скролом») */
    function tableOf(rows) { return h(D.Table, { density: 'compact', 'aria-label': m.name + ' by ' + unit },
        h(D.TableHeader, null, h(D.TableRow, null, h(D.TableHead, null, periodOf(period).head), h(D.TableHead, { className: 'text-right' }, 'Value'))),
        h(D.TableBody, null, rows.slice().reverse().map(function (x, i) {
          return h(D.TableRow, { key: i }, h(D.TableCell, { className: 'text-sm' }, pointName(x.at, unit, true)),
            h(D.TableCell, { className: 'text-right text-sm tabular-nums text-ink-primary' }, say(x.value))); }))); }
    var table = h('div', { className: 'ik-mxr-pts' },
      h(D.Table, { density: p.lead === 'trend' ? 'compact' : undefined /* the check: the rows scanned against one's own figures */, 'aria-label': m.name + ' by ' + unit },
        h(D.TableHeader, null, h(D.TableRow, null, h(D.TableHead, null, periodOf(period).head), h(D.TableHead, { className: 'text-right' }, 'Value'))),
        h(D.TableBody, null, pts.slice().reverse().map(function (x, i) {
          return h(D.TableRow, { key: i }, h(D.TableCell, { className: 'text-sm' }, pointName(x.at, unit, true)),
            h(D.TableCell, { className: 'text-right text-sm tabular-nums text-ink-primary' }, say(x.value))); }))));
    /* one row: the number with the two switches at its end, side by side — the view, then the period (user, 2026-12-09:
       «два сегмент контроли один під одним дивно»); the caption and the change under the number */
    /* no series yet (one value, or none): an empty state in the chart's place, never an empty box (user, 2026-12-15: «не передбачено, що можуть бути різні дані») */
    var body = view === 'table' ? table : chart || h('div', { className: 'flex flex-col gap-3' },
      /* no history yet: the card keeps its title, as the chart's; the empty state small — a line, not a chart's height — with
         Refresh to load it now (user, 2026-12-15: «бракує заголовка … він величезний … дати кнопку refresh») */
      h('div', { className: 'flex flex-col gap-0.5' },
        h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0' }, m.name || 'Value'),
        h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Value now: ' + (m.value || '—'))),
      h('div', { className: 'ik-mxr-nochart' }, h(D.StatusView, { size: 'sm', surface: 'embedded', withIconHalo: false,
        icon: h(IK.Icon, { name: 'onb-chart-line', size: 24, strokeWidth: 1.5, className: 'text-ink-inactive' }), title: 'No history yet', description: 'The trend shows after the next refresh',
        actions: p.onRefresh ? h(D.Button, { variant: 'secondary', size: 'sm', isLoading: !!p.refreshing, leftSlot: h(IK.Icon, { name: 'dsd-refresh', size: 14 }), onClick: p.onRefresh }, 'Refresh') : undefined })));
    var views = MXV_VIEWS.filter(function (o) { return !(p.noTable && o.v === 'table'); });   /* the check too: Chart (the table under it) · Table alone (user, 2026-12-10: «треба перемикач щоб можна було глянути тільки таблицю») */
    /* sm everywhere — the panel, the editor's preview and the check page (md there was tried and found too big, 2026-12-10) */
    /* the full-screen check and the editor's full-screen preview take дизайн DevartUI's middle step, md 32 (§232 — made for
       this: the old md, 38, read far too big here, sm 26 is a toolbar size; user, 2026-12-15 «меншу версію», «новий розмір»);
       sm on a phone, in the panel and In page */
    var sz = (p.wide || p.big) && !phone ? 'md' : 'sm';
    var periodSw = pts.length > 1 ? h(D.SegmentedControl, { value: period, onValueChange: function (v) { if (v) setPeriod(v); }, size: sz },
      h(D.SegmentedControlList, { 'aria-label': 'Period' }, MXV_PERIODS.map(function (o) {
        return h(D.SegmentedControlTrigger, { key: o.v, value: o.v, 'aria-label': o.name }, o.label); }))) : null;
    var viewSw = pts.length > 1 ? h(D.SegmentedControl, { value: view, onValueChange: function (v) { if (v) setView(v); }, size: sz },
      h(D.SegmentedControlList, { 'aria-label': 'View' }, MXV_VIEWS.filter(function (o) { return !(p.noTable && o.v === 'table'); } /* the side panel (Metric details): no Chart & Table (user, 2026-12-09: «саме сайт-панель») */).map(function (o) {
        return h(D.SegmentedControlTrigger, { key: o.v, value: o.v, 'aria-label': o.name },
          h(IK.Tip, { tip: o.name }, h('span', { className: 'inline-flex' }, h(IK.Icon, { name: o.icon, size: 14 })))); }))) : null;
    /* the trend-led check's four figures (Start · Now · Lowest · Highest) */
    var stats = p.lead === 'trend' && pts.length > 1 ? (function () {
        var lo = pts[0], hi = pts[0];
        pts.forEach(function (x) { if (x.value < lo.value) lo = x; if (x.value > hi.value) hi = x; });
        /* DevartUI StatTile sm, a row of four (two by two on a phone) — the tiles MxMetricEditor and WsOverview show, not a
           strip of its own (2026-12-15: «щоб воно взагалі не було цих дублів»); the change beside the value, wrapping under it in
           a narrow tile (in the tile's rightSlot it was squeezed to a dot beside the label) */
        /* the change beside the value, on its line — never wrapped under it (user, 2026-12-15: «та біля даних же був»; on the date's
           line and opposite the label were tried the same day) */
        var cell = function (k, v, when, badge) { return h(D.StatTile, { key: k, size: 'sm', label: k, description: when,
          value: badge ? h('span', { className: 'flex items-center gap-2 whitespace-nowrap' }, v, badge) : v }); };
        return h('div', { className: 'grid grid-cols-2 gap-3 sm:grid-cols-4' }, cell('Start', say(pts[0].value), pointName(pts[0].at, unit)), cell('Now', m.value, 'Today', delta == null ? null : h(D.DeltaBadge, { value: delta, goodWhen: LOWER_IS_BETTER.indexOf(m.id) === -1 ? 'up' : 'down', tooltip: deltaTip })),
          cell('Lowest', say(lo.value), pointName(lo.at, unit)), cell('Highest', say(hi.value), pointName(hi.at, unit)));
    })() : null;
    return h('div', { className: 'flex flex-col gap-3' },
      /* left: the number with its change, Value under it; right: the switches — wrapping under the whole left block in a narrow card */
      /* the trend-led check has no number on top: the four figures say it (user, 2026-12-10: «виглядає погано» about a period title + badge + Now) */
      p.lead === 'trend' ? null : h('div', { className: 'flex flex-wrap items-start justify-between gap-3' },
        h('div', { className: 'flex min-w-0 flex-col gap-1' },
          /* the number and its change together, Value under them (user, 2026-12-09: «порядок який був») */
          h('span', { className: 'flex min-w-0 flex-wrap items-center gap-2' },
            h(D.Typography, { element: 'span', textStyle: 'title24', textColor: 'primary', className: 'tabular-nums' }, m.value),
            delta == null ? null : h(D.DeltaBadge, { value: delta, goodWhen: LOWER_IS_BETTER.indexOf(m.id) === -1 ? 'up' : 'down', muted: p.muted, tooltip: deltaTip }, 'since ' + pointName(pts[0].at, unit))),
          /* grey number and grey line mean the figure is the last good one, and only the caption says so: the practice
             across dashboard tools is to keep the last render and label it with its age and the failure (Atlas Charts
             "Last refresh failed" + the time since; Power BI marks the refresh timestamp with an error icon) — user,
             2026-12-16: «якийсь підпис тоді … подивися, як стандартно в таких випадках роблять». The way out is right
             under it, on the dataset's own row (Refresh Now · Reauthorize), so the caption carries no action. */
          p.muted && p.stale
            ? h('span', { className: 'flex min-w-0 items-center gap-1' },
                h(IK.Icon, { name: 'warning', size: 14, className: 'flex-none text-ink-secondary' }),
                h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0' }, p.stale))
            : h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Value')),
        p.view ? h('span', { className: 'flex flex-none items-center gap-2' }, periodSw) /* the view switched outside (the editor's tabs) */ : null),
      /* the trend-led check: how it moved, in four figures and one sentence — so the person can hold it against the
         numbers they know (user, 2026-12-10: «більш очевидно саме для порівняння даних», «нас цікавить плинність»;
         Tableau Pulse's preview: the trend is the insight) */
      /* the four figures head the chart's card (below) */
      p.view ? body
        /* one panel (user, 2026-12-09: «виглядає дуже дивно, тому табами зробити перемикання відображення, а сегмент контролю
           лишити сегмент контролю. Можливо, виділити все це однією плашкою»): DevartUI Card outline; on top the view as Tabs
           (their rule the panel's whole width, the tabs hugging their labels, as the editor's), the period's SegmentedControl
           at the end of the same line; under them the chart, the table or the SQL */
        /* a container around the visualization alone, never one in another (user, 2026-12-09: «контейнер в контейнері … мав саму
           візуалізацію тільки об'єднати в контейнер»): the tabs and the period over it, open; the chart in a Card outline; the SQL
           its own CodeBlock frame, no header — the tab already says SQL */
        : h('div', { className: 'flex flex-col gap-3' },
          /* one view left (the check: its table sits under the chart): no lone tab, the period alone at the end */
          views.length < 2 || pts.length < 2 /* nothing to switch between yet */ ? (periodSw ? h('div', { className: 'flex justify-end' }, periodSw) : null)
          /* the period first — it changes the data, as the date range over a chart in Stripe, Mixpanel, GA4; how it is shown at
             the end (user, 2026-12-10: «проаналізуй положення таких сегментів зазвичай на чартах + уніфікуй») */
          : h('div', { className: 'flex flex-wrap items-center justify-between gap-2' },
              periodSw, h(IK.MxViewSwitch, { value: view, onChange: setView, noTable: p.noTable, size: sz })),
            /* the check packs tighter (user, 2026-12-10: «утисни краще інфу»): the four figures head the chart's own card, one box
               not two */
          /* Table: the four figures as their own strip, the DevartUI Table's own frame under it — never a table in a card
             (user, 2026-12-10: «виглядає дивно таблиця в контейнері без відступів») */
          /* the check (user, 2026-12-15: «чарту треба назва, і по дефолту чарт ставити поряд з табличкою. А коли ти
             переключаєш на таблицю, то там лишається тільки таблиця»): Chart — the four figures, then the chart in its card
             under a title (the metric, the period) with the table of its points beside it; Table — the table alone */
          stats && view === 'table' ? (p.wide ? table : h(IK.Fragment, null, stats, table))
          : stats && !p.wide ? h(IK.Fragment, null, stats, h(D.Card, { variant: 'outline', className: 'p-4' }, body))
          : stats ? h(IK.Fragment, null, stats, /* ONE card, two sectors split by its own rule — the chart, the table of its points — not two boxes side by side
                 (user, 2026-12-15: «може зробити просто це окремими секторами? для чого ці дві плашки») */
              h(D.Card, { variant: 'outline', className: 'ik-mxr-chartrow gap-0 overflow-hidden p-0' },
              h('div', { className: 'flex min-w-0 flex-col gap-3 p-4' },
                h('div', { className: 'flex flex-col gap-0.5' },
                  h(D.Typography, { element: 'h3', textStyle: 'title14', textColor: 'primary', className: 'm-0' }, m.name),
                  h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, periodOf(period).name)),
                h('div', { className: 'ik-mxr-chartbox' }, body)),
              /* beside the chart, the latest points only — any period, any series: 7 days or 30 never outgrow the chart; all of them
                 are one click away in the Table view (user, 2026-12-15: «не передбачено, що можуть бути різні дані») */
              h('div', { className: 'ik-mxr-pts flex flex-col' }, tableOf(pts.slice(-PTS_BESIDE)),
                pts.length > PTS_BESIDE ? h('div', { className: 'mt-auto border-t border-stroke px-4 py-2' },
                  h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { setView('table'); } }, 'All ' + pts.length + ' ' + periodOf(period).head.toLowerCase() + 's')) : null)))
            : view === 'table' ? table : h(D.Card, { variant: 'outline', className: 'p-4' }, body),
          /* the check: the chart, and the table of its points under it — see the shape, then hold each figure against yours
             (user, 2026-12-10: «може треба чарт і під ним таблицю?»); Chart · SQL above */
          p.wide ? null : p.lead === 'trend' && view !== 'table' && pts.length > 1 ? table : null));   /* In page: the table under the chart, as before */   /* the Table's own frame, no Card round it */
  };

  /* ── My metrics ── */
  /* no values yet comes first: a failing table only matters once there is something to be out of date; only first loads
     in the way — it is coming, not missing (the mockup's "Values appear when <table> finishes loading") */
  /* what keeps a metric from its value, said as the LinkAI lists say it (user, 2026-12-08: «достатньо іконки ворнінгу як
     в лінк аі»): IK.StatusMark — one glyph in its tone, why in its popover — beside quiet text; no status badges. A first
     load on its way is not a problem: the text says Loading… */
  function statusOf(r, name) {
    if (!r.ready && r.connected && r.tables.every(function (t) { return t.state !== 'missing'; })) return null;
    if (!r.ready) return h(IK.StatusMark, { name: name, problems: [{ kind: 'warning', text: 'Not loaded: a table it reads has no dataset yet. Create it to get values' }] });
    if (r.failing) { var bad = r.tables.filter(function (t) { return t.state === 'failing'; })[0];
      return h(IK.StatusMark, { name: name, problems: [{ kind: 'error', text: 'Last load failed: ' + bad.table + '. The values are from ' + IK.mxrWhen(bad.dataset) }] }); }
    return null;
  }
  function loadingOf(r) { return !r.ready && r.connected && r.tables.every(function (t) { return t.state !== 'missing'; }); }
  /* a status on one line: the mark first, then its word (as the approved connections' Last check) — never two glyphs
     side by side (user, 2026-12-08: «що це за набір іконок?»), never a second line that makes the row taller than its
     neighbours («незавантажена має ширший рядок»). What fixes it is a row action — ⋮ and Metric details — as every
     row act in the app (fixOf) */
  /* a metric's Last load state for the kit's pill (IK.DsLoadPill): not loaded, or its failing table */
  function statusCell(r) {
    if (!r.ready) return h(IK.DsLoadPill, { state: 'missing', tip: 'A table it reads has no dataset yet. Create it to get values' });
    var bad = r.tables.filter(function (t) { return t.state === 'failing'; })[0];
    /* a failed load always says when (user, 2026-12-09: «мала ж бути дата») */
    return h(IK.DsLoadPill, { state: 'failed', at: bad ? IK.dsLastAt(bad.dataset) : null, text: bad ? IK.dsLast(bad.dataset) : null, error: bad ? bad.dataset.error : undefined, tip: bad ? bad.table + ' failed to load. The values are from ' + IK.mxrWhen(bad.dataset) : undefined });
  }
  /* the row's ⋮ — the card list uses the very same menu */
  function metricMenu(p, m, r, fixOf, stop) {
    return h(D.RowMenuButton, { reveal: false },
            /* someone else's metric is still the person's to ask about and to keep at hand — the chat and the star,
               and nothing that would change what the owner made (user, 2026-12-17: «до чужих метрик теж мав би бути
               кебаб, тому що там є опція використати в чаті її і додати фейворит або забрати з фейворита») */
            m.shared || p.readOnly ? [
              h(D.DropdownMenuItem, { key: 'chat', asChild: true }, h('a', { href: IK.mxUseChatHref(m) }, h(IK.Icon, { name: 'add-chat', size: 16 }), 'Use in Chat')),
              /* a copy of it is the person's own, theirs to change — the original stays the owner's
                 (user, 2026-12-18: «хіба чужу метрику не можна здублювати до себе?») */
              p.onDuplicate ? h(D.DropdownMenuItem, { key: 'dup', onSelect: function () { p.onDuplicate(m); } },
                h(IK.Icon, { name: 'duplicate', size: 16 }), 'Duplicate') : null,
              p.onFavorite ? h(D.DropdownMenuItem, { key: 'fav', onSelect: function () { p.onFavorite(m, !m.fav); } },
                h(IK.Icon, { name: 'fav-star', size: 16 }), m.fav ? 'Remove from Favorites' : 'Add to Favorites') : null
            ] : [
            fixOf(m, r),
            /* what a metric is for: asking it in a chat, by its alias (user, 2026-12-17: «куди пропала опція
               використати метрику в чаті») */
            h(D.DropdownMenuItem, { key: 'chat', asChild: true }, h('a', { href: IK.mxUseChatHref(m) }, h(IK.Icon, { name: 'add-chat', size: 16 }), 'Use in Chat')),
            h(D.DropdownMenuSeparator, { key: 'chat-sep' }),
            /* grouped, a separator between the groups (user, 2026-12-09: «якщо в меню більше 3 елементів підряд, то їх треба
               розділяти»): change it · keep it · take it away */
            h(D.DropdownMenuItem, { key: 'edit', onSelect: function () { p.onEdit(m); } }, h(IK.Icon, { name: 'rename', size: 16 }), 'Edit'),
            h(D.DropdownMenuItem, { key: 'dup', onSelect: function () { p.onDuplicate(m); } }, h(IK.Icon, { name: 'duplicate', size: 16 }), 'Duplicate'),
            h(D.DropdownMenuSeparator, { key: 'sep1' }),
            h(D.DropdownMenuItem, { key: 'fav', onSelect: function () { p.onFavorite(m, !m.fav); } }, h(IK.Icon, { name: 'fav-star', size: 16 }), m.fav ? 'Remove from Favorites' : 'Add to Favorites'),
            /* verify it, or take the mark off — no switch any more (user, 2026-12-09: «не верифіковані метрики має бути опція верифікувати, і навпаки») */
            p.onVerify ? h(D.DropdownMenuItem, { key: 'ver', onSelect: function () { p.onVerify(m, !m.verified); } }, h(IK.Icon, { name: 'mxr-verified', size: 16 }), m.verified ? 'Remove Verification' : 'Verify Metric') : null,
            h(D.DropdownMenuSeparator, { key: 'sep2' }),
            h(D.DropdownMenuItem, { key: 'rm', variant: 'danger', onSelect: function () { p.onRemove(m); } }, h(IK.Icon, { name: 'delete', size: 16 }), 'Delete')]);
  }

  function MyGroup(p) {
    /* the fix, first in the row's ⋮ (above Edit, a separator after it): New Dataset for the table it lacks, Retry Load,
       or Reauthorize when its connection broke — the words Metric details' Table rows use */
    function fixOf(m, r) {
      if (!p.onFix) return null;
      var bad = r.tables.filter(function (t) { return t.state === 'failing'; })[0];
      var gap = r.connected && r.tables.filter(function (t) { return t.state === 'missing'; })[0];
      function item(icon, label, onSelect) {
        return [h(D.DropdownMenuItem, { key: 'fix', onSelect: onSelect }, h(IK.Icon, { name: icon, size: 16 }), label), h(D.DropdownMenuSeparator, { key: 'fix-sep' })];
      }
      if (r.ready && bad) {
        var cn = (p.connections || []).filter(function (c) { return (c.label || c.name) === bad.dataset.connection; })[0];
        return cn && cn.status === 'error'
          ? item('dsd-refresh', 'Reauthorize', function () { p.onFix('reauth', cn); })
          : item('dsd-refresh', 'Refresh Now', function () { p.onFix('retry', bad.dataset); });
      }
      /* a dataset not loaded yet: load it now (user, 2026-12-09: «а примусово не можна?») */
      var waiting = r.connected && r.tables.map(function (t) { return t.dataset; }).filter(function (d) { return d && d.status === 'queued'; })[0];
      if (waiting) return item('dsd-refresh', 'Refresh Now', function () { p.onFix('retry', waiting); });
      if (gap) return item('dsd-dataset', 'Create Dataset', function () { p.onFix('new', { r: r, source: m.source, table: gap.table }); });
      return null;
    }
    var name = p.title, rows = p.metrics, s = R.useState(true), open = s[0], setOpen = s[1];
    /* one list, nothing to fold it against: no band (user, 2026-12-17: «тут теж не треба акордеон») */
    var banded = !p.bare;
    if (!banded) open = true;
    var small = D.useMaxWidth(640);   /* the phone layout (MxRedesign.css, max-width 639px) */
    var head = !banded ? null : h(D.TableRow, null,
      /* the group band: DevartUI's table-header fill, as the approved MxMetricsTable's GroupRow */
      h(D.TableCell, { colSpan: 6 /* + the Status column (user, 2026-12-10: «в тебе поломка» — the band stopped short) */, className: 'bg-table-header-bg' },
        /* DevartUI TableGroupTitle, as the Datasets group head: the connection's name links to its details (user,
           2026-12-08: «чому знов не лінк і не праймарі текст???»), its count the tabs' Counter; the source is said by its
           mark — no connector name after the connection's (user, 2026-12-07) */
        h(D.TableGroupTitle, { name: p.sub ? p.sub + ' · ' + name : name,   /* Source · Connection (user, 2026-12-09: «пиши зв'язку сорс.конекшн») */
          toggle: h(IK.DsDatasetToggle, { open: open, name: name, noun: 'metrics', onToggle: function () { setOpen(!open); } }),
          /* the shared group holds several sources: no one mark for its head */
          icon: p.connector ? h(IK.ConnectorMark, { connector: p.connector, size: 'xs' }) : null,
          className: small ? 'flex-nowrap' : undefined,   /* one line on a phone, as Datasets' head */
          /* a source group (Group by: Source) has no details of its own: its name folds the group, as the chevron (user, 2026-12-09: «чому не клікабельний?») */
          onNameClick: p.onConnection ? function () { p.onConnection(name); }
            : p.onSharedConnection ? function () { p.onSharedConnection(); } : function () { setOpen(!open); },
          count: rows.length, countLabel: rows.length === 1 ? '1 metric' : rows.length + ' metrics',
          /* a shared group says so at its head, always — who shared it, and the warning when their workspace is
             Blocked (user, 2026-12-17: «зверху мала бути інформація про шерінг, якщо це поширений якийсь
             коннекшн»); before, only a Blocked one was marked */
          /* said in words, as the datasets' group head says it — the glyph belongs on a row, a head has the
             room to name the person (user, 2026-12-17: «так, як в тебе було текстом прописано, що shared by і
             людину, було краще»); the warning beside it only when that workspace is Blocked */
          actions: p.by ? h('span', { className: 'flex items-center gap-2' },
            h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Shared by ' + p.by),
            p.muted ? h(IK.WsSharedMark, { name: p.title, by: p.by, ws: p.ws, muted: true, noun: 'metrics' }) : null)
            : p.readOnly ? undefined : h(IK.Locked, { feature: 'metrics', surface: 'modal', marker: 'none' }, h(IK.MxAddMenu, { menu: p.addMenu, onLibrary: p.onAddFor, onCatalog: p.onCatalogFor, onCustom: p.onCustomFor },
            /* flush end: the label's last letter on the Actions column's end edge (user, 2026-12-08: «бракує вирівнювання по тексту») */
            /* tertiary, as Create Dataset in the same place (user, 2026-12-09: «зроби такі кнопки тертіарі») */
            /* on a phone the + alone in the corner, as the approved Metrics' group head (user, 2026-12-11) */
            small ? h(D.IconButton, { variant: 'secondary', size: 'xs', type: 'button', 'aria-label': 'Add Metric', tooltip: true }, h(IK.Icon, { name: 'plus', size: 12 }))
              : h(D.Button, { variant: 'primaryTertiary', size: 'xs', flush: 'end', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }) }, 'Add Metric'))) })));
    /* the column heads under each group's band, inside its card (user, 2026-12-08: «де в тебе дівся хедер», as the
       mockup's MyMetrics) — the old no-thead rule was about ONE header floating above separate cards; here each card
       carries its own, as the Connections table's (Actions included) */
    var cols = h(D.TableRow, null, h(D.TableHead, null, 'Metric'), h(D.TableHead, null, 'Alias'), h(D.TableHead, { className: 'text-right' }, 'Value'),
      h(D.TableHead, null, 'Status'), h(D.TableHead, null, 'Last load'),
      /* a phone: the column is the ⋮ alone, its head for the screen reader only (as WsList's). A read-only group keeps
         the column, empty and unnamed: the groups are tables stacked on one another, and one column short made every
         column under it sit differently (user, 2026-12-16: «чому в тебе знов все з'їхало?») */
      h(D.TableHead, { className: 'text-right' },
        p.readOnly || small ? h('span', { className: 'sr-only' }, 'Actions') : 'Actions'));
    /* one list, every metric its own card (user, 2026-12-17: «окремі картки!») — the dataset panel's metric
       card grown to a row: the glyph in its outlined square, the name 14px medium with its marks, the alias
       under it, then the value and its trend, the verify badge, the load pill and the ⋮ */
    if (!banded && p.cards) return h('ul', { className: 'ik-mxr-cards m-0 flex list-none flex-col gap-1.5 p-0', 'aria-label': name },
      rows.map(function (m) {
        var r = IK.mxrReadiness(m, p.datasets, p.connections);
        var lastOf = IK.mxrWhen(r.tables.map(function (t) { return t.dataset; }).filter(Boolean)[0]);
        var d0 = r.tables.map(function (t) { return t.dataset; }).filter(Boolean)[0];
        var at = r.ready && (IK.dsLastAt(d0) || (!d0 && m.lastAt));
        var bad = r.failing && r.tables.filter(function (t) { return t.state === 'failing'; })[0];
        return h('li', { key: m.id, className: 'min-w-0' },
          h('div', { className: IK.cx('ik-mxr-card group/row', p.selected === m.id && 'is-selected'), 'data-interactive': '',
            role: 'button', tabIndex: 0, onClick: function () { p.onOpen(m); },
            onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.onOpen(m); } } },
            h('span', { className: 'flex min-w-0 flex-1 flex-col gap-0.5' },
              h('span', { className: 'flex min-w-0 items-center gap-1' },
                h(IK.ItemTitle, { className: 'ik-mxr-name' }, m.name),
                /* its table is gone: the warning by the name, the panel says what to do (user, 2026-12-17) */
                m.orphan ? h(IK.StatusMark, { name: m.name, problems: [{ kind: 'warning', text: IK.mxOrphanText(m) }] }) : null,
                m.shared ? h('span', { className: 'inline-flex flex-none', onClick: stop },
                  h(IK.WsSharedMark, { name: m.name, by: m.shared.by, ws: m.shared.ws, muted: !!m.muted, noun: 'metrics' })) : null,
                m.verified ? h('span', { className: 'ik-mxr-vmark inline-flex' }, h(IK.MxVerifiedMark, { verified: m.verified })) : null,
                h('span', { className: 'inline-flex flex-none', onClick: stop },
                  h(IK.FavoriteToggle, { pressed: !!m.fav, reveal: true, label: m.name, className: '-my-1', onPressedChange: function (on) { p.onFavorite(m, on); } }))),
              m.desc ? h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' }, m.desc) : null,
              statusOf(r, m.name) ? h('span', { className: 'ik-mxr-phone mt-1 text-xs' }, statusCell(r, m.name)) : null),
            h('span', { className: 'ik-mxr-card-alias' }, h('span', { className: 'ik-mxr-alias inline-flex min-w-0 max-w-full items-center gap-1', onClick: stop },
              h('span', { className: 'min-w-0 truncate text-xs text-ink-secondary', title: '@' + IK.mxAlias(m) }, '@' + IK.mxAlias(m)),
              h(D.CopyButton, { value: '@' + IK.mxAlias(m), copyLabel: 'Copy Alias', copiedLabel: 'Alias copied', 'aria-label': 'Copy alias @' + IK.mxAlias(m),
                className: '-my-1 flex-none ik-mxr-alias-copy opacity-0 focus-visible:opacity-100 [@media(hover:none)]:opacity-100' }))),
            h('span', { className: 'ik-mxr-card-val' }, h(IK.MxLoadAnim, { loading: loadingOf(r), kind: 'cell', points: (m.trend || []).slice(-12) },
              r.ready && m.value && m.value !== '—'
                ? h('span', { className: 'flex items-center justify-end gap-3' },
                    h('span', { className: 'tabular-nums text-sm text-ink-primary' }, m.value),
                    h(D.Sparkline, { points: (m.trend || []).slice(-12), width: 96, height: 24, variant: 'brand', area: true, label: m.name + ' over the last 12 months', className: 'ik-mxr-spark' }))
                : h('span', { className: 'flex items-center justify-end gap-3' },
                    h('span', { className: 'text-sm text-ink-secondary', 'aria-label': 'No data' }, '\u2014'),
                    h('span', { className: 'ik-mxr-spark w-24 flex-none', 'aria-hidden': 'true' })))),
            h('span', { className: 'ik-mxr-card-badge' }, h(IK.MxVerifyBadge, { verified: m.verified, name: m.name, onVerify: p.onVerify ? function () { p.onVerify(m, true); } : null })),
            h('span', { className: 'ik-mxr-card-last text-sm' },
              at ? h(IK.DsLoadPill, { at: at, state: bad ? 'failed' : null, error: bad ? (bad.dataset.error || 'Last load failed') : undefined })
                : statusOf(r, m.name) ? statusCell(r)
                : h(IK.DsLoadPill, { state: loadingOf(r) ? (d0 && d0.status === 'queued' ? 'queued' : 'loading') : null, text: lastOf })),
            h('span', { className: IK.cx('flex flex-none', IK.REVEAL), onClick: stop }, metricMenu(p, m, r, fixOf, stop))));
      }));
    return h(D.Table, { layout: 'fixed', className: 'ik-mxr-my', 'aria-label': name + ' metrics' },
      h('colgroup', null, h('col', { className: 'ik-mxr-c-name' }), h('col', { className: 'ik-mxr-c-alias ik-mxr-c-opt' }), h('col', { className: 'ik-mxr-c-val' }), h('col', { className: 'ik-mxr-c-ver ik-mxr-c-opt' }), h('col', { className: 'ik-mxr-c-last ik-mxr-c-opt' }),
        h('col', { className: 'ik-mxr-c-act' })),
      h(D.TableHeader, null, head, open ? cols : null),
      h(D.TableBody, null, open ? rows.map(function (m) {
        var r = IK.mxrReadiness(m, p.datasets, p.connections);
        var lastOf = IK.mxrWhen(r.tables.map(function (t) { return t.dataset; }).filter(Boolean)[0]);
        return h(D.TableRow, { key: m.id, 'data-interactive': '', className: IK.cx('group/row', p.selected === m.id && 'is-selected'), onClick: function () { p.onOpen(m); } },
          /* no switch: there are no inactive metrics any more (user, 2026-12-09: «позабирати тогли», «взагалі більше не буде
             неактивних метрик»); the name, its mark and the star on one line, the definition under it */
          h(D.TableCell, null, h('div', { className: 'flex min-w-0 items-center gap-3' },
            h('div', { className: 'flex min-w-0 flex-1 flex-col gap-0.5' },
              h('span', { className: 'flex min-w-0 items-center gap-1' }, /* the marks close to the name (user, 2026-12-09: «задалеко») */
                h(IK.ItemTitle, { className: 'ik-mxr-name' }, m.name),
                m.orphan ? h(IK.StatusMark, { name: m.name, problems: [{ kind: 'warning', text: IK.mxOrphanText(m) }] }) : null,
                /* one list, so each shared row says it itself (user, 2026-12-17) — superseding the 2026-12-16
                   rule that the group's head said it: «в чому сенс показувати на метриці, що вона поширена,
                   якщо шериться весь датасет або весь коннекшн?» */
                /* a narrow table wraps the name to a 2nd line, never cuts it first (user, 2026-12-09: «при респонсиві») */
                /* the status has its own column; a phone folds it away, so the mark by the name is the phone's */
                m.shared ? h('span', { className: 'inline-flex flex-none', onClick: stop },
                  h(IK.WsSharedMark, { name: m.name, by: m.shared.by, ws: m.shared.ws, muted: !!m.muted, noun: 'metrics' })) : null,
                m.verified ? h('span', { className: 'ik-mxr-vmark inline-flex' }, h(IK.MxVerifiedMark, { verified: m.verified })) : null,
                /* the star: on — always shown; off — on the row's hover (IK.FavoriteToggle reveal), and in the ⋮ (user,
                   2026-12-09: «незрозуміло, як зафейворити») */
                /* a shared one too: the star is the person's own shortcut, not a change to someone else's metric
                   (user, 2026-12-16: «чому поширену метрику не можна зафейворити?») */
                h('span', { className: 'inline-flex flex-none', onClick: stop }, h(IK.FavoriteToggle, { pressed: !!m.fav, reveal: true, label: m.name, className: '-my-1', onPressedChange: function (on) { p.onFavorite(m, on); } }))),
              m.desc ? h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary', className: 'min-w-0 truncate' }, m.desc) : null,
              /* a phone folds Last load away: its status goes under the name, the same mark · word · fix */
              statusOf(r, m.name) ? h('span', { className: 'ik-mxr-phone mt-1 text-xs' }, statusCell(r, m.name)) : null))),
          /* the alias in a column of its own, as chats write it; Copy shows on the alias's own hover (user, 2026-12-09: «іконку копіювання показуй тільки на ховер аліаса»; before, on the row's: «еліас
             винести в окрему колонку. Іконку копіювання, щоб вона з'являлась тільки при ховері») */
          h(D.TableCell, null, h('span', { className: 'ik-mxr-alias inline-flex min-w-0 max-w-full items-center gap-1', onClick: stop },
            h('span', { className: 'min-w-0 truncate text-xs text-ink-secondary', title: '@' + IK.mxAlias(m) }, '@' + IK.mxAlias(m)),
            h(D.CopyButton, { value: '@' + IK.mxAlias(m), copyLabel: 'Copy Alias', copiedLabel: 'Alias copied', 'aria-label': 'Copy alias @' + IK.mxAlias(m),
              className: '-my-1 flex-none ik-mxr-alias-copy opacity-0 focus-visible:opacity-100 [@media(hover:none)]:opacity-100' }))),
          h(D.TableCell, null, h(IK.MxLoadAnim, { loading: loadingOf(r), kind: 'cell', points: (m.trend || []).slice(-12) },   /* the load's magic moment (concept, IK.MxLoadAnim) */
            r.ready && m.value && m.value !== '—'   /* a number or nothing: no trend without one (user, 2026-12-08: «як може бути графік без цифри») */
            /* figures right-aligned, as a table's numbers (user, 2026-12-08: «value хіба не мало вирівнюватись по праву
               сторону?»): the number right against its trend, the trend at the cell's end — one gap on every row, the
               numbers and the lines each a column (user, 2026-12-08: «що за величезний геп» — a 64px box held it apart);
               no value, no trend */
            /* the number, then the trend at the cell's end; a row with no trend keeps the trend's 96px empty, so the numbers
               stay one column and the lines another (user, 2026-12-09: the trend first «все одно дивно … поміняти місця» —
               the lines then followed each number's width) */
            ? h('span', { className: 'flex items-center justify-end gap-3' },
                h('span', { className: 'tabular-nums text-sm text-ink-primary' }, m.value),
                /* DevartUI Sparkline brand — the brand line and its wash, as the chart in details draws it, no end dot (user, 2026-12-09: «забрати точку»; «якщо графік брендовий тут, то чому … не брендовим і на MyMetrics»; was current with the dot, 2026-12-08:
                   «графік … можна краще візуалізувати, хоча б кінцеву точку») */
                h(D.Sparkline, { points: (m.trend || []).slice(-12), width: 96, height: 24, variant: 'brand', area: true, label: m.name + ' over the last 12 months', className: 'ik-mxr-spark' }))
            /* no value: the dash in the numbers' column, the trend's room kept empty */
            : h('span', { className: 'flex items-center justify-end gap-3' },
                h('span', { className: 'text-sm text-ink-secondary', 'aria-label': 'No data' }, '—'),
                h('span', { className: 'ik-mxr-spark w-24 flex-none', 'aria-hidden': 'true' })))),
          h(D.TableCell, null, h(IK.MxVerifyBadge, { verified: m.verified, name: m.name, onVerify: p.onVerify ? function () { p.onVerify(m, true); } : null })),
          /* Last load: the time (or Loading…) as quiet text; something wrong: its mark and word (statusCell) */
          /* Last load: the Datasets tab's pill (IK.DsLastCheck, noun load) — its time, red when the load failed; no data
             yet: the words (user, 2026-12-08: «чому досі не беджи??») */
          h(D.TableCell, { className: 'text-sm' }, (function () {
            var d0 = r.tables.map(function (t) { return t.dataset; }).filter(Boolean)[0], at = r.ready && (IK.dsLastAt(d0) || (!d0 && m.lastAt));
            if (at) { var bad = r.failing && r.tables.filter(function (t) { return t.state === 'failing'; })[0];
              return h(IK.DsLoadPill, { at: at, state: bad ? 'failed' : null, error: bad ? (bad.dataset.error || 'Last load failed') : undefined }); }
            return statusOf(r, m.name) ? statusCell(r)
              : h(IK.DsLoadPill, { state: loadingOf(r) ? (d0 && d0.status === 'queued' ? 'queued' : 'loading') : null, text: lastOf });
          })()),
          h(D.TableActionsCell, { reveal: !small /* a phone: ⋮ at rest, nothing to hover with */, onClick: stop }, metricMenu(p, m, r, fixOf, stop)));
      }) : []));
  }

  /* ── Library — one list, as the approved list pages: search (the mockup's quick searches dropped, user 2026-12-07), the
     categories as DevartUI FilterChips (All first, then A→Z), and the filters a dataset's Add Metric arrives with
     (?mxtable=, ?mxsource=) preset the Data source and Dataset FilterMenus when the library has them; groups by source in My metrics' order,
     six first then "Show all N" unfolding in place, "x of N metrics" while filtering; the status mark on one the person
     has but without values yet. Nothing matches: the approved page's "No matches found" (Clear Filters with a filter on,
     Create Metric when it came with a table or a source). The mockup's Popular metrics / Popular providers landing, its
     Back to popular metrics and its Sort by are gone (user, 2026-12-08: «це що за новий патерн??», «зайве») ── */
  /* IK.MxAddMenu — Add Metric as a fork (review variant "Menu", user 2026-12-08: «дай опцію попапа який розводить на
     бібліотеку метрик або створення кастомної»): the same button opens a DevartUI DropdownMenu — From the Library (the
     Add metric window, library rows only) · Create Metric (the editor). menu false: the button itself opens the window.
     h(IK.MxAddMenu, { menu, onLibrary, onCustom }, button) */
  /* the fork's two items — the same wherever Add Metric is (a button, an icon, a ⋮): one role, one menu (user, 2026-12-09:
     «Yes, everywhere» — every Add Metric forks into the library or the editor) */
  /* a source with no library metrics has nothing to add from the Library — that item is not offered (user, 2026-12-09:
     «не перекидає на бібліотеку»: it opened an unfiltered Library) */
  IK.mxHasLibrary = function (source) { return !source || IK.MXR_METRICS.some(function (m) { return m.source === source && !m.custom; }); };
  /* flat: no separator inside the fork — the host already puts the whole metric group under one */
  IK.mxAddItems = function (onLibrary, onCustom, long, source, flat) {
    return [
      IK.mxHasLibrary(source) ? h(D.DropdownMenuItem, { key: 'lib', onSelect: onLibrary }, h(IK.Icon, { name: 'mx-compass', size: 16 }), long ? 'Add Metric from Library' : 'Add from Library') : null,
      ].concat(IK.mxCreateItems(onCustom, source, !flat, long));
  };
  /* Create Metric is a choice of two (user, 2026-12-10: «є варіант створення метрики саме мануально … або створення метрики через
     чат. Перекидає на чат»): Manually — the editor, as before; In Chat — the new chat, its composer started for a metric,
     where the person says all of it in their own words
       IK.mxCreateItems(onManual, source, sep) → [DropdownMenuItem]   IK.mxCreateChatHref(source) → the chat's address */
  /* IK.mxUseChatHref(m) — a new chat with the metric already in the question, by its alias: how a metric is
     actually used (user, 2026-12-17: «куди пропала опція використати метрику в чаті»). The same shape Files'
     Add to Chat has — the metric's own row action and its panel's. */
  IK.mxUseChatHref = function (m) {
    return IK.wsHref('approved/chat-landing.html', { ask: 'Show me @' + String(m && m.alias || '').replace(/^@/, '') + ' ', w: null, tab: null });
  };
  IK.mxCreateChatHref = function (source) {
    return IK.wsHref('approved/chat-landing.html', { ask: 'Create a metric' + (source ? ' on ' + source : '') + ': ', w: null, tab: null });
  };
  /* long: a menu where nothing else says what is created — a connection's ⋮, where "Create in Chat" read as
     a chat (user, 2026-12-17: «це ж теж про метрики, але там нема слова метрики») */
  IK.mxCreateItems = function (onManual, source, sep, long) {
    return [sep ? h(D.DropdownMenuSeparator, { key: 'sep' }) : null,
      /* In Chat first — the main way; Manually after it, for full control (user, 2026-12-10: «створити в чаті є більш пріоритетною») */
      h(D.DropdownMenuItem, { key: 'chat', onSelect: function () { location.assign(IK.mxCreateChatHref(source)); } }, h(IK.Icon, { name: 'sparkles', size: 16 }), long ? 'Create Metric in Chat' : 'Create in Chat'),
      h(D.DropdownMenuItem, { key: 'new', onSelect: onManual }, h(IK.Icon, { name: 'rename', size: 16 }), long ? 'Create Metric Manually' : 'Create Manually')];
  };
  /* the Create Metric button itself opens the two (a chevron at its end, as Add Metric's). A button that opens a choice
     has no + in front: the chevron says it, the + would promise «made at once» (user, 2026-12-15); an icon-only button
     keeps its + — the glyph is its label (its plus is a child, not a leftSlot, so it stays) */
  IK.MxCreateMenu = function MxCreateMenu(p) {
    var btn = p.children;
    return h(D.DropdownMenu, { modal: false },
      h(D.DropdownMenuTrigger, { asChild: true }, h(btn.type, Object.assign({}, btn.props, { onClick: undefined, leftSlot: undefined, rightSlot: h(IK.Icon, { name: 'chevron-down', size: 14 }) }))),
      h(D.DropdownMenuContent, { side: 'bottom', align: 'end', sideOffset: 4, className: 'min-w-48' }, IK.mxCreateItems(p.onManual, p.source)));
  };
  IK.MxAddMenu = function MxAddMenu(p) {
    var btn = p.children;
    if (!p.menu) return h(btn.type, Object.assign({}, btn.props, { onClick: function () { p.onLibrary(); } }));
    /* p.source without library metrics: no choice to make — Create Metric straight away */
    if (!IK.mxHasLibrary(p.source)) return h(IK.MxCreateMenu, { onManual: p.onCustom, source: p.source }, h(btn.type, btn.props, 'Create Metric'));
    /* the chevron at the label's end says the button opens a choice (user, 2026-12-08: «зроби все-таки шеврон, щоб було
       окремо»): Add from Library goes to the Library tab, Create Metric to the editor's own page */
    return h(D.DropdownMenu, { modal: false },
      h(D.DropdownMenuTrigger, { asChild: true }, h(btn.type, Object.assign({}, btn.props, { onClick: undefined, leftSlot: undefined, rightSlot: h(IK.Icon, { name: 'chevron-down', size: 14 }) }))),
      h(D.DropdownMenuContent, { side: 'bottom', align: 'end', sideOffset: 4, className: 'min-w-48' },
        IK.mxAddItems(p.onCatalog || p.onLibrary, p.onCustom, false, p.source)));
  };

  /* another person's metrics as My metrics reads them (a member's workspace): each shared connection's list
     ({ name, alias, desc, custom, active }) — its source and account from the connection; category, kind, value and
     trend from the library's metric of the same alias when there is one. No tables: the owner's data, not the person's
     datasets, so there is no load state to show.
       IK.mxrFromShared(w.connections) → [metric] */
  IK.mxrFromShared = function (connections) {
    var out = [];
    (connections || []).forEach(function (c) {
      (Array.isArray(c.metrics) ? c.metrics : []).forEach(function (m, i) {
        var alias = String(m.alias || '').replace(/^@/, '');
        var lib = IK.MXR_METRICS.filter(function (x) { return x.alias === alias && x.source === c.name; })[0] || {};
        /* what it reads: its library twin's table, or (a custom one of the owner's) the first table the shared
           connection brought — so a shared metric says how it is counted, as every other metric does
           (user, 2026-12-17: «чому в поширеній метриці немає інформації про те, як воно калькулюється») */
        /* the owner's tables of this connection; the one whose name the metric echoes, else the first */
        var pool = (IK.dsSharedPool ? IK.dsSharedPool() : IK.DS_SHARED_DATASETS || []).filter(function (d) { return d.connection === c.label; });
        var key = alias.replace(/[^a-z0-9]/g, '');
        var dsOf = pool.filter(function (d) {
          var id = String(d.id).replace(/[^a-z0-9]/g, '');
          return key.indexOf(id) >= 0 || id.indexOf(key) >= 0;
        })[0] || pool[0];
        var tbl = (lib.tables || [])[0] || (dsOf ? (dsOf.tableId || dsOf.id) : null);
        out.push({ id: 'ws-' + c.id + '-' + i, name: m.name, alias: alias, desc: m.desc, source: c.name, connection: c.label,
          category: lib.category || 'Other', kind: lib.kind || 'Value', tables: tbl ? [tbl] : [], added: true, active: m.active !== false,
          custom: !!m.custom, value: lib.value, trend: lib.trend,
          lastAt: c.lastSync /* Last load: when the owner's connection last brought data — the one time the member can know */ });
      });
    });
    return out;
  };
  /* what others shared with the person, for My metrics (user, 2026-12-09: «чому в тебе в датасетах і метриках нема
     прикладів пошерених айтемів?»): every invited workspace's connections (one connection shared into two workspaces is
     one, its workspaces joined, as IK.wsSharedConnections), each one's metrics via IK.mxrFromShared, marked
     shared: { by, ws } — read-only, grouped one per connection. A Blocked workspace's are left out (nothing to use).
     The value a custom one has no library twin for: a figure of its own, so the list never reads as empty.
       IK.mxrSharedOf(ws.list) → [metric] */
  var SHARED_VALUES = { mrr_growth: '3.8%', overdue_tasks: '14', sessions: '48.2K', conversion_rate: '2.9%', email_open_rate: '31%',
    new_contacts: '642', sprint_velocity: '42', invoices_paid: '186', ar_balance: '$64.3K', revenue: '$128K' };
  IK.mxrSharedOf = function (list) {
    var at = {}, out = [];
    (list || []).forEach(function (w) {
      if (w.role !== 'member') return;
      (w.connections || []).forEach(function (c) {
        var k = w.owner.email + '/' + c.id;
        if (at[k]) { at[k].ws.push(w.name); at[k].muted = at[k].muted && w.status === 'blocked'; return; }
        at[k] = { c: c, by: w.owner.name, ws: [w.name], muted: w.status === 'blocked' };
        out.push(at[k]);
      });
    });
    var ms = [];
    out.forEach(function (x, n) {
      IK.mxrFromShared([x.c]).forEach(function (m, i) {
        ms.push(Object.assign(m, { shared: { by: x.by, ws: x.ws, muted: !!x.muted }, muted: !!x.muted,
          value: m.value || SHARED_VALUES[m.alias], trend: m.trend || T(5 + n * 2 + i) }));
      });
    });
    return ms;
  };

  /* Pavel's mockup, components/metrics/library/library-model.ts POPULAR, in its order */
  IK.MXR_POPULAR = ['str_mrr', 'hs_saas_mrr', 'gads_total_cost', 'str_net_revenue', 'hs_weighted_pipeline', 'gads_ctr_pct',
    'str_payment_success_rate', 'hs_lead_to_customer_conversion_rate', 'gads_conversion_rate_pct', 'str_refund_rate_amount',
    'hs_saas_arr', 'gads_cost_per_conversion'];
  var LIMIT = 6;
  function Library(p) {
    IK.mxAdding.use();   /* concept: the add's moment (IK.MxLoadAnim) */
    var q = R.useState(''), query = q[0], setQuery = q[1];
    /* multi-select (user, 2026-12-09: «зроби мультиселектами фільтри»): each filter holds a set, empty = All */
    var cs = R.useState([]), catV = cs[0], setCat = cs[1];
    /* an edited built-in is the person's own now: the Library keeps showing the original (user, 2026-12-09: «якщо якась метрика була взята білд ін і відедітана — в каталозі мала бути така ж оригінальна») */
    var all = p.metrics.filter(function (m) { return !m.custom; }).map(function (m) {
      var o = m.edited ? IK.MXR_METRICS.filter(function (x) { return x.id === m.id; })[0] : null;
      return o ? Object.assign({}, o, { added: m.added, active: m.active, edited: true }) : m; });
    /* Data source and Dataset are ordinary filters holding only the values the built-in metrics have; a page that comes
       with one the library does not know (a dataset no built-in metric reads) starts unfiltered and, when that source is
       connected, opens the editor on the dataset instead (user, 2026-12-08: «як можуть вибратись фільтри яких не існує») */
    function tablesOf(list) { var out = []; list.forEach(function (m) { m.tables.forEach(function (t) { if (out.indexOf(t) === -1) out.push(t); }); }); return out.sort(); }
    var knownSrc = sourcesOf(all), knownTbl = tablesOf(all);
    var f = R.useState(knownSrc.indexOf(p.source) !== -1 ? [p.source] : []), srcV = f[0], setSrc = f[1];
    var tb = R.useState(knownTbl.indexOf(p.table) !== -1 ? [p.table] : []), tblV = tb[0], setTbl = tb[1];
    /* one chosen: the single source / dataset a Create Metric starts on, and the words of the empty state */
    var src = srcV.length === 1 ? srcV[0] : 'all', tbl = tblV.length === 1 ? tblV[0] : '';
    R.useEffect(function () {
      /* the arrival is used once: a review switch or a reload does not replay it */
      var u = new URL(location.href);
      if (u.searchParams.has('mxtable') || u.searchParams.has('mxsource')) { u.searchParams.delete('mxtable'); u.searchParams.delete('mxsource'); history.replaceState(history.state, '', u); }
      /* a dataset no built-in metric reads, or a source with none of them: the editor on it (a connection's Add Metric) */
      var unknown = p.table ? knownTbl.indexOf(p.table) === -1 : !!p.source && knownSrc.indexOf(p.source) === -1;
      if (unknown && p.onCreate && p.connections.some(function (c) { return c.name === p.source; })) p.onCreate(p.source, p.table || null);
    }, []);
    function clearFilters() { setQuery(''); setCat([]); setSrc([]); setTbl([]); }
    var tblOptions = tablesOf(!srcV.length ? all : all.filter(function (m) { return srcV.indexOf(m.source) !== -1; }));
    var cats = [];
    all.forEach(function (m) { if (cats.indexOf(m.category) === -1) cats.push(m.category); });
    cats.sort(function (a, b) { return a.localeCompare(b); });
    var filtered = catV.length > 0 || srcV.length > 0 || tblV.length > 0, filtering = !!query.trim() || filtered;
    var tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    var base = all.filter(function (m) {
      var hay = (m.name + ' ' + (m.desc || '') + ' ' + m.alias + ' ' + m.source + ' ' + m.category + ' ' + m.kind).toLowerCase();
      return tokens.every(function (t) { return hay.indexOf(t) !== -1; }) && (!srcV.length || srcV.indexOf(m.source) !== -1) && (!tblV.length || tblV.some(function (t) { return m.tables.indexOf(t) !== -1; }));
    });
    var shown = base.filter(function (m) { return !catV.length || catV.indexOf(m.category) !== -1; });
    var ex = R.useState({}), expanded = ex[0], setExpanded = ex[1];
    /* the popular ones first in each group — the mockup's curated POPULAR (library-model.ts; no usage data to rank by)
       — then by category (user, 2026-12-08: «першими виводь популярні») */
    function rank(m) { var i = IK.MXR_POPULAR.indexOf(m.id); return i === -1 ? 999 : i; }
    shown.sort(function (x, y) { return rank(x) - rank(y) || x.category.localeCompare(y.category) || (p.mine(y.id) - p.mine(x.id)); });
    /* the first card not added yet — one whose preview already ended (Added) is passed over, so each switch plays the next
       one; a connected source's first, else any (user, 2026-12-09: «коли нічого не законекчено, якраз буде зручно дивитися
       кілька анімацій підряд») */
    var demoable = shown.filter(function (m) { return !p.mine(m.id) && !IK.mxAdding.just(m.id) && !IK.mxAdding.is(m.id); });   /* nor the one playing: a switch moves on (user, 2026-12-09: «одну і ту саму картку запускає») */
    IK.mxAdding.useDemo((demoable.filter(function (m) { return p.connections.some(function (c) { return c.name === m.source; }); })[0] || demoable[0] || {}).id);   /* concept: the add's moment plays on the switch (IK.MxLoadAnim) */
    /* mixed: a list across sources (Popular metrics) — no group head says its source is not connected, so the row does,
       in the head's words (grey dot + Body/12; user, 2026-12-09: «чому на чомусь ні кнопки ні статусу») */
    function addCell(m, connected, mine, mixed) {
      /* not connected: Add stays — it connects the source first, its dataset made for it (user, 2026-12-09: «чому не лишати
         кнопку адд - просто спершу створювати конекшн для цього і казати що датасет буде автоматично створений») */
      /* the library says only that it is added — how its loads go is My metrics' and Metric details' (user, 2026-12-09:
         «може взагалі тут не показувати на бібліотеці?») */
      if (IK.mxAdding.is(m.id)) return h(IK.MxAddMoment, { id: m.id });   /* concept: the add's moment (IK.MxLoadAnim) */
      /* concept: with an add animation on, Add plays it here too — no connect window (user, 2026-12-09: «Add Metric має
         запускати анімацію, а не відкривати попап … коли нічого не підключено, додай анімацію і туди») */
      if (!connected && !IK.mxAdding.just(m.id)) return h(IK.Locked, { feature: 'metrics', surface: 'modal', marker: 'none' },
        h(D.Button, { variant: 'secondary', size: 'xs', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }), onClick: function () { if (!IK.mxAdding.demo(m.id)) p.onConnectFor(m); } }, 'Add Metric'));
      /* added — popping in where Add Metric was, and staying (user, 2026-12-09: «мало на додане замінитися … і так і
         лишатись, не відстрибуй назад»; IK.mxAdding.just, a preview's too) */
      if (mine || IK.mxAdding.just(m.id)) return h('span', { className: IK.cx('flex flex-wrap items-center justify-end gap-1.5', IK.mxAdding.just(m.id) && 'ik-mla-pop') },
        /* added reads as done, not as one more tag: the check and the word in the success colour, on the Add button's
           line (user, 2026-12-08: «зміни на більш очевидне») */
        h('span', { className: 'inline-flex h-7 items-center gap-1 text-xs font-medium text-fb-green' } /* the Add button's 28px: the card keeps its height (user, 2026-12-09) */, h(IK.Icon, { name: 'check', size: 14 }), 'Added'));
      return h(IK.Locked, { feature: 'metrics', surface: 'modal', marker: 'none' },
        h(D.Button, { variant: 'secondary', size: 'xs', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }), onClick: function () { p.onAdd(m); } }, 'Add Metric'));
    }
    function card(m, mixed) {
      var connected = p.connections.some(function (c) { return c.name === m.source; }), mine = p.mine(m.id);
      /* a neutral wrapper: the add's Flip turns it (IK.mxAdding.turnOf) — never a class on the DevartUI Card */
      return h('div', { key: m.id, className: IK.cx('grid', IK.mxAdding.turnOf(m.id)) }, h(D.Card, { variant: 'elevated', role: 'button', tabIndex: 0, 'aria-label': m.name, className: 'relative isolate' /* IK.MxAddGlow inside, behind the content */,
        onClick: function () { p.onOpen(m); }, onKeyDown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); p.onOpen(m); } } },
        /* on top, its source's mark and "source · category" (user, 2026-12-08: «дарма забрав … сорс і категорію»); the
           name leads (Title/16, as the approved cards' names), its description right under it (2px, as the approved rows'
           name + summary); the kind is quiet text in the foot — no tag beside the Add button (user, 2026-12-08: «погана
           ієрархія», «один круглий, а value квадратний») */
        h('div', { className: 'flex items-center gap-2' }, h(IK.ConnectorMark, { connector: m.source, size: 'xs' }),
          /* its source is connected: a quiet plug right after the source's name, so it reads as the connection's, not the metric's
             (user, 2026-12-09: «чому іконка зелена … наче вона стосується метрики, а не коннекшена») */
          h('span', { className: 'flex min-w-0 items-center gap-1 text-xs text-ink-secondary' },
            h('span', { className: 'flex-none' }, m.source),
            connected ? h(IK.Tip, { tip: m.source + ' is connected' }, h('span', { className: 'flex flex-none', role: 'img', 'aria-label': 'Connected' }, h(IK.Icon, { name: 'ds-plug', size: 12 }))) : null,
            h('span', { className: 'truncate' }, '· ' + m.category))),
        h('div', { className: 'flex flex-col gap-0.5' },
          h(D.Typography, { element: 'h3', textStyle: 'title16', textColor: 'primary' }, m.name),
          m.desc ? h('div', { 'data-mla-fade': true } /* the add's moment fades it (IK.MxLoadAnim) */, h(D.ClampedText, { text: m.desc, lines: 2, textStyle: 'body12', textColor: 'secondary' })) : null),
        h('div', { className: 'mt-auto flex min-h-6 items-center justify-between gap-2', onClick: stop },
          h('span', { className: 'min-w-0 truncate text-xs text-ink-secondary', 'data-mla-fade': true }, m.kind),
          h('span', { className: 'shrink-0' }, addCell(m, connected, mine, mixed === true))), h(IK.MxAddGlow, { id: m.id, metric: m })));
    }

    var controls = h('div', { className: 'flex flex-col gap-4' },
      h(D.SearchInput, { size: 'md', placeholder: 'Search metrics…', value: query, onValueChange: setQuery, onClear: function () { setQuery(''); }, 'aria-label': 'Search metrics' }),
      /* several filters → one row of DevartUI FilterMenus, as My metrics; chips only where the list has ONE filter (rule,
         user 2026-12-08: «ми ж домовлялись що чіпсами окремо тільки якщо один фільтр») — Category first
         the options */
      h('div', { className: 'flex flex-wrap items-center gap-2' },
        /* searchable: there can be many categories (user, 2026-12-09: «на категоріях має бути така фільтрація з пошуком») — D.filterMenu is the ds-bridge until the bundle's FilterMenu takes searchable */
        D.filterMenu({ searchable: true, multiple: true, label: 'Category', values: catV, onValuesChange: setCat,
          options: [{ value: 'all', label: 'All' }].concat(cats.map(function (c) { return { value: c, label: c }; })) }),
        D.filterMenu({ searchable: true /* sources too can be many (user, 2026-12-09: «в сорсах так само») */, multiple: true, label: 'Data source', values: srcV, onValuesChange: function (v) { setSrc(v);
            /* a dataset none of the chosen sources has drops out of the Dataset filter */
            if (v.length) setTbl(tblV.filter(function (t) { return all.some(function (m) { return v.indexOf(m.source) !== -1 && m.tables.indexOf(t) !== -1; }); })); },
          options: [{ value: 'all', label: 'All' }].concat(knownSrc.map(function (s) { return { value: s, label: s }; })) }),
        D.filterMenu({ searchable: true, multiple: true, label: 'Dataset', values: tblV, onValuesChange: setTbl,
          options: [{ value: 'all', label: 'All' }].concat(tblOptions.map(function (t) { return { value: t, label: t }; })) })));

    return h('div', { className: 'flex flex-col gap-4' }, controls,
      /* nothing built in reads it: make one — the editor opens on this source and, from a dataset, on its table (user,
         2026-12-08: «додай кнопку створити метрику»); or clear the filters */
      !shown.length ? h(D.StatusView, IK.mxrNoMatch({
          description: tbl ? 'No built-in metric reads ' + tbl + ' — make your own from it' : undefined,
          /* the way out whenever a search or a filter found nothing (user, 2026-12-09: «під час 0 пошуку бракує опції скинути всі фільтри») */
          actions: filtering ? h('div', { className: 'flex flex-wrap justify-center gap-2' },
            p.onCreate && (tbl || src !== 'all') ? h(IK.Locked, { feature: 'metrics', surface: 'modal', marker: 'none' }, h(D.Button, { variant: 'primary', size: 'sm', leftSlot: h(IK.Icon, { name: 'plus', size: 14 }),
              onClick: function () { p.onCreate(src !== 'all' ? src : null, tbl || null); } }, 'Create Metric')) : null,
            h(D.Button, { variant: 'secondary', size: 'sm', onClick: clearFilters }, filtered ? 'Clear Filters' : 'Clear Search')) : undefined }))
      /* groups 32px apart: Show all belongs to the group above it, not to the head under it (user, 2026-12-08: «заблизько») */
      : h('div', { className: 'flex flex-col gap-8' },
        /* Popular metrics first, before the sources (user, 2026-12-08: «в метриках в першу чергу мав бути список популярних
           метрик») — the mockup's Landing: its curated POPULAR, across sources; gone once a search or a filter narrows the list */
        !filtering ? (function () {
          var pop = IK.MXR_POPULAR.map(function (id) { return all.filter(function (m) { return m.id === id; })[0]; }).filter(Boolean);
          if (!pop.length) return null;
          var head = h(D.TableGroupTitle, { name: 'Popular metrics', count: pop.length, countLabel: pop.length + ' popular metrics' });
          return h('section', { key: '__popular', className: 'flex flex-col gap-3', 'aria-label': 'Popular metrics' }, head, h('div', { className: 'ik-mxr-grid' }, pop.map(function (m) { return card(m, true); })));
        })() : null,
        IK.mxrInOrder(sourcesOf(shown), p.order).map(function (s) {
        var connected = p.connections.some(function (c) { return c.name === s; });
        var rows = shown.filter(function (m) { return m.source === s; }), total = all.filter(function (m) { return m.source === s; }).length;
        var full = filtering || !!expanded[s]   /* searching or filtering shows every match, no Show all (user, 2026-12-09) */, visible = full ? rows : rows.slice(0, LIMIT);
        var shownN = filtering ? rows.length : total;
        /* the group head: DevartUI TableGroupTitle — the source's mark, its name, the count; no fold toggle, the six and
           Show all are enough (user, 2026-12-08: «спробуй забрати акордеони»); a source not connected says so as the
           provider card does (grey dot + Body/12) */
        var head = h(D.TableGroupTitle, { name: s, icon: h(IK.ConnectorMark, { connector: s, size: 'xs' }),
          count: shownN, countLabel: filtering ? rows.length + ' of ' + total + ' metrics' : total === 1 ? '1 metric' : total + ' metrics',
          actions: connected ? undefined : h('div', { className: 'inline-flex items-center gap-1' },
            h('span', { className: 'size-1.5 flex-none rounded-full bg-ink-inactive', 'aria-hidden': 'true' }),
            h(D.Typography, { element: 'span', textStyle: 'body12', textColor: 'secondary' }, 'Not connected')) });
        /* the rest of the group opens in place, under it — a link that unfolds, not a page (user, 2026-12-08: «лінк
           розгортання а не переходу», as the mockup's "Show all 25"); a Load more button between groups read as the
           next group coming after it */
        /* Body/14, as the rows' text: the link is not a heading (it inherited the page's 16px) */
        var more = !filtering && rows.length > LIMIT ? h('div', { className: 'flex text-sm' }, h(D.LinkButton, { href: '#', 'aria-expanded': full,
          onClick: function (e) { e.preventDefault(); var n = Object.assign({}, expanded); n[s] = !full; setExpanded(n); } }, full ? 'Show less' : 'Show all ' + rows.length,
          /* it unfolds in place: the chevron says which way (user, 2026-12-08: «бракує шеврону») */
          h(IK.Icon, { name: 'chevron-down', size: 16, className: full ? 'rotate-180' : undefined }))) : null;
        /* cards only — the table variant is gone (user, 2026-12-09: «забери тейбл варіант») */
        return h('section', { key: s, className: 'flex flex-col gap-3' }, head, h('div', { className: 'ik-mxr-grid' }, visible.map(card)), more);
      })));
  }

  /* the datasets a metric needs that its source does not have yet — made for it (Auto) on the source's connection
     (user, 2026-12-07: "авто датасети — коли вибирається метрика до тих конекшенів, що вже підключені"): the first
     connection whose last check passed */
  IK.mxrAutoDatasets = function (m, datasets, conns, pin) {
    var own = conns.filter(function (c) { return c.name === m.source; });
    /* added for one connection (a group head's or Connection details' Add Metric): its tables load there */
    var pinned = pin && own.filter(function (c) { return (c.label || c.name) === pin; });
    if (pinned && pinned.length) own = pinned;
    var usable = own.filter(function (c) { return c.status !== 'error'; })[0] || own[0];
    if (!usable) return [];
    var labels = own.map(function (c) { return c.label || c.name; });
    /* one metric, one account: where it already has a table, the rest load there too */
    var home = datasets.filter(function (d) { return m.tables.indexOf(IK.mxrTableOf(d)) !== -1 && labels.indexOf(d.connection) !== -1; })[0];
    if (home) usable = own.filter(function (c) { return (c.label || c.name) === home.connection; })[0] || usable;
    return m.tables.filter(function (t) {
      return !datasets.some(function (d) { return IK.mxrTableOf(d) === t && labels.indexOf(d.connection) !== -1; });
    }).map(function (t) {
      var cat = IK.dsTable(t);
      var id = IK.dsUniqueId(t, usable.label || usable.name, datasets);
      return { id: id, tableId: id !== t ? t : undefined, connection: usable.label || usable.name, connector: m.source, origin: cat ? cat.src : t, rows: cat ? cat.rows : 1200,
        cols: cat ? cat.cols.length : 6, mode: 'auto', status: 'loading', pct: 0, last: 'Never', rate: '24h', hist: '12', metrics: [] };
    });
  };
  /* a metric added or made: the datasets it reads list it (their Metrics count on Data Sources) */
  /* IK.MxAddMetricWindow — Metrics' Add metric window (IK.MxMetricPicker) on a page that is not Metrics: Create Dataset →
     For a Metric on Data Sources (user, 2026-12-09: «тут це вікно мало бути подібним до такого»). The same stored metrics,
     the same add: the metric goes to My metrics, the datasets it reads are made and start loading.
     h(IK.MxAddMetricWindow, { open, onOpenChange, source, connection, connections, datasets, onDatasets(fn), onLoads(ids), onCreateOwn(source, connection) }) */
  /* an added metric has its number once its datasets load: the built-in library metrics ship without one, so one is made from
     its kind (a Breakdown is a name, not a number: no value, no chart) — never '—' for good, which hid the chart
     (user, 2026-12-09: «чому на частині метрик немає графіків, хоча мало бути?») */
  function seedOf(id) { var n = 0; for (var i = 0; i < id.length; i++) n = (n * 31 + id.charCodeAt(i)) % 997; return n; }
  IK.mxrValueFor = function (m) {
    if (m.value && m.value !== '—') return { value: m.value, trend: m.trend || T(5) };
    if (m.kind === 'Breakdown') return { value: '—', trend: m.trend || T(5) };
    var k = seedOf(m.id), t = m.trend || T(3 + k % 9), last = t[t.length - 1], v;
    if (m.kind === 'Percentage') v = (last * (1 + k % 7)).toFixed(1) + '%';
    else if (m.kind === 'Count' || m.kind === 'Index') v = Math.round(last * (20 + k)).toLocaleString('en-US');
    else { var x = last * (1 + k) * 120; v = x >= 1e6 ? '$' + (x / 1e6).toFixed(2) + 'M' : '$' + (x / 1e3).toFixed(1) + 'K'; }
    return { value: v, trend: t };
  };
  IK.MxAddMetricWindow = function MxAddMetricWindow(p) {
    var ms = IK.useShared('metrics', IK.mxSeedMetrics), metrics = ms[0], setMetrics = ms[1];
    var conns = p.connections || [], datasets = p.datasets || [];
    function add(m) {
      if (IK.mxAdding.hold(m.id, add, arguments)) return;   /* concept: the add's moment (IK.MxLoadAnim) */
      var made = IK.mxrAutoDatasets(m, datasets, conns, p.connection);
      setMetrics(function (l) { return l.map(function (x) { return x.id === m.id ? Object.assign({}, x, IK.mxrValueFor(x), { added: true, active: true, connection: p.connection || null }) : x; }); });
      if (p.onDatasets) p.onDatasets(function (l) { return linkMetric(l.concat(made), m); });
      if (made.length && p.onLoads) p.onLoads(made.map(function (d) { return d.id; }));
      D.toast.success('Metric added', { id: p.connection ? 'ds-' + p.connection : undefined /* the page's load toast for this connection replaces it */, description: made.length
        ? m.name + ' is in My metrics. Loading ' + made.map(function (d) { return d.id; }).join(' and ') + ' for it — values appear when it finishes' : m.name + ' is in My metrics' });
    }
    return h(IK.MxMetricPicker, { open: !!p.open, source: p.source || null, metrics: metrics, connections: conns,
      title: p.title, description: p.description, onlySource: p.onlySource, searchPlaceholder: p.searchPlaceholder, own: p.own, ownArt: p.own && p.own.art, onBack: p.onBack, progress: p.progress,
      onSkip: p.onSkip ? function () { p.onOpenChange(false); p.onSkip(p.source, p.connection); } : undefined,
      mine: function (id) { return metrics.some(function (m) { return m.id === id && m.added; }); },
      onOpenChange: p.onOpenChange, onAdd: add,
      onCreateOwn: function () { p.onOpenChange(false); if (p.onCreateOwn) p.onCreateOwn(p.source, p.connection); } });
  };
  function linkMetric(datasets, m) {
    return datasets.map(function (d) {
      return m.tables.indexOf(IK.mxrTableOf(d)) !== -1 && (d.metrics || []).indexOf(m.name) === -1 ? Object.assign({}, d, { metrics: (d.metrics || []).concat([m.name]) }) : d;
    });
  }

  IK.MxRedesign = function MxRedesign(p) {
    var conns = p.connections || [], datasets = p.datasets || [];
    /* the metrics live in the concept's stored world (IK.useShared), so an added one stays after a move */
    var ms = IK.useShared('metrics', IK.mxSeedMetrics), setMetrics = ms[1];
    /* p.metrics: another person's, shown read-only (a member's workspace) — never the stored ones */
    var metrics = p.metrics || ms[0];
    var tb = R.useState(p.find ? 'mine' /* a dataset's or connection's 'N metrics' link lands on My metrics, searched (user, 2026-12-09: «метрики ж мали вести на свої відфільтровані») */ : 'library' /* Metrics opens on the Library (user, 2026-12-09: «першим відкриватися бібліотека, а не мої метрики»); a workspace (p.mineOnly) still forces My metrics below */), tab = tb[0], setTab = tb[1];
    var lsd = R.useState({ n: 0, source: p.librarySource }), libSeed = lsd[0], setLibSeed = lsd[1];
    /* in a workspace there is no Library tab (p.mineOnly): its picker over the list instead */
    function toLibrary(source) { if (p.mineOnly) { setPicker({ source: source || null }); return; } setLibSeed(function (x) { return { n: x.n + 1, source: source || undefined }; }); setTab('library'); }
    var sel = R.useState(null), open = sel[0], setOpen = sel[1];
    var cpv = R.useState(null), connPanel = cpv[0], setConnPanel = cpv[1];
    var dpv = R.useState(null), dsPanel = dpv[0], setDsPanel = dpv[1];     /* a Data needed table's dataset, in its details */
    var dvw = R.useState(null), dataView = dvw[0], setDataView = dvw[1];   /* its Open Data */
    var evw = R.useState(null), errView = evw[0], setErrView = evw[1];      /* its refresh errors */
    var pk0 = R.useState(null), picker = pk0[0], setPicker = pk0[1];   /* Add a metric: { source } */
    /* Add on a metric whose source is not connected: the connection popup, as every Connect (user, 2026-12-09: «в нас же
       конекшн попапом»), saying its dataset comes by itself; a page without one goes to Data Sources */
    /* first a word on why (user, 2026-12-09: «куди зник попап про створення конекшену спершу»), then the connection popup */
    var cf0 = R.useState(null), connFor = cf0[0], setConnFor = cf0[1];
    /* taking verification off asks first (user, 2026-12-09: «видалення верифікації мало мати prevention») */
    var uv0 = R.useState(null), unverifyM = uv0[0], setUnverifyM = uv0[1];
    function connectFor(m) { setConnFor(m); }
    /* once connected, the metric is added on that connection — the point of the detour (user, 2026-12-09: «суть була в тому,
       щоб метрику додати») — when the new connection shows in the list */
    var pa0 = R.useState(null), pendingAdd = pa0[0], setPendingAdd = pa0[1];
    function connectNow(m) {
      var note = 'The dataset ' + m.name + ' reads is created and loaded automatically';
      if (p.onConnectSource) p.onConnectSource(m.source, note, function (label) { setPendingAdd({ m: m, label: label }); }); else dsGo({ connect: m.source });
    }
    /* back from the check page (IK.mxVerifyOpenPage): its answer — verified, or Edit */
    R.useEffect(function () {
      var a = IK.mxVerifyTake();
      if (a.verified || a.edit || a.back) setTab('mine');   /* back where Verify was pressed — Back too (user, 2026-12-10: «лінки зламалися, коли я виходила назад з верифікації») */
      if (a.verified) { patch(a.verified.id, { verified: a.verified.verified }); var vm = metrics.filter(function (x) { return x.id === a.verified.id; })[0]; D.toast.success('Metric verified', { description: vm ? vm.name : undefined }); }
      if (a.edit) { var em = metrics.filter(function (x) { return x.id === a.edit || x.alias === a.edit; })[0]; if (em) setEditor({ metric: em }); }
      /* p.edit: a metric's name — Edit from a dataset's Metrics tab opens its editor here (user, 2026-12-14) */
      if (p.edit) { var en = metrics.filter(function (x) { return x.name === p.edit; })[0]; if (en) { setTab('mine'); setEditor({ metric: en }); } }
    }, []);
    var ed = R.useState(null), editor = ed[0], setEditor = ed[1];     /* the full-screen editor: { metric | null, source } */
    var bd = R.useState(null), build = bd[0], setBuild = bd[1];
    var pk = R.useState(null), pick = pk[0], setPick = pk[1];   /* New Dataset for a source with several accounts: which one */
    /* in a workspace (p.mineOnly): My metrics alone, no Library tab — the metrics of the sources it shares (p.sources); a
       member's read-only (p.readOnly): no Add, no ⋮, no switch, details without actions (user, 2026-12-08: «The Metrics
       tab in the workspace is still the old IK.WsMetrics, not the redesign») */
    /* p.onlyConnections: a workspace's — the metrics that read one of ITS accounts (IK.ownConnectionOf against all the
       person's accounts, so Support Hub's tickets never land on Marketing Hub) */
    var mine = metrics.filter(function (m) { return m.added && (!p.sources || p.sources.indexOf(m.source) !== -1) &&
      (!p.onlyConnections || p.onlyConnections.indexOf(connectionOf(m)) !== -1); });
    if (p.mineOnly && tab !== 'mine') tab = 'mine';
    var fsh = R.useState({}), favShared = fsh[0], setFavShared = fsh[1];
    /* p.shared: the metrics others shared with the person (IK.mxrSharedOf) — read-only, one group per connection, after
       the person's own; none with nothing connected (Empty is empty) or in a list that only reads */
    var sharedMx = p.mode === 'none' || p.readOnly ? [] : (p.shared || []);
    /* an alias the person already uses is namespaced, as IK.wsMetricRows does: alias + '__' + its connection's id (@revenue__a3f9c1) */
    var ownAl = {}; mine.forEach(function (m) { ownAl[m.alias] = true; });
    sharedMx = sharedMx.map(function (m) { return ownAl[m.alias] ? Object.assign({}, m, { alias: m.alias + '__' + m.id.split('-')[1] }) : m; });
    sharedMx = sharedMx.map(function (m) { return favShared[m.id] === undefined ? m : Object.assign({}, m, { fav: !!favShared[m.id] }); });
    var allMine = mine.concat(sharedMx);
    var del = IK.useMxDeleteConfirm();
    function setFav(m, on) {
      if (!m.shared) { patch(m.id, { fav: on }); return; }
      setFavShared(function (x) { var y = Object.assign({}, x); y[m.id] = on; return y; });
    }
    function connectionOf(m) { return m.shared ? m.connection : IK.ownConnectionOf(m, conns, datasets); }
    var order = sourcesOf(mine).concat(sourcesOf(metrics));   /* the Library groups by source, in My metrics' order */
    /* one list, never grouped — one's own metrics and the ones shared with the person together, each
       shared row carrying its mark (user, 2026-12-17: «в метриках ми взагалі не групуємо. Там просто має
       бути суцільний список», «біля метрики можна ставити значок поширено») */
    var groups = allMine.length ? [{ key: 'mine', title: 'My metrics', connector: null, sub: null, bare: true, metrics: allMine }] : [];
    /* the page's Create Metric: each press bumps createTick — the picker first, as the mockup */
    R.useEffect(function () { if (!p.createTick) return; toLibrary(null); }, [p.createTick]);
    /* the page's menu: Create Metric */
    R.useEffect(function () { if (p.customTick) setEditor({ metric: null, source: p.customSource || null, table: p.customTable || null }); }, [p.customTick]);
    function patch(id, o) { setMetrics(function (l) { return l.map(function (m) { return m.id === id ? Object.assign({}, m, o) : m; }); }); }

    /* Add (library or picker): the metric, and the datasets it needs made for it */
    function add(m, conn, connected) {
      if (IK.mxAdding.hold(m.id, add, arguments)) return;   /* concept: the add's moment (IK.MxLoadAnim) */
      var made = IK.mxrAutoDatasets(m, datasets, conns, conn);
      patch(m.id, Object.assign(IK.mxrValueFor(m), { added: true, active: true, connection: conn || null }));
      if (p.onDatasets) p.onDatasets(function (l) { return linkMetric(l.concat(made), m); });
      if (made.length && p.onLoads) p.onLoads(made.map(function (d) { return d.id; }));
      /* connected for it first: one message for all three — the connection, the metric, its dataset (user, 2026-12-09) */
      D.toast.success(connected ? connected + ' connected, metric added' : 'Metric added', { description: made.length
        ? m.name + ' is in My metrics. Loading ' + made.map(function (d) { return d.id; }).join(' and ') + ' for it — values appear when it finishes' : m.name + ' is in My metrics' });
    }
    /* removed from My metrics: a built-in one goes back to the Library as it shipped (edits dropped) */
    R.useEffect(function () {
      if (!pendingAdd || !conns.some(function (c) { return (c.label || c.name) === pendingAdd.label; })) return;
      add(pendingAdd.m, pendingAdd.label, pendingAdd.label); setPendingAdd(null);
    }, [pendingAdd, conns]);
    function removed(m) {
      var o = m.edited && IK.MXR_METRICS.filter(function (x) { return x.id === m.id; })[0];
      return o ? Object.assign({}, o, { added: false, edited: false, def: null, verified: null, connection: null }) : { added: false, connection: null };
    }
    /* any metric can be copied: the copy is the person's own, with its own @alias */
    function duplicate(m) {
      var alias = m.alias + '_copy', n = 2;
      while (metrics.some(function (x) { return x.alias === alias; })) alias = m.alias + '_copy' + n++;
      var copy = Object.assign({}, m, { id: m.id + '_copy_' + Date.now().toString(36), name: m.name + ' (Copy)', alias: alias, custom: true, edited: false, verified: null, added: true,
        shared: false, by: null, wsNames: null, muted: false });
      setMetrics(function (l) { return l.concat([copy]); });
      D.toast.success('Metric duplicated', { description: copy.name + ' is in My metrics' });
    }
    function saveMetric(v, shareTo) {
      var was = editor; setEditor(null);
      /* the editor's switch: the metric goes where its dataset already is (user, 2026-12-17) */
      if (shareTo && shareTo.length && p.onShareSaved) setTimeout(function () { p.onShareSaved(v, shareTo); }, 0);
      var full = Object.assign({ added: true, active: true, value: '—', trend: T(6) }, was && was.metric ? was.metric : {}, v);
      /* a built-in metric the person edits becomes their own in place; the Library keeps the original (user, 2026-12-07) */
      var madeCustom = was && was.metric && !was.metric.custom && !was.metric.edited;
      if (was && was.metric && !was.metric.custom) full.edited = true;
      setMetrics(function (l) { return l.some(function (m) { return m.id === full.id; }) ? l.map(function (m) { return m.id === full.id ? full : m; }) : l.concat([full]); });
      if (p.onDatasets) p.onDatasets(function (l) { return linkMetric(l, full); });
      /* a short title, what happened to which metric in the plain line under it — not one bold sentence with the name in it (user, 2026-12-09: «тост мав бути зрозумілішим і не жирним весь текст») */
      D.toast.success(madeCustom ? 'Saved as your metric' : was && was.metric ? 'Changes saved' : 'Metric created',
        { description: madeCustom ? full.name + ' is now a custom metric. The built-in one stays in the Library' : was && was.metric ? full.name : full.name + ' is in My metrics' });   /* plain, no bold name (user, 2026-12-08: «для чого тут жирний текст??») */
      if (!(was && was.metric)) setTab('mine');
    }
    var opened = open ? allMine.concat(metrics).filter(function (m) { return m.id === open; })[0] : null;
    /* My metrics: search and filters, as the approved Metrics has them — SearchInput, Type, Data source, Verification, Active only */
    var fq = R.useState(p.find || ''), find = fq[0], setFind = fq[1];   /* a dataset's "N metrics" link brings its id */
    var ft = R.useState('all'), ftype = ft[0], setFtype = ft[1];
    var fs = R.useState([]), fsrcV = fs[0], setFsrcV = fs[1];
   /* multi-select (user, 2026-12-09: «зроби мультиселектами фільтри»): each filter holds a set, empty = All */
    function setFsrc(v) { setFsrcV(v === 'all' ? [] : [v]); }
    /* Verification (user, 2026-12-08: «бракує фільтра на верифікацію») */
    var fv = R.useState('all'), fver = fv[0], setFver = fv[1];
    /* Favorites, as the approved Metrics has it (user, 2026-12-09: «забув додати фільтр favorites») */
    var ff = R.useState(false), favOnly = ff[0], setFavOnly = ff[1];
    /* Owner, as the approved lists have it (IK.wsOwnerOptions): there only while something is shared */
    var fo = R.useState('any'), fown = sharedMx.length ? fo[0] : 'any', setFown = fo[1];
    function clearFind() { setFind(''); setFtype('all'); setFsrc('all'); setFver('all'); setFavOnly(false); setFown('any'); }
    var findFiltered = ftype !== 'all' || fsrcV.length > 0 || fver !== 'all' || favOnly || fown !== 'any';
    /* Delete: a custom metric is deleted; a built-in one only leaves My metrics — the Library keeps it, so it asks that */
    function askRemove(m, then) { del.ask(m, function () { patch(m.id, removed(m)); if (then) then(); }, { remove: !m.custom }); }
    /* the metric a dataset's panel names, by its name */
    function mxOf(name) { return metrics.filter(function (x) { return x.name === name; })[0]; }
    /* how many of the person's metrics go with a connection (its details' Metrics row) */
    function countFor(label) { return mine.filter(function (m) { return connectionOf(m) === label; }).length; }
    
    var words = find.toLowerCase().split(/\s+/).filter(Boolean);
    /* faceted (user, 2026-12-09: «чому фільтри не взаємовиключні»): each filter offers — and counts — only what the OTHER
       filters leave; passes(m, skip) checks every filter but the one named */
    function passes(m, skip) {
      var hay = (m.name + ' ' + m.alias + ' ' + m.source + ' ' + connectionOf(m) + ' ' + m.tables.join(' ') + ' ' + (m.desc || '')).toLowerCase();
      var own = m.custom || m.edited;
      return words.every(function (w) { return hay.indexOf(w) !== -1; }) && (skip === 'type' || ftype === 'all' || (ftype === 'custom') === !!own) &&
        (skip === 'src' || !fsrcV.length || fsrcV.indexOf(keyOf(m)) !== -1) && (skip === 'ver' || fver === 'all' || (fver === 'verified') === !!m.verified) && (skip === 'fav' || !favOnly || !!m.fav) &&
        (skip === 'own' || IK.wsOwnerPass(fown, m.shared ? m.shared.by : null));
    }
    /* the filter is by SOURCE however the list is grouped (user, 2026-12-09: «групування по конекшену метрик але фільтр по сорсам») */
    function keyOf(m) { return m.source; }
    function facet(skip, test) { return allMine.filter(function (m) { return passes(m, skip) && test(m); }).length; }
    var typeOpts = [{ value: 'all', label: 'All' }].concat([['builtin', 'Built-in'], ['custom', 'Custom']].map(function (o) {
      return { value: o[0], label: o[1], count: facet('type', function (m) { return (o[0] === 'custom') === !!(m.custom || m.edited); }) }; })
      .filter(function (o) { return o.count || o.value === ftype; }));
    var srcOpts = sourcesOf(allMine)
      .map(function (k) {
        return { value: k, label: k, count: facet('src', function (m) { return keyOf(m) === k; }) }; })
      .filter(function (o) { return o.count || fsrcV.indexOf(o.value) !== -1; });
    var favCount = facet('fav', function (m) { return !!m.fav; }), verCount = facet('ver', function (m) { return !!m.verified; });
    var shownGroups = groups.map(function (g) { return Object.assign({}, g, { metrics: g.metrics.filter(function (m) { return passes(m); }) }); }).filter(function (g) { return g.metrics.length; });
    /* 20 groups at a time + Load more, as every other list of the app (Files, the workspaces, Data Sources):
       with many connections My metrics is a long page (user, 2026-12-17). A new search starts from the first */
    var MXPAGE = 20;
    var mxp = R.useState(MXPAGE), mxShown = mxp[0], setMxShown = mxp[1];
    R.useEffect(function () { setMxShown(MXPAGE); }, [find, ftype, fsrcV, fver, favOnly, fown]);
    var pageGroups = shownGroups.slice(0, mxShown);
    var toolbar = h('div', { className: 'flex flex-col gap-4' },
      h(D.SearchInput, { size: 'md', value: find, placeholder: 'Search metrics…', 'aria-label': 'Search metrics', onValueChange: setFind, onClear: function () { setFind(''); } }),
      h('div', { className: 'flex flex-wrap items-center gap-2' },
        h(D.FilterMenu, { label: 'Type', value: ftype, onValueChange: function (v) { setFtype(v || 'all'); }, options: typeOpts }),
        D.filterMenu({ searchable: true /* sources too can be many (user, 2026-12-09: «в сорсах так само») */, multiple: true,
          label: 'Data source', values: fsrcV, onValuesChange: setFsrcV, options: [{ value: 'all', label: 'All' }].concat(srcOpts) }),
        /* Owner: Me · Shared with me, while something is shared (the approved lists' filter) */
        sharedMx.length ? h(D.FilterMenu, { label: 'Owner', value: fown, onValueChange: function (v) { setFown(v || 'any'); },
          options: IK.wsOwnerOptions({ me: facet('own', function (m) { return !m.shared; }), shared: facet('own', function (m) { return !!m.shared; }) }) }) : null,
        /* Favorites and Verified: the approved page's chip — a DevartUI Toggle (stroke, xs, round), its count beside the
           word; each there once something is starred / verified (user, 2026-12-09: «забув додати фільтр favorites. Можливо,
           є сенс додати такий же фільтр certified» — the Verified only switch became this chip) */
        favCount ? h(D.Toggle, { variant: 'stroke', size: 'xs', rounded: 'full', pressed: favOnly, 'aria-label': 'Favorites only', onPressedChange: setFavOnly },
          h(IK.Icon, { name: 'fav-star' }), 'Favorites', h('span', { className: 'tabular-nums text-ink-secondary' }, favCount)) : null,
        verCount ? h(D.Toggle, { variant: 'stroke', size: 'xs', rounded: 'full', pressed: fver === 'verified', 'aria-label': 'Verified only', onPressedChange: function (v) { setFver(v ? 'verified' : 'all'); } },
          h(IK.Icon, { name: 'mxr-verified' }), 'Verified', h('span', { className: 'tabular-nums text-ink-secondary' }, verCount)) : null));
    /* nothing connected: none of them is the person's yet */
    if (opened && p.mode === 'none') opened = Object.assign({}, opened, { added: false });

    if (p.mode === 'none') { conns = []; datasets = []; mine = []; allMine = []; groups = []; }
    /* no metrics of one's own: My metrics is off and the Library shows (user, 2026-12-09: «прибери і задізейбли якщо 0 метрик») */
    if (!p.mineOnly && !allMine.length && tab === 'mine') tab = 'library';

    var props = null;
    /* does the open panel hold the load's moment right now? The review's "Load animation" switch rides on this: it is
       shown only where a flip plays something (user, 2026-12-16: «для того, щоб вибрати анімацію, мені потрібно, щоб
       при переключенні цієї анімації вона відтворювалась») */
    /* what brings a metric's data back — the same from its row's icon and from Data needed in its details */
    function retryLoad(d) {
      if (p.onDatasets) p.onDatasets(function (l) { return l.map(function (x) { return x.id === d.id && x.connection === d.connection ? Object.assign({}, x, { status: 'loading', pct: 0, error: null }) : x; }); });
      if (p.onLoads) p.onLoads([d.id]);
    }
    /* a broken connection is fixed where connections live: Data Sources opens its Reauthorize */
    /* to Data Sources through IK.wsHref: the review's choices (workspaces, plan, Datasets layout) travel with the link */
    function dsGo(q) { location.assign(IK.wsHref('approved/data-sources_connections-landing.html', Object.assign({ w: null, tab: null }, q))); }
    function reauthConn(c) { dsGo({ reauth: c.label || c.name }); }
    function newDataset(rd, source, table) {
      var l = conns.filter(function (x) { return x.name === source; });
      /* a metric reads one account: a table it already has fixes the connection the next one loads from */
      var have = rd.tables.map(function (t) { return t.dataset; }).filter(function (d) { return d && d.connector === source; })[0];
      var same = have && l.filter(function (x) { return (x.label || x.name) === have.connection; })[0];
      if (same) { setBuild({ name: same.name, label: same.label || same.name, table: table, conn: same }); return; }
      if (l.length > 1) { setPick({ source: source, table: table }); return; }
      if (l[0]) setBuild({ name: l[0].name, label: l[0].label || l[0].name, table: table, conn: l[0] });
    }
    if (opened) {
      var r = IK.mxrReadiness(opened, datasets, conns);
      /* Linked to: a custom metric names its connection (a link to Connection details) then its source; a built-in one its
         source alone (MetricDetails' locked rule, user 2026-12-02) */
      props = IK.metricDetails({ name: opened.name, alias: '@' + opened.alias, desc: opened.desc, provider: opened.source, logo: opened.source,
        /* Linked to names the connection whose tables it reads, built-in metrics too (user, 2026-12-16) */
        connector: opened.added ? connectionOf(opened) : undefined,
        custom: !!(opened.custom || opened.edited), active: !!opened.active, kind: p.readOnly || opened.shared ? 'readonly' : opened.added ? 'custom' : 'library',
        /* shared with the person: read-only, its Access the workspaces it came through */
        by: opened.shared ? opened.shared.by : undefined,
        /* Blocked: the panel keeps the same Problem popover its row has (user, 2026-12-17: «при відкритті
           деталей загубилася іконка про те, що втратились дані до workspaces») */
        muted: !!opened.muted,
        /* where it is read: a shared one names the workspace it came through, one's own the workspaces it is in
           (user, 2026-12-16: «Раніше у нас була отака от секція, яка зараз повністю відсутня») */
        wsNames: opened.shared ? opened.shared.ws : (p.wsOf ? p.wsOf(opened, connectionOf(opened)) : undefined) }, {
        /* Workspaces: the section says where it is read and that its connection carries it — a metric is not shared
           on its own, so there is no Share here; its datasets in the rows are links (user, 2026-12-16) */
        noActive: true,   /* no inactive metrics any more (user, 2026-12-09) */
        onOpenConnection: opened.shared
          ? (p.onSharedConnection ? function () { var k = connectionOf(opened); setOpen(null); p.onSharedConnection(k); } : undefined)
          : function () { var k = connectionOf(opened); setOpen(null); setConnPanel({ key: k, metrics: countFor(k) }); },
        /* one press does both: connects the source, then adds the metric and makes its dataset (user, 2026-12-09: «зміни назву кнопки,
           щоб було зрозуміло, що це і додасть метрику, і законектить source») */
        onConnect: function () { var m = opened; setOpen(null); connectNow(m); },
        connectLabel: 'Connect ' + opened.source + ' & Add Metric',
        connectText: '. Connect it, and the metric is added — the dataset it reads is created and loaded for you.',
        onVerify: p.owner === false || opened.shared ? undefined : function () { if (opened.verified) setUnverifyM(opened); else IK.mxVerifyOpenPage(opened, datasets, conns); }, verified: !!opened.verified,   /* owner only; Verify opens its data first */
        onEdit: function () { setEditor({ metric: opened }); }, onDuplicate: function () { duplicate(opened); }, onDelete: function () { askRemove(opened, function () { setOpen(null); }); },
        /* a built-in one goes back to the Library, as its row menu says */
        deleteLabel: 'Delete'
      });
      var srcOn = conns.some(function (c) { return c.name === opened.source; });
      var more = IK.mxrDetails(opened, r, { connections: conns, onVerify: p.owner === false || opened.shared ? undefined : function (m) { IK.mxVerifyOpenPage(m, datasets, conns); }, onRetry: retryLoad, onReauth: reauthConn, connectFoot: !opened.added && !srcOn,
        /* the table's dataset opens its own details here, not Data Sources at large (user, 2026-12-08: «що за тейбл і куди веде?») */
        /* over Metric details, which stays as it was under it (user, 2026-12-08: «не має змінювати Metric Details, відкривати поверх») */
        onDataset: function (d) { setDsPanel(d); },
        onNew: function (source, table) { newDataset(r, source, table); } });
      /* Linked to is one name: it pairs with Kind-like short rows (half) */
      props.rows = (props.rows || []).map(function (x) { return x && x.label === 'Linked to' ? Object.assign({ half: true }, x) : x; }).concat(more.rows);
      var src = props.rows.filter(function (x) { return x && x.label === 'Data source'; });
      props.rows = props.rows.filter(function (x) { return !(x && x.label === 'Data source'); }).concat(src);
      /* the value and its months first, as the mockup's details (no chart without a number: only once it has a value) */
      /* while its first load runs, the load's magic moment holds the value's place (concept, IK.MxLoadAnim) */
      if (opened.added && (r.ready && opened.value && opened.value !== '—' || loadingOf(r) && IK.mxLoadAnim.get() !== 'off')) props.top = h(IK.MxLoadAnim, { key: opened.id, kind: 'details', loading: loadingOf(r) }, r.ready ? h(IK.MxValue, { key: opened.id, metric: opened, muted: r.failing,
        /* why the figure is grey: it is the last good load, and when that was */
        stale: r.failing ? 'Last refresh failed · from the load ' + IK.mxrWhen((r.tables.filter(function (t) { return t.state === 'failing'; })[0] || {}).dataset).toLowerCase() : undefined }) : null);
      /* verified: its mark beside the name, as in the list (user, 2026-12-08: «іконка верифікації тут біля назви мала просто бути») */
      if (opened.verified) props.after = h(R.Fragment, null, props.after || null, h(IK.MxVerifiedMark, { verified: opened.verified }));
      /* the preview panel is tabbed, as a dataset's: About, then where it is read (user, 2026-12-17: «в preview
         details будуть таби на датасеті і метриках») — DetailsPanel adds the Workspaces tab itself (accessTab) */
      if (opened.orphan && !opened.shared && opened.orphanBy) props.notice = h(D.Alert, { variant: 'warning', size: 'sm',
        title: opened.orphanBy + ' deleted the dataset it read',
        description: 'The metric is still yours. Point it at another dataset — until then it has no values.',
        actions: h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', onClick: function () { setEditor({ metric: opened }); } }, 'Edit Metric') });
      else if (opened.orphan) props.notice = opened.shared
        ? h(D.Alert, { variant: 'warning', size: 'sm',
            title: 'The dataset it reads was deleted',
            description: 'Only ' + ((opened.shared && opened.shared.by) || 'its owner') + ' can point it at another one — until then it has no values.',
            actions: h(D.Button, { variant: 'secondary', size: 'sm', type: 'button',
              onClick: function () { D.toast.success('Update requested', { description: ((opened.shared && opened.shared.by) || 'The owner') + ' is asked to point ' + opened.name + ' at another dataset' }); } }, 'Request Update') })
        : h(D.Alert, { variant: 'warning', size: 'sm',
            title: 'The dataset it read was deleted',
            description: 'Point it at another dataset — until then it has no values.',
            actions: h(D.Button, { variant: 'secondary', size: 'sm', type: 'button', onClick: function () { setEditor({ metric: opened }); } }, 'Edit Metric') });
      props.accessTab = true;
      props.tabs = [{ value: 'about', label: 'About' }];
      /* a metric reads a dataset, so that is the thing it travels with — and the dataset's name is the link
         (user, 2026-12-17: «текст, що метрика шириться разом зі своїм датасетом. і лінк на датасет») */
      var mxDs = (r.tables.filter(function (t) { return t.dataset; })[0] || {}).dataset;
      if (props.access && mxDs) props.access.note = {
        /* a link met inside a line of text keeps the link's own ink and the line's size — IK.dpLink is the
           rows' secondary 14px link, not this one (user, 2026-12-17: «коли в тексті зустрічається лінк, то він
           має бути кольору лінка … для чого ти змінив там розмір тексту? Там же ж він наслідується») */
        label: h(R.Fragment, null, 'Goes with its dataset, ',
          h(D.LinkButton, { href: '#', onClick: function (e) { e.preventDefault(); setDsPanel(mxDs); } }, mxDs.id)),
      };
      /* sharing the metric itself — the dialog warns that its table goes too (user, 2026-12-17: «метрику
         можна шерити напряму, але під час шерінгу ми попереджаємо, що датасет буде поширений разом з нею») */
      if (props.access && p.onShareMetric && !opened.shared) props.access.action = IK.detailsKit.shareBtn('Share via Workspace', p.shareLocked,
        function () { p.onShareMetric(opened, mxDs); }, (props.access.names || []).length ? 'secondary' : 'primary');
      if (props.access && p.onUnshareMetric && !opened.shared) props.access.onRemove = function (it) { p.onUnshareMetric(opened, it, mxDs); };
      props.footNotice = more.note;   /* over the actions, pinned with them */
      if (more.how) props.extra = h(R.Fragment, null, props.extra || null, more.how);   /* How this metric is counted, last */
      if (!opened.added && srcOn) props.foot = { end: h(IK.Locked, { feature: 'metrics', surface: 'modal', marker: 'none' },
        h(D.Button, { variant: 'primary', size: 'sm', onClick: function () { add(opened); } }, 'Add Metric')) };
    }

    /* the tabs as Data Sources has them: the full width of the content, 16px to what follows; each with its count —
       the trigger's own count (DevartUI TabsTrigger count — its Counter, user 2026-12-08: «подивись в дизайн системі як») */
    var asPage = p.editorAs === 'page' && !!editor;
    /* the dataset builder in the page, as Data Sources' "In page" (builderAs: 'page'): its head is the page's — New dataset,
       the connection beside it, Back — over the editor's head while it is open; the editor stays mounted under it (hidden),
       so a metric being made keeps what was set (user, 2026-12-08: «де ділася взагалі вбудована сторінка?») */
    var buildPage = p.builderAs === 'page' && !!build;
    /* Open Data follows the same switch: in the page, its head the page's (IK.dsDataHead) */
    var viewDs = dataView ? datasets.filter(function (d) { return d.id === dataView.id && d.connection === dataView.connection; })[0] || null : null;
    var viewPage = p.builderAs === 'page' && !!viewDs;
    /* Details over the data, which stays under it (user, 2026-12-09: «кнопка деталей відкриває панель не поверх сторінки а викидає на таблицю») */
    function viewDetails(d) { setDsPanel(d); }
    /* the dataset's workspace side, from the page: where it is read, how it is shared and taken back. Without
       it the data opened from Metrics had no Workspaces block and no way to share (user, 2026-12-17: «куди
       ділись воркспейси … навіть неможливо зараз поділитися цим датасетом в воркспейсі») */
    var dsws = p.dsWs || {};
    function dsWsOf(d) { return d && dsws.names ? dsws.names(d) : []; }
    function dsWsLinks(d) { return d && dsws.links ? dsws.links(d) : undefined; }
    function dsWsProps(d) {
      return { wsNames: dsWsOf(d), links: dsWsLinks(d), wsLocked: dsws.locked,
        onRemoveFromWorkspace: dsws.onRemove ? function (it) { dsws.onRemove(it, d); } : undefined };
    }
    /* the data page's own fold, as Data Sources has it */
    var dk = R.useState(true), dsDock = dk[0], setDsDock = dk[1];
    /* Edit opens the table's own editor HERE, over the data or the panel it was pressed in, and saving closes
       it back onto that screen — it used to carry the person off to Data Sources and leave them there (user,
       2026-12-17: «після сейву метрики, дата-сорсу і так далі ми повертаємось на попередню сторінку») */
    var dse = R.useState(null), dsEditId = dse[0], setDsEdit = dse[1];
    var dsEditDs = dsEditId ? datasets.filter(function (x) { return x.id === dsEditId; })[0] || null : null;
    var eh = R.useState(null), editorHead = eh[0], setEditorHead = eh[1];
    R.useEffect(function () {
      if (!p.onHead) return;
      p.onHead(buildPage ? IK.datasetPageHead(build, function () { setBuild(null); })
        : viewPage ? IK.dsDataHead(viewDs, function () { setDataView(null); }, function () { setDsDock(!dsDock); }, 'Back to metrics',
            { onEdit: function (d) { setDsEdit(d.id); }, detailsOn: dsDock, wsLocked: dsws.locked,
              onShare: dsws.onShare && viewDs && !viewDs.shared ? dsws.onShare : undefined }) : editorHead);
    }, [buildPage, build && build.label, viewPage, viewDs && viewDs.id, editorHead, dsDock]);
    var hideList = asPage || buildPage || viewPage;
    /* what is on screen, for the page's review switches (each shows only where it acts) */
    /* picker: the Add a metric picker is open (its list plays the add's moment); loading: a dataset loads (My metrics' cells play the load) */
    var anyLoading = datasets.some(function (d) { return d.status === 'loading'; });
    R.useEffect(function () { if (p.onView) p.onView({ tab: tab, editor: !!editor, editing: !!(editor && editor.metric), builder: !!build, data: !!dataView, picker: !!picker, loading: anyLoading }); }, [tab, !!editor, !!build, !!dataView, !!picker, anyLoading]);
    return h('div', { className: 'flex flex-col gap-4' },
      /* Create Dataset is one flow everywhere (IK.DatasetCreate): here in the page, or full screen below */
      buildPage ? h(IK.DatasetCreate, { target: build, page: true, columnsAs: p.columnsAs, connections: conns, datasets: datasets,
        onClose: function () { setBuild(null); }, onSave: function (d) { setBuild(null); if (p.onSaveDataset) p.onSaveDataset(d); } }) : null,
      viewPage ? h(IK.DsDataView, Object.assign({ page: true, dock: dsDock, dataset: viewDs, onClose: function () { setDataView(null); },
        onDockClose: function () { setDsDock(false); }, onDetails: viewDetails, onMetric: function (name) { var m = mxOf(name); if (m) setOpen(m.id); },
        onConnection: function (label) { setConnPanel({ key: label, metrics: countFor(label) }); },
        onAddMetric: function (d, how) { if (how === 'custom') setEditor({ metric: null, source: d.connector, connection: d.connection, table: d.id }); else setPicker({ source: d.connector, table: d.id }); },
        onEditMetric: function (d, name) { var m = mxOf(name); if (m) setEditor({ metric: m }); },
        onDeleteMetric: function (d, name) { var m = mxOf(name); if (m) patch(m.id, removed(m)); },
        onShare: dsws.onShare }, dsWsProps(viewDs))) : null,
      asPage ? h('div', { hidden: buildPage || viewPage }, h(IK.MxMetricEditor, { wsNamesOf: dsWsOf, shareNotice: p.shareNotice, onConnectSource: p.onConnectSource, open: true, asPage: true, onHead: setEditorHead, metric: editor.metric, source: editor.source, connection: editor.connection, table: editor.table,
        connections: conns, datasets: datasets, metrics: metrics, onClose: function () { setEditor(null); }, onSave: saveMetric,
        onNewDataset: function (c) { setBuild({ name: c.name, label: c.label || c.name, conn: c }); } })) : null,
      hideList || p.mineOnly ? null : h(D.Tabs, { value: tab, onValueChange: setTab },
        h(D.TabsList, { className: 'mb-0 flex w-full' },
          /* Library leads, as Catalog leads Data Sources (user, 2026-12-08) */
          (function () { var n = metrics.filter(function (m) { return !m.custom; }).length;
            return h(D.TabsTrigger, { value: 'library', count: n, countLabel: n + ' metrics in the library', children: 'Library' }); })(),
          h(D.TabsTrigger, { value: 'mine', disabled: !allMine.length, count: allMine.length, countLabel: allMine.length + (allMine.length === 1 ? ' metric' : ' metrics'), children: 'My metrics' }))),
      hideList ? null : tab === 'mine' && allMine.length ? toolbar : null,
      hideList ? null : tab === 'mine'
        ? (allMine.length ? (!shownGroups.length ? h(D.StatusView, IK.mxrNoMatch({
              actions: findFiltered || words.length ? h(D.Button, { variant: 'secondary', size: 'sm', onClick: clearFind }, findFiltered ? 'Clear Filters' : 'Clear Search') : undefined }))   /* search alone too (user, 2026-12-09) */
          /* the Alias column as wide as the longest alias here, the same in every group's table — no fixed stretch (user, 2026-12-09:
             «забагато розтяжку»): ~6.6px a character at 12px, + Copy (28) + the cell's sides (32), from 7.5rem to 15rem */
          : h('div', { className: 'flex flex-col gap-4', style: { '--mxr-alias-w': Math.min(240, Math.max(120, Math.ceil(allMine.reduce(function (n, m) { return Math.max(n, (m.alias || '').length + 1); }, 0) * 6.6) + 60)) + 'px' } }, pageGroups.map(function (g) {
            /* the head is a source, or "Shared with me" — never a connection to open (user, 2026-12-17) */
            return h(MyGroup, { key: g.key, title: g.title || g.key, by: g.by, ws: g.ws, muted: !!g.muted, connector: g.connector, sub: g.sub, bare: !!g.bare, cards: !!p.cards, metrics: g.metrics, datasets: datasets, connections: conns, selected: open,
              onOpen: function (m) { setOpen(m.id); }, onFavorite: setFav,
              onEdit: function (m) { setEditor({ metric: m }); },
              onDuplicate: duplicate,
              onVerify: p.owner === false ? undefined : function (m, on) { if (m && m.shared) return; if (on) IK.mxVerifyOpenPage(m, datasets, conns); else setUnverifyM(m); },   /* owner only; Verify opens its data first (IK.MxVerifyDialog) */
              onFix: function (kind, x) { if (kind === 'reauth') reauthConn(x); else if (kind === 'retry') retryLoad(x); else newDataset(x.r, x.source, x.table); },
              onRemove: function (m) { askRemove(m, function () { setOpen(null); }); },
              /* grouped by source: a metric added from a group's head is for that source */
              readOnly: !!p.readOnly || !!g.shared,   /* shared: no Add, no ⋮ */
              onAddFor: function () { setPicker({ source: g.connector, menu: true }); },
              onCatalogFor: function () { toLibrary(g.connector); },
              addMenu: true, onCustomFor: function () { setEditor({ metric: null, source: g.connector }); } });
          }).concat(h(IK.LoadMore, { key: 'more', left: shownGroups.length - pageGroups.length, onClick: function () { setMxShown(mxShown + MXPAGE); } }))))
          : p.mode === 'none' ? h(D.StatusView, { surface: 'embedded', size: 'lg', title: 'No metrics yet', description: 'Connect a data source — its built-in metrics come with it',
              actions: h(D.Button, { variant: 'primary', size: 'sm', onClick: function () { dsGo({}); } }, 'Connect a Data Source') })
          : h(D.StatusView, { surface: 'embedded', size: 'lg', title: 'No metrics added yet', description: p.readOnly ? 'Its owner has not added any yet' : 'Add them from the library, or make your own',
              /* read-only (a member's workspace): nothing to offer */
              actions: p.readOnly ? undefined : h(IK.MxAddMenu, { menu: true, onLibrary: function () { setPicker({ source: null, menu: true }); }, onCatalog: function () { toLibrary(null); }, onCustom: function () { setEditor({ metric: null }); } },
                h(D.Button, { variant: 'secondary', size: 'sm' }, 'Add Metric')) }))
        : h(Library, { key: 'lib' + libSeed.n, order: order, connections: conns, datasets: datasets, metrics: metrics, table: libSeed.n ? undefined : p.libraryTable, source: libSeed.source,
            mine: function (id) { return mine.some(function (m) { return m.id === id; }); },
            onOpen: function (m) { setOpen(m.id); }, onAdd: add, onConnectFor: connectFor,
            onCreate: function (source, table) { setEditor({ metric: null, source: source, table: table }); } }),
      opened && !asPage ? h(IK.DetailsPanel, Object.assign({ open: true, onOpenChange: function (o) { if (!o) setOpen(null); } }, props)) : null,
      del.dialog,
      h(D.Modal, { open: !!connFor, onOpenChange: function (o) { if (!o) setConnFor(null); } },
        /* sm: a short confirm, the small window (user, 2026-12-09: «величезне вікно … щоб воно було меншим») */
        connFor ? h(D.ModalContent, { size: 'sm' },
          h(D.ModalHeader, null,
            h(D.ModalTitle, null, 'Connect ' + connFor.source + ' first'),
            h(D.ModalDescription, null, connFor.name + ' reads ' + connFor.source + ' data. Connect it, and the dataset this metric needs is created and loaded automatically')),
          h(D.ModalFooter, null,
            h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { setConnFor(null); } }, 'Cancel'),
            h(D.Button, { variant: 'primary', size: 'sm', leftSlot: h(IK.Icon, { name: 'ds-link' }), onClick: function () { var m = connFor; setConnFor(null); connectNow(m); } }, 'Connect ' + connFor.source /* no '& Add Metric' here (user, 2026-12-09: «зайве»): the title and its line say the metric follows */))) : null),
      h(IK.MxMetricPicker, { open: !!picker, source: picker ? picker.source : null, metrics: metrics, connections: conns, libraryOnly: !!(picker && picker.menu),
        mine: function (id) { return mine.some(function (m) { return m.id === id; }); },
        onOpenChange: function (o) { if (!o) setPicker(null); }, onAdd: function (m) { add(m, picker && picker.connection); },
        /* from a dataset, its own metric starts on that dataset (user, 2026-12-08: «чому при створенні метрики не обирається датасет?») */
        onCreateOwn: function () { var s = picker && picker.source, c = picker && picker.connection, t = picker && picker.table; setPicker(null); setEditor({ metric: null, source: s, connection: c, table: t }); } }),
      h(D.ConfirmationDialog, { open: !!unverifyM, variant: 'destructive', title: 'Remove verification?',
        description: unverifyM ? unverifyM.name + ' will no longer show as verified. You can verify it again later' : '',
        cancelLabel: 'Cancel', confirmLabel: 'Remove Verification',
        onOpenChange: function (o) { if (!o) setUnverifyM(null); },
        onConfirm: function () { var m = unverifyM; setUnverifyM(null); if (m) { patch(m.id, { verified: null }); D.toast.success('Verification removed', { description: m.name }); } } }),
      asPage ? null : h(IK.MxMetricEditor, { wsNamesOf: dsWsOf, shareNotice: p.shareNotice, onConnectSource: p.onConnectSource, open: !!editor && p.editorAs !== 'page', metric: editor ? editor.metric : null, source: editor ? editor.source : null, connection: editor ? editor.connection : null, table: editor ? editor.table : null,
        connections: conns, datasets: datasets, metrics: metrics, onClose: function () { setEditor(null); }, onSave: saveMetric,
        onNewDataset: function (c) { setBuild({ name: c.name, label: c.label || c.name, conn: c }); } }),
      h(IK.DsDatasetStart, { open: !!pick, source: pick ? pick.source : undefined, connections: conns,
        onOpenChange: function (o) { if (!o) setPick(null); }, onConnect: function () {},
        onPick: function (c) { var t = pick.table; setPick(null); setBuild({ name: c.name, label: c.label || c.name, table: t, conn: c }); } }),
      /* editing a table: the same builder Data Sources opens, over this page */
      h(IK.DatasetBuilder, { open: !!dsEditDs, dataset: dsEditDs, free: !!p.free,
        connector: dsEditDs ? dsEditDs.connector : '', connection: dsEditDs ? dsEditDs.connection : '',
        wsNames: dsWsOf(dsEditDs), shared: !!(dsEditDs && dsEditDs.shared),
        onClose: function () { setDsEdit(null); },
        onConnection: function (label) { setDsEdit(null); setConnPanel({ key: label, metrics: countFor(label) }); },
        onSaveEdit: function (x, rate) {
          setDsEdit(null);
          /* back where Edit was pressed: the table's own panel, as Data Sources does it — carrying what was
             just saved, so it does not show the old rate for a beat */
          setDsPanel(Object.assign({}, x, { rate: rate }));
          if (rate === x.rate) { D.toast.info('No changes'); return; }
          if (p.onDatasets) p.onDatasets(function (l) { return l.map(function (y) { return y.id === x.id && y.connection === x.connection ? Object.assign({}, y, { rate: rate }) : y; }); });
          D.toast.success('Changes saved', { description: x.id + ' refreshes ' + IK.dsRateLabel(rate).toLowerCase() });
        } }),
      h(IK.DatasetCreate, { target: buildPage ? null : build, variant: p.builder || 'list', columnsAs: p.columnsAs, connections: conns, datasets: datasets,
        onClose: function () { setBuild(null); },
        onSave: function (d) { setBuild(null); if (p.onSaveDataset) p.onSaveDataset(d); } }),
      /* a dataset shared with the person is read, not run: the panel keeps Open Data and drops every act that
         would change someone else's dataset — the same set Data Sources strips (SHARED_DS_RO) */
      h(IK.DatasetDetails, Object.assign({ dataset: dsPanel, onOpenChange: function (o) { if (!o) setDsPanel(null); },
        /* the same panel as on Data Sources; it shares with no one — the redesign has no workspaces (user, 2026-12-10) */
        onConnection: function (label) { var c = conns.filter(function (x) { return (x.label || x.name) === label; })[0];
          if (c) setConnPanel({ key: label, metrics: countFor(label) }); },
        onMetric: function (name) { var m = metrics.filter(function (x) { return x.name === name; })[0]; setDsPanel(null); if (m) setOpen(m.id); },
        /* the same acts as on Data Sources: Refresh Now loads it again, Open Data and its errors open here */
        onRefresh: retryLoad, onOpenData: function (d) { setDsPanel(null); setOpen(null); setDataView(d); }, onErrors: function (d) { setErrView(d); },
        onAddMetric: function (d, how) { setDsPanel(null); if (how === 'custom') setEditor({ metric: null, source: d.connector, connection: d.connection, table: d.id }); else setPicker({ source: d.connector, connection: d.connection, table: d.id }); }, onDelete: function (d) { dsGo({ dsof: (d || dsPanel).connection }); },
        onEdit: function (d) { setDsPanel(null); setDsEdit((d || dsPanel).id); },
        /* a metric is edited and taken away from its dataset here too, as on Data Sources — an action is in
           every panel or in none (user, 2026-12-17: «чому метрику не можна видалити?») */
        onEditMetric: function (d, name) { var m = mxOf(name); setDsPanel(null); if (m) setEditor({ metric: m }); },
        onDeleteMetric: function (d, name) { var m = mxOf(name); if (m) patch(m.id, removed(m)); },
        onAddToWorkspace: dsws.onShare }, dsWsProps(dsPanel),
        dsPanel && dsPanel.shared ? { onConnection: undefined, onRefresh: undefined, onDelete: undefined, onEdit: undefined,
          onErrors: undefined, onAddMetric: undefined, onEditMetric: undefined, onDeleteMetric: undefined,
          /* someone else's table is not yours to share on */
          onAddToWorkspace: undefined, onRemoveFromWorkspace: undefined } : null)),
      p.builderAs === 'page' ? null : h(IK.DsDataView, Object.assign({ dataset: viewDs, onClose: function () { setDataView(null); }, onDetails: viewDetails,
        /* the same acts the panel has, so the data opened from Metrics is not a poorer screen */
        onEdit: function (d) { setDsEdit(d.id); },
        onMetric: function (name) { var m = mxOf(name); if (m) setOpen(m.id); },
        onConnection: function (label) { setConnPanel({ key: label, metrics: countFor(label) }); },
        onAddMetric: function (d, how) { if (how === 'custom') setEditor({ metric: null, source: d.connector, connection: d.connection, table: d.id }); else setPicker({ source: d.connector, table: d.id }); },
        onEditMetric: function (d, name) { var m = mxOf(name); if (m) setEditor({ metric: m }); },
        onDeleteMetric: function (d, name) { var m = mxOf(name); if (m) patch(m.id, removed(m)); },
        onShare: dsws.onShare }, dsWsProps(viewDs))),
      h(IK.DsRefreshErrors, { dataset: errView ? datasets.filter(function (d) { return d.id === errView.id && d.connection === errView.connection; })[0] || null : null,
        onOpenChange: function (o) { if (!o) setErrView(null); } }),
      /* the same Connection details as the approved page opens (identical panels anywhere): the page hands its acts and
         what it knows of the connection (last check, workspaces, plan) through connectionPanel(c); Edit and Disconnect,
         and the datasets, lead to Data Sources */
      (function () {
        var c = connPanel ? conns.filter(function (x) { return (x.label || x.name) === connPanel.key; })[0] : null;
        var own = c && p.connectionPanel ? p.connectionPanel(c) || {} : {};
        return h(IK.ConnectionDetails, Object.assign({
          onEdit: function () { location.href = 'data-sources_connections-landing.html'; },
          onDisconnect: function () { location.href = 'data-sources_connections-landing.html'; } }, own, {
          connection: c ? Object.assign({}, c, own.connection, { metrics: connPanel.metrics }) : null,
          onOpenChange: function (o) { if (!o) setConnPanel(null); },
          datasets: connPanel ? datasets.filter(function (d) { return d.connection === connPanel.key; }) : undefined,
          /* its datasets on Data Sources, narrowed to it (IK.dsConnectionOpts — as every page's Connection details) */
          onDatasets: IK.dsConnectionOpts(datasets, c).onDatasets,
          /* its metrics: My metrics searched for this connection, as its "N metrics" link does on every page */
          onMetrics: function () { setConnPanel(null); setOpen(null); setTab('mine'); setFsrc('all'); setFind(connPanel.key); },
          /* Add Metric: the picker for this connection, as its group head's */
          onAddMetric: function (x, how) { var k = connPanel.key; setConnPanel(null); if (how === 'custom') setEditor({ metric: null, source: c.name, connection: k }); else setPicker({ source: c.name, connection: k }); } }));
      })());
  };
})();
