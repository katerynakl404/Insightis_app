#!/usr/bin/env node
/* Static check for everything under devart-ui/. Run before every commit:

       node devart-ui/tools/check.mjs            # whole folder
       node devart-ui/tools/check.mjs <file…>    # only these files

   1. CLASSES — every class name written in a className / cx() / class="" string must exist,
      either in the compiled DevartUI stylesheet (ds-bundle/_ds_bundle.css — Tailwind only
      ships what it compiled; an uncompiled utility such as p-[13px] silently does nothing)
      or in a stylesheet under devart-ui/ (an ik-* / pg-* rule).
   2. RAW COLOURS — no hex / rgb() / bare hsl() literals in CSS, inline styles or JS. Colours
      come from tokens. A line that must carry one (a third-party brand mark) ends with the
      comment  ik-allow-raw.
   3. INDEX — insightis-kit.css|.js and review-kit.css|.js match the component folders on disk, and they
      and every page carry the kits' current ?v= stamp (tools/kit-stamp.mjs).
   4. BOUNDARY — nothing under insightis-kit/ (the product) uses the review kit: no RK.* /
      window.ReviewKit in its .js files. Review chrome composes the product, never the reverse.
   Exit code 1 on any finding. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const repo = path.resolve(root, '..');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
const unescape = (s) => s.replace(/\\([0-9a-fA-F]{1,6}) ?/g, (_, hx) => String.fromCodePoint(parseInt(hx, 16)))
                         .replace(/\\(.)/g, '$1');
function classesIn(cssText) {
  const set = new Set();
  const re = /\.((?:\\.|[A-Za-z0-9_-])+)/g; let m;
  while ((m = re.exec(cssText))) set.add(unescape(m[1]));
  return set;
}

const all = walk(root);
const cssFiles = all.filter(f => f.endsWith('.css'));
const known = classesIn(fs.readFileSync(path.join(repo, 'ds-bundle/_ds_bundle.css'), 'utf8'));
for (const f of cssFiles) for (const c of classesIn(fs.readFileSync(f, 'utf8'))) known.add(c);
// classes defined in page <style> blocks
for (const f of all.filter(f => f.endsWith('.html'))) {
  const t = fs.readFileSync(f, 'utf8');
  for (const m of t.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) for (const c of classesIn(m[1])) known.add(c);
}
// state / hook classes that are set for selectors only, never styled on their own
const MARKERS = /^(is-|has-|js-|dark$|group$|peer$|sr-only$)/;

const targets = process.argv.slice(2).length
  ? process.argv.slice(2).map(f => path.resolve(f))
  : all.filter(f => /\.(js|html)$/.test(f) && !/(insightis|review)-kit\.js$/.test(f) && !f.includes(`${path.sep}tools${path.sep}`));

let problems = 0;
const report = (f, line, msg) => { problems++; console.log(`${path.relative(repo, f)}:${line}  ${msg}`); };
const lineOf = (text, idx) => text.slice(0, idx).split('\n').length;

for (const f of targets) {
  const raw = fs.readFileSync(f, 'utf8');
  // comments never count — blank them out, keeping line numbers
  const text = raw.replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' '))
                  .replace(/^\s*\/\/.*$/gm, m => ' '.repeat(m.length));
  // 1. classes
  const strings = [];
  for (const m of text.matchAll(/className\s*:\s*(['"`])((?:\\.|(?!\1).)*)\1/g)) strings.push([m.index, m[2]]);
  for (const m of text.matchAll(/\bclass(?:Name)?="([^"]*)"/g)) strings.push([m.index, m[1]]);
  for (const m of text.matchAll(/\bcx\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g))
    for (const s of m[1].matchAll(/(['"])((?:\\.|(?!\1).)*)\1/g)) strings.push([m.index, s[2]]);
  for (const [idx, s] of strings) {
    if (s.includes('${')) continue;
    for (const c of s.split(/\s+/).filter(Boolean)) {
      if (known.has(c) || MARKERS.test(c)) continue;
      report(f, lineOf(text, idx), `unknown class "${c}" (not compiled in DevartUI, not defined in devart-ui CSS)`);
    }
  }
  // 4. boundary — the product kit never reaches into the review kit
  if (f.startsWith(path.join(root, 'insightis-kit') + path.sep) && f.endsWith('.js'))
    for (const m of text.matchAll(/\bRK\.\w+|\bReviewKit\b/g))
      report(f, lineOf(text, m.index), `"${m[0]}" — insightis-kit/ is the product; review chrome lives in review-kit/ and composes it, never the reverse`);
  // 2. raw colours
  text.split('\n').forEach((ln, i) => {
    if (/ik-allow-raw/.test(ln)) return;
    if (/data:image|xmlns|viewBox|href=|src=/.test(ln) && !/style|color|fill|stroke|background/i.test(ln)) return;
    const raw = ln.match(/(?<![\w&-])#[0-9a-fA-F]{3,8}\b(?![-\w])|\brgba?\(|\bhsla?\((?!\s*var\()/);
    if (raw) report(f, i + 1, `raw colour "${raw[0]}" — use a DS token`);
  });
}
for (const f of cssFiles) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((ln, i) => {
    if (/ik-allow-raw/.test(ln) || /^\s*(\/\*|\*)/.test(ln)) return;
    const raw = ln.match(/(?<![\w&-])#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\((?!\s*var\()/);
    if (raw) report(f, i + 1, `raw colour "${raw[0]}" — use a DS token`);
  });
}

// 5. bridges (warning only) — a ds-bridge/ component the vendored bundle now ships is dead weight:
//    the guard already skips it; delete the bridge (ds-bridge.js header says how).
const flat = s => s.replace(/\s+/g, ' ');
const flatBundle = {};
//    DS_BUNDLE_DIR points the markers at another bundle — the one way to show a marker still fires: copy
//    ds-bundle/ aside, take the marked string out of the copy, and run the check against the copy.
const bundleDir = process.env.DS_BUNDLE_DIR || path.join(repo, 'ds-bundle');
const bundleText = which => (flatBundle[which] ??= flat(fs.readFileSync(path.join(bundleDir, `_ds_bundle.${which}`), 'utf8')));
const bridgeFile = path.join(root, 'ds-bridge', 'ds-bridge.js');
if (fs.existsSync(bridgeFile)) {
  const bundle = fs.readFileSync(path.join(repo, 'ds-bundle/_ds_bundle.js'), 'utf8');
  const names = [...fs.readFileSync(bridgeFile, 'utf8').matchAll(/\bbridge\('(\w+)'/g)].map(m => m[1]);
  const shipped = names.filter(n => new RegExp(`\\b${n}:\\s*\\(\\)\\s*=>`).test(bundle));
  if (names.length) console.log(`ds-bridge: ${names.length - shipped.length} bridged (${names.filter(n => !shipped.includes(n)).join(', ') || '—'})`);
  for (const n of shipped) console.log(`WARNING ds-bridge: the bundle now ships ${n} — remove its bridge`);
  readBridgeMarkers(bridgeFile, 'JS');
}
const bridgeCss = path.join(root, 'ds-bridge', 'ds-bridge.css');
if (fs.existsSync(bridgeCss)) readBridgeMarkers(bridgeCss, 'CSS');

//    A fix that is not a whole component says in its comment when it becomes dead weight. Four forms, each read
//    against the bundle with every run of whitespace flattened to one space — so a marker is written on one line
//    whatever the bundle's own indentation does:
//      ships-when:     <selector>          dead once the selector is in the bundle's CSS
//      ships-when-js:  <text>              dead once the text is anywhere in the bundle's JS
//      ships-when-js:  <text> @ <anchor>   …once the text sits within 300 characters either side of the
//                                           anchor. Anchor on ONE string the change will not touch: the very
//                                           line we wait for often lands between two neighbouring ones.
//      gone-when-js:   <text>              dead once the text is GONE — the shape the fix patches
//    Name a string the bundle really carries. A marker that can never match — prose, or a bare utility class the
//    fixed component does not spell out on its own — never fires, and the bridge rots on unnoticed; that is what
//    the three Skeleton / Tooltip markers did until 2026-12-21. The two self-checking forms say so themselves:
//    gone-when-js warns the day its text leaves, and an anchor warns the day it stops being found.
function readBridgeMarkers(file, label) {
  const js = bundleText('js'), css = bundleText('css');
  const say = (text, why) => console.log(`WARNING ds-bridge: ${why} — ${text.slice(0, 60)}`);
  for (const [, kind, body] of fs.readFileSync(file, 'utf8').matchAll(/\b(ships-when-js|gone-when-js|ships-when): (.+?)\s*\*\//g)) {
    const cut = body.indexOf(' @ ');
    const text = flat(cut < 0 ? body : body.slice(0, cut)), anchor = cut < 0 ? null : flat(body.slice(cut + 3));
    let landed;
    if (kind === 'ships-when') landed = css.includes(text);
    else if (kind === 'gone-when-js') landed = !js.includes(text);
    else if (!anchor) {
      /* the form that rotted: nothing about it says whether the string could ever turn up */
      say(text, `a ships-when-js with no anchor never says when it is wrong — prefer gone-when-js, or scope it @ <anchor>`);
      landed = js.includes(text);
    }
    else {
      const at = js.indexOf(anchor);
      if (at < 0) { say(anchor, `an anchor is gone from the bundle, so its ${label} fix is no longer checked`); continue; }
      landed = js.slice(Math.max(0, at - 300), at + 300 + anchor.length).includes(text);
    }
    if (landed) say(text, `the bundle now ships this — remove its ${label} fix`);
    else console.log(`ds-bridge: 1 ${label} fix bridged (${text.slice(0, 48)}…)`);
  }
}

