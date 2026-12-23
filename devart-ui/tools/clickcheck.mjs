#!/usr/bin/env node
/* Every button and every link in the prototypes does something. Run before pushing:

       node devart-ui/tools/clickcheck.mjs                            # every page
       node devart-ui/tools/clickcheck.mjs --only approved/           # paths containing this text
       node devart-ui/tools/clickcheck.mjs --only connections-landing --verbose
       options: --base http://localhost:8765   (its own static server if nothing answers there)
                --only <path fragment[,fragment…]>  --skip <the same, left out>
                --max 160 (targets per level)  --depth 3  --open 28  --settle 450 (ms)
                --jobs 4 (pages checked side by side)  --theme light|dark  --width 1440
                --query "version=approved&ws=0" (open every page in that review state)
                --call-timeout 20  --page-timeout 900 (seconds, both)
                --external  --verbose  --json <file>

   WHAT IS CLICKED. On each page, every visible, enabled `button`, `a[href]` and
   `[role=button|menuitem|tab|switch|checkbox]` OUTSIDE the review chrome (the ReviewBar and the
   auth flow's top nav mark themselves: [data-ik-review], .ik-rb, .ik-auth-nav) — they are not
   product. A click that reveals targets that were not there (a dialog, a ⋮ menu, a details panel,
   a tab's own content) is then entered and its new targets are clicked too, up to --depth. Rows
   that open the same thing are entered once: an opener whose set of new labels was already
   entered on this page is not entered again, so twenty dataset rows cost one panel, not twenty.

   HOW A CLICK IS MADE AND UNDONE. Clicks are real CDP pointer events on the element's centre (the
   element is scrolled into view first; a centre covered by something else is reported, not
   clicked), so Radix handlers, :active and pointer-capture behave as for a person.
   Before every click the page is brought back to a known state: Escape twice, the pointer parked
   in a corner, then the page's SIGNATURE — location + the ordered labels of all targets + the
   number of open overlays + a hash of every visible text (so a step, a pick or a filled field
   counts too) — is compared with the signature taken right after load. Same signature,
   the page is reused; different, the page is RELOADED and the clicks that opened the current level
   are replayed. So every click starts from the same state and the order of clicks cannot matter,
   while a click that changes nothing costs no reload.

   WHAT COUNTS AS "SOMETHING HAPPENED". Recorded across the click: location (href/search/hash,
   a bare "#" appended by an <a href="#"> does not count), the set of visible texts, the number of
   open overlays ([role=dialog|alertdialog|menu|listbox|tooltip], Radix poppers, toasts), the
   element's own aria-expanded / aria-selected / aria-checked / aria-pressed / data-state and the
   state of any switch or checkbox drawn inside it, the set
   of targets, scroll position, form submits, and calls to window.open / print / alert / confirm /
   history.pushState / clipboard.writeText, a hidden file input or an <a download> clicked from
   code (all hooked, so a copy, an upload or a download button is not read as dead). DOM
   mutations are counted but never decide: a React re-render that shows nothing is still nothing.

   LINKS are not followed. A link to another page is resolved and fetched: a target that 404s is a
   dead link. "#name" must find that element on the page. href="#" and javascript: links are
   buttons in disguise and are clicked. External links are only listed (--external fetches them).

   VERDICTS   ok · dead (nothing happened) · error (console error / unhandled rejection during the
   click) · 404 (link target missing). Listed but not failures: closes-only (a ⋮ item or dialog
   button whose whole effect was that the menu it sits in closed — right for a Close, suspect for
   a Log out), picker-only (all it did was open the system file picker — a prototype shows what was
   picked instead), disabled (never enabled in this state), inert (pointer-events: none — a control
   kept in its fill on purpose), covered / unreachable (could not be clicked).
   Exit code 1 on any dead, error or 404, so the tool can gate a push — and on any page no worker
   reached, which the report names under NOT CHECKED: a sweep that skipped pages is not a pass.

   LIMITS. Each page is checked in the state its URL opens in — no review switch is flipped, and
   the review kit's remembered choices are cleared at every load, so a page is always its own
   default (--query opens them all in another state, e.g. --query "version=approved"). A button
   that only exists in another data state is not seen. cdp.mjs's open() also pins the plan to paid,
   so what a padlock covers on Free is not reached. A click is given 450 ms to show its effect.
   Nothing is ever typed: a form is only clicked. A Save that needs a changed value therefore has
   nothing to save and comes out closes-only — check such a dialog by hand before calling it dead.
   A list that loads behind a skeleton is missed when the skeleton outlasts the settle: the
   composer's Attach file and Datasets menus hold theirs for 650 ms, so give them --settle 900 or
   their rows are never clicked at all (the run still says 0 dead, having tested nothing).
   Progress goes to stderr, the report to stdout. */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, open, evaluate } from './cdp.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const repo = path.resolve(root, '..');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
