/* DatasetBuilder — "Create Dataset": choose a table of a connection and its columns, preview the first
   rows, then set how the dataset refreshes and save it. Ported from Pavel Shytkov's mockup
   (insightis-frontend, Issues/PavelSh/datasets-metrics-mockup — datasets/new/DatasetBuilder,
   BuilderLeftPanel, TablePicker, ColumnList, ColumnRow, PreviewPane; datasets/editor/DatasetEditor,
   EditorSidePanel). Two full-screen steps (IK.FullScreenLayer):

     1  Choose data   the table and its columns on the left, the preview on the right; Use This Data
     2  Set it up     the dataset's columns (no data yet), and beside them its name, its connection,
                      the refresh rate, how much history, and "Start the first load after saving";
                      Back returns to step 1 with every choice kept; Save Dataset

   Two ways to choose the data in step 1 (`variant`, the page's review switch — user, 2026-12-06:
   "2 варіанти — з деревом та з тим як було до того"):

     list  as the mockup: a Table field (DevartUI Autocomplete — tables that are already datasets
           last, disabled), "Load data for", then the table's columns — search, All / Selected,
           ListSelectionBar (the count · Select all, as Files), the key and the change column apart ("Always included",
           no dead checkbox), grouped Measures · Keys · Time · Dimensions, each group a DevartUI
           ChoiceGroup type="multiple" (checkbox cards — no card of the kit's own)
     tree  the source as a tree (DevartUI SplitPane + Tree, its pruneTree / filterTree / useTreeState —
           promoted from LinkAI): tables, and under each its columns — only as deep as the mockup goes
           ("без складних структур вкладень"), no catalogs or schemas. A search over both levels and
           All · Included chips over the tree; ticking a column of another table makes THAT table the
           dataset's (each table keeps its own ticks). "Load data for" sits over the preview.

   The primary key and the change column are always in (ticked, disabled: the dataset loads by them).
   Nothing is read until Preview Data; changing the columns after a preview marks it out of date.

     h(IK.DatasetBuilder, {
       open, variant: 'list' | 'tree', columnsAs: 'cards' | 'table',   // the List's columns: ChoiceCards, or one Table with checkboxes
       connector: 'HubSpot', connection: 'Marketing Hub',   // IK.dsCatalogOf(connector) are its tables
       taken: ['contacts'],                                 // table ids that are already datasets
       initialTable: 'deals',                               // optional — opens with this table chosen
       failure: 'API key expired …',                         // optional — the connection cannot be read: Preview says why
       dataset: d, onSaveEdit: function (d, next) {}         // optional — Edit: the same screen filled with that dataset
       onSave: function (d) {},   // { id, table, connector, connection, columns, hist, rate, runNow, rows }
       onClose: function () {}
     })                                                                                                    */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, R = window.React, h = IK.h;

  IK.defineIcons({
    'dsb-table': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>',
    'dsb-play': '<polygon points="6 3 20 12 6 21 6 3"/>'
  });

  var PREVIEW_ROWS = 10;
  var PREVIEW_MS = 700;
  /* the header is 56px and its rule 1px: what the split pane below it may fill */
  var BODY_H = 'calc(100dvh - 57px)';

  function lockedOf(t) { return t.cols.filter(IK.dsIsLocked); }
  function pickedOf(sel, t) { return sel.picked[t.id] || []; }
  function chosenCount(sel, t) { return t.cols.filter(function (c) { return !IK.dsIsLocked(c) && pickedOf(sel, t).indexOf(c.n) !== -1; }).length; }
  function selectedCols(sel, t) { return t.cols.filter(function (c) { return IK.dsIsLocked(c) || pickedOf(sel, t).indexOf(c.n) !== -1; }); }
  function histOf(sel, t) { return sel.hist[t.id] || '1'; }
  function sigOf(sel, t) { return JSON.stringify([selectedCols(sel, t).map(function (c) { return c.n; }), histOf(sel, t)]); }

  /* ── Unsaved changes: one guard for every form (the metric editor, Create and Edit dataset) — Cancel, Back, Escape and
     a link out (the sidebar too) ask first while something set here is not saved (user, 2026-12-09: «бракує на
     незбережені зміни превеншн попапів»). DevartUI ConfirmationDialog, the metric editor's own words.
       var g = IK.useUnsavedGuard(dirty, { title }) → { ask(go), dialog }   ·   IK.guardLeave(go) — for a head the page owns ── */
  var guardNow = null;
  IK.guardLeave = function (go) { if (guardNow) guardNow(go); else go(); };
  IK.useUnsavedGuard = function (dirty, opts) {
    var pd = R.useState(null), pending = pd[0], setPending = pd[1];
    var dref = R.useRef(dirty); dref.current = dirty;
    var askRef = R.useRef(null);
    askRef.current = function (go) { if (dref.current) setPending(function () { return go; }); else go(); };
    R.useEffect(function () {
      if (!dirty) return;
      function ask(go) { askRef.current(go); }
      guardNow = ask;
      function onClick(e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a || e.defaultPrevented || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey) return;
        var href = a.getAttribute('href'); if (!href || href.charAt(0) === '#') return;
        e.preventDefault(); e.stopPropagation(); ask(function () { location.href = a.href; });
      }
      document.addEventListener('click', onClick, true);
      return function () { if (guardNow === ask) guardNow = null; document.removeEventListener('click', onClick, true); };
    }, [dirty]);
    return { ask: function (go) { askRef.current(go); },
      dialog: h(D.ConfirmationDialog, { open: !!pending, variant: 'destructive', cancelLabel: 'Keep Editing', confirmLabel: 'Discard',
        title: (opts && opts.title) || 'Discard your changes?', description: 'What you set here is not saved.',
        onOpenChange: function (o) { if (!o) setPending(null); }, onConfirm: function () { var go = pending; setPending(null); if (go) go(); } }) };
  };

  /* ── the builder's choices — one screen holds them all ── */
  function useChoices() {
    var s = R.useState({ table: null, picked: {}, hist: {}, preview: null }), sel = s[0], set = s[1];
    var b = R.useState(false), busy = b[0], setBusy = b[1];
    var timer = R.useRef(0);
    var tc = R.useState(false), touched = tc[0], setTouched = tc[1];   /* anything set by hand since it opened */
    R.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    function setPicked(t, fn) { set(function (x) { var p = Object.assign({}, x.picked); p[t.id] = fn(x.picked[t.id] || []); return Object.assign({}, x, { picked: p }); }); }
    return {
      sel: sel, busy: busy, touched: touched,
      reset: function () { clearTimeout(timer.current); setBusy(false); setTouched(false); set({ table: null, picked: {}, hist: {}, preview: null }); },
      /* Edit opens the screen already filled with the dataset: its table ticked, its columns, how far back it
         loads. Nothing here is the person's doing, so touched stays false and the unsaved guard keeps quiet
         until they change something (user, 2026-12-21: «Edit мав відкривати повністю Edit Mode») */
      seed: function (tableId, cols, hist) {
        clearTimeout(timer.current); setBusy(false); setTouched(false);
        var pk = {}, hh = {};
        if (tableId) { pk[tableId] = (cols || []).slice(); if (hist) hh[tableId] = hist; }
        set({ table: tableId || null, picked: pk, hist: hh, preview: null });
      },
      pickTable: function (id, quiet) { if (!quiet) setTouched(true); set(function (x) { return Object.assign({}, x, { table: id }); }); },
      toggle: function (t, name, on) {
        setTouched(true);
        set(function (x) { return Object.assign({}, x, { table: t.id }); });
        setPicked(t, function (cur) { return on ? (cur.indexOf(name) === -1 ? cur.concat([name]) : cur) : cur.filter(function (n) { return n !== name; }); });
      },
      selectAll: function (t) { setTouched(true); setPicked(t, function () { return t.cols.filter(function (c) { return !IK.dsIsLocked(c); }).map(function (c) { return c.n; }); }); },
      clear: function (t) { setTouched(true); setPicked(t, function () { return []; }); },
      setHist: function (t, v) { setTouched(true); set(function (x) { var hh = Object.assign({}, x.hist); hh[t.id] = v; return Object.assign({}, x, { hist: hh }); }); },
      preview: function (t) {
        clearTimeout(timer.current); setBusy(true);
        timer.current = setTimeout(function () {
          setBusy(false);
          set(function (x) {
            return x.table === t.id ? Object.assign({}, x, { preview: { table: t.id, cols: selectedCols(x, t).map(function (c) { return c.n; }), sig: sigOf(x, t) } }) : x;
          });
        }, PREVIEW_MS);
      }
    };
  }

  /* ── the parts both variants share ── */
  function Section(p) {
    return h('section', { className: IK.cx('flex flex-col gap-2.5', p.miss && 'ik-dsb-miss') },
      /* the side panel's one label style: a DevartUI field label's (label14, body ink — FieldLabel, as Refresh rate and
       Load data for are), so a section and a field read alike (user, 2026-12-08) */
      h(D.Typography, { element: 'h2', textStyle: 'label14', textColor: 'body' }, p.title), p.children);
  }

  function LoadDataFor(p) {
    return h(D.Select, {
      size: 'md', label: p.label === false ? undefined : 'Load data for', 'aria-label': 'Load data for',
      options: IK.DS_HIST.map(function (x) { return { id: x[0], label: x[1] }; }),
      value: p.value, onValueChange: function (v) { if (v) p.onChange(v); }, className: p.className
    });
  }

  function LargeLoad(p) {
    if (IK.dsFilteredRows(p.table, p.hist) <= IK.DS_LARGE_LOAD) return null;
    return h(IK.Alert, { variant: 'warning', size: 'sm', title: 'Large load: it takes hours. Choose a shorter history' });
  }

  function RolePill(p) {
    var c = p.column;
    if (c.k === 'key') return h(D.Badge, { size: 'sm', variant: 'brand' }, 'Primary key');
    if (c.k === 'change') return h(D.Badge, { size: 'sm', variant: 'brand' }, 'Change column');
    if (c.k === 'fallback') return h(D.Badge, { size: 'sm', variant: 'attention', tooltip: 'Some values are not numbers, so the column is kept as text and nothing is lost.' }, 'Kept as text');
    return null;
  }

  /* ── variant LIST — the mockup's left panel ── */
  function TableField(p) {
    var own = IK.dsCatalogOf(p.connector);
    /* a table that is a dataset already can be chosen again — a second dataset of it, with other columns or another
       refresh rate (user, 2026-12-08: «можна ж створити 2 датасети з різними часом рефрешу?»); its line says so */
    var options = own.map(function (t) { return { id: t.id, label: t.src, desc: undefined /* no "Already a dataset" (user, 2026-12-09: «зайвий») */ };   /* no made-up table blurbs — a source gives none; only what matters here (user, 2026-12-09: «що це за описові тексти?») */ });
    var current = options.filter(function (o) { return o.id === p.value; })[0] || null;
    return h(D.Autocomplete, {
      id: 'ik-dsb-table', size: 'md', 'aria-label': 'Table', placeholder: 'Select a table',
      options: options, value: current, disableClearable: true, openOnFocus: true, noOptionsText: 'No tables found',
      getOptionLabel: function (o) { return o.label; },
      isOptionEqualToValue: function (a, b) { return a.id === b.id; },
      /* the option merges this element's props into its own row (a flex row, centred): the two lines
         stack in a span of their own, so they start at the row's edge */
      renderOption: function (o) {
        return h('span', { className: 'w-full min-w-0' },
          h('span', { className: 'flex min-w-0 flex-col items-start text-left' },
            h('span', { className: 'max-w-full truncate text-sm font-medium' }, o.label),
            h('span', { className: 'max-w-full truncate text-xs text-ink-secondary' }, o.desc)));
      },
      onChange: function (e, v) { if (v) p.onChange(v.id); }
    });
  }

  /* a column as DevartUI ChoiceCard (in a multiple ChoiceGroup — a checkbox card): its name over its type and role.
     The key and the change column are not choices — the dataset loads by them — so they are not cards with a dead
     checkbox: they sit apart, "Always included" (user, 2026-12-07: «чому частина задізейблена?») */
  function columnCard(c) {
    var desc = IK.DS_DESCRIPTIONS[c.n];
    var note = c.k === 'fallback' ? 'Kept as text: some values are not numbers, so nothing is lost' : null;
    return h(D.ChoiceCard, {
      key: c.n, value: c.n,
      title: h('span', { className: 'flex flex-wrap items-center gap-1.5' },
        h(IK.DataTypeMark, { type: IK.dsTypeOf(c.t) }), c.n),
      badge: c.k === 'key' ? 'Primary key' : c.k === 'change' ? 'Change column' : undefined,
      description: [desc, note].filter(Boolean).join(' · ') || undefined
    });
  }

  /* the key and the change column: always in — a card each, the column cards' own anatomy (DevartUI ChoiceCard:
     its border, surface, 10/12 padding, 8px radius; name and type over the description) with a lock where the checkbox
     would be — not a choice, so not a ChoiceCard (user, 2026-12-07: «чому не окремими картками») */
  function AlwaysIncluded(p) {
    var cols = lockedOf(p.table);
    if (!cols.length) return null;
    return h('div', { className: 'flex flex-col gap-2' },
      h('div', { className: 'flex items-center justify-between pt-1 text-xs font-semibold text-ink-secondary' }, h('span', null, 'Always included')),
      h('div', { className: 'flex flex-col gap-2', role: 'list', 'aria-label': 'Always included' }, cols.map(function (c) {
        var desc = IK.DS_DESCRIPTIONS[c.n];
        return h('div', { key: c.n, role: 'listitem', /* they are in the dataset: the chosen card's look (ChoiceCard checked — brand border, 5% brand wash), the lock for its box */
          className: 'relative flex w-full items-start gap-2.5 px-3 py-2.5 rounded-lg border border-brand-primary bg-brand-primary/5 text-left' },
          h('span', { className: 'flex min-w-0 flex-1 flex-col gap-0.5' },
            h('span', { className: 'text-sm text-ink-primary font-medium inline-flex items-center gap-2' },
              h('span', { className: 'flex flex-wrap items-center gap-1.5' },
                h(IK.DataTypeMark, { type: IK.dsTypeOf(c.t) }), c.n,
                h(D.Badge, { variant: 'secondary', size: 'sm' }, c.k === 'key' ? 'Primary key' : 'Change column'))),
            h('span', { className: 'text-ink-secondary font-normal text-xs' }, [desc, 'The dataset loads by it'].filter(Boolean).join(' · '))),
          h(IK.Tip, { tip: 'Always included: the dataset loads by it' },
            h('span', { className: 'inline-flex size-4 shrink-0 items-center justify-center text-ink-inactive', role: 'img', 'aria-label': c.n + ' is always included' },
              h(IK.Icon, { name: 'lock', size: 14 }))));
      })));
  }

  /* the columns as one DevartUI Table with a checkbox each (user, 2026-12-08: «чому просто не зробити таблицю з
     чекбоксами? дай таку опцію» — the page's review bar, Columns: Cards · Table): the head checkbox selects every
     choosable column; the role is a column, not a group heading. The key and the change column are not its rows: they
     cannot be switched off, so they stay in Always included above it, as in the cards look (user, 2026-12-08: «для чого
     їх пхати до загальної таблиці, якщо їх ти не можеш вимкнути?») */
  var ROLE_NAMES = { value: 'Measure', key: 'Key', time: 'Time', dim: 'Dimension' };
  function ColumnTable(p) {
    var t = p.table, rows = p.rows, selected = p.selected, chosen = p.chosen, total = p.optional.length;
    function nameCell(c, extra) {
      return h(D.TableCell, null, h('span', { className: 'flex min-w-0 flex-wrap items-center gap-1.5 text-sm text-ink-primary' },
        h(IK.DataTypeMark, { type: IK.dsTypeOf(c.t) }), h('span', { className: 'truncate' }, c.n), extra || null));
    }
    function role(c) { return h(D.TableCell, { className: 'text-sm text-ink-secondary' }, ROLE_NAMES[IK.dsRoleOf(c)] || ''); }
    return h(D.Table, { layout: 'fixed', 'aria-label': 'Columns of ' + t.src },
      h(D.TableHeader, null, h(D.TableRow, null,
        h(D.TableHead, { width: 'control' }, h(IK.Checkbox, { 'aria-label': 'Select all columns', disabled: !total,
          checked: chosen === total && total > 0 ? true : chosen ? 'indeterminate' : false,
          onCheckedChange: function () { if (chosen === total) p.onClear(); else p.onSelectAll(); } })),
        h(D.TableHead, null, 'Column'), h(D.TableHead, { className: 'w-28' }, 'Role'))),
      h(D.TableBody, null,
        rows.length ? rows.map(function (c) {
          var on = selected.indexOf(c.n) !== -1;
          return h(D.TableRow, { key: c.n, 'data-interactive': '', 'data-state': on ? 'selected' : undefined, onClick: function () { p.onToggle(c.n, !on); } },
            h(D.TableCell, { width: 'control', onClick: function (e) { e.stopPropagation(); } },
              h(IK.Checkbox, { checked: on, 'aria-label': 'Include ' + c.n, onCheckedChange: function (v) { p.onToggle(c.n, v === true); } })),
            nameCell(c), role(c));
        }) : h(D.TableRow, null, h(D.TableCell, { colSpan: 3, className: 'text-sm text-ink-secondary' }, 'No columns match'))));
  }

  /* a form's error the way DevartUI's fields write theirs (InputGroup FieldMessage: xs, medium, destructive, no glyph) —
     right over what it is about (user, 2026-12-09: «чому не перед таблицею … так як виглядає помилковий текст на формі») */
  function fieldError(text) {
    return h(D.Typography, { element: 'p', variant: 'span', weight: 'medium', textColor: 'destructive', role: 'alert', className: 'm-0 text-xs' }, text);
  }
  function ColumnList(p) {
    var t = p.table, q = R.useState(''), query = q[0], setQuery = q[1];
    var selected = selectedCols(p.sel, t).map(function (c) { return c.n; });
    var optional = t.cols.filter(function (c) { return !IK.dsIsLocked(c); });
    var chosen = chosenCount(p.sel, t);
    var rows = optional.filter(function (c) { return c.n.toLowerCase().indexOf(query.trim().toLowerCase()) !== -1; });
    return h(Section, { title: 'Columns' },
      h(D.SearchInput, { size: 'md', placeholder: 'Search columns', value: query, onValueChange: setQuery, onClear: function () { setQuery(''); }, 'aria-label': 'Search columns' }),
      /* what is always in first, then the choosable columns with their own count and Select all right above them
         (user, 2026-12-07: «мала бути ближче до того що вибирає») */
      query ? null : h(AlwaysIncluded, { table: t }),
      p.look === 'table' ? h('div', { className: 'flex flex-col gap-1.5' }, p.miss ? fieldError('Select at least one column') : null,
        h(ColumnTable, { table: t, rows: rows, selected: selected, chosen: chosen, optional: optional, query: query,
          onToggle: p.onToggle, onSelectAll: p.onSelectAll, onClear: p.onClear })) : null,
      /* the choosable columns with their own count and Select all on top — DevartUI ListSelectionBar straight over them, as Files has it (no panel of its own) */
      p.look === 'table' ? null : h('div', { className: 'flex flex-col gap-1' }, p.miss ? fieldError('Select at least one column') : null, h(D.ListSelectionBar, { selectAllLabel: 'Select all', deselectAllLabel: 'Deselect all',  /* link-style: Sentence case (user, 2026-12-07) */
      title: optional.length + (optional.length === 1 ? ' column' : ' columns'), selectedText: chosen + ' selected',
        selectedCount: chosen, allSelected: chosen === optional.length && optional.length > 0, isPending: false, isEmpty: !optional.length,
        exitSelectionLabel: 'Clear selection', onSelectAll: function () { p.onSelectAll(); }, onClearSelection: function () { p.onClear(); } }),
      rows.length === 0
        ? h('p', { className: 'text-sm text-ink-secondary' }, 'No columns match')
        : h('div', { className: 'flex flex-col gap-3' }, IK.DS_GROUPS.map(function (g) {
          var group = rows.filter(function (c) { return IK.dsRoleOf(c) === g[0]; });
          if (!group.length) return null;
          var all = optional.filter(function (c) { return IK.dsRoleOf(c) === g[0]; });
          var on = all.filter(function (c) { return selected.indexOf(c.n) !== -1; }).length;
          return h('div', { key: g[0], className: 'flex flex-col gap-2' },
            h('div', { className: 'flex items-center justify-between pt-1 text-xs font-semibold text-ink-secondary' },
              h('span', null, g[1]), h('span', null, on + '/' + all.length)),
            h(D.ChoiceGroup, {
              type: 'multiple', 'aria-label': g[1], className: 'gap-2',
              value: group.filter(function (c) { return selected.indexOf(c.n) !== -1; }).map(function (c) { return c.n; }),
              onValueChange: function (v) {
                group.forEach(function (c) {
                  var on = v.indexOf(c.n) !== -1;
                  if (on !== (selected.indexOf(c.n) !== -1)) p.onToggle(c.n, on);
                });
              }
            }, group.map(columnCard)));
        }))));
  }

  function ListChooser(p) {
    var ch = p.choices, t = ch.sel.table ? IK.dsTable(ch.sel.table) : null;
    /* every table already a dataset: nothing to choose — say so instead of a list of disabled rows */
    var open = IK.dsCatalogOf(p.connector);
    if (!open.length) return h('aside', { className: 'ik-dsb-side' }, h(D.StatusView, { surface: 'embedded', size: 'md', title: 'Every table is a dataset already',
      description: 'All the tables ' + p.connector + ' offers here are loaded. Open one from the datasets list to change it' }));
    return h('aside', { className: 'ik-dsb-side' },
      h(Section, { title: 'Table', miss: p.missTable }, h(TableField, { connector: p.connector, taken: p.taken, value: ch.sel.table, onChange: ch.pickTable }),
        p.missTable ? h('div', { className: 'mt-1.5' }, fieldError('Select a table')) : null),
      t && IK.dsDateColumn(t.cols) ? h(LoadDataFor, { value: histOf(ch.sel, t), onChange: function (v) { ch.setHist(t, v); } }) : null,
      t ? h('div', { className: IK.cx(p.missCols && 'ik-dsb-miss') }, h(ColumnList, { key: t.id, table: t, sel: ch.sel, look: p.look, miss: p.missCols,
        onToggle: function (n, v) { ch.toggle(t, n, v); }, onSelectAll: function () { ch.selectAll(t); }, onClear: function () { ch.clear(t); } })) : null,
      t ? h(LargeLoad, { table: t, hist: histOf(ch.sel, t) }) : null,
      /* when it loads, on the same screen — the rate was a step of its own, and a dataset is made in one
         (user, 2026-12-17: «попередній крок мав мати кнопку Create Dataset») */
      t ? p.when : null);
  }

  /* ── variant TREE — tables → columns, as LinkAI's data model draws a source ── */
  function TreeChooser(p) {
    var ch = p.choices;
    var tables = IK.dsCatalogOf(p.connector);
    var q = R.useState(''), query = q[0], setQuery = q[1];
    var f = R.useState('all'), only = f[0], setOnly = f[1];
    var root = R.useMemo(function () {
      return { key: 'root', name: '', children: tables.map(function (t) {
        return { key: t.id, name: t.src, kind: 'table', table: t, children: t.cols.map(function (c) {
          return { key: t.id + '.' + c.n, name: c.n, kind: 'column', table: t, col: c, children: [] };
        }) };
      }) };
    }, [p.connector]);
    var state = D.useTreeState([]);
    function included(n) {
      if (n.kind !== 'column') return false;
      return IK.dsIsLocked(n.col) ? chosenCount(ch.sel, n.table) > 0 : pickedOf(ch.sel, n.table).indexOf(n.col.n) !== -1;
    }
    var kept = only === 'included' ? D.filterTree(root, included) : root;
    var shown = kept ? D.pruneTree(kept, query) : null;
    var nIncluded = tables.reduce(function (a, t) { return a + (chosenCount(ch.sel, t) ? selectedCols(ch.sel, t).length : 0); }, 0);
    var nAll = tables.reduce(function (a, t) { return a + t.cols.length; }, 0);

    var head = h('div', { className: 'flex flex-col gap-3 p-4' },
      h(D.SearchInput, { size: 'md', placeholder: 'Search tables and columns', value: query, 'aria-label': 'Search tables and columns',
        onValueChange: function (v) { setQuery(v); state.reopen(); }, onClear: function () { setQuery(''); state.reopen(); } }),
      h(D.FilterChips, {
        items: [{ value: 'all', label: 'All', count: nAll }, { value: 'included', label: 'Included', count: nIncluded }],
        value: only, onValueChange: function (v) { if (v) { setOnly(v); state.reopen(); } }
      }));

    var rows = [];
    (shown ? shown.children : []).forEach(function (tn) {
      var t = tn.table, taken = p.taken.indexOf(t.id) !== -1, open = state.isOpen(tn);
      var n = chosenCount(ch.sel, t);
      rows.push(h(D.TreeItem, {
        key: tn.key, name: t.src, level: 0, icon: h(IK.Icon, { name: 'dsb-table', size: 14 }),
        expandable: true, open: open, query: query,
        onOpenChange: function () { state.toggle(tn); },
        after: n ? h(D.Badge, { size: 'sm', variant: ch.sel.table === t.id ? 'brand' : 'secondary' }, selectedCols(ch.sel, t).length + '/' + t.cols.length)
          : null
      }));
      if (!open) return;
      tn.children.forEach(function (cn) {
        var c = cn.col, locked = IK.dsIsLocked(c);
        var checked = locked ? n > 0 : pickedOf(ch.sel, t).indexOf(c.n) !== -1;
        rows.push(h(D.TreeItem, {
          key: cn.key, name: c.n, level: 1, query: query,
          icon: h(IK.DataTypeMark, { type: IK.dsTypeOf(c.t) }),
          after: h(RolePill, { column: c }),
          actions: locked ? h(IK.Tip, { tip: 'Always included: the dataset loads by it' },
              h('span', { className: 'inline-flex size-4 items-center justify-center text-ink-inactive', role: 'img', 'aria-label': c.n + ' is always included' }, h(IK.Icon, { name: 'lock', size: 14 })))
            : h(IK.Checkbox, {
            checked: checked, 'aria-label': 'Include ' + c.n + ' of ' + t.src,
            onCheckedChange: function (v) { ch.toggle(t, c.n, v === true); }
          })
        }));
      });
    });

    return h('div', { className: 'ik-dsb-split' },
      h(D.SplitPane, { head: head, viewHeight: BODY_H, listWidth: '24rem', stackBelow: D.BREAKPOINTS ? D.BREAKPOINTS.lg : 1024,
        list: rows.length ? h(D.Tree, { inset: 16 }, rows)
          : h('p', { className: 'p-4 text-sm text-ink-secondary' }, only === 'included' && !query ? 'Nothing included yet — tick the columns to load' : 'No tables or columns match') },
        h(PreviewPane, { table: ch.sel.table ? IK.dsTable(ch.sel.table) : null, choices: ch, connector: p.connector, withHistory: true, failure: p.failure, when: p.when })));
  }

  /* ── the preview, the right side of step 1 ── */
  function PreviewPane(p) {
    var ch = p.choices, t = p.table;
    /* the rows arrive: the pane scrolls to the top of the table, not left where the button was (user, 2026-12-09: «кнопка
       превью мала б відскролювати до початку таблиці») — the nearest scrolling box only, the page stays */
    var gridRef = R.useRef(null), shot = ch.sel.preview, scrolled = R.useRef(null);
    /* every render, once per Preview: the rows may come a render after the click (a loading state first) */
    R.useEffect(function () {
      var el = gridRef.current; if (!el || !shot || scrolled.current === shot) return; scrolled.current = shot;
      /* every box that scrolls and holds it above its top edge — the pane, and the page's own scroller over it: a box
         with overflow that does not overflow (the pinned pane when it fits) is not the one to move */
      for (var sc = el.parentElement; sc && sc !== document.documentElement; sc = sc.parentElement) {
        if (!/(auto|scroll)/.test(getComputedStyle(sc).overflowY) || sc.scrollHeight <= sc.clientHeight) continue;
        var d = el.getBoundingClientRect().top - sc.getBoundingClientRect().top;
        if (d < 0) sc.scrollTo({ top: sc.scrollTop + d, behavior: 'smooth' });
      }
    });
    function center(kids) { return h('div', { className: 'flex flex-1 items-start justify-center p-6 pt-16' }, kids); }
    if (!t) return center(h(D.StatusView, { surface: 'embedded', size: 'lg', icon: h(IK.Icon, { name: 'dsb-table' }), title: 'Select a table and its columns', description: 'Then preview its data' }));
    var bar = p.withHistory ? h('div', { className: 'flex flex-wrap items-center gap-3' },
      h(D.Typography, { element: 'h2', textStyle: 'title16', textColor: 'primary' }, t.src),
      IK.dsDateColumn(t.cols) ? h(LoadDataFor, { label: false, value: histOf(ch.sel, t), onChange: function (v) { ch.setHist(t, v); }, className: 'w-48' }) : null) : null;
    /* the tree variant keeps its settings here, beside the data they act on — one screen, as the list variant */
    var tail = p.withHistory ? h(IK.Fragment, null, h(LargeLoad, { table: t, hist: histOf(ch.sel, t) }), p.when || null) : null;
    var body;
    if (chosenCount(ch.sel, t) === 0) {
      /* what to do and why, with the quick way in (user, 2026-12-07: «потрібен змістовніший плейсхолдер») */
      var nOpt = t.cols.filter(function (c) { return !IK.dsIsLocked(c); }).length, nKeys = lockedOf(t).length;
      body = center(h(D.StatusView, { surface: 'embedded', size: 'lg', icon: h(IK.Icon, { name: 'dsb-table' }), title: 'Choose the columns to load',
        description: t.src + ' has ' + nOpt + ' columns to choose from. Pick what your metrics need' + (nKeys ? ' — ' + (nKeys > 1 ? 'its key columns are' : 'its key column is') + ' always in' : ''),
        actions: h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { ch.selectAll(t); } }, 'Select All Columns') }));
    } else if (p.failure && !ch.busy && ch.sel.preview && ch.sel.preview.table === t.id) {
      /* the connection cannot be read (its last check failed): the preview says why instead of rows */
      body = center(h(D.StatusView, { surface: 'embedded', size: 'lg', tone: 'error', title: 'Couldn’t read from ' + p.connector,
        description: p.failure + ' Fix the connection in Data Sources, then preview again',
        onRetry: function () { ch.preview(t); }, retryLabel: 'Try Again' }));
    } else if (ch.busy) {
      body = center(h('div', { className: 'flex flex-col items-center gap-3' },
        h(D.Spinner, { size: 'md', label: 'Loading preview' }),
        h('p', { className: 'text-sm text-ink-secondary' }, 'Loading preview from ' + p.connector + '…')));
    } else if (!ch.sel.preview || ch.sel.preview.table !== t.id) {
      body = center(h(D.StatusView, { surface: 'embedded', size: 'lg', icon: h(IK.Icon, { name: 'dsb-table' }), title: 'Preview your data', description: 'Reads up to 10 rows. Nothing is stored',
        actions: h(D.Button, { variant: 'primary', size: 'sm', leftSlot: h(IK.Icon, { name: 'dsb-play', size: 14 }), onClick: function () { ch.preview(t); } }, 'Preview Data') }));
    } else {
      var stale = ch.sel.preview.sig !== sigOf(ch.sel, t);
      var cols = ch.sel.preview.cols.map(function (n) { return t.cols.filter(function (c) { return c.n === n; })[0]; }).filter(Boolean);
      body = h('div', { ref: gridRef, className: 'flex min-w-0 flex-col gap-3' },
        stale ? h(IK.Alert, { variant: 'warning', size: 'sm', title: 'Out of date: the selection changed',
          actions: h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { ch.preview(t); } }, 'Update Preview') }) : null,
        /* DevartUI MetaRow: the count, the act at its end */
        h(D.MetaRow, null, h(D.MetaRowCount, null, 'First ' + PREVIEW_ROWS + ' rows'),
          stale ? null : h(D.MetaRowActions, null, h(D.Button, { variant: 'secondary', size: 'sm', onClick: function () { ch.preview(t); } }, 'Reload Preview'))),
        h(IK.DataPreviewGrid, { label: 'Preview of ' + t.src, columns: cols, rows: PREVIEW_ROWS, dimmed: stale }));
    }
    return h('main', { className: 'ik-dsb-main' }, bar, tail, body);
  }

  IK.DatasetBuilder = function DatasetBuilder(p) {
    var ch = useChoices();
    var rs = R.useState('24h'), rate = rs[0], setRate = rs[1];
    var rn = R.useState(true), runNow = rn[0], setRunNow = rn[1];
    var taken = p.taken || [];

    /* a new open starts over — Create empty, Edit filled with the dataset it was called on, so Edit IS the
       create screen with its answers already in it (user, 2026-12-21: «кнопка Edit датасету мала би відкривати
       таке саме, як при створенні датасету … Edit мав відкривати повністю Edit Mode») */
    R.useEffect(function () {
      if (!p.open) return;
      var d = p.dataset;
      if (d) {
        var td = IK.dsTable(d.id);
        /* the columns it was made with: what the dataset carries, minus the key and the change column (they are
           always in and cannot be unticked) */
        var had = (d.colList || (td ? td.cols.slice(0, d.cols) : [])).map(function (c) { return c && c.n ? c.n : c; });
        var free = td ? had.filter(function (n) {
          var col = td.cols.filter(function (c) { return c.n === n; })[0];
          return col && !IK.dsIsLocked(col);
        }) : had;
        ch.seed(d.id, free, d.hist);
        setRate(d.rate || 'never');
        /* an existing dataset has loaded already: it does not reload on save unless asked */
        setRunNow(false);
        return;
      }
      ch.reset(); setRunNow(true);
      /* opened for one table (a metric's Data needed → New Dataset): it starts chosen */
      if (p.initialTable) ch.pickTable(p.initialTable, true);
    }, [p.open, p.connector, p.initialTable, p.dataset && p.dataset.id]);

    /* Edit and Create share every hook and the same screen; what differs is the title, the button and where the
       answers go (p.onSaveEdit) */
    var rt = R.useState(false), rateSet = rt[0], setRateSet = rt[1];
    R.useEffect(function () { if (p.open) setRateSet(false); }, [p.open]);
    var dirty = !!p.open && (ch.touched || rateSet);
    var guard = IK.useUnsavedGuard(dirty, { title: p.dataset ? 'Discard your changes?' : 'Discard this dataset?' });
    var trd = R.useState(false), tried = trd[0], setTried = trd[1];
    function close() { guard.ask(p.onClose); }
    function out(x) { return h(IK.Fragment, null, x, guard.dialog); }
    function setRateByHand(v) { setRateSet(true); setRate(v); }
    function setRunNowByHand(v) { setRateSet(true); setRunNow(v); }
    var t = ch.sel.table ? IK.dsTable(ch.sel.table) : null;
    var canUse = !!t && chosenCount(ch.sel, t) > 0;
    /* Save is never disabled (user, 2026-12-08): pressed with a required choice missing, it says which. The line under
       the field alone was missed on a full screen, where the button is at the top right and the field far down the side
       (user, 2026-12-21: «ця помилка абсолютно не видна … зроби якийсь тост … який би підсвічував секцію»), so pressing
       it does three things at once: a toast with what is missing, a ring around that section, and the section scrolled
       into view. */
    var missTable = tried && !t, missCols = tried && !!t && chosenCount(ch.sel, t) === 0;
    function needs() {
      if (canUse) return false;
      setTried(true);
      D.toast.error('Fill in the required fields', { description: !t ? 'Choose a table to load, then the columns you need' : 'Select at least one column of ' + ch.sel.table });
      /* after the ring is painted: the browser scrolls to the first section that is missing something */
      setTimeout(function () {
        var el = document.querySelector('.ik-dsb-miss');
        if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 0);
      return true;
    }
    /* kept for the rate's default when a table is picked — there is no second step to carry it any more */
    function pickedRate() { return t && IK.dsStrategy(t).kind === 'full' ? 'never' : rate; }
    function save() {
      if (needs()) return;
      var next = {
        id: t.id, table: t, connector: p.connector, connection: p.connection, columns: selectedCols(ch.sel, t),
        hist: histOf(ch.sel, t), rate: pickedRate(), runNow: runNow, rows: IK.dsFilteredRows(t, histOf(ch.sel, t))
      };
      /* Edit: the same answers, written back to the dataset this opened on */
      if (p.dataset) { p.onSaveEdit && p.onSaveEdit(p.dataset, next); return; }
      p.onSave && p.onSave(next);
    }
    var mark = h(IK.ConnectorMark, { connector: p.connector, size: 'sm' });

    /* inline (concept, user 2026-12-07: "створення датасету вбудовується в контент сторінки, як у LinkAI з дата-коннекшенами"):
       no layer and no steps — one card in the page's column, its sections as bands (LinkAI's connection form: "creating is the
       settings and nothing else, all of it on screen"): the data, the columns, the preview (still on Preview Data), the
       settings, and the commit as the card's last band — Cancel · Save Dataset — not a bar over the page. The page gives the
       head: "New dataset", Back, the connection. */
    /* List: the form on the left, the preview on the right from the start — a static layout, as Tree (no centred form
       sliding aside, no fade-in); the preview pane's own Preview Data reads the rows */
    var strat = t ? IK.dsStrategy(t) : null;
    /* when it loads — the rate, why a table loads in full, the first load: the in-page form's own group, here on the
       same screen as the table and its columns, so a dataset is made in ONE step (user, 2026-12-17) */
    var whenNode = !t ? null : h('div', { className: 'flex flex-col gap-2' },
      h(D.Select, { size: 'md', label: 'Refresh rate', value: strat && strat.kind === 'full' ? 'never' : rate,
        disabled: !!(strat && strat.kind === 'full'), onValueChange: function (v) { setRateByHand(v); },
        options: IK.DS_RATES.map(function (r) { return { id: r[0], label: r[1] }; }) }),
      strat && strat.kind === 'full' ? h(D.StatusLine, { variant: 'neutral' }, 'Loaded in full each time: ' + strat.reason.toLowerCase() + ' — it refreshes when you ask') : null,
      h('label', { className: 'flex items-start gap-2 text-sm text-ink-primary' },
        h(IK.Checkbox, { checked: runNow, onCheckedChange: function (v) { setRunNowByHand(v === true); }, 'data-bridge-size': 'sm', className: 'mt-0.5' }),
        'Start the first load after saving'));
    var body = p.variant === 'tree'
      ? h(TreeChooser, { choices: ch, connector: p.connector, taken: taken, failure: p.failure, when: whenNode })
      : h('div', { className: 'ik-dsb-stage' },
        h(ListChooser, { choices: ch, connector: p.connector, taken: taken, look: p.columnsAs, missTable: missTable, missCols: missCols, when: whenNode }),
        h(PreviewPane, { table: t, choices: ch, connector: p.connector, failure: p.failure }));
    return out(h(IK.FullScreenLayer, {
      open: !!p.open, onClose: close,
      /* Edit wears the dataset's own name; Create says what the screen is for */
      title: p.dataset ? p.dataset.id : 'Choose data for your dataset', mark: mark, badge: p.connection,   /* the connection's name; the mark already says the source */
      actions: [h(D.Button, { key: 'c', variant: 'secondary', size: 'sm', onClick: close }, 'Cancel'), h(D.Button, { key: 'p', variant: 'primary', size: 'sm', onClick: save }, p.dataset ? 'Save Changes' : 'Create Dataset')]
    }, body));
  };

  /* ── Create Dataset, one flow wherever it starts (Data Sources, Metrics, a metric's New Dataset) — the builder for one
     connection, with what every caller needs worked out once: the failure of a
     connection whose check failed, the names already taken on it (user, 2026-12-08: «чому створення датасету … окремо на
     метриках і окремо … яка в цьому логіка?»)
       h(IK.DatasetCreate, { target: { name, label, table? } | null, variant, columnsAs, connections, datasets,
         onClose, onSave(d) }) ── */
  IK.DatasetCreate = function DatasetCreate(p) {
    var t = p.target;
    var c = t ? (p.connections || []).filter(function (x) { return (x.label || x.name) === t.label; })[0] : null;
    return h(IK.DatasetBuilder, { open: !!t, variant: p.variant, columnsAs: p.columnsAs,
      connector: t ? t.name : 'HubSpot', connection: t ? t.label : '', initialTable: t && t.table || null,
      /* a connection whose last check failed cannot be read: its preview says why */
      failure: c && c.status === 'error' ? (c.error || 'Last check failed') + '.' : null,
      taken: t ? (p.datasets || []).filter(function (d) { return d.connection === t.label; }).map(function (d) { return d.id; }) : [],
      onClose: p.onClose, onSave: p.onSave });
  };
})();
