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

  // .design-sync/.cache/previews/SortableList.tsx
  var SortableList_exports = {};
  __export(SortableList_exports, {
    Default: () => Default2,
    InATable: () => InATable2,
    LockedRows: () => LockedRows2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/SortableList/SortableList.stories.tsx
  var SortableList_stories_exports = {};
  __export(SortableList_stories_exports, {
    Default: () => Default,
    InATable: () => InATable,
    LockedRows: () => LockedRows,
    default: () => SortableList_stories_default
  });
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());

  // ds-shim:ds:Badge
  var ds_Badge_exports = {};
  __export(ds_Badge_exports, {
    default: () => ds_Badge_default
  });
  init_define_import_meta_env();
  __reExport(ds_Badge_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_Badge_default = g["Badge"] !== void 0 ? g["Badge"] : g;

  // ds-shim:ds:Table
  var ds_Table_exports = {};
  __export(ds_Table_exports, {
    default: () => ds_Table_default
  });
  init_define_import_meta_env();
  __reExport(ds_Table_exports, __toESM(require_ds_raw()));
  var g2 = window.DevartUI;
  var ds_Table_default = g2["Table"] !== void 0 ? g2["Table"] : g2;

  // ds-shim:ds:Tooltip
  var ds_Tooltip_exports = {};
  __export(ds_Tooltip_exports, {
    default: () => ds_Tooltip_default
  });
  init_define_import_meta_env();
  __reExport(ds_Tooltip_exports, __toESM(require_ds_raw()));
  var g3 = window.DevartUI;
  var ds_Tooltip_default = g3["Tooltip"] !== void 0 ? g3["Tooltip"] : g3;

  // ds-shim:ds:Typography
  var ds_Typography_exports = {};
  __export(ds_Typography_exports, {
    default: () => ds_Typography_default
  });
  init_define_import_meta_env();
  __reExport(ds_Typography_exports, __toESM(require_ds_raw()));
  var g4 = window.DevartUI;
  var ds_Typography_default = g4["Typography"] !== void 0 ? g4["Typography"] : g4;

  // ds-shim:ds:SortableList
  var ds_SortableList_exports = {};
  __export(ds_SortableList_exports, {
    default: () => ds_SortableList_default
  });
  init_define_import_meta_env();
  __reExport(ds_SortableList_exports, __toESM(require_ds_raw()));
  var g5 = window.DevartUI;
  var ds_SortableList_default = g5["SortableList"] !== void 0 ? g5["SortableList"] : g5;

  // src/components/SortableList/SortableList.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var meta = {
    title: "Components/SortableList",
    component: ds_SortableList_exports.SortableList,
    tags: ["autodocs"],
    decorators: [
      (Story) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Tooltip_exports.TooltipProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-md", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {}) }) })
    ],
    parameters: { layout: "padded" }
  };
  var SortableList_stories_default = meta;
  var steps = [
    { id: "a", text: "Summarise last week’s revenue" },
    { id: "b", text: "Compare it with the same week a year ago" },
    { id: "c", text: "List the three largest accounts" },
    { id: "d", text: "Draft the note to finance" }
  ];
  var moved = (list, from, to) => {
    const next = [...list];
    const [item] = next.splice(from, 1);
    if (item !== void 0) next.splice(to, 0, item);
    return next;
  };
  var Row = ({ step, handle }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex items-center gap-2 px-2 py-1.5", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "flex w-6 shrink-0 justify-center", children: handle }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Typography_exports.Typography, { textStyle: "body14", className: "min-w-0 flex-1 truncate", children: step.text }),
    step.locked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Badge_exports.Badge, { variant: "secondary", children: "Pinned" }) : null
  ] });
  var args = {
    items: steps,
    onReorder: () => {
    },
    renderItem: () => null
  };
  var Default = {
    args,
    render: () => {
      const [items, setItems] = (0, import_react.useState)(steps);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        ds_SortableList_exports.SortableList,
        {
          "aria-label": "Queued questions",
          items,
          onReorder: (from, to) => setItems((list) => moved(list, from, to)),
          renderItem: (step, _index, handle) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            Row,
            {
              step,
              handle: handle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                ds_SortableList_exports.SortHandle,
                {
                  "aria-label": `Drag to reorder ${step.text}`,
                  ...handle
                }
              ) : null
            }
          )
        }
      );
    }
  };
  var LockedRows = {
    args,
    render: () => {
      const [items, setItems] = (0, import_react.useState)([
        { id: "p", text: "Always first", locked: true },
        ...steps
      ]);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        ds_SortableList_exports.SortableList,
        {
          "aria-label": "Queued questions",
          items,
          canMove: (index) => !items[index]?.locked,
          onReorder: (from, to) => setItems((list) => moved(list, from, to)),
          renderItem: (step, _index, handle) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            Row,
            {
              step,
              handle: handle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_SortableList_exports.SortHandle, { ...handle }) : null
            }
          )
        }
      );
    }
  };
  var InATable = {
    args,
    decorators: [
      (Story) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "max-w-2xl", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {}) })
    ],
    render: () => {
      const [rows, setRows] = (0, import_react.useState)([
        {
          id: "internal",
          name: "Internal",
          type: "Internal",
          active: true,
          builtIn: true
        },
        { id: "1", name: "Corporate directory", type: "LDAP", active: true },
        { id: "2", name: "Branch office", type: "LDAP", active: true },
        { id: "3", name: "Partner directory", type: "LDAP", active: true },
        { id: "4", name: "Microsoft Entra ID", type: "Entra ID", active: false }
      ]);
      const canMove = (index) => Boolean(rows[index]?.active && !rows[index]?.builtIn);
      const { containerRef, getRowProps, getHandleProps } = (0, ds_SortableList_exports.useSortable)({
        canMove,
        onReorder: (from, to) => setRows((list) => moved(list, from, to))
      });
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.Table, { layout: "fixed", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.TableRow, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { className: "w-10 pe-0", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: "Reorder" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { width: "sm", children: "Priority" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { children: "Source" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableHead, { width: "md", children: "Type" })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableBody, { ref: containerRef, children: rows.map((row, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ds_Table_exports.TableRow, { tabIndex: 0, ...getRowProps(index, row.id), children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableSortCell, { children: canMove(index) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            ds_SortableList_exports.SortHandle,
            {
              "aria-label": `Drag to reorder ${row.name}`,
              ...getHandleProps(index)
            }
          ) : null }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableCell, { children: row.active ? index : "—" }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableCell, { children: row.name }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Table_exports.TableCell, { children: row.type })
        ] }, row.id)) })
      ] });
    }
  };

  // .design-sync/.cache/previews/SortableList.tsx
  function compose(S, key) {
    const meta2 = S.default ?? {};
    const st = S[key];
    const args2 = { ...meta2.args ?? {}, ...st && st.args ? st.args : {} };
    const at = { ...meta2.argTypes ?? {}, ...st && st.argTypes ? st.argTypes : {} };
    for (const k of Object.keys(args2)) {
      const m = at[k] && at[k].mapping;
      if (m && typeof m === "object" && args2[k] in m) args2[k] = m[args2[k]];
    }
    const title = typeof meta2.title === "string" ? meta2.title : "";
    const ctx = {
      args: args2,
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
    if (st && typeof st.render === "function") render = () => st.render(args2, ctx);
    else if (typeof st === "function") render = () => st(args2, ctx);
    else if (typeof meta2.render === "function") render = () => meta2.render(args2, ctx);
    else {
      const C = st && st.component || meta2.component;
      if (C) render = () => React.createElement(C, args2);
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
    compose(SortableList_stories_exports, "Default")
  );
  var LockedRows2 = (
    /* Locked Rows */
    compose(SortableList_stories_exports, "LockedRows")
  );
  var InATable2 = (
    /* In A Table */
    compose(SortableList_stories_exports, "InATable")
  );
  return __toCommonJS(SortableList_exports);
})();