/* --only takes one path fragment, or several separated by commas: a page matches if it holds any.
   --skip reads the same way and drops what it matches, so a long sweep can leave the slow pages out */
const ONLY = opt('--only', '').split(',').map(s => s.trim()).filter(Boolean);
const SKIP = opt('--skip', '').split(',').map(s => s.trim()).filter(Boolean);
const MAX = +opt('--max', 160);
const DEPTH = +opt('--depth', 3);
const OPENS = +opt('--open', 28);
const THEME = opt('--theme', 'light');
const VP = { width: +opt('--width', 1440), height: +opt('--height', 900) };
const QUERY = opt('--query', '').replace(/^\?/, '');   // review state to open every page in
const EXTERNAL = args.includes('--external');
const VERBOSE = args.includes('--verbose');
const JSON_OUT = opt('--json', '');
const SETTLE_MS = +opt('--settle', 450);

/* ── pages ────────────────────────────────────────────────────────────────────────────────── */
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
/* Review sheets: pages whose whole job is to show variants side by side, pinned open, their buttons
   deliberately inert (each says so in its own header comment). A button that does nothing there is
   the point, so it is listed for a look and never fails the run. */
const DEMO = new Set(['concept/tokens-popover-review.html', 'concept/shared-problem-popover.html']);

const pages = walk(path.join(root, 'pages')).filter(f => f.endsWith('.html'))
  .map(f => path.relative(path.join(root, 'pages'), f).split(path.sep).join('/'))
  .filter(rel => (!ONLY.length || ONLY.some(o => rel.includes(o))) && !SKIP.some(s => rel.includes(s))).sort();
if (!pages.length) { console.log('clickcheck: no page matches --only ' + ONLY.join(', ')); process.exit(0); }

