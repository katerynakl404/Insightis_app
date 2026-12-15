/* LayoutGrids — review chrome, not product: the two layout grids from LinkAI's review kit, brought over as they are
   (user, 2026-12-15: «на лінк аі є дуже прикольний інструмент сітки … може на інсайті теж додати? там 2 сітки»).
   Drawn over any page that has the ReviewBar (it mounts them); nothing is drawn while they are off.

     G         the ruler — measures what is there: the sidebar and its width, the page column (gutters shaded, content
               outlined, both widths), every table's columns with their width and what was asked for (113 · 16%)
     Shift+G   the column grid — 12 columns, 32px gutter, across the page's CONTENT column (the block with a max-width,
               minus its padding), each block outlined with how many columns it takes: green on the grid, amber off it

   Both keys go by e.code (a Ukrainian layout sends «п»), do nothing in a field, with a dialog or a menu open, or with a
   modifier held; #grid=on / #grid24=on in the address opens a page with one on, and the state is remembered between
   pages (localStorage). The overlay never takes a click.
   Insightis has no .app-scroll: the scroller is the largest scrolling box inside <main> (the shell's main column or the
   ListPage), and the sidebar is whatever stands left of it. Source: LinkAI review-kit/ColumnGrid + LayoutGrid. */
(function () {
  "use strict";
  var RK = window.ReviewKit, D = window.DevartUI, React = window.React, ReactDOM = window.ReactDOM;
  const { useState, useEffect, Fragment } = React;
  const findScroller = () => {
    /* a dialog open over the page (the full-screen preview, the editor) is what is read: its scroller, not the page's
       (user, 2026-12-15: «мені ця сітка якраз на модальних вікнах прев'ю і потрібна була») */
    const dialogs = document.querySelectorAll("[role=dialog]");
    const main = dialogs.length ? dialogs[dialogs.length - 1] : document.querySelector("main");
    if (!main) return null;
    let best = null, area = 0;
    [main, ...main.querySelectorAll("*")].forEach((el) => {
      const o = getComputedStyle(el).overflowY;
      if (o !== "auto" && o !== "scroll") return;
      const r = el.getBoundingClientRect(), a = r.width * r.height;
      if (a > area) { area = a; best = el; }
    });
    return best;
  };
  function ColumnGrid({ columns = 12, gutter = 32 }) {
    const { useEffect: useEffect2, useLayoutEffect, useState: useState2 } = React;
    const KEY = "insightis-column-grid";
    const [on, setOn] = useState2(() => {
      if (/[#?&]grid24=on(?:&|$)/.test(window.location.hash)) return true;
      try {
        return window.localStorage.getItem(KEY) === "1";
      } catch {
        return false;
      }
    });
    const [box, setBox] = useState2(null);
    const framingHost = false;
    useEffect2(() => {
      const onKey = (e) => {
        if (e.code !== "KeyG") return;
        if (!e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
        const el = document.activeElement;
        const tag = el ? el.tagName : "";
        if (tag === "INPUT" || tag === "TEXTAREA" || el && el.isContentEditable) return;
        if (document.querySelector('[role="menu"], [role="listbox"]')) return;   /* a dialog does not stop it: the grids are wanted there */
        setOn((v) => {
          try {
            window.localStorage.setItem(KEY, v ? "0" : "1");
          } catch {
          }
          return !v;
        });
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, []);
    const [tick, setTick] = useState2(0);
    useEffect2(() => {
      if (!on) return void 0;
      let last = findScroller();
      const t = setInterval(() => { const n = findScroller(); if (n !== last) { last = n; setTick((x) => x + 1); } }, 400);
      return () => clearInterval(t);
    }, [on]);
    useLayoutEffect(() => {
      if (!on || framingHost) {
        setBox(null);
        return void 0;
      }
      const target = findScroller();
      if (!target) return void 0;
      const measure = () => {
        const candidates = [];
        [...target.children].forEach((el) => {
          if (el.offsetParent === null || el.offsetHeight < 24) return;
          candidates.push(el);
          [...el.children].forEach((k) => {
            if (k.offsetParent !== null && k.offsetHeight > 24) candidates.push(k);
          });
        });
        const held = candidates.filter((el) => {
          const mw = getComputedStyle(el).maxWidth;
          return mw && mw !== "none" && el.getBoundingClientRect().width > 200;
        });
        const pool = held.length ? held : candidates;
        const widestBlock = pool.reduce((a, b) => !a || b.offsetHeight > a.offsetHeight ? b : a, null);
        let r = target.getBoundingClientRect();
        /* Insightis: the page padding sits a level or two down (ListPage) — go down the tallest child until a box has some */
        const tcs = getComputedStyle(target);
        /* a scroller with its own padding (the preview's main) is the content column itself */
        let padded = (parseFloat(tcs.paddingLeft) || 0) + (parseFloat(tcs.paddingRight) || 0) > 0 ? target : widestBlock;
        for (let g = 0; padded && g < 6; g++) {
          const pcs = getComputedStyle(padded);
          if ((parseFloat(pcs.paddingLeft) || 0) + (parseFloat(pcs.paddingRight) || 0) > 0) break;
          const k = [...padded.children].filter((c) => c.offsetHeight > 24).sort((x, y) => y.offsetHeight - x.offsetHeight)[0];
          if (!k) break;
          padded = k;
        }
        if (padded) {
          const b = padded.getBoundingClientRect();
          const cs = getComputedStyle(padded);
          const pl = parseFloat(cs.paddingLeft) || 0;
          const pr = parseFloat(cs.paddingRight) || 0;
          r = { left: b.left + pl, width: b.width - pl - pr };
        }
        const col = (r.width - (columns - 1) * gutter) / columns;
        const step = col + gutter;
        const laidOut = (el, parentCs) => {
          if (/^(grid|inline-grid)$/.test(parentCs.display)) return true;
          if (/^(flex|inline-flex)$/.test(parentCs.display)) return parseFloat(getComputedStyle(el).flexGrow) > 0;
          return false;
        };
        const seen = [];
        const walk = (el) => {
          if (/^(TABLE|THEAD|TBODY|TR)$/.test(el.tagName)) return;
          const cs = getComputedStyle(el);
          const kids = [...el.children].filter((k) => {
            const b = k.getBoundingClientRect();
            return k.offsetParent !== null && b.width > 48 && b.height > 16;
          });
          const cols = kids.filter((k) => laidOut(k, cs));
          if (cols.length > 1 && cols.length === kids.length) {
            const rects = cols.map((k) => k.getBoundingClientRect());
            const line = rects.every((b) => Math.abs(b.top - rects[0].top) < 6);
            const fills = rects[rects.length - 1].right - rects[0].left > r.width * 0.8;
            const spans = rects.map((b) => (b.width + gutter) / step);
            if (line && fills && Math.min(...spans) >= 2) {
              rects.forEach((b, i) => {
                const span = spans[i];
                seen.push({
                  x: Math.round(b.left),
                  y: Math.round(b.top),
                  w: Math.round(b.width),
                  h: Math.round(b.height),
                  span: +span.toFixed(2),
                  onGrid: Math.abs(span - Math.round(span)) * col < 4
                });
              });
              const widest = cols[rects.indexOf(rects.reduce((a, b) => b.width > a.width ? b : a))];
              if (widest && widest.getBoundingClientRect().width > r.width * 0.5) walk(widest);
              return;
            }
          }
          kids.forEach(walk);
        };
        walk(target);
        setBox({ left: Math.round(r.left), width: Math.round(r.width), units: columns, blocks: seen.slice(0, 40) });
      };
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(target);
      window.addEventListener("resize", measure);
      return () => {
        ro.disconnect();
        window.removeEventListener("resize", measure);
      };
    }, [on, framingHost, tick]);
    if (!on || framingHost || !box) return null;
    return ReactDOM.createPortal(
      /* @__PURE__ */ React.createElement(
        "div",
        {
          "aria-hidden": "true",
          className: "pointer-events-none fixed top-0 h-svh",
          style: { zIndex: GRID_Z, left: `${box.left}px`, width: `${box.width}px` }
        },
        /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "grid h-full",
            style: { gridTemplateColumns: `repeat(${box.units}, 1fr)`, columnGap: `${gutter}px` }
          },
          Array.from({ length: box.units }, (_, i) => /* @__PURE__ */ React.createElement(
            "div",
            {
              key: i,
              className: `border-brand-secondary border-l bg-brand-primary/10 ${i === box.units - 1 ? "border-r" : ""}`
            }
          ))
        ),
        (box.blocks || []).map((b, i) => /* @__PURE__ */ React.createElement(
          "div",
          {
            key: i,
            className: "fixed rounded-sm",
            style: {
              left: b.x,
              top: b.y,
              width: b.w,
              height: b.h,
              border: `1px solid hsl(var(${b.onGrid ? "--fb-green" : "--fb-attention"}))`
            }
          },
          /* @__PURE__ */ React.createElement(
            "span",
            {
              className: "absolute top-0 left-0 rounded-sm px-1",
              style: { background: `hsl(var(${b.onGrid ? "--fb-green" : "--fb-attention"}))` }
            },
            /* @__PURE__ */ React.createElement(D.Typography, { element: "span", textStyle: "label10", textColor: "white" }, `${b.span.toFixed(2)} col`)
          )
        )),
        /* @__PURE__ */ React.createElement("div", { className: "absolute bottom-3 left-0 rounded bg-brand-primary px-2 py-1" }, /* @__PURE__ */ React.createElement(D.Typography, { textStyle: "label10", className: "text-content-on-solid" }, `${columns} columns \xB7 gutter ${gutter} \xB7 ${box.width}px \xB7 ${((box.width - (box.units - 1) * gutter) / box.units).toFixed(1)} each \xB7 Shift+G to hide`))
      ),
      document.body
    );
  }
  const GRID_Z = 2147483e3;
  const rectOf = (el) => {
    const b = el.getBoundingClientRect();
    return { x: Math.round(b.left), y: Math.round(b.top), w: Math.round(b.width), h: Math.round(b.height) };
  };
  const visible = (el) => el.offsetParent !== null && getComputedStyle(el).display !== "none";
  const declaredWidth = (el) => {
    try {
      if (!el.computedStyleMap) return null;
      const v = el.computedStyleMap().get("width");
      if (!v) return null;
      if (v.unit === "percent") return `${+Number(v.value).toFixed(2)}%`;
      if (v.unit === "px") return "fixed";
      return String(v) === "auto" ? "auto" : null;
    } catch {
      return null;
    }
  };
  function measureLayout() {
    const scroller = findScroller();
    if (!scroller) return null;
    const sR = rectOf(scroller);
    /* what stands either side of the scroller, inside its frame (the window, or the open dialog): the app's sidebar on the
       left, a details panel on the right (the preview's How it is counted) */
    const dl = document.querySelectorAll("[role=dialog]"), frame = dl.length ? rectOf(dl[dl.length - 1]) : { x: 0, w: window.innerWidth };
    const sidebar = sR.x - frame.x > 0 ? { x: frame.x, y: sR.y, w: sR.x - frame.x, h: sR.h } : null;
    const rEdge = frame.x + frame.w, panel = rEdge - (sR.x + sR.w) > 40 ? { x: sR.x + sR.w, y: sR.y, w: rEdge - sR.x - sR.w, h: sR.h } : null;
    /* Insightis: the scroller holds one bare wrapper (ListPage) — read the blocks one level in, where the padding is */
    let host = scroller;
    for (let g = 0; g < 4; g++) {
      const kids = [...host.children].filter((el) => visible(el) && el.offsetHeight > 0);
      const hcs = getComputedStyle(host);
      if (kids.length !== 1 || (parseFloat(hcs.paddingLeft) || 0) > 0) break;
      const kcs = getComputedStyle(kids[0]);
      if ((parseFloat(kcs.paddingLeft) || 0) > 0) break;
      host = kids[0];
    }
    const hostPad = (parseFloat(getComputedStyle(host).paddingLeft) || 0) + (parseFloat(getComputedStyle(host).paddingRight) || 0);
    /* a scroller that carries the padding itself (the preview's main) is the one page block */
    const blocks = (hostPad > 0 ? [host] : [...host.children]).filter((el) => visible(el) && el.offsetHeight > 0 && getComputedStyle(el).position !== "absolute").map((el) => {
      const cs = getComputedStyle(el);
      return { ...rectOf(el), pl: Math.round(parseFloat(cs.paddingLeft)), pr: Math.round(parseFloat(cs.paddingRight)) };
    });
    const tables = [...scroller.querySelectorAll("table")].filter(visible).map((t) => {
      const head = t.querySelector("thead");
      const headShown = head && head.getBoundingClientRect().height > 0;
      const withDeclared = (el) => ({ ...rectOf(el), d: declaredWidth(el) });
      let cells = [];
      if (headShown) cells = [...head.querySelectorAll("th")].map(withDeclared);
      else {
        const first = t.querySelector("tbody tr");
        if (first) cells = [...first.children].filter(visible).map(withDeclared);
      }
      return { ...rectOf(t), cells, blocks: !headShown };
    });
    return { scroller: rectOf(scroller), sidebar, panel, blocks, tables };
  }
  function GridLabel({ x, y, children, tone = "brand" }) {
    return /* @__PURE__ */ React.createElement(
      "span",
      {
        className: "absolute rounded-sm px-1",
        style: {
          left: x,
          top: y,
          background: tone === "gutter" ? "hsl(var(--fb-attention))" : tone === "side" ? "hsl(var(--chart-series-3))" : "hsl(var(--brand-primary))",
          whiteSpace: "nowrap"
        }
      },
      /* @__PURE__ */ React.createElement(D.Typography, { element: "span", textStyle: "label10", textColor: "white" }, children)
    );
  }
  const GRID_KEY = "insightis-layout-grid";
  const readGrid = () => {
    if (/[#?&]grid=on(?:&|$)/.test(window.location.hash)) return true;
    try {
      return localStorage.getItem(GRID_KEY) === "on";
    } catch {
      return false;
    }
  };
  const writeGrid = (on) => {
    try {
      localStorage.setItem(GRID_KEY, on ? "on" : "off");
    } catch {
    }
  };
  function LayoutGrid() {
    const [on, setOn] = useState(readGrid);
    const [m, setM] = useState(null);
    const framingHost = false;
    useEffect(() => {
      const onKey = (e) => {
        if (e.code !== "KeyG" && e.key !== "g" && e.key !== "G") return;
        if (e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
        if (document.querySelector('[role="menu"], [role="listbox"]')) return;   /* a dialog does not stop it: the grids are wanted there */
        setOn((v) => {
          writeGrid(!v);
          return !v;
        });
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, []);
    useEffect(() => {
      if (!on || framingHost) {
        setM(null);
        return void 0;
      }
      let raf = 0;
      let last = "";
      const tick = () => {
        const next = measureLayout();
        const key = JSON.stringify(next);
        if (key !== last) {
          last = key;
          setM(next);
        }
        raf = requestAnimationFrame(tick);
      };
      tick();
      return () => cancelAnimationFrame(raf);
    }, [on, framingHost]);
    if (!on || framingHost || !m) return null;
    const s = m.scroller;
    return ReactDOM.createPortal(
      /* @__PURE__ */ React.createElement("div", { "aria-hidden": "true", className: "pointer-events-none fixed inset-0", style: { zIndex: GRID_Z } }, m.sidebar ? /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "absolute",
          style: {
            left: m.sidebar.x,
            top: m.sidebar.y,
            width: m.sidebar.w,
            height: m.sidebar.h,
            background: "hsl(var(--chart-series-3) / 0.10)",
            boxShadow: "inset -1px 0 0 hsl(var(--chart-series-3))"
          }
        },
        /* @__PURE__ */ React.createElement(GridLabel, { x: 8, y: 8, tone: "side" }, "Sidebar ", m.sidebar.w)
      ) : null, m.panel ? React.createElement("div", { className: "absolute", style: { left: m.panel.x, top: m.panel.y, width: m.panel.w, height: m.panel.h,
          background: "hsl(var(--chart-series-3) / 0.10)", boxShadow: "inset 1px 0 0 hsl(var(--chart-series-3))" } },
        React.createElement(GridLabel, { x: 8, y: 8, tone: "side" }, "Panel ", m.panel.w)) : null, /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "absolute inset-0",
          style: {
            clipPath: `inset(${s.y}px ${Math.max(0, window.innerWidth - (s.x + s.w))}px ${Math.max(
              0,
              window.innerHeight - (s.y + s.h)
            )}px ${s.x}px)`
          }
        },
        m.blocks.map((b, i) => /* @__PURE__ */ React.createElement("div", { key: `b${i}`, className: "absolute", style: { left: b.x, top: b.y, width: b.w, height: b.h } }, /* @__PURE__ */ React.createElement("div", { className: "absolute", style: { left: 0, top: 0, bottom: 0, width: b.pl, background: "hsl(var(--fb-attention) / 0.12)" } }), /* @__PURE__ */ React.createElement("div", { className: "absolute", style: { right: 0, top: 0, bottom: 0, width: b.pr, background: "hsl(var(--fb-attention) / 0.12)" } }), /* @__PURE__ */ React.createElement(
          "div",
          {
            className: "absolute",
            style: { left: b.pl, right: b.pr, top: 0, bottom: 0, boxShadow: "inset 0 0 0 1px hsl(var(--brand-primary) / 0.5)" }
          }
        ), i === 0 ? (
          /* Pinned to the top of what is VISIBLE of the block, not to the
             block's own top (Kateryna, 2026-11-18): the first block is the
             page header, which scrolls under the bar, and the label went
             with it — it ended up over the page title instead of at the
             top of the column. */
          /* @__PURE__ */ React.createElement(GridLabel, { x: b.pl + 4, y: Math.max(4, s.y - b.y + 4) }, "Page ", b.w, " \xB7 content ", b.w - b.pl - b.pr, " \xB7 gutters ", b.pl, "/", b.pr)
        ) : null)),
        m.tables.map((t, ti) => /* @__PURE__ */ React.createElement(Fragment, { key: `t${ti}` }, t.cells.map((c, ci) => /* @__PURE__ */ React.createElement(
          "div",
          {
            key: `c${ci}`,
            className: "absolute",
            style: {
              /* The band runs the whole table, in both shapes
                 (Kateryna, 2026-11-18). Once a list turns into block
                 rows the tracks are measured off the first row — but
                 every row is laid out on those same tracks, so shading
                 only the first row described one row instead of the
                 list. The label still sits on the line its cell is on. */
              left: c.x,
              top: t.y,
              width: c.w,
              height: t.h,
              background: `hsl(var(--brand-primary) / ${ci % 2 ? 0.1 : 0.05})`,
              boxShadow: "inset 1px 0 0 hsl(var(--brand-primary) / 0.45)"
            }
          },
          /* @__PURE__ */ React.createElement(GridLabel, { x: 4, y: Math.round(c.y - t.y + 4) }, c.d ? `${c.w} \xB7 ${c.d}` : c.w)
        )), /* @__PURE__ */ React.createElement(GridLabel, { x: t.x, y: t.y - 40 }, t.blocks ? `Rows as blocks \xB7 ${t.w}` : `Table ${t.w}`)))
      ), /* @__PURE__ */ React.createElement(
        "span",
        {
          className: "absolute rounded-md px-2 py-1",
          style: { right: 16, bottom: 16, background: "hsl(var(--brand-primary))" }
        },
        /* @__PURE__ */ React.createElement(D.Typography, { element: "span", textStyle: "label12", textColor: "white" }, "Layout grid \xB7 G to hide")
      )),
      document.body
    );
  }

  RK.ColumnGrid = ColumnGrid;
  RK.LayoutGrid = LayoutGrid;
  RK.LayoutGrids = function LayoutGrids() { return React.createElement(React.Fragment, null, React.createElement(ColumnGrid), React.createElement(LayoutGrid)); };
})();
