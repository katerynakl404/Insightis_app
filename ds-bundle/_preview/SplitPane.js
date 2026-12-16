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

  // .design-sync/.cache/previews/SplitPane.tsx
  var SplitPane_exports = {};
  __export(SplitPane_exports, {
    Default: () => Default2,
    PinContent: () => PinContent2,
    Stacked: () => Stacked2,
    WithFoot: () => WithFoot2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/SplitPane/SplitPane.stories.tsx
  var SplitPane_stories_exports = {};
  __export(SplitPane_stories_exports, {
    Default: () => Default,
    PinContent: () => PinContent,
    Stacked: () => Stacked,
    WithFoot: () => WithFoot,
    default: () => SplitPane_stories_default
  });
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());

  // ds-shim:ds:Button
  var ds_Button_exports = {};
  __export(ds_Button_exports, {
    default: () => ds_Button_default
  });
  init_define_import_meta_env();
  __reExport(ds_Button_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_Button_default = g["Button"] !== void 0 ? g["Button"] : g;

  // ds-shim:ds:SearchInput
  var ds_SearchInput_exports = {};
  __export(ds_SearchInput_exports, {
    default: () => ds_SearchInput_default
  });
  init_define_import_meta_env();
  __reExport(ds_SearchInput_exports, __toESM(require_ds_raw()));
  var g2 = window.DevartUI;
  var ds_SearchInput_default = g2["SearchInput"] !== void 0 ? g2["SearchInput"] : g2;

  // ds-shim:ds:Typography
  var ds_Typography_exports = {};
  __export(ds_Typography_exports, {
    default: () => ds_Typography_default
  });
  init_define_import_meta_env();
  __reExport(ds_Typography_exports, __toESM(require_ds_raw()));
  var g3 = window.DevartUI;
  var ds_Typography_default = g3["Typography"] !== void 0 ? g3["Typography"] : g3;

  // ds-shim:ds:SplitPane
  var ds_SplitPane_exports = {};
  __export(ds_SplitPane_exports, {
    default: () => ds_SplitPane_default
  });
  init_define_import_meta_env();
  __reExport(ds_SplitPane_exports, __toESM(require_ds_raw()));
  var g4 = window.DevartUI;
  var ds_SplitPane_default = g4["SplitPane"] !== void 0 ? g4["SplitPane"] : g4;

  // src/components/SplitPane/SplitPane.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var TABLES = [
    "accounts",
    "campaigns",
    "charges",
    "companies",
    "contacts",
    "customers",
    "deals",
    "invoices",
    "line_items",
    "owners",
    "payments",
    "products",
    "subscriptions",
    "tickets"
  ];
  function Rows({
    picked,
    onPick
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { className: "flex flex-col", children: TABLES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        "aria-pressed": t === picked,
        onClick: () => onPick(t),
        className: "flex h-10 w-full items-center px-4 text-left text-ink-primary text-sm hover:bg-state-hover aria-pressed:bg-state-pressed",
        children: t
      }
    ) }, t)) });
  }
  function Demo({
    withFoot = false,
    pin
  }) {
    const [picked, setPicked] = (0, import_react.useState)("deals");
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rounded-lg border border-stroke bg-surface-card", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      ds_SplitPane_exports.SplitPane,
      {
        viewHeight: "32rem",
        pin,
        head: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "p-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_SearchInput_exports.SearchInput, { placeholder: "Search tables" }) }),
        list: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rows, { picked, onPick: setPicked }),
        foot: withFoot ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "border-stroke border-t p-3", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Button_exports.Button, { variant: "tertiary", size: "sm", children: "Add Table" }) }) : null,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex flex-col gap-2 p-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Typography_exports.Typography, { element: "h3", textStyle: "title16", textColor: "primary", children: picked }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Typography_exports.Typography, { element: "p", textStyle: "body14", textColor: "secondary", children: [
            "The columns of ",
            picked,
            " would be listed here."
          ] })
        ] })
      }
    ) });
  }
  var meta = {
    title: "Components/SplitPane",
    component: ds_SplitPane_exports.SplitPane,
    tags: ["autodocs"],
    args: { list: null, children: null },
    parameters: {
      docs: {
        description: {
          component: "A list beside what is picked in it. The list sits at a fixed width (20rem) and scrolls on its own, pinned between `stickyTop` and `stickyBottom`; its `head` and `foot` stay put; the content pane takes the rest and scrolls with the page. Below `md` the two stack."
        }
      }
    },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Demo, {})
  };
  var SplitPane_stories_default = meta;
  var Default = {};
  var WithFoot = { render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Demo, { withFoot: true }) };
  var PinContent = { render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Demo, { pin: "content" }) };
  var Stacked = {
    render: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Demo, {}),
    globals: { viewport: { value: "mobile1" } }
  };

  // .design-sync/.cache/previews/SplitPane.tsx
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
    compose(SplitPane_stories_exports, "Default")
  );
  var WithFoot2 = (
    /* With Foot */
    compose(SplitPane_stories_exports, "WithFoot")
  );
  var PinContent2 = (
    /* Pin Content */
    compose(SplitPane_stories_exports, "PinContent")
  );
  var Stacked2 = (
    /* Stacked */
    compose(SplitPane_stories_exports, "Stacked")
  );
  return __toCommonJS(SplitPane_exports);
})();
