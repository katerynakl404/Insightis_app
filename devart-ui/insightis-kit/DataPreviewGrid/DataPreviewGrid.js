/* DataPreviewGrid — a read-only grid of a dataset's rows: the row number, then one column per dataset
   column, its type (IK.DataTypeMark sm) before its name. The dataset builder's preview and the editor's
   grid. DevartUI Table; numbers right-aligned in tabular figures; the grid scrolls sideways in the
   Table's own wrapper when the columns outgrow it.

   Insightis kit, not DevartUI (user, 2026-12-06: the datasets look is not settled).

     h(IK.DataPreviewGrid, {
       label: 'Preview of Deals',        // the table's accessible name
       columns: [{ n, t, k }],           // the catalog's columns (IK.dsTable(id).cols)
       rows: 10,                         // how many rows
       cell: function (col, i) {},       // a cell's value — default IK.dsCellValue
       emptyText: 'No data yet',         // one row with this text instead of the rows
       dimmed: false                     // out of date: the grid fades behind the warning above it
     })                                                                                                  */
(function () {
  'use strict';
  var IK = window.InsightisKit, D = window.DevartUI, h = IK.h;

  IK.DataPreviewGrid = function DataPreviewGrid(p) {
    var cols = p.columns || [];
    var cell = p.cell || IK.dsCellValue;
    var n = p.rows == null ? 10 : p.rows;
    function num(c) { return IK.dsIsNumber(c.t); }
    return h('div', { className: IK.cx('ik-dpg', p.dimmed && 'ik-dpg-dim', p.className) },
      h(D.Table, { 'aria-label': p.label },
        h(D.TableHeader, null,
          h(D.TableRow, null,
            h(D.TableHead, { className: 'ik-dpg-num' }, '#'),
            cols.map(function (c) {
              /* the type mark leads the header cell, at its start, whatever the column holds — the way every data tool
                 places it (dbForge, BigQuery, Snowsight, Power Query): the marks then read as one column down the head.
                 Only the values of a number column align right (user, 2026-12-16: «розмісти їх в стандартному місці») */
              return h(D.TableHead, { key: c.n },
                h('span', { className: 'ik-dpg-head' },
                  /* the mark first, then the name, on one line — the sm mark the column list beside it uses (user, 2026-12-08: «чому ці позначки такі величезні … чому не поставити їх на початок») */
                  h(IK.DataTypeMark, { type: IK.dsTypeOf(c.t), size: 'sm' }),
                  h('span', { className: 'ik-dpg-name' }, c.n)));
            }))),
        h(D.TableBody, null, p.emptyText
          ? h(D.TableRow, null, h(D.TableCell, { colSpan: cols.length + 1, className: 'ik-dpg-empty' }, p.emptyText))
          : Array.from({ length: n }, function (_, i) {
            return h(D.TableRow, { key: i },
              h(D.TableCell, { className: 'ik-dpg-num' }, i + 1),
              cols.map(function (c) {
                return h(D.TableCell, { key: c.n, className: IK.cx('ik-dpg-cell', num(c) && 'ik-dpg-right') }, cell(c, i));
              }));
          }))));
  };
})();