/* ── the server: the one already running, else our own ────────────────────────────────────── */
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf' };
let BASE = opt('--base', 'http://localhost:8765').replace(/\/$/, '');
let server = null;
const alive = await fetch(`${BASE}/devart-ui/pages/${pages[0]}`).then(r => r.ok).catch(() => false);
if (!alive) {
  server = http.createServer((req, res) => {
    const p = path.join(repo, decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (!p.startsWith(repo) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  BASE = `http://127.0.0.1:${server.address().port}`;
  console.log(`clickcheck: nothing on ${opt('--base', 'http://localhost:8765')} — serving the repo on ${BASE}`);
}

/* ── the probe, installed in every page ───────────────────────────────────────────────────── */
const LIB = String.raw`(() => {
  if (window.__cc) return 'ready';
  const norm = (s) => (s || '').replace(/\s+/g, ' ').trim();
  /* review chrome is not product: the ReviewBar and the auth flow's top nav mark themselves */
  const REVIEW = '[data-ik-review], .ik-rb, .ik-auth-nav';
  const chrome = (el) => !!(el.closest && el.closest(REVIEW));
  /* checkVisibility walks the ancestors itself, in C++ — a getComputedStyle climb per element
     costs seconds on a page with a few thousand nodes, and this runs twice per click */
  const shown = (el) => {
    const b = el.getBoundingClientRect();
    if (b.width < 2 || b.height < 2) return false;
    if (b.left + scrollX >= document.documentElement.clientWidth || b.right + scrollX <= 0) return false;
    return el.checkVisibility ? el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) : true;
  };
  const off = (el) => el.disabled === true || el.getAttribute('aria-disabled') === 'true' || el.hasAttribute('data-disabled');
  const label = (el) => (norm(el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || el.getAttribute('placeholder') || el.value)
    || '<' + el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : '') + '>').slice(0, 72);
  const SEL = 'button, a[href], [role=button], [role=menuitem], [role=menuitemcheckbox], [role=menuitemradio], [role=tab], [role=switch], [role=checkbox], [role=option]';
  const raw = () => [...document.querySelectorAll(SEL)].filter(e => !chrome(e) && shown(e));

  /* a target's identity, stable across a reload: its label + which one of that label it is */
  const keyed = () => { const seen = {}; return raw().map(e => { const l = label(e); const n = seen[l] = (seen[l] || 0) + 1; return { el: e, key: l + '#' + n, label: l, nth: n }; }); };
  const find = (key) => { const k = keyed().find(t => t.key === key); return k ? k.el : null; };

  const OVL = '[role=dialog], [role=alertdialog], [role=menu], [role=listbox], [role=tooltip], [data-radix-popper-content-wrapper], [role=status], [role=alert], [data-ik-toast]';
  const overlays = () => [...document.querySelectorAll(OVL)].filter(shown).length;
  const loc = () => (location.pathname + location.search + location.hash).replace(/#$/, '');
  /* innerText already drops what is not rendered, and it is one pass instead of a walk.
     A line is counted, not just noted: a suggestion chip that copies its own label into the
     composer adds a SECOND "Show key trends" to the page, and a set of strings would call that
     no change at all. */
  const texts = () => {
    const skip = new Set();
    document.querySelectorAll(REVIEW).forEach(e => (e.innerText || '').split('\n').forEach(l => { const t = norm(l); if (t) skip.add(t); }));
    const seen = Object.create(null), out = new Set();
    const add = (t) => { if (!t) return; const n = seen[t] = (seen[t] || 0) + 1; out.add(n > 1 ? t + ' ×' + n : t); };
    (document.body.innerText || '').split('\n').forEach(l => { const t = norm(l); if (!skip.has(t)) add(t); });
    document.querySelectorAll('input, textarea, select').forEach(el => {
      if (chrome(el) || !shown(el)) return;
      const t = norm(el.tagName === 'SELECT' ? (el.selectedOptions[0] || {}).textContent : (el.value || el.placeholder));
      if (t) add('«' + t + '»');
    });
    return out;
  };
  const ARIA = ['aria-expanded', 'aria-selected', 'aria-checked', 'aria-pressed', 'aria-current', 'data-state'];
  /* the element's own state, and then the state of any switch, checkbox or radio it holds: a menu
     row whose whole effect is that the switch drawn inside it flipped did something, and is not dead */
  const INNER = '[role=switch], [role=checkbox], [role=radio], input[type=checkbox], input[type=radio]';
  const ARIA_LABELS = ARIA.concat(['the switch inside']);
  const aria = (el) => {
    if (!el) return null;
    const out = ARIA.map(a => el.getAttribute(a) == null ? '—' : el.getAttribute(a));
    out.push([...el.querySelectorAll(INNER)].map(e => e.getAttribute('aria-checked')
      || e.getAttribute('data-state') || (e.checked == null ? '—' : String(e.checked))).join('/') || '—');
    return out;
  };
  const ariaDiff = (was, now) => !was || !now ? null
    : ARIA_LABELS.map((a, i) => was[i] === now[i] ? null : a + ' ' + was[i] + ' → ' + now[i]).filter(Boolean).join(', ') || null;
  /* the one already picked: pressing it again has nothing to change, and that is not a dead button */
  const current = (el) => !!el && (el.getAttribute('aria-current') != null || el.getAttribute('aria-selected') === 'true'
    || /^(active|on|checked|open)$/.test(el.getAttribute('data-state') || '') || /(^|\s)(is-active|is-selected|is-current)(\s|$)/.test(typeof el.className === 'string' ? el.className : ''));

  /* side effects that leave nothing on the page — hooked so a copy / print / popup is not "dead" */
  const calls = [];
  const hook = (o, k, name) => { if (!o || typeof o[k] !== 'function') return; const f = o[k].bind(o); o[k] = function (...a) { calls.push(name); try { return f(...a); } catch (e) { return null; } }; };
  hook(window, 'open', 'window.open'); hook(window, 'print', 'window.print');
  hook(window, 'alert', 'alert'); hook(window, 'confirm', 'confirm'); hook(window, 'prompt', 'prompt');
  hook(history, 'pushState', 'history.pushState'); hook(history, 'replaceState', 'history.replaceState');
  if (navigator.clipboard) hook(navigator.clipboard, 'writeText', 'clipboard.writeText');
  /* a hidden file input, or an <a download> made on the spot, clicked from code: headless Chrome
     opens no picker and saves no file, so without this the button that does it reads as dead */
  const protoHook = (C, name, want) => {
    if (!C || !C.prototype || typeof C.prototype.click !== 'function') return;
    const f = C.prototype.click;
    C.prototype.click = function () { try { if (want(this)) calls.push(name); } catch (e) {} return f.apply(this, arguments); };
  };
  protoHook(window.HTMLInputElement, 'file picker', (el) => el.type === 'file');
  protoHook(window.HTMLAnchorElement, 'download link', (el) => el.hasAttribute('download'));
  addEventListener('submit', () => calls.push('form submit'), true);
  const errs = [];
  addEventListener('error', (e) => errs.push('error: ' + (e.message || e.type)));
  addEventListener('unhandledrejection', (e) => errs.push('unhandled rejection: ' + ((e.reason && (e.reason.message || e.reason)) || '?')));

  let watch = null, mut = 0, before = null;
  /* The page's state in one string. The visible text is in it, not only the location, the open
     overlays and the targets: a step of a flow, a picked card or a filled field changes none of
     those, and a click read against a page that had quietly moved on is how a working button comes
     out "dead". Any difference at all sends restore() to a reload. */
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const sig = () => loc() + ' ¦ ' + overlays() + ' ¦ ' + hash([...texts()].join('\u0001')) + ' ¦ ' + keyed().map(t => t.key).join('·');

  const list = (exclude) => {
    const skip = new Set(exclude || []);
    return keyed().filter(t => !skip.has(t.key)).map(t => {
      const e = t.el, href = e.tagName === 'A' ? e.getAttribute('href') : null;
      let abs = null; try { abs = href == null ? null : new URL(href, location.href).href; } catch (x) {}
      return { key: t.key, label: t.label, tag: e.tagName.toLowerCase(), role: e.getAttribute('role') || '',
        href, abs, target: e.getAttribute('target') || '', off: off(e),
        /* pointer-events: none is a control kept in its fill on purpose — the Composer's idle Send
           is drawn whole but takes no click. Not a dead button: a decision. */
        inert: getComputedStyle(e).pointerEvents === 'none' };
    });
  };

  /* arm → (the caller clicks) → read */
  const arm = (key) => {
    const el = find(key);
    if (!el) return null;
    el.scrollIntoView({ block: 'center', inline: 'center' });
    const b = el.getBoundingClientRect();
    const pt = { x: Math.round(b.x + b.width / 2), y: Math.round(b.y + b.height / 2) };
    const hit = document.elementFromPoint(pt.x, pt.y);
    const covered = !hit || !(el === hit || el.contains(hit) || hit.contains(el));
    before = { loc: loc(), texts: texts(), ovl: overlays(), aria: aria(el), keys: new Set(keyed().map(t => t.key)),
      scroll: Math.round(scrollY), current: current(el), inOvl: !!el.closest(OVL) };
    calls.length = 0; errs.length = 0; mut = 0;
    watch = new MutationObserver(recs => {
      for (const r of recs) {
        const t = r.target.nodeType === 1 ? r.target : r.target.parentElement;
        if (!t || chrome(t) || /^(SCRIPT|STYLE|HEAD|TITLE)$/.test(t.tagName)) continue;
        mut++;
      }
    });
    watch.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
    return { x: pt.x, y: pt.y, covered, inView: b.top >= -1 && b.bottom <= innerHeight + 1 };
  };
  const read = (key) => {
    if (watch) { watch.disconnect(); watch = null; }
    const el = find(key), now = texts();
    const ariaNow = aria(el);
    const gone = [...before.texts].filter(t => !now.has(t)), came = [...now].filter(t => !before.texts.has(t));
    const keysNow = new Set(keyed().map(t => t.key));
    const addedKeys = [...keysNow].filter(k => !before.keys.has(k));
    const lostKeys = [...before.keys].filter(k => !keysNow.has(k));
    return {
      nav: loc() !== before.loc ? before.loc + ' → ' + loc() : null,
      came: came.slice(0, 6), gone: gone.slice(0, 6), nCame: came.length, nGone: gone.length,
      ovl: overlays() - before.ovl, aria: ariaDiff(before.aria, ariaNow),
      addedKeys, lostKeys: lostKeys.length, scroll: Math.round(scrollY) - before.scroll,
      calls: [...new Set(calls)], errs: errs.slice(0, 4), mut, wasCurrent: before.current, inOvl: before.inOvl
    };
  };
  /* back to a known state: close what is open, park the pointer's own hover state */
  const settle = () => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); window.scrollTo(0, 0); };
  const anchor = (h) => { const id = h.slice(1); return !!(document.getElementById(id) || document.querySelector('[name=' + JSON.stringify(id) + ']')); };

  window.__cc = { list, arm, read, sig, settle, anchor, find: (k) => !!find(k) };
  return 'ready';
})()`;

/* ── driving the browser ──────────────────────────────────────────────────────────────────── */
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
/* A page that wedges (a crashed render process, a socket that stops answering) must not take the
   whole run with it: every CDP round trip and every page carries a deadline, and a worker whose
   browser stopped answering starts a fresh one and goes on with the next page. */
const CALL_MS = +opt('--call-timeout', 20) * 1000;
const PAGE_MS = +opt('--page-timeout', 900) * 1000;
function timed(p, ms, what) {
  let t;
  return Promise.race([p.finally(() => clearTimeout(t)),
    new Promise((_, rej) => { t = setTimeout(() => rej(new Error('timed out after ' + Math.round(ms / 1000) + 's: ' + what)), ms); })]);
}
const ev = (cdp, expr) => timed(evaluate(cdp, expr), CALL_MS, 'evaluate');
const send = (cdp, method, params) => timed(cdp.send(method, params), CALL_MS, method);
async function mouse(cdp, x, y, type = 'mouseMoved') {
  await send(cdp, 'Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: type === 'mouseMoved' ? 0 : 1 });
}
async function key(cdp, k) {
  const code = { Escape: 27, Tab: 9, Enter: 13 }[k];
  const base = { key: k, code: k, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code };
  await send(cdp, 'Input.dispatchKeyEvent', { type: 'rawKeyDown', ...base });
  await send(cdp, 'Input.dispatchKeyEvent', { type: 'keyUp', ...base });
}
/* evaluate that survives a navigation the click caused */
async function probe(cdp, expr) { try { return await ev(cdp, expr); } catch (e) { return undefined; } }

async function load(cdp, url) {
  await timed(open(cdp, url, THEME, VP), CALL_MS * 3, 'load ' + url);
  await ev(cdp, LIB);
  await mouse(cdp, VP.width - 3, VP.height - 3);
}
/* The review kit keeps its choices in sessionStorage (rk-version, rk-datasets …) and the tab is
   reused page after page, so a build chosen on one page would decide the next one's content. Every
   document starts with those keys cleared: each page is checked in the state its own URL gives it. */
const FRESH = `try { Object.keys(sessionStorage).filter(k => k.indexOf('rk-') === 0).forEach(k => sessionStorage.removeItem(k)); } catch (e) {}`;

/* link targets are fetched once each, never followed */
const linkStatus = new Map();
async function statusOf(url) {
  if (linkStatus.has(url)) return linkStatus.get(url);
  let s;
  try { s = (await fetch(url, { redirect: 'follow' })).status; } catch (e) { s = 0; }
  linkStatus.set(url, s);
  return s;
}

/* ── one page ─────────────────────────────────────────────────────────────────────────────── */
async function checkPage(cdp, rel, say) {
  const url = `${BASE}/devart-ui/pages/${rel}` + (QUERY ? (rel.includes('?') ? '&' : '?') + QUERY : '');
  const rows = [];
  await load(cdp, url);
  /* if the document changed under us, put the probe back rather than losing the page */
  let baseSig;
  try { baseSig = await ev(cdp, '__cc.sig()'); }
  catch (e) { await ev(cdp, LIB); baseSig = await ev(cdp, '__cc.sig()'); }
  let sigFor = [baseSig];              // the signature expected at each depth of the open path
  let openPath = [];                   // the clicks that opened the level we are on
  const entered = new Set();           // fingerprints of overlays already entered on this page
  let opens = 0;

  /* put the page back on `want` (a prefix of openPath), reloading and replaying when it drifted */
  async function restore(want) {
    await key(cdp, 'Escape'); await sleep(110);
    await key(cdp, 'Escape');
    await mouse(cdp, VP.width - 3, VP.height - 3);
    await probe(cdp, '__cc.settle()');
    await sleep(140);
    const now = await probe(cdp, '__cc.sig()');
    if (now !== undefined && now === sigFor[want.length]) { openPath = want.slice(); return true; }
    await load(cdp, url);
    openPath = [];
    for (const step of want) {
      const at = await ev(cdp, `__cc.arm(${JSON.stringify(step)})`);
      if (!at) return false;
      await mouse(cdp, at.x, at.y);
      await mouse(cdp, at.x, at.y, 'mousePressed');
      await mouse(cdp, at.x, at.y, 'mouseReleased');
      await sleep(SETTLE_MS);
      await probe(cdp, `__cc.read(${JSON.stringify(step)})`);
      openPath.push(step);
    }
    const sig = await probe(cdp, '__cc.sig()');
    sigFor[want.length] = sig;
    return true;
  }

  /* click one target and say what happened */
  async function click(t, depth) {
    const where = openPath.map(s => s.split('#')[0]).join(' → ');
    const row = { rel, depth, via: where, key: t.key, label: t.label, tag: t.tag + (t.role ? '[' + t.role + ']' : ''), href: t.href };

    if (t.off) { row.verdict = 'disabled'; row.why = 'disabled in this state'; return row; }
    if (t.inert) { row.verdict = 'inert'; row.why = 'pointer-events: none — drawn whole, takes no click on purpose'; return row; }

    /* a link is resolved, not followed */
    if (t.tag === 'a' && t.href != null) {
      const h = t.href.trim();
      const isButton = h === '' || h === '#' || /^javascript:(void\(0\);?)?$/i.test(h);
      /* an <a href="#" target="_blank"> cannot be a button in disguise: it opens a blank tab */
      if (isButton && t.target === '_blank') {
        row.verdict = 'dead';
        row.why = `href="${h}" with target=_blank — the new tab opens on this same page, nowhere`;
        return row;
      }
      if (!isButton) {
        if (/^(mailto|tel|sms):/i.test(h)) { row.verdict = 'ok'; row.why = h.split(':')[0] + ' link'; return row; }
        if (h.startsWith('#')) {
          const found = await probe(cdp, `__cc.anchor(${JSON.stringify(h)})`);
          row.verdict = found ? 'ok' : 'dead';
          row.why = found ? 'anchor ' + h : 'no ' + h + ' on the page';
          return row;
        }
        const abs = t.abs || '';
        const same = abs.startsWith(BASE + '/');
        if (!same && !EXTERNAL) { row.verdict = 'external'; row.why = abs; return row; }
        const st = await statusOf(abs);
        row.verdict = st >= 200 && st < 400 ? 'ok' : st === 0 ? 'external' : '404';
        row.why = (same ? abs.slice(BASE.length) : abs) + ' — ' + (st || 'unreachable');
        if (t.target === '_blank') row.why += ' (new tab)';
        return row;
      }
    }

    cdp.errors.length = 0;
    const at = await ev(cdp, `__cc.arm(${JSON.stringify(t.key)})`);
    if (!at) { row.verdict = 'unreachable'; row.why = 'gone before it could be clicked'; return row; }
    if (at.covered) { row.verdict = 'covered'; row.why = 'its centre is under another element'; return row; }
    await mouse(cdp, at.x, at.y);
    await sleep(60);
    await mouse(cdp, at.x, at.y, 'mousePressed');
    await mouse(cdp, at.x, at.y, 'mouseReleased');
    await sleep(SETTLE_MS);

    let r = await probe(cdp, `__cc.read(${JSON.stringify(t.key)})`);
    if (r === undefined) {                                   // the click navigated: a new document
      const to = await probe(cdp, 'location.pathname + location.search + location.hash');
      row.verdict = 'ok'; row.why = 'navigated to ' + (to || '?');
      row.navigated = true;
      return row;
    }
    const pageErrs = cdp.errors.filter(e => !/favicon|ERR_ABORTED/i.test(e)).slice(0, 3);
    const errs = r.errs.concat(pageErrs);
    const did = [];
    if (r.nav) did.push('location ' + r.nav);
    if (r.ovl > 0) did.push('+' + r.ovl + ' overlay');
    else if (r.ovl < 0) did.push(r.ovl + ' overlay');
    if (r.nCame || r.nGone) did.push(`${r.nCame} text in / ${r.nGone} out` + (r.came.length ? ' — ' + r.came.slice(0, 3).map(s => '“' + s.slice(0, 40) + '”').join(', ') : ''));
    if (r.aria) did.push(r.aria);
    if (r.addedKeys.length || r.lostKeys) did.push(`${r.addedKeys.length} targets in / ${r.lostKeys} out`);
    if (Math.abs(r.scroll) > 4) did.push('scrolled ' + r.scroll + 'px');
    if (r.calls.length) did.push(r.calls.join(', '));

    /* a ⋮ item or a dialog button whose whole effect is that the thing it sits in went away did
       nothing of its own — unless closing IS its job (Close, Cancel, Keep …) */
    const closer = /^(close|cancel|dismiss|done|back|keep|ok|got it|not now|no thanks|×|x)\b/i.test(t.label);
    const closesOnly = r.inOvl && !closer && r.ovl < 0 && !r.nav && !r.nCame && !r.aria && !r.calls.length;

    /* all it did was ask the operating system for a file. A prototype shows the result instead —
       the attached chip, the downloaded row — so this is listed, not counted as working. */
    const pickerOnly = r.calls.length === 1 && r.calls[0] === 'file picker'
      && !r.nav && !r.ovl && !r.nCame && !r.nGone && !r.aria && !r.addedKeys.length && !r.lostKeys;

    row.why = did.join(' · ') || (r.mut ? r.mut + ' DOM mutations, nothing visible changed' : 'no DOM change, no navigation, no overlay');
    row.verdict = errs.length ? 'error' : closesOnly ? 'closes-only' : pickerOnly ? 'picker-only' : did.length ? 'ok' : r.wasCurrent ? 'ok' : 'dead';
    if (closesOnly) row.why = 'its whole effect was that the menu or dialog it sits in closed — nothing else happened';
    if (pickerOnly) row.why = 'it opened the system file picker and nothing else — a prototype shows what was picked';
    if (!did.length && r.wasCurrent) row.why = 'already the current one — a second press has nothing to change';
    if (!did.length && !r.wasCurrent && t.href != null) row.why += ` (href="${t.href}")`;
    if (errs.length) row.why = errs.join(' | ') + (did.length ? ' (but ' + did.join(' · ') + ')' : '');
    row.opened = r.addedKeys;
    return row;
  }

  /* one level: click every target, then enter what the openers revealed */
  async function level(depth, known) {
    const targets = (await ev(cdp, `__cc.list(${JSON.stringify([...known])})`)).slice(0, MAX);
    const toEnter = [];
    for (const t of targets) {
      /* the control that opened this level is still on screen inside it. Pressing it again has
         nothing left to do — its work is already on the page — and it came back as dead. */
      if (openPath.includes(t.key)) continue;
      if (!await restore(openPath)) break;
      const row = await click(t, depth);
      rows.push(row);
      if (VERBOSE) say(`    ${row.verdict.padEnd(10)} ${(row.via ? row.via + ' → ' : '') + row.label}  —  ${row.why}`);
      if (row.navigated) { sigFor = sigFor.slice(0, 1); openPath = []; await load(cdp, url); continue; }
      if (depth < DEPTH && row.opened && row.opened.length && opens < OPENS) {
        const print = row.opened.map(k => k.split('#')[0]).sort().join('|');
        if (!entered.has(print)) { entered.add(print); toEnter.push({ t, print }); }
      }
    }
    for (const e of toEnter) {
      if (opens >= OPENS) break;
      const want = openPath.concat([e.t.key]);
      if (!await restore(openPath)) break;
      const at = await ev(cdp, `__cc.arm(${JSON.stringify(e.t.key)})`);
      if (!at || at.covered) continue;
      await mouse(cdp, at.x, at.y);
      await mouse(cdp, at.x, at.y, 'mousePressed');
      await mouse(cdp, at.x, at.y, 'mouseReleased');
      await sleep(SETTLE_MS);
      const opened = await probe(cdp, `__cc.read(${JSON.stringify(e.t.key)})`);
      if (!opened || !opened.addedKeys.length) continue;
      opens++;
      openPath = want;
      sigFor[want.length] = await probe(cdp, '__cc.sig()');
      const inner = new Set([...known, ...(await ev(cdp, `__cc.list([])`)).map(x => x.key).filter(k => !opened.addedKeys.includes(k))]);
      await level(depth + 1, inner);
      openPath = want.slice(0, -1);
      await restore(openPath);
    }
  }
  await level(1, []);
  return rows;
}

/* ── run ──────────────────────────────────────────────────────────────────────────────────── */
const JOBS = Math.max(1, Math.min(+opt('--jobs', 4), pages.length));
const queue = pages.slice();
const all = [];
const done = new Set();   // pages a worker finished: a page with no targets at all is one of them
/* a browser that will not start is not the end of the sweep: try again, and if it still will not,
   this worker steps aside and leaves its pages to the others rather than taking the run down */
async function launchRetry() {
  let last;
  for (let i = 1; i <= 3; i++) {
    try {
      const c = await launch();
      /* the probe goes in with every document, not only the one load() happens to catch: a page
         that replaced its document between the load and the first question left __cc undefined,
         and the whole page came back as one error */
      await send(c, 'Page.addScriptToEvaluateOnNewDocument', { source: FRESH + ';' + LIB });
      return c;
    } catch (e) { last = e; await sleep(1500 * i); }
  }
  throw last;
}
async function worker() {
  let cdp;
  try { cdp = await launchRetry(); }
  catch (e) { process.stderr.write(`· a browser did not start (${e.message}) — this worker stands down\n`); return; }
  try {
    while (queue.length) {
      const rel = queue.shift();
      process.stderr.write(`· ${rel}\n`);                // progress; the report itself goes to stdout
      const out = [];                                   // one page's lines, printed together
      const say = (s) => out.push(s);
      let rows = [];
      try { rows = await timed(checkPage(cdp, rel, say), PAGE_MS, rel); }
      catch (e) {
        rows = [{ rel, depth: 1, via: '', key: '—', label: '(the page itself)', tag: 'page', verdict: 'error', why: e.message.split('\n')[0] }];
        try { cdp.close(); } catch (x) {}                // the browser may be the thing that died
        try { cdp = await launchRetry(); }
        catch (e2) { all.push(...rows); process.stderr.write(`· a browser did not come back (${e2.message}) — this worker stands down\n`); return; }
      }
      if (DEMO.has(rel)) for (const r of rows) if (r.verdict === 'dead') { r.verdict = 'demo'; r.why = 'a review sheet: its buttons are inert on purpose'; }
      all.push(...rows);
      done.add(rel);
      const n = (v) => rows.filter(r => r.verdict === v).length;
      console.log(`${rel} … ${rows.length} targets · ${n('ok')} ok · ${n('dead')} dead · ${n('error')} error · ${n('404')} 404 · ${n('disabled')} disabled`
        + (out.length ? '\n' + out.join('\n') : ''));
    }
  } finally { try { cdp.close(); } catch (x) {} }
}
try { await Promise.allSettled(Array.from({ length: JOBS }, worker)); }
finally { if (server) server.close(); }
/* a page no worker reached is a hole, not a pass: said out loud, and it fails the run.
   Reached means finished, not "produced rows": a page with nothing to click was still checked. */
const missed = pages.filter(rel => !done.has(rel));
all.sort((a, b) => pages.indexOf(a.rel) - pages.indexOf(b.rel));

/* ── the summary ──────────────────────────────────────────────────────────────────────────── */
const BAD = ['dead', 'error', '404'];
const SOFT = ['closes-only', 'picker-only', 'demo', 'disabled', 'inert', 'covered', 'unreachable'];
const line = (r) => `  ${r.rel}${r.via ? '  ·  ' + r.via : ''}  ·  ${r.label}  ·  ${r.why}`;
console.log('');
for (const v of BAD) {
  const rows = all.filter(r => r.verdict === v);
  if (!rows.length) continue;
  console.log(`${v.toUpperCase()} — ${rows.length}`);
  rows.forEach(r => console.log(line(r)));
  console.log('');
}
const soft = all.filter(r => SOFT.includes(r.verdict));
if (soft.length) {
  console.log(`FOR A LOOK — ${soft.length} (not a failure)`);
  soft.forEach(r => console.log(`  [${r.verdict}] ${line(r).slice(2)}`));
  console.log('');
}
if (missed.length) {
  console.log(`NOT CHECKED — ${missed.length} (no worker reached them; this run says nothing about them)`);
  missed.forEach(rel => console.log('  ' + rel));
  console.log('');
}
const bad = all.filter(r => BAD.includes(r.verdict)).length;
console.log(`clickcheck: ${all.length} targets on ${pages.length - missed.length} of ${pages.length} pages`
  + ` · ${all.filter(r => r.verdict === 'ok').length} ok · ${bad} to fix`
  + (missed.length ? ` · ${missed.length} not checked` : ''));
if (JSON_OUT) {
  fs.mkdirSync(path.dirname(path.resolve(JSON_OUT)), { recursive: true });
  fs.writeFileSync(path.resolve(JSON_OUT), JSON.stringify(all, null, 1));
  console.log(`json: ${JSON_OUT}`);
}
process.exit(bad || missed.length ? 1 : 0);
