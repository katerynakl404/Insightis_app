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

  // .design-sync/.cache/previews/CountDisclosure.tsx
  var CountDisclosure_exports = {};
  __export(CountDisclosure_exports, {
    Default: () => Default2,
    InATable: () => InATable2,
    OpensAMenu: () => OpensAMenu2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/CountDisclosure/CountDisclosure.stories.tsx
  var CountDisclosure_stories_exports = {};
  __export(CountDisclosure_stories_exports, {
    Default: () => Default,
    InATable: () => InATable,
    OpensAMenu: () => OpensAMenu,
    default: () => CountDisclosure_stories_default
  });
  init_define_import_meta_env();

  // ds-shim:ds:DropdownMenu
  var ds_DropdownMenu_exports = {};
  __export(ds_DropdownMenu_exports, {
    default: () => ds_DropdownMenu_default
  });
  init_define_import_meta_env();
  __reExport(ds_DropdownMenu_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_DropdownMenu_default = g["DropdownMenu"] !== void 0 ? g["DropdownMenu"] : g;

  // ds-shim:ds:Table
  var ds_Table_exports = {};
  __export(ds_Table_exports, {
    default: () => ds_Table_default
  });
  init_define_import_meta_env();
  __reExport(ds_Table_exports, __toESM(require_ds_raw()));
  var g2 = window.DevartUI;
  var ds_Table_default = g2["Table"] !== void 0 ? g2["Table"] : g2;

  // ds-shim:ds:CountDisclosure
  var ds_CountDisclosure_exports = {};
  __export(ds_CountDisclosure_exports, {
    default: () => ds_CountDisclosure_default
  });
  init_define_import_meta_env();
  __reExport(ds_CountDisclosure_exports, __toESM(require_ds_raw()));
  var g3 = window.DevartUI;
  var ds_CountDisclosure_default = g3["CountDisclosure"] !== void 0 ? g3["CountDisclosure"] : g3;

  // src/components/CountDisclosure/CountDisclosure.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var meta = {
    title: "Components/CountDisclosure",
    component: ds_CountDisclosure_exports.CountDisclosure,
    tags: ["autodocs"],
    args: { label: "2 workspaces", spoken: "Show the 2 workspaces" },
    parameters: {
      docs: {
        description: {
          component: "A count that opens what it counts — \"2 workspaces ⌄\". `Button` `tertiary` `xs`, left-aligned, its start pulled back onto the column header's text edge; the label truncates inside a table cell; the press does not reach the row. Pass it as a menu's trigger (`asChild`)."
        }
      }
    }
  };
  var CountDisclosure_stories_default = meta;
  var Default = {};
  var OpensAMenu = {
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_DropdownMenu_exports.DropdownMenu, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_DropdownMenu_exports.DropdownMenuTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        ds_CountDisclosure_exports.CountDisclosure,
        {
          label: "3 metrics",
          spoken: "Show the 3 metrics that use deals"
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_DropdownMenu_exports.DropdownMenuContent, { align: "start", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_DropdownMenu_exports.DropdownMenuItem, { children: "Pipeline value" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_DropdownMenu_exports.DropdownMenuItem, { children: "Win rate" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_DropdownMenu_exports.DropdownMenuItem, { children: "Deals created" })
      ] })
    ] })
  };
  var InATable = {
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-[26rem]", children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.Table, { className: "table-fixed", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.TableRow, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { children: "Dataset" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { className: "w-28", children: "Metrics" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.TableBody, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.TableRow, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableCell, { children: "deals" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_CountDisclosure_exports.CountDisclosure, { label: "2 metrics", spoken: "Show 2 metrics" }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.TableRow, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableCell, { children: "contacts" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableCell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            ds_CountDisclosure_exports.CountDisclosure,
            {
              label: "12 metrics and views",
              spoken: "Show 12 metrics and views"
            }
          ) })
        ] })
      ] })
    ] }) })
  };

  // .design-sync/.cache/previews/CountDisclosure.tsx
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
    compose(CountDisclosure_stories_exports, "Default")
  );
  var OpensAMenu2 = (
    /* Opens A Menu */
    compose(CountDisclosure_stories_exports, "OpensAMenu")
  );
  var InATable2 = (
    /* In A Table */
    compose(CountDisclosure_stories_exports, "InATable")
  );
  return __toCommonJS(CountDisclosure_exports);
})();