// 3. index freshness
const indexes = ['insightis-kit', 'review-kit'].flatMap(k => ['css', 'js'].map(x => path.join(root, k, `${k}.${x}`)));
const before = indexes.map(f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '');
/* …and every page carries the kits' current stamp (build-index restamps them) */
const htmls = all.filter(f => f.endsWith('.html'));
const htmlBefore = htmls.map(f => fs.readFileSync(f, 'utf8'));
execFileSync(process.execPath, [path.join(here, 'build-index.mjs')], { stdio: 'ignore' });
htmls.forEach((f, i) => {
  if (fs.readFileSync(f, 'utf8') !== htmlBefore[i]) { problems++; console.log(`${path.relative(repo, f)} carried an old kit stamp — restamped it; commit the result`); }
});
const after = indexes.map(f => fs.readFileSync(f, 'utf8'));
indexes.forEach((f, i) => {
  if (before[i] !== after[i]) { problems++; console.log(`${path.relative(repo, f)} was stale — regenerated it; commit the result`); }
});

// 6. REBUILDING THE LIBRARY (warning only) — the kit and the pages are read against the vendored bundle
//    for work the library already does. Two reads, because the two ways it happens look different:
//    a) a NOTE that waits for the library ("ds-candidate: X", "not in DevartUI: X", "until … X … lands")
//       whose X the bundle now exports. Such a note is true the day it is written and silently false
//       afterwards: nothing re-reads it when ds-bundle/ is re-vendored. (2026-12-29: of 47 such notes in
//       the LinkAI kit, 18 had been answered — one of them by a component the kit was shadowing.)
//    b) SHAPES the library has a part for, found by what they are built from. A hand-made copy never
//       carries the name of the part it copies, so only its materials give it away.
//    A deliberate case ends the line with  ik-allow-ds  (say why in the comment above it).
const bundleJs = fs.readFileSync(path.join(bundleDir, '_ds_bundle.js'), 'utf8');
const exported = n => new RegExp(`\\b${n}:\\s*\\(\\)\\s*=>`).test(bundleJs);
const SHAPES = [
  [/InputGroupInput[\s\S]{0,200}?type:\s*'search'/, 'SearchInput', 'a search field out of InputGroup parts'],
  [/line-clamp-\d[\s\S]{0,400}?(Show|See) more/, 'ClampedText', 'a clamped text with its own Show more'],
  [/ModalFooter[\s\S]{0,400}?'Cancel'[\s\S]{0,400}?variant:\s*'destructive'/, 'ConfirmationDialog', 'a two-button confirm out of Modal parts'],
];
for (const file of all.filter(f => /\.(js|html)$/.test(f) && !/\/ds-bundle\//.test(f) && !/\.stories\.js$/.test(f))) {
  const text = fs.readFileSync(file, 'utf8'), lines = text.split('\n');
  lines.forEach((ln, i) => {
    if (/ik-allow-ds/.test(ln)) return;
    const note = ln.match(/(?:ds-candidate|kit-candidate):\s*([A-Z]\w+)|(?:not in|нема[є]? в|until)[^.\n]{0,40}?\bDevartUI\b[^.\n]{0,40}?\b([A-Z]\w+)/);
    const name = note && (note[1] || note[2]);
    if (name && exported(name)) console.log(`WARNING ${path.relative(repo, file)}:${i + 1}  the bundle ships ${name} now — this note is stale`);
  });
  for (const [re, part, what] of SHAPES) {
    if (!exported(part)) continue;
    const m = text.match(re);
    if (!m) continue;
    const at = text.slice(0, m.index).split('\n').length;
    /* the marker sits on the component the shape belongs to, which is above the materials that match */
    if (lines.slice(Math.max(0, at - 41), at).some(l => /ik-allow-ds/.test(l))) continue;
    console.log(`WARNING ${path.relative(repo, file)}:${at}  ${what} — D.${part} does this`);
  }
}

console.log(problems ? `\n${problems} problem(s)` : 'devart-ui check: clean');
process.exit(problems ? 1 : 0);
