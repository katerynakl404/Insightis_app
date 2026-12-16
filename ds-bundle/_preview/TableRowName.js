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
      function jsxs(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx2;
      module.exports.jsxs = jsxs;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs : jsx2)(t, p, k);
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

  // .design-sync/.cache/previews/TableRowName.tsx
  var TableRowName_exports = {};
  __export(TableRowName_exports, {
    Default: () => Default2,
    WithAside: () => WithAside2,
    WithLink: () => WithLink2,
    WithSecond: () => WithSecond2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/TableRowName/TableRowName.stories.tsx
  var TableRowName_stories_exports = {};
  __export(TableRowName_stories_exports, {
    Default: () => Default,
    WithAside: () => WithAside,
    WithLink: () => WithLink,
    WithSecond: () => WithSecond,
    default: () => TableRowName_stories_default
  });
  init_define_import_meta_env();

  // ds-shim:ds:Badge
  var ds_Badge_exports = {};
  __export(ds_Badge_exports, {
    default: () => ds_Badge_default
  });
  init_define_import_meta_env();
  __reExport(ds_Badge_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_Badge_default = g["Badge"] !== void 0 ? g["Badge"] : g;

  // ds-shim:ds:TableRowName
  var ds_TableRowName_exports = {};
  __export(ds_TableRowName_exports, {
    default: () => ds_TableRowName_default
  });
  init_define_import_meta_env();
  __reExport(ds_TableRowName_exports, __toESM(require_ds_raw()));
  var g2 = window.DevartUI;
  var ds_TableRowName_default = g2["TableRowName"] !== void 0 ? g2["TableRowName"] : g2;

  // src/components/TableRowName/TableRowName.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var meta = {
    title: "Components/TableRowName",
    component: ds_TableRowName_exports.TableRowName,
    tags: ["autodocs"],
    args: { name: "Main CRM" },
    decorators: [
      (Story) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "relative w-64", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {}) })
    ],
    parameters: {
      docs: {
        description: {
          component: "The name cell of a list row: `label14` in the primary ink, truncated with the whole name on hover. With `href` a real anchor stretched over the cell; `second` is the line under it; `children` stand beside the name and are never squeezed."
        }
      }
    }
  };
  var TableRowName_stories_default = meta;
  var Default = {};
  var WithLink = { args: { href: "#main-crm" } };
  var WithSecond = {
    args: { name: "deals", second: "from Deal · 12,480 rows" }
  };
  var WithAside = {
    args: {
      name: "A connection with a very long name that does not fit",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Badge_exports.Badge, { variant: "secondary", size: "sm", children: "Shared" })
    }
  };

  // .design-sync/.cache/previews/TableRowName.tsx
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
    compose(TableRowName_stories_exports, "Default")
  );
  var WithLink2 = (
    /* With Link */
    compose(TableRowName_stories_exports, "WithLink")
  );
  var WithSecond2 = (
    /* With Second */
    compose(TableRowName_stories_exports, "WithSecond")
  );
  var WithAside2 = (
    /* With Aside */
    compose(TableRowName_stories_exports, "WithAside")
  );
  return __toCommonJS(TableRowName_exports);
})();
