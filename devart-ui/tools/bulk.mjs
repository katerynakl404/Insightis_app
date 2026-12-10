#!/usr/bin/env node
/* Bulk actions vs row actions — every list where rows can be ticked, in the kit and on the pages.

       node devart-ui/tools/bulk.mjs              # starts its own static server, headless Chrome
       node devart-ui/tools/bulk.mjs --verbose    # also prints what each list offers

   Found on its own: every kit component whose source builds a selection bar (ListSelectionBar /
   MetaRowActions) — each of its storybook stories, alone (storybook.html?frame=<Name>/<n>) — and every
   page under pages/ whose own source builds one. In each list: the ⋮ menus (and any visible row button)
   of the first rows are read at rest; then rows are ticked — one of each kind of ⋮ found, at least two
   (a list with a "Select" entry is switched into selection first); then the bar's bulk buttons are read.

   1. ONE AT A TIME — an action that works on a single item is never a bulk action (ONE_AT_A_TIME),
      not even disabled with a tooltip: it is simply not in the bar (user, 2026-11-27).
   2. SAME NAME — a bulk action is one the rows offer, by the same name (the ⋮ or a row button of
      some row of the list).
   3. BULK ⊆ ROW — every ENABLED bulk action is in the row actions of EACH ticked row: the bar never
      offers what one of the picked items cannot do. Disabled with its reason (a pick of the wrong
      kind, as Workspaces' Leave / Delete) is fine. A row with no ⋮ to read is skipped.
   4. SIBLINGS — lists of the same thing (the bar's noun: "20 files", "8 conversations") agree: an
      action a row offers is bulk on all of them or on none (an action a list doesn't offer at all is
      a permission, not a mismatch).
   Exit code 1 on any finding. ALLOW silences a finding that was decided on purpose — say who and when. */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, open, evaluate } from './cdp.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const repo = path.resolve(root, '..');
const VERBOSE = process.argv.includes('--verbose');

/* actions that by nature take one item */
const ONE_AT_A_TIME = {
  'Add to Chat': 'a chat takes one file (the Composer: "Only one file allowed")',
  'View': 'one preview at a time',
  'Open': 'one item opens at a time',
  'Rename': 'one name at a time',
  'Edit': 'one form at a time'
};
/* findings decided on purpose: "<rule> · <where> · <action>" → who decided, when */
const ALLOW = {};

/* ── what to open ─────────────────────────────────────────────────────────────────────────── */
const BAR = /\b(ListSelectionBar|MetaRowActions)\b/;
/* a mention in a comment is not a bar */
const code = (f) => fs.readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/<!--[\s\S]*?-->/g, '');
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
const kitDir = path.join(root, 'insightis-kit');
const components = fs.readdirSync(kitDir, { withFileTypes: true }).filter(e => e.isDirectory())
  .map(e => e.name).filter(n => {
    const f = path.join(kitDir, n, n + '.js');
    return fs.existsSync(f) && BAR.test(code(f));
  });
const pages = walk(path.join(root, 'pages')).filter(f => f.endsWith('.html') && BAR.test(code(f)))
  .map(f => path.relative(path.join(root, 'pages'), f).split(path.sep).join('/'));

