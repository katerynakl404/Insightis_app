# Datasets · Metrics · Connections: where every field comes from

Scope: the concept on Data Sources (Datasets on), Metrics (Version: Redesign) and Workspaces.

**One rule:** a field is read from one store and is never typed in a second place. A count is always derived from the store; it is never kept as its own number.

## The stores

| Store | What it holds | Seeded from | Written by |
|---|---|---|---|
| `IK.useShared('metrics')` | every metric: the library and the person's own (`added`, `active`, `connection`, `verified`, `value`, `trend`) | `IK.MXR_METRICS` (MxRedesign.js) | Metrics: Add, Create, Edit, Duplicate, Remove, Verify, the switch |
| `IK.useShared('datasets')` | every dataset: `id`, `connection`, `origin`, `rows`, `cols`, `mode`, `status`, `lastAt`, `rate`, `hist` | `IK.DS_SEED_DATASETS` (Datasets.js) | Data Sources and Metrics: Create Dataset, Edit, Refresh Now, Delete, loads |
| `IK.useConnections()` (`'connections'`) | the person's own connections: `name` (source), `label`, `desc`, `status`, `error`, `lastSync` | `IK.DS_DEMO_CONNECTIONS` (Datasets.js) | Data Sources: Create, Edit, Disconnect, Reauthorize, a check. Metrics and the workspaces only read it |
| the workspace store (`IK.useWorkspaces`) | workspaces, members, invites, files; other people's shared connections with their metric lists | `seed()` in Workspaces.js | Workspaces |

All three stores live in `sessionStorage` (`insightis.ds1.*`). Reset Data clears them.

## Derived values: one helper each

| What you see | Helper | How it is worked out |
|---|---|---|
| Which account a metric reads | `IK.ownConnectionOf(m, conns, datasets)` | its own `connection`; else the account whose dataset holds a table it reads; else the source's first account |
| "N metrics" on a connection you own (Data Sources rows and panel, workspace rows, dialogs, toasts, `IK.WS_CONNECTIONS[i].metrics`) | `IK.ownMetricCount(label)` / `IK.connMetricN(c, true)` | the added metrics whose `ownConnectionOf` is that label |
| "N metrics" on another person's connection | `IK.connMetricN(c, false)` | the length of the metric list the owner shared |
| "N metrics" on a dataset, with the names in its tooltip | `IK.useDatasetsWithMetrics` | the added metrics of its source that read its table |
| Where "N metrics" leads | `IK.connMetricsHref` / `IK.dsMetricsHref` → `IK.mxMetricsHref` | My metrics with its search filled in (`?mxfind=`) |
| Where "N datasets" leads | `IK.dsConnectionOpts(...).onDatasets` | the Datasets tab, filtered to that connection (`?dsof=`) |
| Last load pill (tables, cards, both details panels) | `IK.dsLoadState(d)` → `IK.DsLoadPill` | the dataset's `status` and `lastAt`. A metric with no dataset shows "No dataset". A shared metric shows the owner connection's `lastSync` |
| Metric Value, its delta and the chart | `m.value`, `m.trend` (24 months) → `IK.mxrDeltaOf(m, months)`, `IK.MxTrend` | the last point is the current month; the delta is over the period shown (3M · 6M · 12M · All) — from its first month to now, "since Sep" |
| Metric readiness (No dataset, Last load failed) | `IK.mxrReadiness(m, datasets, conns)` | each table it reads → that account's dataset → its status |
| Library: category, kind, description | `m.category`, `m.kind`, `m.desc` | the metric record |
| Popular metrics | `IK.MXR_POPULAR` | a fixed list of ids, in Pavel's order |
| Verified | `m.verified` (`by`, `at`) | written by Verify |
| A connection's status, error and Last check everywhere (Data Sources, a workspace's own connection, Metrics' loads) | `IK.useConnections` / `IK.ownConnectionByLabel` | the stored connection: a Reauthorize on Data Sources is a working account on Metrics and in the workspaces |
| Tab counters (Connections, Datasets, Metrics) | — | the length of the list the tab shows |

## The workspace Metrics tab

| Role | List | Source |
|---|---|---|
| Owner | `IK.MxRedesign` with `onlyConnections` set to the workspace's connections, read-only | the stored metrics that read those accounts. These are the same rows Metrics shows; they are managed there |
| Member | `IK.MxRedesign` with `metrics: IK.mxrFromShared(w.connections)`, read-only | the owner's shared list. Category, kind, value and trend come from the library metric with the same alias, when there is one; otherwise Value is "—" |

## Known gaps (not yet one source)

- **Metrics → Approved version:** still the legacy set (`IK.WS_METRIC_DEFS`, 12 / 8 / 3), kept as the frozen comparison.
- **Shared metrics on Metrics itself:** the Redesign shows only the person's own. Shared ones appear only inside the workspace.
