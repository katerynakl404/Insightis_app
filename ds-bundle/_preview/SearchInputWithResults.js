"use strict";
var __dsPreview = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn2, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn2 && (res = (0, fn2[__getOwnPropNames(fn2)[0]])(fn2 = 0)), res;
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

  // .design-sync/.cache/previews/SearchInputWithResults.tsx
  var SearchInputWithResults_exports = {};
  __export(SearchInputWithResults_exports, {
    Default: () => Default2,
    KeepsText: () => KeepsText2,
    OutsideValue: () => OutsideValue2,
    ResetFromOutside: () => ResetFromOutside2,
    SubmitsForm: () => SubmitsForm2
  });
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);

  // src/components/SearchInput/SearchInputWithResults.stories.tsx
  var SearchInputWithResults_stories_exports = {};
  __export(SearchInputWithResults_stories_exports, {
    Default: () => Default,
    KeepsText: () => KeepsText,
    OutsideValue: () => OutsideValue,
    ResetFromOutside: () => ResetFromOutside,
    SubmitsForm: () => SubmitsForm,
    default: () => SearchInputWithResults_stories_default
  });
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());
  var import_test = __toESM(require_test());

  // ds-shim:ds:Button
  var ds_Button_exports = {};
  __export(ds_Button_exports, {
    default: () => ds_Button_default
  });
  init_define_import_meta_env();
  __reExport(ds_Button_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_Button_default = g["Button"] !== void 0 ? g["Button"] : g;

  // ds-shim:ds:Tooltip
  var ds_Tooltip_exports = {};
  __export(ds_Tooltip_exports, {
    default: () => ds_Tooltip_default
  });
  init_define_import_meta_env();
  __reExport(ds_Tooltip_exports, __toESM(require_ds_raw()));
  var g2 = window.DevartUI;
  var ds_Tooltip_default = g2["Tooltip"] !== void 0 ? g2["Tooltip"] : g2;

  // ds-shim:ds:Typography
  var ds_Typography_exports = {};
  __export(ds_Typography_exports, {
    default: () => ds_Typography_default
  });
  init_define_import_meta_env();
  __reExport(ds_Typography_exports, __toESM(require_ds_raw()));
  var g3 = window.DevartUI;
  var ds_Typography_default = g3["Typography"] !== void 0 ? g3["Typography"] : g3;

  // ds-shim:ds:SearchInput
  var ds_SearchInput_exports = {};
  __export(ds_SearchInput_exports, {
    default: () => ds_SearchInput_default
  });
  init_define_import_meta_env();
  __reExport(ds_SearchInput_exports, __toESM(require_ds_raw()));
  var g4 = window.DevartUI;
  var ds_SearchInput_default = g4["SearchInput"] !== void 0 ? g4["SearchInput"] : g4;

  // src/components/SearchInput/SearchInputWithResults.stories.tsx
  var import_jsx_runtime = __toESM(require_react_shim());
  var PEOPLE = [
    "Anna Shevchenko",
    "BI & Reporting Analysts",
    "David Miller",
    "External Contractors — Data Migration 2026",
    "Finance & Accounting — EMEA",
    "Iryna Bondar",
    "John Doe",
    "Maria Kovalenko",
    "Oleh Fesenko",
    "Platform Engineering",
    "Sales Operations",
    "Taras Melnyk"
  ].map((name, i) => ({ id: `p${i}`, label: name }));
  var meta = {
    title: "Compositions/SearchInputWithResults",
    component: ds_SearchInput_exports.SearchInputWithResults,
    tags: ["autodocs"],
    args: {
      placeholder: "Search users and groups…",
      emptyText: "No user or group matches",
      clearLabel: "Clear Search",
      size: "md",
      results: PEOPLE,
      onValueChange: (0, import_test.fn)(),
      onClear: (0, import_test.fn)(),
      onSelect: (0, import_test.fn)()
    },
    argTypes: {
      size: {
        control: "select",
        options: ["xs", "sm", "md", "lg", "xl"]
      },
      variant: {
        control: "inline-radio",
        options: ["outline"]
      },
      value: { control: false },
      results: { control: false },
      onValueChange: { control: false },
      onClear: { control: false },
      onSelect: { control: false },
      getResultLabel: { control: false },
      renderResult: { control: false },
      ref: { control: false, table: { disable: true } }
    },
    decorators: [
      (Story) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Tooltip_exports.TooltipProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Story, {}) })
    ]
  };
  var SearchInputWithResults_stories_default = meta;
  var matchPeople = (query) => PEOPLE.filter(
    (p) => p.label.toLowerCase().includes(query.trim().toLowerCase())
  );
  var usePeopleSearch = (args) => {
    const [value, setValue] = (0, import_react.useState)("");
    const props = {
      ...args,
      value,
      results: matchPeople(value),
      onValueChange: (next) => {
        setValue(next);
        args.onValueChange?.(next);
      },
      onClear: () => {
        setValue("");
        args.onClear?.();
      }
    };
    return { props, setValue };
  };
  var Default = {
    render: (args) => {
      const [picked, setPicked] = (0, import_react.useState)(null);
      const search = usePeopleSearch({
        ...args,
        onClear: () => {
          setPicked(null);
          args.onClear?.();
        },
        onSelect: (person) => {
          setPicked(person.label);
          args.onSelect?.(person);
        }
      });
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex w-96 flex-col gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_SearchInput_exports.SearchInputWithResults, { ...search.props }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Typography_exports.Typography, { variant: "p", textColor: "secondary", children: picked ? `Showing ${picked}` : "Type a name — try “a”." })
      ] });
    },
    play: async ({ canvas, userEvent }) => {
      const page = (0, import_test.within)(document.body);
      const field = canvas.getByPlaceholderText("Search users and groups…");
      await userEvent.click(field);
      await (0, import_test.expect)(page.queryByRole("listbox")).not.toBeInTheDocument();
      await userEvent.type(field, "a");
      const list = await page.findByRole("listbox");
      const [row] = (0, import_test.within)(list).getAllByRole("option");
      await (0, import_test.expect)(list.clientHeight / (row?.offsetHeight ?? 1)).toBeLessThan(8);
      await (0, import_test.expect)(list.scrollHeight).toBeGreaterThan(list.clientHeight);
      await userEvent.keyboard("{ArrowDown}{Enter}");
      await (0, import_test.expect)(field).toHaveValue("Anna Shevchenko");
      await (0, import_test.expect)(
        canvas.getByText("Showing Anna Shevchenko")
      ).toBeInTheDocument();
      await userEvent.clear(field);
      await userEvent.type(field, "zzz");
      await (0, import_test.expect)(
        await page.findByText("No user or group matches")
      ).toBeInTheDocument();
      await userEvent.click(canvas.getByRole("button", { name: "Clear Search" }));
      await (0, import_test.waitFor)(
        () => (0, import_test.expect)(page.queryByRole("listbox")).not.toBeInTheDocument()
      );
      await (0, import_test.expect)(field).toHaveFocus();
    }
  };
  var KeepsText = {
    render: (args) => {
      const search = usePeopleSearch(args);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "w-96", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_SearchInput_exports.SearchInputWithResults, { ...search.props }) });
    },
    play: async ({ args, canvas, userEvent }) => {
      const page = (0, import_test.within)(document.body);
      const field = canvas.getByPlaceholderText("Search users and groups…");
      await userEvent.type(field, "an");
      await page.findByRole("listbox");
      await userEvent.keyboard("{Escape}");
      await (0, import_test.waitFor)(
        () => (0, import_test.expect)(page.queryByRole("listbox")).not.toBeInTheDocument()
      );
      await (0, import_test.expect)(field, "Escape keeps the text").toHaveValue("an");
      await userEvent.tab();
      await (0, import_test.expect)(field).not.toHaveFocus();
      await (0, import_test.expect)(field, "leaving the field keeps the text").toHaveValue("an");
      await (0, import_test.expect)(
        canvas.getByRole("button", { name: "Clear Search" })
      ).toHaveFocus();
      await userEvent.keyboard("{Enter}");
      await (0, import_test.expect)(args.onClear).toHaveBeenCalledTimes(1);
      await (0, import_test.expect)(field, "Enter on the clear button clears").toHaveValue("");
      await (0, import_test.expect)(field).toHaveFocus();
      await userEvent.type(field, "an");
      await userEvent.keyboard("{Escape}");
      await userEvent.tab();
      await (0, import_test.expect)(
        canvas.getByRole("button", { name: "Clear Search" })
      ).toHaveFocus();
      await userEvent.keyboard(" ");
      await (0, import_test.expect)(args.onClear).toHaveBeenCalledTimes(2);
      await (0, import_test.expect)(field, "Space on the clear button clears").toHaveValue("");
      await (0, import_test.expect)(field).toHaveFocus();
    }
  };
  var ResetFromOutside = {
    render: (args) => {
      const search = usePeopleSearch(args);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex w-96 flex-col gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_SearchInput_exports.SearchInputWithResults, { ...search.props }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Button_exports.Button, { variant: "secondary", onClick: () => search.setValue(""), children: "Reset filters" })
      ] });
    },
    play: async ({ canvas, userEvent }) => {
      const field = canvas.getByPlaceholderText("Search users and groups…");
      await userEvent.type(field, "a");
      await (0, import_test.within)(document.body).findByRole("listbox");
      await userEvent.keyboard("{ArrowDown}{Enter}");
      await (0, import_test.expect)(field).toHaveValue("Anna Shevchenko");
      await userEvent.click(
        canvas.getByRole("button", { name: "Reset filters" })
      );
      await (0, import_test.waitFor)(() => (0, import_test.expect)(field).toHaveValue(""));
      await userEvent.type(field, "Anna Shevchenko");
      const list = await (0, import_test.within)(document.body).findByRole("listbox");
      await (0, import_test.expect)(
        (0, import_test.within)(list).getByRole("option", { name: "Anna Shevchenko" })
      ).toBeInTheDocument();
    }
  };
  var OutsideValue = {
    render: (args) => {
      const search = usePeopleSearch(args);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "flex w-96 flex-col gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_SearchInput_exports.SearchInputWithResults, { ...search.props }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_Button_exports.Button, { variant: "secondary", onClick: () => search.setValue("an"), children: "Apply saved filter" })
      ] });
    },
    play: async ({ canvas, userEvent }) => {
      const page = (0, import_test.within)(document.body);
      const field = canvas.getByPlaceholderText("Search users and groups…");
      await userEvent.type(field, "a");
      await page.findByRole("listbox");
      await userEvent.keyboard("{Backspace}");
      await (0, import_test.expect)(field).toHaveValue("");
      const apply = canvas.getByRole("button", { name: "Apply saved filter" });
      await userEvent.click(apply);
      await (0, import_test.expect)(field).toHaveValue("an");
      await new Promise((resolve) => setTimeout(resolve, 100));
      await (0, import_test.expect)(page.queryByRole("listbox")).not.toBeInTheDocument();
      await (0, import_test.expect)(apply).toHaveFocus();
    }
  };
  var onSubmit = (0, import_test.fn)().mockName("onSubmit");
  var SubmitsForm = {
    render: (args) => {
      const search = usePeopleSearch(args);
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "form",
        {
          "aria-label": "Directory search",
          className: "w-96",
          onSubmit: (event) => {
            event.preventDefault();
            onSubmit();
          },
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ds_SearchInput_exports.SearchInputWithResults, { ...search.props })
        }
      );
    },
    play: async ({ canvas, userEvent }) => {
      const page = (0, import_test.within)(document.body);
      const field = canvas.getByPlaceholderText("Search users and groups…");
      onSubmit.mockClear();
      await userEvent.type(field, "an");
      await page.findByRole("listbox");
      await userEvent.keyboard("{Enter}");
      await (0, import_test.expect)(onSubmit).toHaveBeenCalledTimes(1);
      await (0, import_test.waitFor)(
        () => (0, import_test.expect)(page.queryByRole("listbox")).not.toBeInTheDocument()
      );
      await userEvent.keyboard("{ArrowDown}");
      await page.findByRole("listbox");
      await userEvent.keyboard("{ArrowDown}{Enter}");
      await (0, import_test.expect)(field).toHaveValue("Anna Shevchenko");
      await (0, import_test.expect)(onSubmit, "picking does not submit").toHaveBeenCalledTimes(1);
    }
  };

  // .design-sync/.cache/previews/SearchInputWithResults.tsx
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
    compose(SearchInputWithResults_stories_exports, "Default")
  );
  var KeepsText2 = (
    /* Keeps Text */
    compose(SearchInputWithResults_stories_exports, "KeepsText")
  );
  var ResetFromOutside2 = (
    /* Reset From Outside */
    compose(SearchInputWithResults_stories_exports, "ResetFromOutside")
  );
  var OutsideValue2 = (
    /* Outside Value */
    compose(SearchInputWithResults_stories_exports, "OutsideValue")
  );
  var SubmitsForm2 = (
    /* Submits Form */
    compose(SearchInputWithResults_stories_exports, "SubmitsForm")
  );
  return __toCommonJS(SearchInputWithResults_exports);
})();
