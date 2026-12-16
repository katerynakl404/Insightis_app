"use strict";
var __dsPreview = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function np(p, k) {
        var o = {};
        for (var x in p) if (x !== "children") o[x] = p[x];
        if (k !== void 0) o.key = k;
        return o;
      }
      function jsx2(t, p, k) {
        var c = p && p.children;
        return c === void 0 ? R.createElement(t, np(p, k)) : R.createElement(t, np(p, k), c);
      }
      function jsxs2(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx2;
      module.exports.jsxs = jsxs2;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs2 : jsx2)(t, p, k);
      };
      module.exports.Fragment = R.Fragment;
    }
  });

  // ds-raw:__ds_raw__
  var require_ds_raw = __commonJS({
    "ds-raw:__ds_raw__"(exports, module) {
      init_define_import_meta_env();
      module.exports = window.DevartUI;
    }
  });

  // .design-sync/.cache/previews/Sparkline.tsx
  var Sparkline_exports = {};
  __export(Sparkline_exports, {
    Default: () => Default2,
    Geometry: () => Geometry2,
    InARow: () => InARow2,
    Labelled: () => Labelled2,
    Shapes: () => Shapes2,
    Variants: () => Variants2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/Sparkline/Sparkline.stories.tsx
  var Sparkline_stories_exports = {};
  __export(Sparkline_stories_exports, {
    Default: () => Default,
    Geometry: () => Geometry,
    InARow: () => InARow,
    Labelled: () => Labelled,
    Shapes: () => Shapes,
    Variants: () => Variants,
    default: () => Sparkline_stories_default
  });
  init_define_import_meta_env();

  // ds-shim:ds:Sparkline
  var ds_Sparkline_exports = {};
  __export(ds_Sparkline_exports, {
    default: () => ds_Sparkline_default
  });
  init_define_import_meta_env();
  __reExport(ds_Sparkline_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_Sparkline_default = g["Sparkline"] !== void 0 ? g["Sparkline"] : g;

  // src/components/Sparkline/Sparkline.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var TREND = [42, 45, 44, 48, 47, 52, 55, 53, 58, 61, 60, 66];
  var FALLING = [66, 63, 64, 60, 58, 59, 55, 52, 53, 49, 47, 44];
  var FLAT = [50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50, 50];
  var SPIKE = [20, 21, 20, 22, 21, 60, 22, 21, 23, 22, 21, 22];
  var meta = {
    title: "Components/Sparkline",
    component: ds_Sparkline_exports.Sparkline,
    tags: ["autodocs"],
    args: { points: TREND, variant: "brand", area: false },
    argTypes: {
      variant: {
        control: "inline-radio",
        options: ["brand", "current", "muted"]
      },
      area: { control: "boolean" },
      width: { control: "number" },
      height: { control: "number" }
    },
    parameters: {
      docs: {
        description: {
          component: "A value’s recent points as a line, small enough for a row or a tile beside the number it qualifies. No axes and no tooltip — decoration (`aria-hidden`) unless given a `label`. For a line a reader explores, use `LineChart`; both draw the same geometry, `sparklinePath`."
        }
      }
    }
  };
  var Sparkline_stories_default = meta;
  var Default = {};
  var Variants = {
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "grid grid-cols-[auto_auto_auto] items-center gap-x-6 gap-y-3 text-ink-secondary text-xs", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "brand" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: TREND }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: TREND, area: true }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "current" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: TREND, variant: "current" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: TREND, variant: "current", area: true }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "muted" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: TREND, variant: "muted" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: TREND, variant: "muted", area: true })
    ] })
  };
  var Shapes = {
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: FALLING, variant: "current" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: FLAT, variant: "current" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: SPIKE, variant: "current" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Sparkline_exports.Sparkline, { points: [3, 8], variant: "current" })
    ] }),
    parameters: {
      docs: {
        description: {
          story: "The spline’s control points are clamped to the two values they join, so a flat run stays flat and the spike does not ring on either side. Fewer than two points draw nothing."
        }
      }
    }
  };
  var InARow = {
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flex w-80 flex-col divide-y divide-stroke rounded-lg border border-stroke bg-surface-card", children: [
      ["Revenue", "$1.24M", TREND, "current"],
      ["Refund rate", "2.1%", FALLING, "current"],
      ["Active users", "8,412", TREND, "muted"]
    ].map(([name, value, points, variant]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        className: "flex items-center gap-3 px-4 py-2.5",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "min-w-0 flex-1 truncate text-ink-primary text-sm", children: name }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "font-semibold text-ink-primary text-sm tabular-nums", children: value }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            ds_Sparkline_exports.Sparkline,
            {
              points,
              variant
            }
          )
        ]
      },
      name
    )) }),
    parameters: {
      docs: {
        description: {
          story: "The third row’s value is out of date — `muted`: no accent anywhere, and no dot, because there is no “now” to mark."
        }
      }
    }
  };
  var Labelled = {
    args: {
      label: "Revenue over the last 12 months, rising",
      variant: "current"
    }
  };
  var Geometry = {
    render: () => {
      const { line, area, xy } = (0, ds_Sparkline_exports.sparklinePath)(TREND, 240, 80, {
        x: 4,
        top: 8,
        bottom: 4
      });
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "svg",
        {
          width: 240,
          height: 80,
          viewBox: "0 0 240 80",
          "aria-hidden": "true",
          className: "overflow-visible",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: area, className: "fill-brand-primary/10 stroke-none" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: line, className: "fill-none stroke-2 stroke-brand-primary" }),
            xy.map(([x, y]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "circle",
              {
                cx: x,
                cy: y,
                r: 2,
                className: "fill-brand-primary"
              },
              `${x}`
            ))
          ]
        }
      );
    }
  };

  // .design-sync/.cache/previews/Sparkline.tsx
  function compose(S, key) {
    const meta2 = S.default ?? {};
    const st = S[key];
    const args = { ...meta2.args ?? {}, ...st && st.args ? st.args : {} };
    const at = { ...meta2.argTypes ?? {}, ...st && st.argTypes ? st.argTypes : {} };
    for (const k of Object.keys(args)) {
      const m = at[k] && at[k].mapping;
      if (m && typeof m === "object" && args[k] in m) args[k] = m[args[k]];
    }
    const title = typeof meta2.title === "string" ? meta2.title : "";
    const ctx = {
      args,
      name: key,
      title,
      kind: title,
      id: "",
      componentId: "",
      globals: {},
      viewMode: "story",
      parameters: (st && st.parameters) ?? meta2.parameters ?? {}
    };
    let render = null;
    if (st && typeof st.render === "function") render = () => st.render(args, ctx);
    else if (typeof st === "function") render = () => st(args, ctx);
    else if (typeof meta2.render === "function") render = () => meta2.render(args, ctx);
    else {
      const C = st && st.component || meta2.component;
      if (C) render = () => React.createElement(C, args);
    }
    if (!render) return () => null;
    const decorators = [].concat((st && st.decorators) ?? []).concat(meta2.decorators ?? []);
    return decorators.reduce((inner, dec) => () => {
      const out = dec(inner, ctx);
      return out === void 0 ? inner() : out;
    }, render);
  }
  var Default2 = (
    /* Default */
    compose(Sparkline_stories_exports, "Default")
  );
  var Variants2 = (
    /* Variants */
    compose(Sparkline_stories_exports, "Variants")
  );
  var Shapes2 = (
    /* Shapes */
    compose(Sparkline_stories_exports, "Shapes")
  );
  var InARow2 = (
    /* In A Row */
    compose(Sparkline_stories_exports, "InARow")
  );
  var Labelled2 = (
    /* Labelled */
    compose(Sparkline_stories_exports, "Labelled")
  );
  var Geometry2 = (
    /* Geometry */
    compose(Sparkline_stories_exports, "Geometry")
  );
  return __toCommonJS(Sparkline_exports);
})();