/* ── a static server of the repo ──────────────────────────────────────────────────────────── */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
const server = http.createServer((req, res) => {
  const p = path.join(repo, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(repo) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(p).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}/devart-ui/`;

/* ── the probe, run inside the page ───────────────────────────────────────────────────────── */
async function probe() {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const label = (el) => (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim();
  const leafText = (re) => [...document.querySelectorAll('body *')].find(e => !e.children.length && re.test(e.textContent.trim()));
  const isRowBox = (b) => /^Select /.test(b.getAttribute('aria-label') || '') && !/^Select all/i.test(b.getAttribute('aria-label'));
  const usable = (b) => !b.disabled && b.getAttribute('aria-disabled') !== 'true' && !b.hasAttribute('data-disabled');
  const rowOf = (el) => el.closest('tr, [role=row], [role=listitem], li');
  const UI = new Set(['select', 'select all', 'deselect all', 'exit selection', 'clear selection']);
  const isUI = (l) => UI.has(l.toLowerCase());

  /* the noun of the list, from the bar at rest: "20 files" → file */
  const rest = leafText(/^\d+ (?!selected$)[a-z]+$/i);
  const noun = rest ? rest.textContent.trim().split(' ')[1].replace(/s$/, '') : null;

  /* every menu in the row (the ⋮, and a "+1" chip is a menu too) + its buttons; nothing to read → null */
  async function rowActions(row) {
    const acts = new Set();
    for (const b of row.querySelectorAll('button, [role=button]')) {
      if (b.getAttribute('role') === 'checkbox' || b.getAttribute('aria-haspopup') === 'menu') continue;
      const l = label(b); if (l) acts.add(l);
    }
    for (const trig of row.querySelectorAll('[aria-haspopup=menu]')) {
      trig.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, button: 0, pointerType: 'mouse' }));
      await wait(150);
      const menu = document.querySelector('[role=menu]');
      if (menu) for (const it of menu.querySelectorAll('[role=menuitem]')) acts.add(label(it));
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await wait(150);
    }
    return acts.size ? acts : null;
  }

  /* a list that asks to be put into selection first (Chats' "Select"): read the ⋮ at rest, as
     selection mode may hide them, and match them back by the row's text */
  let boxes = [...document.querySelectorAll('[role=checkbox]')].filter(isRowBox);
  let before = null;
  if (!boxes.length) {
    const s = [...document.querySelectorAll('button')].find(b => label(b) === 'Select');
    if (!s) return null;
    before = [];
    for (const r of [...new Set([...document.querySelectorAll('[aria-haspopup=menu]')].map(rowOf).filter(Boolean))].slice(0, 12))
      before.push({ text: r.textContent, acts: await rowActions(r) });
    s.click(); await wait(200);
    boxes = [...document.querySelectorAll('[role=checkbox]')].filter(isRowBox);
  }
  boxes = boxes.filter(usable).slice(0, 12);
  if (boxes.length < 2) return null;

  const rows = [];
  for (const b of boxes) {
    const name = (b.getAttribute('aria-label') || '').replace(/^Select /, '');
    const known = before && before.find(x => x.text.indexOf(name) >= 0);
    rows.push({ box: b, name, acts: known ? known.acts : await rowActions(rowOf(b) || b.parentElement) });
  }
  /* tick one row of each kind of ⋮, and at least two */
  const kinds = new Map();
  for (const r of rows) { const k = r.acts ? [...r.acts].filter(a => !isUI(a)).sort().join('|') : '?'; if (!kinds.has(k)) kinds.set(k, r); }
  const pick = [...kinds.values()];
  for (const r of rows) { if (pick.length >= 2) break; if (pick.indexOf(r) < 0) pick.push(r); }
  for (const r of pick) if (r.box.getAttribute('aria-checked') !== 'true') { r.box.click(); await wait(150); }

  const sel = leafText(/^\d+ selected$/);
  /* no "N selected": the list has no bar of its own here (the page around it keeps the selection) */
  if (!sel) return null;
  let bar = sel;
  while (bar.parentElement && ![...bar.parentElement.querySelectorAll('[role=checkbox]')].some(isRowBox)) bar = bar.parentElement;
  const btns = [...bar.querySelectorAll('button, [role=button]')].filter(b => b.getAttribute('role') !== 'checkbox' && label(b) && !isUI(label(b)));
  const bulk = [...new Set(btns.map(label))];
  /* disabled with its reason (a pick of the wrong kind) is honest — only an enabled one must work for each ticked row */
  const bulkOn = [...new Set(btns.filter(b => !b.disabled && b.getAttribute('aria-disabled') !== 'true').map(label))];
  const out = (r) => ({ name: r.name, acts: r.acts && [...r.acts] });
  return { noun, selected: sel.textContent.trim(), bulk, bulkOn, rows: pick.map(out), others: rows.filter(r => pick.indexOf(r) < 0).map(out) };
}

/* ── run ──────────────────────────────────────────────────────────────────────────────────── */
const cdp = await launch();
const VP = { width: 1440, height: 900 };
const lists = [];
try {
  await open(cdp, BASE + 'insightis-kit/storybook.html', 'light', VP);
  const targets = [];
  for (const name of components) {
    const titles = await evaluate(cdp, `window.InsightisKit.stories.filter(s => s.component === ${JSON.stringify(name)}).map(s => s.title)`);
    titles.forEach((t, i) => targets.push({ where: `${name} · ${t}`, url: `insightis-kit/storybook.html?frame=${name}/${i}` }));
  }
  for (const p of pages) targets.push({ where: p, url: 'pages/' + p });

  for (const t of targets) {
    await open(cdp, BASE + t.url, 'light', VP);
    let r;
    try { r = await evaluate(cdp, `(${probe.toString()})()`); } catch (e) { r = { error: e.message.split('\n')[0] }; }
    if (r) lists.push(Object.assign({ where: t.where }, r));
  }
} finally { cdp.close(); server.close(); }

/* ── rules ────────────────────────────────────────────────────────────────────────────────── */
let problems = 0;
const report = (rule, where, action, msg) => {
  if (ALLOW[`${rule} · ${where} · ${action}`]) return;
  problems++; console.log(`✗ ${rule}  ${where}\n    ${msg}`);
};
for (const l of lists) {
  if (VERBOSE) console.log(`· ${l.where}  [${l.noun || '?'}] ${l.selected || ''}  bulk: ${(l.bulk || []).join(' · ') || '—'}` +
    (l.rows || []).map(r => `\n    ${r.name}: ${r.acts ? r.acts.join(' · ') : '(no ⋮ to read)'}`).join(''));
  if (l.error) { report('PROBE', l.where, '', l.error); continue; }
  const read = l.rows.concat(l.others).filter(r => r.acts);
  for (const a of l.bulk) {
    if (ONE_AT_A_TIME[a]) report('ONE AT A TIME', l.where, a, `"${a}" is a bulk action — ${ONE_AT_A_TIME[a]}`);
    if (read.length && !read.some(r => r.acts.indexOf(a) >= 0)) {
      report('SAME NAME', l.where, a, `"${a}" is a bulk action no row of this list offers by that name — rows offer: ${[...new Set(read.flatMap(r => r.acts))].join(' · ')}`);
      continue;
    }
    if (l.bulkOn.indexOf(a) < 0) continue;
    for (const r of l.rows) if (r.acts && r.acts.indexOf(a) < 0)
      report('BULK ⊆ ROW', l.where, a, `"${a}" is an enabled bulk action, but "${r.name}" (ticked) cannot do it — its row: ${r.acts.join(' · ')}`);
  }
}
/* siblings: per noun, per action a row offers — bulk here, row-only there */
const byNoun = {};
for (const l of lists) if (!l.error && l.noun) (byNoun[l.noun] = byNoun[l.noun] || []).push(l);
for (const [noun, ls] of Object.entries(byNoun)) {
  const rowsOf = (l) => l.rows.concat(l.others).filter(r => r.acts);
  const offered = new Set();
  for (const l of ls) for (const r of rowsOf(l)) r.acts.forEach(a => offered.add(a));
  for (const a of offered) {
    const bulkOn = ls.filter(l => l.bulk.indexOf(a) >= 0);
    const rowOnly = ls.filter(l => l.bulk.indexOf(a) < 0 && rowsOf(l).some(r => r.acts.indexOf(a) >= 0));
    if (bulkOn.length && rowOnly.length)
      report('SIBLINGS', `${noun} lists`, a, `"${a}" is a bulk action on: ${bulkOn.map(l => l.where).join(' | ')}\n    but row-only on: ${rowOnly.map(l => l.where).join(' | ')}`);
  }
}
console.log(`\n${lists.length} list(s) checked (kit: ${components.join(', ')}; pages: ${pages.join(', ')}) — ${problems ? problems + ' problem(s)' : 'clean'}`);
process.exit(problems ? 1 : 0);
