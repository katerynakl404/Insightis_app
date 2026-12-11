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

  // .design-sync/.cache/previews/StatusLine.tsx
  var StatusLine_exports = {};
  __export(StatusLine_exports, {
    Default: () => Default2,
    Tones: () => Tones2,
    Wrapping: () => Wrapping2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/StatusLine/StatusLine.stories.tsx
  var StatusLine_stories_exports = {};
  __export(StatusLine_stories_exports, {
    Default: () => Default,
    Tones: () => Tones,
    Wrapping: () => Wrapping,
    default: () => StatusLine_stories_default
  });
  init_define_import_meta_env();

  // ds-shim:ds:StatusLine
  var ds_StatusLine_exports = {};
  __export(ds_StatusLine_exports, {
    default: () => ds_StatusLine_default
  });
  init_define_import_meta_env();
  __reExport(ds_StatusLine_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_StatusLine_default = g["StatusLine"] !== void 0 ? g["StatusLine"] : g;

  // src/components/StatusLine/StatusLine.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var meta = {
    title: "Components/StatusLine",
    component: ds_StatusLine_exports.StatusLine,
    tags: ["autodocs"],
    args: {
      variant: "warning",
      children: "Values appear when deals finishes loading."
    },
    argTypes: {
      variant: {
        control: "inline-radio",
        options: ["neutral", "warning", "error"]
      }
    },
    parameters: {
      docs: {
        description: {
          component: "A state said as a sentence: `StatusMark` and the words at body size, in a row of their own — an `Alert` without its box. The glyph carries the tone; the words stay in the primary ink. The glyph sits on the first line however far the sentence wraps."
        }
      }
    }
  };
  var StatusLine_stories_default = meta;
  var Default = {};
  var Tones = {
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_StatusLine_exports.StatusLine, { variant: "neutral", children: "Refreshed from the source every 24 hours." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_StatusLine_exports.StatusLine, { variant: "warning", children: "Authorization expires in 3 days." }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_StatusLine_exports.StatusLine, { variant: "error", children: "The last refresh failed: the host is not reachable." })
    ] })
  };
  var Wrapping = {
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-72", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_StatusLine_exports.StatusLine, { variant: "error", children: "The last refresh failed because the connection's authorization expired. Reauthorize it to load the data again." }) })
  };

  // .design-sync/.cache/previews/StatusLine.tsx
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
    compose(StatusLine_stories_exports, "Default")
  );
  var Tones2 = (
    /* Tones */
    compose(StatusLine_stories_exports, "Tones")
  );
  var Wrapping2 = (
    /* Wrapping */
    compose(StatusLine_stories_exports, "Wrapping")
  );
  return __toCommonJS(StatusLine_exports);
})();
