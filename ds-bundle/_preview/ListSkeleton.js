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

  // .design-sync/.cache/previews/ListSkeleton.tsx
  var ListSkeleton_exports = {};
  __export(ListSkeleton_exports, {
    ColumnsNamedOutright: () => ColumnsNamedOutright2,
    Default: () => Default2,
    ThreeRows: () => ThreeRows2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/ListSkeleton/ListSkeleton.stories.tsx
  var ListSkeleton_stories_exports = {};
  __export(ListSkeleton_stories_exports, {
    ColumnsNamedOutright: () => ColumnsNamedOutright,
    Default: () => Default,
    ThreeRows: () => ThreeRows,
    default: () => ListSkeleton_stories_default
  });
  init_define_import_meta_env();

  // ds-shim:ds:Table
  var ds_Table_exports = {};
  __export(ds_Table_exports, {
    default: () => ds_Table_default
  });
  init_define_import_meta_env();
  __reExport(ds_Table_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_Table_default = g["Table"] !== void 0 ? g["Table"] : g;

  // ds-shim:ds:ListSkeleton
  var ds_ListSkeleton_exports = {};
  __export(ds_ListSkeleton_exports, {
    default: () => ds_ListSkeleton_default
  });
  init_define_import_meta_env();
  __reExport(ds_ListSkeleton_exports, __toESM(require_ds_raw()));
  var g2 = window.DevartUI;
  var ds_ListSkeleton_default = g2["ListSkeleton"] !== void 0 ? g2["ListSkeleton"] : g2;

  // src/components/ListSkeleton/ListSkeleton.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var meta = {
    title: "Components/ListSkeleton",
    component: ds_ListSkeleton_exports.ListSkeleton,
    tags: ["autodocs"],
    parameters: { layout: "padded" },
    args: { rows: 5 },
    argTypes: {
      rows: { control: { type: "range", min: 1, max: 12, step: 1 } },
      columns: { control: { type: "number", min: 1 } }
    },
    decorators: [
      (Story) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.Table, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.TableRow, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { className: "w-2/5", children: "Name" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { children: "Host" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { children: "Dialect" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { children: "Last check" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {})
      ] })
    ]
  };
  var ListSkeleton_stories_default = meta;
  var Default = {};
  var ThreeRows = {
    args: { rows: 3 }
  };
  var ColumnsNamedOutright = {
    args: { rows: 4, columns: 2 }
  };

  // .design-sync/.cache/previews/ListSkeleton.tsx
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
    compose(ListSkeleton_stories_exports, "Default")
  );
  var ThreeRows2 = (
    /* Three Rows */
    compose(ListSkeleton_stories_exports, "ThreeRows")
  );
  var ColumnsNamedOutright2 = (
    /* Columns Named Outright */
    compose(ListSkeleton_stories_exports, "ColumnsNamedOutright")
  );
  return __toCommonJS(ListSkeleton_exports);
})();
