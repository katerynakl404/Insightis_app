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

  // sb-stub:storybook/test
  var require_test = __commonJS({
    "sb-stub:storybook/test"(exports, module) {
      init_define_import_meta_env();
      var inert = new Proxy(function() {
      }, { get: function(t, k) {
        if (k === "then") return void 0;
        if (k === "prototype") return t.prototype;
        if (k === "valueOf" || k === "toString" || k === Symbol.toPrimitive) return function() {
          return "";
        };
        return inert;
      }, apply: function() {
        return inert;
      }, construct: function() {
        return {};
      } });
      var m = {};
      "fn action actions expect userEvent within waitFor screen fireEvent spyOn mocked jest vi configureActions decorateAction setupWorker http HttpResponse graphql rest".split(" ").forEach(function(k) {
        m[k] = inert;
      });
      var def = function(p) {
        return p && p.children !== void 0 ? p.children : null;
      };
      Object.assign(def, m);
      module.exports = new Proxy(def, { get: function(t, k) {
        if (k === "then") return void 0;
        if (k === "prototype") return t.prototype;
        return k in m ? m[k] : k === "__esModule" ? void 0 : inert;
      } });
    }
  });

  // ds-raw:__ds_raw__
  var require_ds_raw = __commonJS({
    "ds-raw:__ds_raw__"(exports, module) {
      init_define_import_meta_env();
      module.exports = window.DevartUI;
    }
  });

  // .design-sync/.cache/previews/CopyButton.tsx
  var CopyButton_exports = {};
  __export(CopyButton_exports, {
    AnswersInTheControl: () => AnswersInTheControl2,
    BesideTheValue: () => BesideTheValue2,
    Default: () => Default2,
    Sizes: () => Sizes2,
    ValueReadAtThePress: () => ValueReadAtThePress2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/CopyButton/CopyButton.stories.tsx
  var CopyButton_stories_exports = {};
  __export(CopyButton_stories_exports, {
    AnswersInTheControl: () => AnswersInTheControl,
    BesideTheValue: () => BesideTheValue,
    Default: () => Default,
    Sizes: () => Sizes,
    ValueReadAtThePress: () => ValueReadAtThePress,
    default: () => CopyButton_stories_default
  });
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());
  var import_test = __toESM(require_test());

  // ds-shim:ds:Tooltip
  var ds_Tooltip_exports = {};
  __export(ds_Tooltip_exports, {
    default: () => ds_Tooltip_default
  });
  init_define_import_meta_env();
  __reExport(ds_Tooltip_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_Tooltip_default = g["Tooltip"] !== void 0 ? g["Tooltip"] : g;

  // ds-shim:ds:Typography
  var ds_Typography_exports = {};
  __export(ds_Typography_exports, {
    default: () => ds_Typography_default
  });
  init_define_import_meta_env();
  __reExport(ds_Typography_exports, __toESM(require_ds_raw()));
  var g2 = window.DevartUI;
  var ds_Typography_default = g2["Typography"] !== void 0 ? g2["Typography"] : g2;

  // ds-shim:ds:CopyButton
  var ds_CopyButton_exports = {};
  __export(ds_CopyButton_exports, {
    default: () => ds_CopyButton_default
  });
  init_define_import_meta_env();
  __reExport(ds_CopyButton_exports, __toESM(require_ds_raw()));
  var g3 = window.DevartUI;
  var ds_CopyButton_default = g3["CopyButton"] !== void 0 ? g3["CopyButton"] : g3;

  // src/components/CopyButton/CopyButton.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var KEY = "dvk_7f3a91c42e5d8b06";
  var MASKED = "dvk_••••••••••••86";
  var meta = {
    title: "Components/CopyButton",
    component: ds_CopyButton_exports.CopyButton,
    tags: ["autodocs"],
    args: { value: KEY, "aria-label": "Copy the API key" },
    argTypes: {
      value: { control: "text" },
      size: {
        control: "inline-radio",
        options: ["3xs", "2xs", "xs", "sm", "md"]
      },
      variant: {
        control: "inline-radio",
        options: ["tertiary", "secondary", "outline", "primary"]
      }
    },
    decorators: [
      (Story) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Tooltip_exports.TooltipProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {}) })
    ],
    parameters: {
      docs: {
        description: {
          component: "Copy one value, and say in the control that it happened: the glyph becomes a tick and the tooltip becomes “Copied” for two seconds, then both go back. The clipboard is invisible, so a press that reports nothing leaves the reader to paste somewhere and look. The answer is in the control that was pressed and never a toast — a notice over the page, for something the reader did on purpose and whose result they already know, is an interruption. `CodeBlock` renders this same control; anything else with a single value to copy — an API key, a connection string, an activation code — reaches it here."
        }
      }
    }
  };
  var CopyButton_stories_default = meta;
  var Default = {};
  var BesideTheValue = {
    render: (args) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: "flex min-h-8 w-80 items-center gap-2 rounded-md border border-stroke bg-surface-card2 ps-3 pe-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        ds_Typography_exports.Typography,
        {
          className: "min-w-0 truncate font-mono",
          element: "span",
          textStyle: "body14",
          children: MASKED
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ms-auto flex shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_CopyButton_exports.CopyButton, { ...args }) })
    ] })
  };
  var ValueReadAtThePress = {
    render: (args) => {
      const line = (0, import_react.useRef)(null);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex w-80 items-start gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Typography_exports.Typography, { element: "p", ref: line, textStyle: "body14", children: "North 412.6, West 287.3, South 154.9" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
          ds_CopyButton_exports.CopyButton,
          {
            ...args,
            "aria-label": "Copy the answer",
            value: () => line.current?.textContent ?? ""
          }
        )
      ] });
    }
  };
  var Sizes = {
    render: (args) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_CopyButton_exports.CopyButton, { ...args, size: "2xs" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_CopyButton_exports.CopyButton, { ...args, size: "xs" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_CopyButton_exports.CopyButton, { ...args, size: "sm" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_CopyButton_exports.CopyButton, { ...args, size: "sm", variant: "secondary" })
    ] })
  };
  var AnswersInTheControl = {
    play: async ({ canvas, userEvent }) => {
      const written = [];
      const real = Object.getOwnPropertyDescriptor(navigator, "clipboard");
      Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: {
          writeText: (text) => {
            written.push(text);
            return Promise.resolve();
          }
        }
      });
      try {
        await userEvent.click(
          canvas.getByRole("button", { name: "Copy the API key" })
        );
        await (0, import_test.waitFor)(() => (0, import_test.expect)(written).toEqual([KEY]));
        await (0, import_test.waitFor)(
          () => (0, import_test.expect)(canvas.getByRole("button", { name: "Copied" })).toBeVisible()
        );
      } finally {
        if (real) {
          Object.defineProperty(navigator, "clipboard", real);
        } else {
          Reflect.deleteProperty(navigator, "clipboard");
        }
      }
    }
  };

  // .design-sync/.cache/previews/CopyButton.tsx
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
    compose(CopyButton_stories_exports, "Default")
  );
  var BesideTheValue2 = (
    /* Beside The Value */
    compose(CopyButton_stories_exports, "BesideTheValue")
  );
  var ValueReadAtThePress2 = (
    /* Value Read At The Press */
    compose(CopyButton_stories_exports, "ValueReadAtThePress")
  );
  var Sizes2 = (
    /* Sizes */
    compose(CopyButton_stories_exports, "Sizes")
  );
  var AnswersInTheControl2 = (
    /* Answers In The Control */
    compose(CopyButton_stories_exports, "AnswersInTheControl")
  );
  return __toCommonJS(CopyButton_exports);
})();
