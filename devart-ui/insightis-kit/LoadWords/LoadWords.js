/* LoadWords — what a load is doing, said in words that change: three steps going round for as long as it runs, each
   phrase rising into place and on out as the next rises in (the line is never empty, never two phrases on top of each
   other), a sheen passing over the words (.ik-sheen, core). The ONE status line of the kit — the loads tray's rows
   (IK.DsLoadTray, where a file's percentage would stand) and the Add Metric moment (IK.MxAddGlow) both draw this
   (user, 2026-12-14: «лоадінг з змінними словами»; «зміна … дуже блимає. Вона має бути плавнішою»; 2026-12-15: «слова
   статусу не треба робити двічі»).

     h(IK.LoadWords, { words: ['Connecting to the source…', 'Reading the table…', 'Copying the rows…'],
       align: 'start' | 'end',   // end: a fixed 9.5rem on the right of a line (a tray row's title), so the name beside it
                                 //   does not jump as the phrase changes; start (default): takes the room it is given
       step: 2400 })             // ms a phrase holds — the round is three of them

   IK.LOAD_STEPS — the words per kind of load: file · dataset · metric. aria-hidden: the steps are decoration over a
   status the row already names (its progress bar's label, the tray's header). Reduced motion: the phrases fade, no
   rise, no sheen. */
(function () {
  'use strict';
  var IK = window.InsightisKit, h = IK.h;

  IK.LOAD_STEPS = {
    file: ['Uploading the file…', 'Reading the sheet…', 'Checking the columns…'],
    dataset: ['Connecting to the source…', 'Reading the table…', 'Copying the rows…'],
    metric: ['Waiting for its dataset…', 'Running the query…', 'Counting the value…']
  };

  IK.LoadWords = function LoadWords(p) {
    var words = (p.words || []).slice(0, 3);   /* the round is three steps long (LoadWords.css) */
    var step = p.step || 2400, atEnd = p.align === 'end';
    return h('span', { className: IK.cx('ik-lw', atEnd && 'is-end', p.className), 'aria-hidden': true,
      style: { '--lw-step': step + 'ms' } },
      words.map(function (t, i) { return h('span', { key: i, className: 'ik-sheen', style: { '--i': i } }, t); }));
  };
})();
