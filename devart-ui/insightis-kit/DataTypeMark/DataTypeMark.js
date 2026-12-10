/* DataTypeMark — what kind of value a column holds, as a SQUARE mark: a number, a date, text, true /
   false, JSON. Beside a column's name in the dataset builder and over a column of the data grid.

   Square, always (CLAUDE.md, "Type / icon marks are SQUARE"): the mockup's text chips — 123, DATE,
   ABC, T/F, { } — were as wide as their words, and a column of them stopped reading as one column.
   Here a glyph says the type and the box never grows; the type's name is the mark's accessible name.

   Insightis kit, not DevartUI (user, 2026-12-06: the datasets look is not settled — what only the
   mockup needs stays here).

     h(IK.DataTypeMark, { type: 'number' | 'date' | 'text' | 'boolean' | 'json', size: 'sm' | 'md' })
       sm  20px box (the sm Badge's height), 12px glyph — beside a 14px name (a column row)
       md  24px box, 14px glyph — over a column of the grid
     IK.DS_TYPE_NAMES — 'Number', 'Date', 'Text', 'True / false', 'JSON'                                   */
(function () {
  'use strict';
  var IK = window.InsightisKit, h = IK.h;

  IK.defineIcons({
    'dtm-number': '<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>',
    'dtm-date': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    'dtm-text': '<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    'dtm-boolean': '<rect width="20" height="12" x="2" y="6" rx="6"/><circle cx="16" cy="12" r="2"/>',
    'dtm-json': '<path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1"/><path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1"/>'
  });

  IK.DS_TYPE_NAMES = { number: 'Number', date: 'Date', text: 'Text', boolean: 'True / false', json: 'JSON' };

  IK.DataTypeMark = function DataTypeMark(p) {
    var type = IK.DS_TYPE_NAMES[p.type] ? p.type : 'text';
    var md = p.size === 'md';
    return h('span', {
      role: 'img', 'aria-label': IK.DS_TYPE_NAMES[type],
      'data-type': type,
      className: IK.cx('ik-dtm', md ? 'ik-dtm-md' : 'ik-dtm-sm', p.className)
    }, h(IK.Icon, { name: 'dtm-' + type, size: md ? 14 : 12 }));
  };
})();
