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
      function jsx11(t, p, k) {
        var c = p && p.children;
        return c === void 0 ? R.createElement(t, np(p, k)) : R.createElement(t, np(p, k), c);
      }
      function jsxs5(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx11;
      module.exports.jsxs = jsxs5;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs5 : jsx11)(t, p, k);
      };
      module.exports.Fragment = R.Fragment;
    }
  });

  // shim:react-dom-shim
  var require_react_dom_shim = __commonJS({
    "shim:react-dom-shim"(exports, module) {
      init_define_import_meta_env();
      var D = window.ReactDOM;
      var n = function() {
      };
      module.exports = Object.assign({ preload: n, preinit: n, preconnect: n, prefetchDNS: n, preloadModule: n, preinitModule: n }, D);
    }
  });

  // ds-raw:__ds_raw__
  var require_ds_raw = __commonJS({
    "ds-raw:__ds_raw__"(exports, module) {
      init_define_import_meta_env();
      module.exports = window.DevartUI;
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

  // .design-sync/.cache/previews/Sidebar.tsx
  var Sidebar_exports = {};
  __export(Sidebar_exports, {
    AppShell: () => AppShell2,
    ChatItemStates: () => ChatItemStates2,
    ChatItemsOnAPhone: () => ChatItemsOnAPhone2,
    CollapsedIcon: () => CollapsedIcon2,
    Expanded: () => Expanded2,
    FloatingVariant: () => FloatingVariant2,
    FooterRows: () => FooterRows2,
    InsetVariant: () => InsetVariant2,
    LeavingThePhoneLayout: () => LeavingThePhoneLayout2,
    MobileOverlay: () => MobileOverlay2,
    NestedGroup: () => NestedGroup2,
    Page: () => Page2,
    RowStates: () => RowStates2,
    WithPromo: () => WithPromo2
  });
  init_define_import_meta_env();
  var React18 = __toESM(require_react_shim(), 1);

  // changes/components/Sidebar.stories.tsx
  var Sidebar_stories_exports = {};
  __export(Sidebar_stories_exports, {
    Page: () => Page,
    default: () => Sidebar_stories_default
  });
  init_define_import_meta_env();

  // node_modules/.pnpm/@radix-ui+react-tooltip@1.2_a9853968d49b444bec3ceccc37be5362/node_modules/@radix-ui/react-tooltip/dist/index.mjs
  init_define_import_meta_env();
  var React17 = __toESM(require_react_shim(), 1);

  // node_modules/.pnpm/@radix-ui+primitive@1.1.7/node_modules/@radix-ui/primitive/dist/index.mjs
  init_define_import_meta_env();
  var __defProp2 = Object.defineProperty;
  var __name = (target, value) => __defProp2(target, "name", { value, configurable: true });
  var canUseDOM = !!(typeof window !== "undefined" && window.document && window.document.createElement);
  function composeEventHandlers(originalEventHandler, ourEventHandler, { checkForDefaultPrevented = true } = {}) {
    return /* @__PURE__ */ __name(function handleEvent(event) {
      originalEventHandler?.(event);
      if (checkForDefaultPrevented === false || !event || !event.defaultPrevented) {
        return ourEventHandler?.(event);
      }
    }, "handleEvent");
  }
  __name(composeEventHandlers, "composeEventHandlers");
  function getOwnerWindow(element) {
    if (!canUseDOM) {
      throw new Error("Cannot access window outside of the DOM");
    }
    return element?.ownerDocument?.defaultView ?? window;
  }
  __name(getOwnerWindow, "getOwnerWindow");
  function getOwnerDocument(element) {
    if (!canUseDOM) {
      throw new Error("Cannot access document outside of the DOM");
    }
    return element?.ownerDocument ?? document;
  }
  __name(getOwnerDocument, "getOwnerDocument");
  function getActiveElement(node, activeDescendant = false) {
    const { activeElement } = getOwnerDocument(node);
    if (!activeElement?.nodeName) {
      return null;
    }
    if (isFrame(activeElement) && activeElement.contentDocument) {
      return getActiveElement(activeElement.contentDocument.body, activeDescendant);
    }
    if (activeDescendant) {
      const id = activeElement.getAttribute("aria-activedescendant");
      if (id) {
        const element = getOwnerDocument(activeElement).getElementById(id);
        if (element) {
          return element;
        }
      }
    }
    return activeElement;
  }
  __name(getActiveElement, "getActiveElement");
  function isFrame(element) {
    return element.tagName === "IFRAME";
  }
  __name(isFrame, "isFrame");

  // node_modules/.pnpm/@radix-ui+react-compose-ref_1d06055d30f45735d5b8d0c30b460c5f/node_modules/@radix-ui/react-compose-refs/dist/index.mjs
  init_define_import_meta_env();
  var React = __toESM(require_react_shim(), 1);
  var __defProp3 = Object.defineProperty;
  var __name2 = (target, value) => __defProp3(target, "name", { value, configurable: true });
  function setRef(ref, value) {
    if (typeof ref === "function") {
      return ref(value);
    } else if (ref !== null && ref !== void 0) {
      ref.current = value;
    }
  }
  __name2(setRef, "setRef");
  function composeRefs(...refs) {
    return (node) => {
      let hasCleanup = false;
      const cleanups = refs.map((ref) => {
        const cleanup = setRef(ref, node);
        if (!hasCleanup && typeof cleanup == "function") {
          hasCleanup = true;
        }
        return cleanup;
      });
      if (hasCleanup) {
        return () => {
          for (let i = 0; i < cleanups.length; i++) {
            const cleanup = cleanups[i];
            if (typeof cleanup == "function") {
              cleanup();
            } else {
              setRef(refs[i], null);
            }
          }
        };
      }
    };
  }
  __name2(composeRefs, "composeRefs");
  function useComposedRefs(...refs) {
    return React.useCallback(composeRefs(...refs), refs);
  }
  __name2(useComposedRefs, "useComposedRefs");

  // node_modules/.pnpm/@radix-ui+react-context@1.2_9beb314c9ac4f0935db6a90b1b20822a/node_modules/@radix-ui/react-context/dist/index.mjs
  init_define_import_meta_env();
  var React2 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime = __toESM(require_react_shim(), 1);
  var __defProp4 = Object.defineProperty;
  var __name3 = (target, value) => __defProp4(target, "name", { value, configurable: true });
  // @__NO_SIDE_EFFECTS__
  function createContext2(rootComponentName, defaultContext) {
    const Context = React2.createContext(defaultContext);
    Context.displayName = rootComponentName + "Context";
    const Provider2 = /* @__PURE__ */ __name3((props) => {
      const { children, ...context } = props;
      const value = React2.useMemo(() => context, Object.values(context));
      return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context.Provider, { value, children });
    }, "Provider");
    Provider2.displayName = rootComponentName + "Provider";
    function useContext22(consumerName, options = {}) {
      const { optional = false } = options;
      const context = React2.useContext(Context);
      if (context) return context;
      if (defaultContext !== void 0) return defaultContext;
      if (optional) return void 0;
      throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
    }
    __name3(useContext22, "useContext");
    return [Provider2, useContext22];
  }
  __name3(createContext2, "createContext");
  // @__NO_SIDE_EFFECTS__
  function createContextScope(scopeName, createContextScopeDeps = []) {
    let defaultContexts = [];
    function createContext32(rootComponentName, defaultContext) {
      const BaseContext = React2.createContext(defaultContext);
      BaseContext.displayName = rootComponentName + "Context";
      const index2 = defaultContexts.length;
      defaultContexts = [...defaultContexts, defaultContext];
      const Provider2 = /* @__PURE__ */ __name3((props) => {
        const { scope, children, ...context } = props;
        const Context = scope?.[scopeName]?.[index2] || BaseContext;
        const value = React2.useMemo(() => context, Object.values(context));
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Context.Provider, { value, children });
      }, "Provider");
      Provider2.displayName = rootComponentName + "Provider";
      function useContext22(consumerName, scope, options = {}) {
        const { optional = false } = options;
        const Context = scope?.[scopeName]?.[index2] || BaseContext;
        const context = React2.useContext(Context);
        if (context) return context;
        if (defaultContext !== void 0) return defaultContext;
        if (optional) return void 0;
        throw new Error(`\`${consumerName}\` must be used within \`${rootComponentName}\``);
      }
      __name3(useContext22, "useContext");
      return [Provider2, useContext22];
    }
    __name3(createContext32, "createContext");
    const createScope = /* @__PURE__ */ __name3(() => {
      const scopeContexts = defaultContexts.map((defaultContext) => {
        return React2.createContext(defaultContext);
      });
      return /* @__PURE__ */ __name3(function useScope(scope) {
        const contexts = scope?.[scopeName] || scopeContexts;
        return React2.useMemo(
          () => ({ [`__scope${scopeName}`]: { ...scope, [scopeName]: contexts } }),
          [scope, contexts]
        );
      }, "useScope");
    }, "createScope");
    createScope.scopeName = scopeName;
    return [createContext32, composeContextScopes(createScope, ...createContextScopeDeps)];
  }
  __name3(createContextScope, "createContextScope");
  function composeContextScopes(...scopes) {
    const baseScope = scopes[0];
    if (scopes.length === 1) return baseScope;
    const createScope = /* @__PURE__ */ __name3(() => {
      const scopeHooks = scopes.map((createScope2) => ({
        useScope: createScope2(),
        scopeName: createScope2.scopeName
      }));
      return /* @__PURE__ */ __name3(function useComposedScopes(overrideScopes) {
        const nextScopes = scopeHooks.reduce((nextScopes2, { useScope, scopeName }) => {
          const scopeProps = useScope(overrideScopes);
          const currentScope = scopeProps[`__scope${scopeName}`];
          return { ...nextScopes2, ...currentScope };
        }, {});
        return React2.useMemo(() => ({ [`__scope${baseScope.scopeName}`]: nextScopes }), [nextScopes]);
      }, "useComposedScopes");
    }, "createScope");
    createScope.scopeName = baseScope.scopeName;
    return createScope;
  }
  __name3(composeContextScopes, "composeContextScopes");

  // node_modules/.pnpm/@radix-ui+react-dismissable_63d83a7d3b4f9e2b0ed627cec6beace0/node_modules/@radix-ui/react-dismissable-layer/dist/index.mjs
  init_define_import_meta_env();
  var React6 = __toESM(require_react_shim(), 1);

  // node_modules/.pnpm/@radix-ui+react-primitive@2_a03e68b1b407509d751dba07063ae07b/node_modules/@radix-ui/react-primitive/dist/index.mjs
  init_define_import_meta_env();
  var React4 = __toESM(require_react_shim(), 1);
  var ReactDOM = __toESM(require_react_dom_shim(), 1);

  // node_modules/.pnpm/@radix-ui+react-slot@1.3.3_@types+react@19.3.0_react@19.3.0/node_modules/@radix-ui/react-slot/dist/index.mjs
  init_define_import_meta_env();
  var React3 = __toESM(require_react_shim(), 1);
  var __defProp5 = Object.defineProperty;
  var __name4 = (target, value) => __defProp5(target, "name", { value, configurable: true });
  // @__NO_SIDE_EFFECTS__
  function createSlot(ownerName) {
    const Slot2 = React3.forwardRef((props, forwardedRef) => {
      let { children, ...slotProps } = props;
      let slottableElement = null;
      let hasSlottable = false;
      const newChildren = [];
      if (isLazyComponent(children) && typeof use === "function") {
        children = use(children._payload);
      }
      React3.Children.forEach(children, (maybeSlottable) => {
        if (isSlottable(maybeSlottable)) {
          hasSlottable = true;
          const slottable = maybeSlottable;
          let child = "child" in slottable.props ? slottable.props.child : slottable.props.children;
          if (isLazyComponent(child) && typeof use === "function") {
            child = use(child._payload);
          }
          slottableElement = getSlottableElementFromSlottable(slottable, child);
          newChildren.push(slottableElement?.props?.children);
        } else {
          newChildren.push(maybeSlottable);
        }
      });
      if (slottableElement) {
        slottableElement = React3.cloneElement(slottableElement, void 0, newChildren);
      } else if (
        // A `Slottable` was found but it didn't resolve to a single element (e.g.
        // it wrapped multiple elements, text, or a render-prop `child` that
        // wasn't an element). Don't fall back to treating the `Slottable` wrapper
        // itself as the slot target — throw a descriptive error below instead.
        !hasSlottable && React3.Children.count(children) === 1 && React3.isValidElement(children)
      ) {
        slottableElement = children;
      }
      const slottableElementRef = slottableElement ? getElementRef(slottableElement) : void 0;
      const composedRef = useComposedRefs(forwardedRef, slottableElementRef);
      if (!slottableElement) {
        if (children || children === 0) {
          throw new Error(
            hasSlottable ? createSlottableError(ownerName) : createSlotError(ownerName)
          );
        }
        return children;
      }
      const mergedProps = mergeProps(slotProps, slottableElement.props ?? {});
      if (slottableElement.type !== React3.Fragment) {
        mergedProps.ref = forwardedRef ? composedRef : slottableElementRef;
      }
      return React3.cloneElement(slottableElement, mergedProps);
    });
    Slot2.displayName = `${ownerName}.Slot`;
    return Slot2;
  }
  __name4(createSlot, "createSlot");
  var SLOTTABLE_IDENTIFIER = /* @__PURE__ */ Symbol.for("radix.slottable");
  // @__NO_SIDE_EFFECTS__
  function createSlottable(ownerName) {
    const Slottable2 = /* @__PURE__ */ __name4((props) => "child" in props ? props.children(props.child) : props.children, "Slottable");
    Slottable2.displayName = `${ownerName}.Slottable`;
    Slottable2.__radixId = SLOTTABLE_IDENTIFIER;
    return Slottable2;
  }
  __name4(createSlottable, "createSlottable");
  var getSlottableElementFromSlottable = /* @__PURE__ */ __name4((slottable, child) => {
    if ("child" in slottable.props) {
      const child2 = slottable.props.child;
      if (!React3.isValidElement(child2)) return null;
      return React3.cloneElement(child2, void 0, slottable.props.children(child2.props.children));
    }
    return React3.isValidElement(child) ? child : null;
  }, "getSlottableElementFromSlottable");
  function mergeProps(slotProps, childProps) {
    const overrideProps = { ...childProps };
    for (const propName in childProps) {
      const slotPropValue = slotProps[propName];
      const childPropValue = childProps[propName];
      const isHandler = /^on[A-Z]/.test(propName);
      if (isHandler) {
        if (slotPropValue && childPropValue) {
          overrideProps[propName] = (...args) => {
            const result = childPropValue(...args);
            slotPropValue(...args);
            return result;
          };
        } else if (slotPropValue) {
          overrideProps[propName] = slotPropValue;
        }
      } else if (propName === "style") {
        overrideProps[propName] = { ...slotPropValue, ...childPropValue };
      } else if (propName === "className") {
        overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
      }
    }
    return { ...slotProps, ...overrideProps };
  }
  __name4(mergeProps, "mergeProps");
  function getElementRef(element) {
    let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
    let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
    if (mayWarn) {
      return element.ref;
    }
    getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
    mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
    if (mayWarn) {
      return element.props.ref;
    }
    return element.props.ref || element.ref;
  }
  __name4(getElementRef, "getElementRef");
  function isSlottable(child) {
    return React3.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
  }
  __name4(isSlottable, "isSlottable");
  var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
  function isLazyComponent(element) {
    return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
  }
  __name4(isLazyComponent, "isLazyComponent");
  function isPromiseLike(value) {
    return typeof value === "object" && value !== null && "then" in value;
  }
  __name4(isPromiseLike, "isPromiseLike");
  var createSlotError = /* @__PURE__ */ __name4((ownerName) => {
    return `${ownerName} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`;
  }, "createSlotError");
  var createSlottableError = /* @__PURE__ */ __name4((ownerName) => {
    return `${ownerName} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`;
  }, "createSlottableError");
  var use = React3[" use ".trim().toString()];

  // node_modules/.pnpm/@radix-ui+react-primitive@2_a03e68b1b407509d751dba07063ae07b/node_modules/@radix-ui/react-primitive/dist/index.mjs
  var import_jsx_runtime2 = __toESM(require_react_shim(), 1);
  var __defProp6 = Object.defineProperty;
  var __name5 = (target, value) => __defProp6(target, "name", { value, configurable: true });
  var NODES = [
    "a",
    "button",
    "div",
    "form",
    "h2",
    "h3",
    "img",
    "input",
    "label",
    "li",
    "nav",
    "ol",
    "p",
    "select",
    "span",
    "svg",
    "ul"
  ];
  var Primitive = NODES.reduce((primitive, node) => {
    const Slot = createSlot(`Primitive.${node}`);
    const Node2 = React4.forwardRef((props, forwardedRef) => {
      const { asChild, ...primitiveProps } = props;
      const Comp = asChild ? Slot : node;
      if (typeof window !== "undefined") {
        window[/* @__PURE__ */ Symbol.for("radix-ui")] = true;
      }
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Comp, { ...primitiveProps, ref: forwardedRef });
    });
    Node2.displayName = `Primitive.${node}`;
    return { ...primitive, [node]: Node2 };
  }, {});
  function dispatchDiscreteCustomEvent(target, event) {
    if (target) ReactDOM.flushSync(() => target.dispatchEvent(event));
  }
  __name5(dispatchDiscreteCustomEvent, "dispatchDiscreteCustomEvent");

  // node_modules/.pnpm/@radix-ui+react-use-callbac_ab7b118ec0a4967817c36705b1dd9e8f/node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
  init_define_import_meta_env();
  var React5 = __toESM(require_react_shim(), 1);
  var __defProp7 = Object.defineProperty;
  var __name6 = (target, value) => __defProp7(target, "name", { value, configurable: true });
  function useCallbackRef(callback) {
    const callbackRef = React5.useRef(callback);
    React5.useEffect(() => {
      callbackRef.current = callback;
    });
    return React5.useMemo(() => ((...args) => callbackRef.current?.(...args)), []);
  }
  __name6(useCallbackRef, "useCallbackRef");

  // node_modules/.pnpm/@radix-ui+react-dismissable_63d83a7d3b4f9e2b0ed627cec6beace0/node_modules/@radix-ui/react-dismissable-layer/dist/index.mjs
  var import_jsx_runtime3 = __toESM(require_react_shim(), 1);
  var __defProp8 = Object.defineProperty;
  var __name7 = (target, value) => __defProp8(target, "name", { value, configurable: true });
  var CONTEXT_UPDATE = "dismissableLayer.update";
  var POINTER_DOWN_OUTSIDE = "dismissableLayer.pointerDownOutside";
  var FOCUS_OUTSIDE = "dismissableLayer.focusOutside";
  var originalBodyPointerEvents;
  var DismissableLayerContext = React6.createContext({
    layers: /* @__PURE__ */ new Set(),
    layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
    branches: /* @__PURE__ */ new Set(),
    // Outside elements that belong to a layer's own dismiss affordance (eg, a
    // dialog overlay). Pressing them should dismiss the layer regardless of
    // whether or not they stop propagation.
    //
    // See https://github.com/radix-ui/primitives/issues/3346
    dismissableSurfaces: /* @__PURE__ */ new Set()
  });
  var DismissableLayer = /* @__PURE__ */ React6.forwardRef(
    // blank line to reduce diff noise
    /* @__PURE__ */ __name7(function DismissableLayer2(props, forwardedRef) {
      const {
        disableOutsidePointerEvents = false,
        deferPointerDownOutside = false,
        onEscapeKeyDown,
        onPointerDownOutside,
        onFocusOutside,
        onInteractOutside,
        onDismiss,
        ...layerProps
      } = props;
      const context = React6.useContext(DismissableLayerContext);
      const [node, setNode] = React6.useState(null);
      const ownerDocument = node?.ownerDocument ?? globalThis?.document;
      const [, force] = React6.useState({});
      const composedRefs = useComposedRefs(forwardedRef, setNode);
      const layers = Array.from(context.layers);
      const [highestLayerWithOutsidePointerEventsDisabled] = [
        ...context.layersWithOutsidePointerEventsDisabled
      ].slice(-1);
      const highestLayerWithOutsidePointerEventsDisabledIndex = highestLayerWithOutsidePointerEventsDisabled ? layers.indexOf(highestLayerWithOutsidePointerEventsDisabled) : -1;
      const index2 = node ? layers.indexOf(node) : -1;
      const isBodyPointerEventsDisabled = context.layersWithOutsidePointerEventsDisabled.size > 0;
      const isPointerEventsEnabled = index2 >= highestLayerWithOutsidePointerEventsDisabledIndex;
      const isDeferredPointerDownOutsideRef = React6.useRef(false);
      const pointerDownOutside = usePointerDownOutside(
        (event) => {
          onPointerDownOutside?.(event);
          onInteractOutside?.(event);
          if (!event.defaultPrevented) onDismiss?.();
        },
        {
          ownerDocument,
          deferPointerDownOutside,
          isDeferredPointerDownOutsideRef,
          dismissableSurfaces: context.dismissableSurfaces,
          shouldHandlePointerDownOutside: React6.useCallback(
            (target) => {
              if (!(target instanceof Node)) {
                return false;
              }
              const isPointerDownOnBranch = [...context.branches].some(
                (branch) => branch.contains(target)
              );
              return isPointerEventsEnabled && !isPointerDownOnBranch;
            },
            [context.branches, isPointerEventsEnabled]
          )
        }
      );
      const focusOutside = useFocusOutside((event) => {
        if (deferPointerDownOutside && isDeferredPointerDownOutsideRef.current) {
          return;
        }
        const target = event.target;
        const isFocusInBranch = [...context.branches].some((branch) => branch.contains(target));
        if (isFocusInBranch) return;
        onFocusOutside?.(event);
        onInteractOutside?.(event);
        if (!event.defaultPrevented) onDismiss?.();
      }, ownerDocument);
      const isHighestLayer = node ? index2 === layers.length - 1 : false;
      const handleKeyDown = useCallbackRef((event) => {
        if (event.key !== "Escape") {
          return;
        }
        onEscapeKeyDown?.(event);
        if (!event.defaultPrevented && onDismiss) {
          event.preventDefault();
          onDismiss();
        }
      });
      React6.useEffect(() => {
        if (!isHighestLayer) {
          return;
        }
        ownerDocument.addEventListener("keydown", handleKeyDown, { capture: true });
        return () => ownerDocument.removeEventListener("keydown", handleKeyDown, { capture: true });
      }, [ownerDocument, isHighestLayer, handleKeyDown]);
      React6.useEffect(() => {
        if (!node) return;
        if (disableOutsidePointerEvents) {
          if (context.layersWithOutsidePointerEventsDisabled.size === 0) {
            originalBodyPointerEvents = ownerDocument.body.style.pointerEvents;
            ownerDocument.body.style.pointerEvents = "none";
          }
          context.layersWithOutsidePointerEventsDisabled.add(node);
        }
        context.layers.add(node);
        dispatchUpdate();
        return () => {
          if (disableOutsidePointerEvents) {
            context.layersWithOutsidePointerEventsDisabled.delete(node);
            if (context.layersWithOutsidePointerEventsDisabled.size === 0) {
              ownerDocument.body.style.pointerEvents = originalBodyPointerEvents;
            }
          }
        };
      }, [node, ownerDocument, disableOutsidePointerEvents, context]);
      React6.useEffect(() => {
        return () => {
          if (!node) return;
          context.layers.delete(node);
          context.layersWithOutsidePointerEventsDisabled.delete(node);
          dispatchUpdate();
        };
      }, [node, context]);
      React6.useEffect(() => {
        const handleUpdate = /* @__PURE__ */ __name7(() => force({}), "handleUpdate");
        document.addEventListener(CONTEXT_UPDATE, handleUpdate);
        return () => document.removeEventListener(CONTEXT_UPDATE, handleUpdate);
      }, []);
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        Primitive.div,
        {
          ...layerProps,
          ref: composedRefs,
          style: {
            pointerEvents: isBodyPointerEventsDisabled ? isPointerEventsEnabled ? "auto" : "none" : void 0,
            ...props.style
          },
          onFocusCapture: composeEventHandlers(props.onFocusCapture, focusOutside.onFocusCapture),
          onBlurCapture: composeEventHandlers(props.onBlurCapture, focusOutside.onBlurCapture),
          onPointerDownCapture: composeEventHandlers(
            props.onPointerDownCapture,
            pointerDownOutside.onPointerDownCapture
          )
        }
      );
    }, "DismissableLayer")
  );
  function useDismissableLayerSurface() {
    const context = React6.useContext(DismissableLayerContext);
    const [node, setNode] = React6.useState(null);
    React6.useEffect(() => {
      if (!node) {
        return;
      }
      context.dismissableSurfaces.add(node);
      return () => {
        context.dismissableSurfaces.delete(node);
      };
    }, [node, context.dismissableSurfaces]);
    return setNode;
  }
  __name7(useDismissableLayerSurface, "useDismissableLayerSurface");
  var IS_TRUE = /* @__PURE__ */ __name7(() => true, "IS_TRUE");
  function usePointerDownOutside(onPointerDownOutside, args) {
    const {
      ownerDocument = globalThis?.document,
      deferPointerDownOutside = false,
      isDeferredPointerDownOutsideRef,
      dismissableSurfaces,
      shouldHandlePointerDownOutside = IS_TRUE
    } = args;
    const handlePointerDownOutside = useCallbackRef(onPointerDownOutside);
    const isPointerInsideReactTreeRef = React6.useRef(false);
    const isPointerDownOutsideRef = React6.useRef(false);
    const interceptedOutsideInteractionEventsRef = React6.useRef(/* @__PURE__ */ new Map());
    const handleClickRef = React6.useRef(() => {
    });
    React6.useEffect(() => {
      function resetOutsideInteraction() {
        isPointerDownOutsideRef.current = false;
        isDeferredPointerDownOutsideRef.current = false;
        interceptedOutsideInteractionEventsRef.current.clear();
      }
      __name7(resetOutsideInteraction, "resetOutsideInteraction");
      function isOutsideInteractionIntercepted() {
        return Array.from(interceptedOutsideInteractionEventsRef.current.values()).some(Boolean);
      }
      __name7(isOutsideInteractionIntercepted, "isOutsideInteractionIntercepted");
      function handleInteractionCapture(event) {
        if (!isPointerDownOutsideRef.current) {
          return;
        }
        const target = event.target;
        const isDismissableSurface = target instanceof Node && [...dismissableSurfaces].some((surface) => surface.contains(target));
        if (!isDismissableSurface) {
          interceptedOutsideInteractionEventsRef.current.set(event.type, true);
        }
        if (event.type === "click") {
          window.setTimeout(() => {
            if (isPointerDownOutsideRef.current) {
              handleClickRef.current();
            }
          }, 0);
        }
      }
      __name7(handleInteractionCapture, "handleInteractionCapture");
      function handleInteractionBubble(event) {
        if (isPointerDownOutsideRef.current) {
          interceptedOutsideInteractionEventsRef.current.set(event.type, false);
        }
      }
      __name7(handleInteractionBubble, "handleInteractionBubble");
      const handlePointerDown = /* @__PURE__ */ __name7((event) => {
        if (event.target && !isPointerInsideReactTreeRef.current) {
          let handleAndDispatchPointerDownOutsideEvent2 = function() {
            ownerDocument.removeEventListener("click", handleClickRef.current);
            const wasOutsideInteractionIntercepted = isOutsideInteractionIntercepted();
            resetOutsideInteraction();
            if (!wasOutsideInteractionIntercepted) {
              handleAndDispatchCustomEvent(
                POINTER_DOWN_OUTSIDE,
                handlePointerDownOutside,
                eventDetail,
                { discrete: true }
              );
            }
          };
          var handleAndDispatchPointerDownOutsideEvent = handleAndDispatchPointerDownOutsideEvent2;
          __name7(handleAndDispatchPointerDownOutsideEvent2, "handleAndDispatchPointerDownOutsideEvent");
          if (!shouldHandlePointerDownOutside(event.target)) {
            ownerDocument.removeEventListener("click", handleClickRef.current);
            resetOutsideInteraction();
            isPointerInsideReactTreeRef.current = false;
            return;
          }
          const eventDetail = { originalEvent: event };
          isPointerDownOutsideRef.current = true;
          isDeferredPointerDownOutsideRef.current = deferPointerDownOutside && event.button === 0;
          interceptedOutsideInteractionEventsRef.current.clear();
          if (!deferPointerDownOutside || event.button !== 0) {
            handleAndDispatchPointerDownOutsideEvent2();
          } else {
            ownerDocument.removeEventListener("click", handleClickRef.current);
            handleClickRef.current = handleAndDispatchPointerDownOutsideEvent2;
            ownerDocument.addEventListener("click", handleClickRef.current, { once: true });
          }
        } else {
          ownerDocument.removeEventListener("click", handleClickRef.current);
          resetOutsideInteraction();
        }
        isPointerInsideReactTreeRef.current = false;
      }, "handlePointerDown");
      const outsideInteractionEvents = [
        "pointerup",
        "mousedown",
        "mouseup",
        "touchstart",
        "touchend",
        "click"
      ];
      for (const eventName of outsideInteractionEvents) {
        ownerDocument.addEventListener(eventName, handleInteractionCapture, true);
        ownerDocument.addEventListener(eventName, handleInteractionBubble);
      }
      const timerId = window.setTimeout(() => {
        ownerDocument.addEventListener("pointerdown", handlePointerDown);
      }, 0);
      return () => {
        window.clearTimeout(timerId);
        ownerDocument.removeEventListener("pointerdown", handlePointerDown);
        ownerDocument.removeEventListener("click", handleClickRef.current);
        for (const eventName of outsideInteractionEvents) {
          ownerDocument.removeEventListener(eventName, handleInteractionCapture, true);
          ownerDocument.removeEventListener(eventName, handleInteractionBubble);
        }
      };
    }, [
      ownerDocument,
      handlePointerDownOutside,
      deferPointerDownOutside,
      isDeferredPointerDownOutsideRef,
      dismissableSurfaces,
      shouldHandlePointerDownOutside
    ]);
    return {
      // ensures we check React component tree (not just DOM tree)
      onPointerDownCapture: /* @__PURE__ */ __name7(() => isPointerInsideReactTreeRef.current = true, "onPointerDownCapture")
    };
  }
  __name7(usePointerDownOutside, "usePointerDownOutside");
  function useFocusOutside(onFocusOutside, ownerDocument = globalThis?.document) {
    const handleFocusOutside = useCallbackRef(onFocusOutside);
    const isFocusInsideReactTreeRef = React6.useRef(false);
    React6.useEffect(() => {
      const handleFocus = /* @__PURE__ */ __name7((event) => {
        if (event.target && !isFocusInsideReactTreeRef.current) {
          const eventDetail = { originalEvent: event };
          handleAndDispatchCustomEvent(FOCUS_OUTSIDE, handleFocusOutside, eventDetail, {
            discrete: false
          });
        }
      }, "handleFocus");
      ownerDocument.addEventListener("focusin", handleFocus);
      return () => ownerDocument.removeEventListener("focusin", handleFocus);
    }, [ownerDocument, handleFocusOutside]);
    return {
      onFocusCapture: /* @__PURE__ */ __name7(() => isFocusInsideReactTreeRef.current = true, "onFocusCapture"),
      onBlurCapture: /* @__PURE__ */ __name7(() => isFocusInsideReactTreeRef.current = false, "onBlurCapture")
    };
  }
  __name7(useFocusOutside, "useFocusOutside");
  function dispatchUpdate() {
    const event = new CustomEvent(CONTEXT_UPDATE);
    document.dispatchEvent(event);
  }
  __name7(dispatchUpdate, "dispatchUpdate");
  function handleAndDispatchCustomEvent(name, handler, detail, { discrete }) {
    const target = detail.originalEvent.target;
    const event = new CustomEvent(name, { bubbles: false, cancelable: true, detail });
    if (handler) target.addEventListener(name, handler, { once: true });
    if (discrete) {
      dispatchDiscreteCustomEvent(target, event);
    } else {
      target.dispatchEvent(event);
    }
  }
  __name7(handleAndDispatchCustomEvent, "handleAndDispatchCustomEvent");

  // node_modules/.pnpm/@radix-ui+react-id@1.1.4_@types+react@19.3.0_react@19.3.0/node_modules/@radix-ui/react-id/dist/index.mjs
  init_define_import_meta_env();
  var React8 = __toESM(require_react_shim(), 1);

  // node_modules/.pnpm/@radix-ui+react-use-layout-_97d9835531ddb2add9474a3c1dc913e4/node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
  init_define_import_meta_env();
  var React7 = __toESM(require_react_shim(), 1);
  var useLayoutEffect2 = globalThis?.document ? React7.useLayoutEffect : () => {
  };

  // node_modules/.pnpm/@radix-ui+react-id@1.1.4_@types+react@19.3.0_react@19.3.0/node_modules/@radix-ui/react-id/dist/index.mjs
  var __defProp9 = Object.defineProperty;
  var __name8 = (target, value) => __defProp9(target, "name", { value, configurable: true });
  var useReactId = React8[" useId ".trim().toString()] || (() => void 0);
  var count = 0;
  function useId(deterministicId) {
    const [id, setId] = React8.useState(useReactId());
    useLayoutEffect2(() => {
      if (!deterministicId) setId((reactId) => reactId ?? String(count++));
    }, [deterministicId]);
    return deterministicId || (id ? `radix-${id}` : "");
  }
  __name8(useId, "useId");

  // node_modules/.pnpm/@radix-ui+react-popper@1.3._52cb9ef0cc07f4aeb883eb1cebc5f1e0/node_modules/@radix-ui/react-popper/dist/index.mjs
  init_define_import_meta_env();
  var React11 = __toESM(require_react_shim(), 1);

  // node_modules/.pnpm/@floating-ui+react-dom@2.1._13108dbe147a342dbac6e3fd00194951/node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs
  init_define_import_meta_env();

  // node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
  init_define_import_meta_env();

  // node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
  init_define_import_meta_env();

  // node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
  init_define_import_meta_env();
  var sides = ["top", "right", "bottom", "left"];
  var min = Math.min;
  var max = Math.max;
  var round = Math.round;
  var floor = Math.floor;
  var createCoords = (v) => ({
    x: v,
    y: v
  });
  var oppositeSideMap = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
  };
  function clamp(start, value, end) {
    return max(start, min(value, end));
  }
  function evaluate(value, param) {
    return typeof value === "function" ? value(param) : value;
  }
  function getSide(placement) {
    return placement.split("-")[0];
  }
  function getAlignment(placement) {
    return placement.split("-")[1];
  }
  function getOppositeAxis(axis) {
    return axis === "x" ? "y" : "x";
  }
  function getAxisLength(axis) {
    return axis === "y" ? "height" : "width";
  }
  function getSideAxis(placement) {
    const firstChar = placement[0];
    return firstChar === "t" || firstChar === "b" ? "y" : "x";
  }
  function getAlignmentAxis(placement) {
    return getOppositeAxis(getSideAxis(placement));
  }
  function getAlignmentSides(placement, rects, rtl) {
    if (rtl === void 0) {
      rtl = false;
    }
    const alignment = getAlignment(placement);
    const alignmentAxis = getAlignmentAxis(placement);
    const length = getAxisLength(alignmentAxis);
    let mainAlignmentSide = alignmentAxis === "x" ? alignment === (rtl ? "end" : "start") ? "right" : "left" : alignment === "start" ? "bottom" : "top";
    if (rects.reference[length] > rects.floating[length]) {
      mainAlignmentSide = getOppositePlacement(mainAlignmentSide);
    }
    return [mainAlignmentSide, getOppositePlacement(mainAlignmentSide)];
  }
  function getExpandedPlacements(placement) {
    const oppositePlacement = getOppositePlacement(placement);
    return [getOppositeAlignmentPlacement(placement), oppositePlacement, getOppositeAlignmentPlacement(oppositePlacement)];
  }
  function getOppositeAlignmentPlacement(placement) {
    return placement.includes("start") ? placement.replace("start", "end") : placement.replace("end", "start");
  }
  var lrPlacement = ["left", "right"];
  var rlPlacement = ["right", "left"];
  var tbPlacement = ["top", "bottom"];
  var btPlacement = ["bottom", "top"];
  function getSideList(side, isStart, rtl) {
    switch (side) {
      case "top":
      case "bottom":
        if (rtl) return isStart ? rlPlacement : lrPlacement;
        return isStart ? lrPlacement : rlPlacement;
      case "left":
      case "right":
        return isStart ? tbPlacement : btPlacement;
      default:
        return [];
    }
  }
  function getOppositeAxisPlacements(placement, flipAlignment, direction, rtl) {
    const alignment = getAlignment(placement);
    let list = getSideList(getSide(placement), direction === "start", rtl);
    if (alignment) {
      list = list.map((side) => side + "-" + alignment);
      if (flipAlignment) {
        list = list.concat(list.map(getOppositeAlignmentPlacement));
      }
    }
    return list;
  }
  function getOppositePlacement(placement) {
    const side = getSide(placement);
    return oppositeSideMap[side] + placement.slice(side.length);
  }
  function expandPaddingObject(padding) {
    var _padding$top, _padding$right, _padding$bottom, _padding$left;
    return {
      top: (_padding$top = padding.top) != null ? _padding$top : 0,
      right: (_padding$right = padding.right) != null ? _padding$right : 0,
      bottom: (_padding$bottom = padding.bottom) != null ? _padding$bottom : 0,
      left: (_padding$left = padding.left) != null ? _padding$left : 0
    };
  }
  function getPaddingObject(padding) {
    return typeof padding !== "number" ? expandPaddingObject(padding) : {
      top: padding,
      right: padding,
      bottom: padding,
      left: padding
    };
  }
  function rectToClientRect(rect) {
    const {
      x,
      y,
      width,
      height
    } = rect;
    return {
      width,
      height,
      top: y,
      left: x,
      right: x + width,
      bottom: y + height,
      x,
      y
    };
  }

  // node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
  function computeCoordsFromPlacement(_ref, placement, rtl) {
    let {
      reference,
      floating
    } = _ref;
    const sideAxis = getSideAxis(placement);
    const alignmentAxis = getAlignmentAxis(placement);
    const alignLength = getAxisLength(alignmentAxis);
    const side = getSide(placement);
    const isVertical = sideAxis === "y";
    const commonX = reference.x + reference.width / 2 - floating.width / 2;
    const commonY = reference.y + reference.height / 2 - floating.height / 2;
    const commonAlign = reference[alignLength] / 2 - floating[alignLength] / 2;
    let coords;
    switch (side) {
      case "top":
        coords = {
          x: commonX,
          y: reference.y - floating.height
        };
        break;
      case "bottom":
        coords = {
          x: commonX,
          y: reference.y + reference.height
        };
        break;
      case "right":
        coords = {
          x: reference.x + reference.width,
          y: commonY
        };
        break;
      case "left":
        coords = {
          x: reference.x - floating.width,
          y: commonY
        };
        break;
      default:
        coords = {
          x: reference.x,
          y: reference.y
        };
    }
    const alignment = getAlignment(placement);
    if (alignment) {
      coords[alignmentAxis] += commonAlign * (alignment === "end" ? 1 : -1) * (rtl && isVertical ? -1 : 1);
    }
    return coords;
  }
  async function detectOverflow(state, options) {
    var _await$platform$isEle;
    if (options === void 0) {
      options = {};
    }
    const {
      x,
      y,
      platform: platform2,
      rects,
      elements,
      strategy
    } = state;
    const {
      boundary = "clippingAncestors",
      rootBoundary = "viewport",
      elementContext = "floating",
      altBoundary = false,
      padding = 0
    } = evaluate(options, state);
    const paddingObject = getPaddingObject(padding);
    const altContext = elementContext === "floating" ? "reference" : "floating";
    const element = elements[altBoundary ? altContext : elementContext];
    const clippingClientRect = rectToClientRect(await platform2.getClippingRect({
      element: ((_await$platform$isEle = await (platform2.isElement == null ? void 0 : platform2.isElement(element))) != null ? _await$platform$isEle : true) ? element : element.contextElement || await (platform2.getDocumentElement == null ? void 0 : platform2.getDocumentElement(elements.floating)),
      boundary,
      rootBoundary,
      strategy
    }));
    const rect = elementContext === "floating" ? {
      x,
      y,
      width: rects.floating.width,
      height: rects.floating.height
    } : rects.reference;
    const offsetParent = await (platform2.getOffsetParent == null ? void 0 : platform2.getOffsetParent(elements.floating));
    const offsetScale = await (platform2.isElement == null ? void 0 : platform2.isElement(offsetParent)) && await (platform2.getScale == null ? void 0 : platform2.getScale(offsetParent)) || {
      x: 1,
      y: 1
    };
    const elementClientRect = rectToClientRect(platform2.convertOffsetParentRelativeRectToViewportRelativeRect ? await platform2.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements,
      rect,
      offsetParent,
      strategy
    }) : rect);
    return {
      top: (clippingClientRect.top - elementClientRect.top + paddingObject.top) / offsetScale.y,
      bottom: (elementClientRect.bottom - clippingClientRect.bottom + paddingObject.bottom) / offsetScale.y,
      left: (clippingClientRect.left - elementClientRect.left + paddingObject.left) / offsetScale.x,
      right: (elementClientRect.right - clippingClientRect.right + paddingObject.right) / offsetScale.x
    };
  }
  var MAX_RESET_COUNT = 50;
  var computePosition = async (reference, floating, config) => {
    const {
      placement = "bottom",
      strategy = "absolute",
      middleware = [],
      platform: platform2
    } = config;
    const platformWithDetectOverflow = platform2.detectOverflow ? platform2 : {
      ...platform2,
      detectOverflow
    };
    const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(floating));
    let rects = await platform2.getElementRects({
      reference,
      floating,
      strategy
    });
    let {
      x,
      y
    } = computeCoordsFromPlacement(rects, placement, rtl);
    let statefulPlacement = placement;
    let resetCount = 0;
    const middlewareData = {};
    for (let i = 0; i < middleware.length; i++) {
      const currentMiddleware = middleware[i];
      if (!currentMiddleware) {
        continue;
      }
      const {
        name,
        fn
      } = currentMiddleware;
      const {
        x: nextX,
        y: nextY,
        data,
        reset
      } = await fn({
        x,
        y,
        initialPlacement: placement,
        placement: statefulPlacement,
        strategy,
        middlewareData,
        rects,
        platform: platformWithDetectOverflow,
        elements: {
          reference,
          floating
        }
      });
      x = nextX != null ? nextX : x;
      y = nextY != null ? nextY : y;
      middlewareData[name] = {
        ...middlewareData[name],
        ...data
      };
      if (reset && resetCount < MAX_RESET_COUNT) {
        resetCount++;
        if (typeof reset === "object") {
          if (reset.placement) {
            statefulPlacement = reset.placement;
          }
          if (reset.rects) {
            rects = reset.rects === true ? await platform2.getElementRects({
              reference,
              floating,
              strategy
            }) : reset.rects;
          }
          ({
            x,
            y
          } = computeCoordsFromPlacement(rects, statefulPlacement, rtl));
        }
        i = -1;
      }
    }
    return {
      x,
      y,
      placement: statefulPlacement,
      strategy,
      middlewareData
    };
  };
  var arrow = (options) => ({
    name: "arrow",
    options,
    async fn(state) {
      const {
        x,
        y,
        placement,
        rects,
        platform: platform2,
        elements,
        middlewareData
      } = state;
      const {
        element,
        padding = 0
      } = evaluate(options, state) || {};
      if (element == null) {
        return {};
      }
      const paddingObject = getPaddingObject(padding);
      const coords = {
        x,
        y
      };
      const axis = getAlignmentAxis(placement);
      const length = getAxisLength(axis);
      const arrowDimensions = await platform2.getDimensions(element);
      const isYAxis = axis === "y";
      const minProp = isYAxis ? "top" : "left";
      const maxProp = isYAxis ? "bottom" : "right";
      const clientProp = isYAxis ? "clientHeight" : "clientWidth";
      const endDiff = rects.reference[length] + rects.reference[axis] - coords[axis] - rects.floating[length];
      const startDiff = coords[axis] - rects.reference[axis];
      const arrowOffsetParent = await (platform2.getOffsetParent == null ? void 0 : platform2.getOffsetParent(element));
      let clientSize = arrowOffsetParent ? arrowOffsetParent[clientProp] : 0;
      if (!clientSize || !await (platform2.isElement == null ? void 0 : platform2.isElement(arrowOffsetParent))) {
        clientSize = elements.floating[clientProp] || rects.floating[length];
      }
      const centerToReference = endDiff / 2 - startDiff / 2;
      const largestPossiblePadding = clientSize / 2 - arrowDimensions[length] / 2 - 1;
      const minPadding = min(paddingObject[minProp], largestPossiblePadding);
      const maxPadding = min(paddingObject[maxProp], largestPossiblePadding);
      const max2 = clientSize - arrowDimensions[length] - maxPadding;
      const center = clientSize / 2 - arrowDimensions[length] / 2 + centerToReference;
      const offset4 = clamp(minPadding, center, max2);
      const shouldAddOffset = !middlewareData.arrow && getAlignment(placement) != null && center !== offset4 && rects.reference[length] / 2 - (center < minPadding ? minPadding : maxPadding) - arrowDimensions[length] / 2 < 0;
      const alignmentOffset = shouldAddOffset ? center < minPadding ? center - minPadding : center - max2 : 0;
      return {
        [axis]: coords[axis] + alignmentOffset,
        data: {
          [axis]: offset4,
          centerOffset: center - offset4 - alignmentOffset,
          ...shouldAddOffset && {
            alignmentOffset
          }
        },
        reset: shouldAddOffset
      };
    }
  });
  var flip = function(options) {
    if (options === void 0) {
      options = {};
    }
    return {
      name: "flip",
      options,
      async fn(state) {
        var _middlewareData$arrow, _middlewareData$flip;
        const {
          placement,
          middlewareData,
          rects,
          initialPlacement,
          platform: platform2,
          elements
        } = state;
        const {
          mainAxis: checkMainAxis = true,
          crossAxis: checkCrossAxis = true,
          fallbackPlacements: specifiedFallbackPlacements,
          fallbackStrategy = "bestFit",
          fallbackAxisSideDirection = "none",
          flipAlignment = true,
          ...detectOverflowOptions
        } = evaluate(options, state);
        if ((_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) {
          return {};
        }
        const side = getSide(placement);
        const initialSideAxis = getSideAxis(initialPlacement);
        const isBasePlacement = getSide(initialPlacement) === initialPlacement;
        const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating));
        const fallbackPlacements = specifiedFallbackPlacements || (isBasePlacement || !flipAlignment ? [getOppositePlacement(initialPlacement)] : getExpandedPlacements(initialPlacement));
        const hasFallbackAxisSideDirection = fallbackAxisSideDirection !== "none";
        if (!specifiedFallbackPlacements && hasFallbackAxisSideDirection) {
          fallbackPlacements.push(...getOppositeAxisPlacements(initialPlacement, flipAlignment, fallbackAxisSideDirection, rtl));
        }
        const placements2 = [initialPlacement, ...fallbackPlacements];
        const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
        const overflows = [];
        let overflowsData = ((_middlewareData$flip = middlewareData.flip) == null ? void 0 : _middlewareData$flip.overflows) || [];
        if (checkMainAxis) {
          overflows.push(overflow[side]);
        }
        if (checkCrossAxis) {
          const sides2 = getAlignmentSides(placement, rects, rtl);
          overflows.push(overflow[sides2[0]], overflow[sides2[1]]);
        }
        overflowsData = [...overflowsData, {
          placement,
          overflows
        }];
        if (!overflows.every((side2) => side2 <= 0)) {
          var _middlewareData$flip2, _overflowsData$filter;
          const nextIndex = (((_middlewareData$flip2 = middlewareData.flip) == null ? void 0 : _middlewareData$flip2.index) || 0) + 1;
          const nextPlacement = placements2[nextIndex];
          if (nextPlacement) {
            const ignoreCrossAxisOverflow = checkCrossAxis === "alignment" ? initialSideAxis !== getSideAxis(nextPlacement) : false;
            if (!ignoreCrossAxisOverflow || // We leave the current main axis only if every placement on that axis
            // overflows the main axis.
            overflowsData.every((d) => getSideAxis(d.placement) === initialSideAxis ? d.overflows[0] > 0 : true)) {
              return {
                data: {
                  index: nextIndex,
                  overflows: overflowsData
                },
                reset: {
                  placement: nextPlacement
                }
              };
            }
          }
          let resetPlacement = (_overflowsData$filter = overflowsData.filter((d) => d.overflows[0] <= 0).sort((a, b) => a.overflows[1] - b.overflows[1])[0]) == null ? void 0 : _overflowsData$filter.placement;
          if (!resetPlacement) {
            switch (fallbackStrategy) {
              case "bestFit": {
                var _overflowsData$filter2;
                const placement2 = (_overflowsData$filter2 = overflowsData.filter((d) => {
                  if (hasFallbackAxisSideDirection) {
                    const currentSideAxis = getSideAxis(d.placement);
                    return currentSideAxis === initialSideAxis || // Create a bias to the `y` side axis due to horizontal
                    // reading directions favoring greater width.
                    currentSideAxis === "y";
                  }
                  return true;
                }).map((d) => [d.placement, d.overflows.filter((overflow2) => overflow2 > 0).reduce((acc, overflow2) => acc + overflow2, 0)]).sort((a, b) => a[1] - b[1])[0]) == null ? void 0 : _overflowsData$filter2[0];
                if (placement2) {
                  resetPlacement = placement2;
                }
                break;
              }
              case "initialPlacement":
                resetPlacement = initialPlacement;
                break;
            }
          }
          if (placement !== resetPlacement) {
            return {
              reset: {
                placement: resetPlacement
              }
            };
          }
        }
        return {};
      }
    };
  };
  function getSideOffsets(overflow, rect) {
    return {
      top: overflow.top - rect.height,
      right: overflow.right - rect.width,
      bottom: overflow.bottom - rect.height,
      left: overflow.left - rect.width
    };
  }
  function isAnySideFullyClipped(overflow) {
    return sides.some((side) => overflow[side] >= 0);
  }
  var hide = function(options) {
    if (options === void 0) {
      options = {};
    }
    return {
      name: "hide",
      options,
      async fn(state) {
        const {
          rects,
          platform: platform2
        } = state;
        const {
          strategy = "referenceHidden",
          ...detectOverflowOptions
        } = evaluate(options, state);
        switch (strategy) {
          case "referenceHidden": {
            const overflow = await platform2.detectOverflow(state, {
              ...detectOverflowOptions,
              elementContext: "reference"
            });
            const offsets = getSideOffsets(overflow, rects.reference);
            return {
              data: {
                referenceHiddenOffsets: offsets,
                referenceHidden: isAnySideFullyClipped(offsets)
              }
            };
          }
          case "escaped": {
            const overflow = await platform2.detectOverflow(state, {
              ...detectOverflowOptions,
              altBoundary: true
            });
            const offsets = getSideOffsets(overflow, rects.floating);
            return {
              data: {
                escapedOffsets: offsets,
                escaped: isAnySideFullyClipped(offsets)
              }
            };
          }
          default: {
            return {};
          }
        }
      }
    };
  };
  var originSides = /* @__PURE__ */ new Set(["left", "top"]);
  async function convertValueToCoords(state, options) {
    const {
      placement,
      platform: platform2,
      elements
    } = state;
    const rtl = await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating));
    const side = getSide(placement);
    const alignment = getAlignment(placement);
    const isVertical = getSideAxis(placement) === "y";
    const mainAxisMulti = originSides.has(side) ? -1 : 1;
    const crossAxisMulti = rtl && isVertical ? -1 : 1;
    const rawValue = evaluate(options, state);
    let {
      mainAxis,
      crossAxis,
      alignmentAxis
    } = typeof rawValue === "number" ? {
      mainAxis: rawValue,
      crossAxis: 0,
      alignmentAxis: null
    } : {
      mainAxis: rawValue.mainAxis || 0,
      crossAxis: rawValue.crossAxis || 0,
      alignmentAxis: rawValue.alignmentAxis
    };
    if (alignment && typeof alignmentAxis === "number") {
      crossAxis = alignment === "end" ? alignmentAxis * -1 : alignmentAxis;
    }
    return isVertical ? {
      x: crossAxis * crossAxisMulti,
      y: mainAxis * mainAxisMulti
    } : {
      x: mainAxis * mainAxisMulti,
      y: crossAxis * crossAxisMulti
    };
  }
  var offset = function(options) {
    if (options === void 0) {
      options = 0;
    }
    return {
      name: "offset",
      options,
      async fn(state) {
        var _middlewareData$offse, _middlewareData$arrow;
        const {
          x,
          y,
          placement,
          middlewareData
        } = state;
        const diffCoords = await convertValueToCoords(state, options);
        if (placement === ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse.placement) && (_middlewareData$arrow = middlewareData.arrow) != null && _middlewareData$arrow.alignmentOffset) {
          return {};
        }
        return {
          x: x + diffCoords.x,
          y: y + diffCoords.y,
          data: {
            ...diffCoords,
            placement
          }
        };
      }
    };
  };
  var shift = function(options) {
    if (options === void 0) {
      options = {};
    }
    return {
      name: "shift",
      options,
      async fn(state) {
        const {
          x,
          y,
          placement,
          platform: platform2
        } = state;
        const {
          mainAxis: checkMainAxis = true,
          crossAxis: checkCrossAxis = false,
          limiter = {
            fn: (_ref) => {
              let {
                x: x2,
                y: y2
              } = _ref;
              return {
                x: x2,
                y: y2
              };
            }
          },
          ...detectOverflowOptions
        } = evaluate(options, state);
        const coords = {
          x,
          y
        };
        const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
        const crossAxis = getSideAxis(placement);
        const mainAxis = getOppositeAxis(crossAxis);
        let mainAxisCoord = coords[mainAxis];
        let crossAxisCoord = coords[crossAxis];
        const clampCoord = (axis, coord) => clamp(coord + overflow[axis === "y" ? "top" : "left"], coord, coord - overflow[axis === "y" ? "bottom" : "right"]);
        if (checkMainAxis) {
          mainAxisCoord = clampCoord(mainAxis, mainAxisCoord);
        }
        if (checkCrossAxis) {
          crossAxisCoord = clampCoord(crossAxis, crossAxisCoord);
        }
        const limitedCoords = limiter.fn({
          ...state,
          [mainAxis]: mainAxisCoord,
          [crossAxis]: crossAxisCoord
        });
        return {
          ...limitedCoords,
          data: {
            x: limitedCoords.x - x,
            y: limitedCoords.y - y,
            enabled: {
              [mainAxis]: checkMainAxis,
              [crossAxis]: checkCrossAxis
            }
          }
        };
      }
    };
  };
  var limitShift = function(options) {
    if (options === void 0) {
      options = {};
    }
    return {
      options,
      fn(state) {
        var _rawOffset$mainAxis, _rawOffset$crossAxis;
        const {
          x,
          y,
          placement,
          rects,
          middlewareData
        } = state;
        const {
          offset: offset4 = 0,
          mainAxis: checkMainAxis = true,
          crossAxis: checkCrossAxis = true
        } = evaluate(options, state);
        const coords = {
          x,
          y
        };
        const crossAxis = getSideAxis(placement);
        const mainAxis = getOppositeAxis(crossAxis);
        let mainAxisCoord = coords[mainAxis];
        let crossAxisCoord = coords[crossAxis];
        const rawOffset = evaluate(offset4, state);
        const computedOffset = typeof rawOffset === "number" ? {
          mainAxis: rawOffset,
          crossAxis: 0
        } : {
          mainAxis: (_rawOffset$mainAxis = rawOffset.mainAxis) != null ? _rawOffset$mainAxis : 0,
          crossAxis: (_rawOffset$crossAxis = rawOffset.crossAxis) != null ? _rawOffset$crossAxis : 0
        };
        if (checkMainAxis) {
          const len = mainAxis === "y" ? "height" : "width";
          const limitMin = rects.reference[mainAxis] - rects.floating[len] + computedOffset.mainAxis;
          const limitMax = rects.reference[mainAxis] + rects.reference[len] - computedOffset.mainAxis;
          if (mainAxisCoord < limitMin) {
            mainAxisCoord = limitMin;
          } else if (mainAxisCoord > limitMax) {
            mainAxisCoord = limitMax;
          }
        }
        if (checkCrossAxis) {
          var _middlewareData$offse, _middlewareData$offse2;
          const len = mainAxis === "y" ? "width" : "height";
          const isOriginSide = originSides.has(getSide(placement));
          const limitMin = rects.reference[crossAxis] - rects.floating[len] + (isOriginSide ? ((_middlewareData$offse = middlewareData.offset) == null ? void 0 : _middlewareData$offse[crossAxis]) || 0 : 0) + (isOriginSide ? 0 : computedOffset.crossAxis);
          const limitMax = rects.reference[crossAxis] + rects.reference[len] + (isOriginSide ? 0 : ((_middlewareData$offse2 = middlewareData.offset) == null ? void 0 : _middlewareData$offse2[crossAxis]) || 0) - (isOriginSide ? computedOffset.crossAxis : 0);
          if (crossAxisCoord < limitMin) {
            crossAxisCoord = limitMin;
          } else if (crossAxisCoord > limitMax) {
            crossAxisCoord = limitMax;
          }
        }
        return {
          [mainAxis]: mainAxisCoord,
          [crossAxis]: crossAxisCoord
        };
      }
    };
  };
  var size = function(options) {
    if (options === void 0) {
      options = {};
    }
    return {
      name: "size",
      options,
      async fn(state) {
        const {
          placement,
          rects,
          platform: platform2,
          elements
        } = state;
        const {
          apply = () => {
          },
          ...detectOverflowOptions
        } = evaluate(options, state);
        const overflow = await platform2.detectOverflow(state, detectOverflowOptions);
        const side = getSide(placement);
        const alignment = getAlignment(placement);
        const isYAxis = getSideAxis(placement) === "y";
        const {
          width,
          height
        } = rects.floating;
        let heightSide;
        let widthSide;
        if (side === "top" || side === "bottom") {
          heightSide = side;
          widthSide = alignment === (await (platform2.isRTL == null ? void 0 : platform2.isRTL(elements.floating)) ? "start" : "end") ? "left" : "right";
        } else {
          widthSide = side;
          heightSide = alignment === "end" ? "top" : "bottom";
        }
        const maximumClippingHeight = height - overflow.top - overflow.bottom;
        const maximumClippingWidth = width - overflow.left - overflow.right;
        const overflowAvailableHeight = min(height - overflow[heightSide], maximumClippingHeight);
        const overflowAvailableWidth = min(width - overflow[widthSide], maximumClippingWidth);
        const shiftData = state.middlewareData.shift;
        const noShift = !shiftData;
        let availableHeight = overflowAvailableHeight;
        let availableWidth = overflowAvailableWidth;
        if (shiftData != null && shiftData.enabled.x) {
          availableWidth = maximumClippingWidth;
        }
        if (shiftData != null && shiftData.enabled.y) {
          availableHeight = maximumClippingHeight;
        }
        if (noShift && !alignment) {
          if (isYAxis) {
            availableWidth = width - 2 * max(overflow.left, overflow.right);
          } else {
            availableHeight = height - 2 * max(overflow.top, overflow.bottom);
          }
        }
        await apply({
          ...state,
          availableWidth,
          availableHeight
        });
        const nextDimensions = await platform2.getDimensions(elements.floating);
        if (width !== nextDimensions.width || height !== nextDimensions.height) {
          return {
            reset: {
              rects: true
            }
          };
        }
        return {};
      }
    };
  };

  // node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
  init_define_import_meta_env();
  function hasWindow() {
    return typeof window !== "undefined";
  }
  function getNodeName(node) {
    if (isNode(node)) {
      return (node.nodeName || "").toLowerCase();
    }
    return "#document";
  }
  function getWindow(node) {
    var _node$ownerDocument;
    return (node == null || (_node$ownerDocument = node.ownerDocument) == null ? void 0 : _node$ownerDocument.defaultView) || window;
  }
  function getDocumentElement(node) {
    var _ref;
    return (_ref = (isNode(node) ? node.ownerDocument : node.document) || window.document) == null ? void 0 : _ref.documentElement;
  }
  function isNode(value) {
    if (!hasWindow()) {
      return false;
    }
    return value instanceof Node || value instanceof getWindow(value).Node;
  }
  function isElement(value) {
    if (!hasWindow()) {
      return false;
    }
    return value instanceof Element || value instanceof getWindow(value).Element;
  }
  function isHTMLElement(value) {
    if (!hasWindow()) {
      return false;
    }
    return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
  }
  function isShadowRoot(value) {
    if (!hasWindow() || typeof ShadowRoot === "undefined") {
      return false;
    }
    return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
  }
  function isOverflowElement(element) {
    const {
      overflow,
      overflowX,
      overflowY,
      display
    } = getComputedStyle2(element);
    return /auto|scroll|overlay|hidden|clip/.test(overflow + overflowY + overflowX) && display !== "inline" && display !== "contents";
  }
  function isTableElement(element) {
    return /^(table|td|th)$/.test(getNodeName(element));
  }
  function isTopLayer(element) {
    try {
      if (element.matches(":popover-open")) {
        return true;
      }
    } catch (_e) {
    }
    try {
      return element.matches(":modal");
    } catch (_e) {
      return false;
    }
  }
  var willChangeRe = /transform|translate|scale|rotate|perspective|filter/;
  var containRe = /paint|layout|strict|content/;
  var isNotNone = (value) => !!value && value !== "none";
  var isWebKitValue;
  function isContainingBlock(elementOrCss) {
    const css = isElement(elementOrCss) ? getComputedStyle2(elementOrCss) : elementOrCss;
    return isNotNone(css.transform) || isNotNone(css.translate) || isNotNone(css.scale) || isNotNone(css.rotate) || isNotNone(css.perspective) || !isWebKit() && (isNotNone(css.backdropFilter) || isNotNone(css.filter)) || willChangeRe.test(css.willChange || "") || containRe.test(css.contain || "");
  }
  function getContainingBlock(element) {
    let currentNode = getParentNode(element);
    while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
      if (isContainingBlock(currentNode)) {
        return currentNode;
      } else if (isTopLayer(currentNode)) {
        return null;
      }
      currentNode = getParentNode(currentNode);
    }
    return null;
  }
  function isWebKit() {
    if (isWebKitValue == null) {
      isWebKitValue = typeof CSS !== "undefined" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
    }
    return isWebKitValue;
  }
  function isLastTraversableNode(node) {
    return /^(html|body|#document)$/.test(getNodeName(node));
  }
  function getComputedStyle2(element) {
    return getWindow(element).getComputedStyle(element);
  }
  function getNodeScroll(element) {
    if (isElement(element)) {
      return {
        scrollLeft: element.scrollLeft,
        scrollTop: element.scrollTop
      };
    }
    return {
      scrollLeft: element.scrollX,
      scrollTop: element.scrollY
    };
  }
  function getParentNode(node) {
    if (getNodeName(node) === "html") {
      return node;
    }
    const result = (
      // Step into the shadow DOM of the parent of a slotted node.
      node.assignedSlot || // DOM Element detected.
      node.parentNode || // ShadowRoot detected.
      isShadowRoot(node) && node.host || // Fallback.
      getDocumentElement(node)
    );
    return isShadowRoot(result) ? result.host : result;
  }
  function getNearestOverflowAncestor(node) {
    const parentNode = getParentNode(node);
    if (isLastTraversableNode(parentNode)) {
      return (node.ownerDocument || node).body;
    }
    if (isHTMLElement(parentNode) && isOverflowElement(parentNode)) {
      return parentNode;
    }
    return getNearestOverflowAncestor(parentNode);
  }
  function getOverflowAncestors(node, list, traverseIframes) {
    var _node$ownerDocument2;
    if (list === void 0) {
      list = [];
    }
    if (traverseIframes === void 0) {
      traverseIframes = true;
    }
    const scrollableAncestor = getNearestOverflowAncestor(node);
    const isBody = scrollableAncestor === ((_node$ownerDocument2 = node.ownerDocument) == null ? void 0 : _node$ownerDocument2.body);
    const win = getWindow(scrollableAncestor);
    if (isBody) {
      const frameElement = getFrameElement(win);
      return list.concat(win, win.visualViewport || [], isOverflowElement(scrollableAncestor) ? scrollableAncestor : [], frameElement && traverseIframes ? getOverflowAncestors(frameElement) : []);
    } else {
      return list.concat(scrollableAncestor, getOverflowAncestors(scrollableAncestor, [], traverseIframes));
    }
  }
  function getFrameElement(win) {
    return win.parent && Object.getPrototypeOf(win.parent) ? win.frameElement : null;
  }

  // node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
  function getCssDimensions(element) {
    const css = getComputedStyle2(element);
    let width = parseFloat(css.width) || 0;
    let height = parseFloat(css.height) || 0;
    const hasOffset = isHTMLElement(element);
    const offsetWidth = hasOffset ? element.offsetWidth : width;
    const offsetHeight = hasOffset ? element.offsetHeight : height;
    const shouldFallback = round(width) !== offsetWidth || round(height) !== offsetHeight;
    if (shouldFallback) {
      width = offsetWidth;
      height = offsetHeight;
    }
    return {
      width,
      height,
      $: shouldFallback
    };
  }
  function unwrapElement(element) {
    return !isElement(element) ? element.contextElement : element;
  }
  function getScale(element) {
    const domElement = unwrapElement(element);
    if (!isHTMLElement(domElement)) {
      return createCoords(1);
    }
    const rect = domElement.getBoundingClientRect();
    const {
      width,
      height,
      $
    } = getCssDimensions(domElement);
    let x = ($ ? round(rect.width) : rect.width) / width;
    let y = ($ ? round(rect.height) : rect.height) / height;
    if (!x || !Number.isFinite(x)) {
      x = 1;
    }
    if (!y || !Number.isFinite(y)) {
      y = 1;
    }
    return {
      x,
      y
    };
  }
  var noOffsets = /* @__PURE__ */ createCoords(0);
  function getVisualOffsets(element) {
    const win = getWindow(element);
    if (!isWebKit() || !win.visualViewport) {
      return noOffsets;
    }
    return {
      x: win.visualViewport.offsetLeft,
      y: win.visualViewport.offsetTop
    };
  }
  function shouldAddVisualOffsets(element, isFixed, floatingOffsetParent) {
    if (isFixed === void 0) {
      isFixed = false;
    }
    return !!floatingOffsetParent && isFixed && floatingOffsetParent === getWindow(element);
  }
  function getBoundingClientRect(element, includeScale, isFixedStrategy, offsetParent) {
    if (includeScale === void 0) {
      includeScale = false;
    }
    if (isFixedStrategy === void 0) {
      isFixedStrategy = false;
    }
    const clientRect = element.getBoundingClientRect();
    const domElement = unwrapElement(element);
    let scale = createCoords(1);
    if (includeScale) {
      if (offsetParent) {
        if (isElement(offsetParent)) {
          scale = getScale(offsetParent);
        }
      } else {
        scale = getScale(element);
      }
    }
    const visualOffsets = shouldAddVisualOffsets(domElement, isFixedStrategy, offsetParent) ? getVisualOffsets(domElement) : createCoords(0);
    let x = (clientRect.left + visualOffsets.x) / scale.x;
    let y = (clientRect.top + visualOffsets.y) / scale.y;
    let width = clientRect.width / scale.x;
    let height = clientRect.height / scale.y;
    if (domElement && offsetParent) {
      const win = getWindow(domElement);
      const offsetWin = isElement(offsetParent) ? getWindow(offsetParent) : offsetParent;
      let currentWin = win;
      let currentIFrame = getFrameElement(currentWin);
      while (currentIFrame && offsetWin !== currentWin) {
        const iframeScale = getScale(currentIFrame);
        const iframeRect = currentIFrame.getBoundingClientRect();
        const css = getComputedStyle2(currentIFrame);
        const left = iframeRect.left + (currentIFrame.clientLeft + parseFloat(css.paddingLeft)) * iframeScale.x;
        const top = iframeRect.top + (currentIFrame.clientTop + parseFloat(css.paddingTop)) * iframeScale.y;
        x *= iframeScale.x;
        y *= iframeScale.y;
        width *= iframeScale.x;
        height *= iframeScale.y;
        x += left;
        y += top;
        currentWin = getWindow(currentIFrame);
        currentIFrame = getFrameElement(currentWin);
      }
    }
    return rectToClientRect({
      width,
      height,
      x,
      y
    });
  }
  function getWindowScrollBarX(element, rect) {
    const leftScroll = getNodeScroll(element).scrollLeft;
    if (!rect) {
      return getBoundingClientRect(getDocumentElement(element)).left + leftScroll;
    }
    return rect.left + leftScroll;
  }
  function getHTMLOffset(documentElement, scroll) {
    const htmlRect = documentElement.getBoundingClientRect();
    const x = htmlRect.left + scroll.scrollLeft - getWindowScrollBarX(documentElement, htmlRect);
    const y = htmlRect.top + scroll.scrollTop;
    return {
      x,
      y
    };
  }
  function convertOffsetParentRelativeRectToViewportRelativeRect(_ref) {
    let {
      elements,
      rect,
      offsetParent,
      strategy
    } = _ref;
    const isFixed = strategy === "fixed";
    const documentElement = getDocumentElement(offsetParent);
    const topLayer = elements ? isTopLayer(elements.floating) : false;
    if (offsetParent === documentElement || topLayer && isFixed) {
      return rect;
    }
    let scroll = {
      scrollLeft: 0,
      scrollTop: 0
    };
    let scale = createCoords(1);
    const offsets = createCoords(0);
    const isOffsetParentAnElement = isHTMLElement(offsetParent);
    if (isOffsetParentAnElement || !isFixed) {
      if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
        scroll = getNodeScroll(offsetParent);
      }
      if (isOffsetParentAnElement) {
        const offsetRect = getBoundingClientRect(offsetParent);
        scale = getScale(offsetParent);
        offsets.x = offsetRect.x + offsetParent.clientLeft;
        offsets.y = offsetRect.y + offsetParent.clientTop;
      }
    }
    const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
    return {
      width: rect.width * scale.x,
      height: rect.height * scale.y,
      x: rect.x * scale.x - scroll.scrollLeft * scale.x + offsets.x + htmlOffset.x,
      y: rect.y * scale.y - scroll.scrollTop * scale.y + offsets.y + htmlOffset.y
    };
  }
  function getClientRects(element) {
    return element.getClientRects ? Array.from(element.getClientRects()) : [];
  }
  function getDocumentRect(html) {
    const scroll = getNodeScroll(html);
    const body = html.ownerDocument.body;
    const width = max(html.scrollWidth, html.clientWidth, body.scrollWidth, body.clientWidth);
    const height = max(html.scrollHeight, html.clientHeight, body.scrollHeight, body.clientHeight);
    let x = -scroll.scrollLeft + getWindowScrollBarX(html);
    const y = -scroll.scrollTop;
    if (getComputedStyle2(body).direction === "rtl") {
      x += max(html.clientWidth, body.clientWidth) - width;
    }
    return {
      width,
      height,
      x,
      y
    };
  }
  var SCROLLBAR_MAX = 25;
  function getViewportRect(element, strategy, rootBoundary) {
    if (rootBoundary === void 0) {
      rootBoundary = "viewport";
    }
    const isLayoutViewport = rootBoundary === "layoutViewport";
    const win = getWindow(element);
    const html = getDocumentElement(element);
    const visualViewport = win.visualViewport;
    let width = html.clientWidth;
    let height = html.clientHeight;
    let x = 0;
    let y = 0;
    if (visualViewport) {
      const layoutRelativeClientCoords = !isWebKit() || strategy === "fixed";
      if (isLayoutViewport) {
        if (!layoutRelativeClientCoords) {
          x = -visualViewport.offsetLeft;
          y = -visualViewport.offsetTop;
        }
      } else {
        width = visualViewport.width;
        height = visualViewport.height;
        if (layoutRelativeClientCoords) {
          x = visualViewport.offsetLeft;
          y = visualViewport.offsetTop;
        }
      }
    }
    const windowScrollbarX = getWindowScrollBarX(html);
    if (windowScrollbarX <= 0) {
      const doc = html.ownerDocument;
      const body = doc.body;
      const bodyStyles = getComputedStyle(body);
      const bodyMarginInline = doc.compatMode === "CSS1Compat" ? parseFloat(bodyStyles.marginLeft) + parseFloat(bodyStyles.marginRight) || 0 : 0;
      const reservedWidth = Math.abs(html.clientWidth - body.clientWidth - bodyMarginInline);
      const gutter = getComputedStyle(html).scrollbarGutter === "stable both-edges" ? reservedWidth / 2 : reservedWidth;
      if (gutter <= SCROLLBAR_MAX) {
        width -= gutter;
      }
    }
    return {
      width,
      height,
      x,
      y
    };
  }
  function getInnerBoundingClientRect(element, strategy) {
    const clientRect = getBoundingClientRect(element, true, strategy === "fixed");
    const top = clientRect.top + element.clientTop;
    const left = clientRect.left + element.clientLeft;
    const scale = getScale(element);
    const width = element.clientWidth * scale.x;
    const height = element.clientHeight * scale.y;
    const x = left * scale.x;
    const y = top * scale.y;
    return {
      width,
      height,
      x,
      y
    };
  }
  function getClientRectFromClippingAncestor(element, clippingAncestor, strategy) {
    let rect;
    if (clippingAncestor === "viewport" || clippingAncestor === "layoutViewport") {
      rect = getViewportRect(element, strategy, clippingAncestor);
    } else if (clippingAncestor === "document") {
      rect = getDocumentRect(getDocumentElement(element));
    } else if (isElement(clippingAncestor)) {
      rect = getInnerBoundingClientRect(clippingAncestor, strategy);
    } else {
      const visualOffsets = getVisualOffsets(element);
      rect = {
        x: clippingAncestor.x - visualOffsets.x,
        y: clippingAncestor.y - visualOffsets.y,
        width: clippingAncestor.width,
        height: clippingAncestor.height
      };
    }
    return rectToClientRect(rect);
  }
  function getClippingElementAncestors(element, cache) {
    const cachedResult = cache.get(element);
    if (cachedResult) {
      return cachedResult;
    }
    let result = getOverflowAncestors(element, [], false).filter((el) => isElement(el) && getNodeName(el) !== "body");
    let lastKeptComputedStyle = null;
    const elementIsFixed = getComputedStyle2(element).position === "fixed";
    let currentNode = elementIsFixed ? getParentNode(element) : element;
    while (isElement(currentNode) && !isLastTraversableNode(currentNode)) {
      const computedStyle = getComputedStyle2(currentNode);
      const currentNodeIsContaining = isContainingBlock(currentNode);
      const lastPosition = lastKeptComputedStyle ? lastKeptComputedStyle.position : elementIsFixed ? "fixed" : "";
      const shouldDropCurrentNode = !currentNodeIsContaining && (lastPosition === "fixed" || lastPosition === "absolute" && computedStyle.position === "static");
      if (shouldDropCurrentNode) {
        result = result.filter((ancestor) => ancestor !== currentNode);
      } else {
        lastKeptComputedStyle = computedStyle;
      }
      currentNode = getParentNode(currentNode);
    }
    cache.set(element, result);
    return result;
  }
  function getClippingRect(_ref) {
    let {
      element,
      boundary,
      rootBoundary,
      strategy
    } = _ref;
    const elementClippingAncestors = boundary === "clippingAncestors" ? isTopLayer(element) ? [] : getClippingElementAncestors(element, this._c) : [].concat(boundary);
    const clippingAncestors = [...elementClippingAncestors, rootBoundary];
    const firstRect = getClientRectFromClippingAncestor(element, clippingAncestors[0], strategy);
    let top = firstRect.top;
    let right = firstRect.right;
    let bottom = firstRect.bottom;
    let left = firstRect.left;
    for (let i = 1; i < clippingAncestors.length; i++) {
      const rect = getClientRectFromClippingAncestor(element, clippingAncestors[i], strategy);
      top = max(rect.top, top);
      right = min(rect.right, right);
      bottom = min(rect.bottom, bottom);
      left = max(rect.left, left);
    }
    return {
      width: right - left,
      height: bottom - top,
      x: left,
      y: top
    };
  }
  function getDimensions(element) {
    const {
      width,
      height
    } = getCssDimensions(element);
    return {
      width,
      height
    };
  }
  function getRectRelativeToOffsetParent(element, offsetParent, strategy) {
    const isOffsetParentAnElement = isHTMLElement(offsetParent);
    const documentElement = getDocumentElement(offsetParent);
    const isFixed = strategy === "fixed";
    const rect = getBoundingClientRect(element, true, isFixed, offsetParent);
    let scroll = {
      scrollLeft: 0,
      scrollTop: 0
    };
    const offsets = createCoords(0);
    if (isOffsetParentAnElement || !isFixed) {
      if (getNodeName(offsetParent) !== "body" || isOverflowElement(documentElement)) {
        scroll = getNodeScroll(offsetParent);
      }
      if (isOffsetParentAnElement) {
        const offsetRect = getBoundingClientRect(offsetParent, true, isFixed, offsetParent);
        offsets.x = offsetRect.x + offsetParent.clientLeft;
        offsets.y = offsetRect.y + offsetParent.clientTop;
      }
    }
    if (!isOffsetParentAnElement && documentElement) {
      offsets.x = getWindowScrollBarX(documentElement);
    }
    const htmlOffset = documentElement && !isOffsetParentAnElement && !isFixed ? getHTMLOffset(documentElement, scroll) : createCoords(0);
    const x = rect.left + scroll.scrollLeft - offsets.x - htmlOffset.x;
    const y = rect.top + scroll.scrollTop - offsets.y - htmlOffset.y;
    return {
      x,
      y,
      width: rect.width,
      height: rect.height
    };
  }
  function isStaticPositioned(element) {
    return getComputedStyle2(element).position === "static";
  }
  function getTrueOffsetParent(element, polyfill) {
    if (!isHTMLElement(element) || getComputedStyle2(element).position === "fixed") {
      return null;
    }
    if (polyfill) {
      return polyfill(element);
    }
    let rawOffsetParent = element.offsetParent;
    if (getDocumentElement(element) === rawOffsetParent) {
      rawOffsetParent = rawOffsetParent.ownerDocument.body;
    }
    return rawOffsetParent;
  }
  function getOffsetParent(element, polyfill) {
    const win = getWindow(element);
    if (isTopLayer(element)) {
      return win;
    }
    if (!isHTMLElement(element)) {
      let svgOffsetParent = getParentNode(element);
      while (svgOffsetParent && !isLastTraversableNode(svgOffsetParent)) {
        if (isElement(svgOffsetParent) && !isStaticPositioned(svgOffsetParent)) {
          return svgOffsetParent;
        }
        svgOffsetParent = getParentNode(svgOffsetParent);
      }
      return win;
    }
    let offsetParent = getTrueOffsetParent(element, polyfill);
    while (offsetParent && isTableElement(offsetParent) && isStaticPositioned(offsetParent)) {
      offsetParent = getTrueOffsetParent(offsetParent, polyfill);
    }
    if (offsetParent && isLastTraversableNode(offsetParent) && isStaticPositioned(offsetParent) && !isContainingBlock(offsetParent)) {
      return win;
    }
    return offsetParent || getContainingBlock(element) || win;
  }
  var getElementRects = async function(data) {
    const getOffsetParentFn = this.getOffsetParent || getOffsetParent;
    const getDimensionsFn = this.getDimensions;
    const floatingDimensions = await getDimensionsFn(data.floating);
    return {
      reference: getRectRelativeToOffsetParent(data.reference, await getOffsetParentFn(data.floating), data.strategy),
      floating: {
        x: 0,
        y: 0,
        width: floatingDimensions.width,
        height: floatingDimensions.height
      }
    };
  };
  function isRTL(element) {
    return getComputedStyle2(element).direction === "rtl";
  }
  var platform = {
    convertOffsetParentRelativeRectToViewportRelativeRect,
    getDocumentElement,
    getClippingRect,
    getOffsetParent,
    getElementRects,
    getClientRects,
    getDimensions,
    getScale,
    isElement,
    isRTL
  };
  function rectsAreEqual(a, b) {
    return a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height;
  }
  function observeMove(element, onMove, ancestorResize) {
    let io = null;
    let timeoutId;
    const root = getDocumentElement(element);
    function cleanup() {
      var _io;
      clearTimeout(timeoutId);
      (_io = io) == null || _io.disconnect();
      io = null;
    }
    function refresh(skip, threshold) {
      if (skip === void 0) {
        skip = false;
      }
      if (threshold === void 0) {
        threshold = 1;
      }
      cleanup();
      const elementRectForRootMargin = element.getBoundingClientRect();
      const {
        left,
        top,
        width,
        height
      } = elementRectForRootMargin;
      if (!skip) {
        onMove();
      }
      if (!width || !height) {
        return;
      }
      const insetTop = floor(top);
      const insetRight = floor(root.clientWidth - (left + width));
      const insetBottom = floor(root.clientHeight - (top + height));
      const insetLeft = floor(left);
      const rootMargin = -insetTop + "px " + -insetRight + "px " + -insetBottom + "px " + -insetLeft + "px";
      const options = {
        rootMargin,
        threshold: max(0, min(1, threshold)) || 1
      };
      let isFirstUpdate = true;
      function handleObserve(entries) {
        const ratio = entries[0].intersectionRatio;
        if (!rectsAreEqual(elementRectForRootMargin, element.getBoundingClientRect())) {
          return refresh();
        }
        if (ratio !== threshold) {
          if (!isFirstUpdate) {
            return refresh();
          }
          if (!ratio) {
            timeoutId = setTimeout(() => {
              refresh(false, 1e-7);
            }, 1e3);
          } else {
            refresh(false, ratio);
          }
        }
        isFirstUpdate = false;
      }
      try {
        io = new IntersectionObserver(handleObserve, {
          ...options,
          // Handle <iframe>s
          root: root.ownerDocument
        });
      } catch (_e) {
        io = new IntersectionObserver(handleObserve, options);
      }
      io.observe(element);
    }
    const win = getWindow(element);
    const handleResize = () => refresh(ancestorResize);
    win.addEventListener("resize", handleResize);
    refresh(true);
    return () => {
      win.removeEventListener("resize", handleResize);
      cleanup();
    };
  }
  function autoUpdate(reference, floating, update, options) {
    if (options === void 0) {
      options = {};
    }
    const {
      ancestorScroll = true,
      ancestorResize = true,
      elementResize = typeof ResizeObserver === "function",
      layoutShift = typeof IntersectionObserver === "function",
      animationFrame = false
    } = options;
    const referenceEl = unwrapElement(reference);
    const ancestors = ancestorScroll || ancestorResize ? [...referenceEl ? getOverflowAncestors(referenceEl) : [], ...floating ? getOverflowAncestors(floating) : []] : [];
    ancestors.forEach((ancestor) => {
      ancestorScroll && ancestor.addEventListener("scroll", update);
      ancestorResize && ancestor.addEventListener("resize", update);
    });
    const cleanupIo = referenceEl && layoutShift ? observeMove(referenceEl, update, ancestorResize) : null;
    let reobserveFrame = -1;
    let resizeObserver = null;
    if (elementResize) {
      resizeObserver = new ResizeObserver((_ref) => {
        let [firstEntry] = _ref;
        if (firstEntry && firstEntry.target === referenceEl && resizeObserver && floating) {
          resizeObserver.unobserve(floating);
          cancelAnimationFrame(reobserveFrame);
          reobserveFrame = requestAnimationFrame(() => {
            var _resizeObserver;
            (_resizeObserver = resizeObserver) == null || _resizeObserver.observe(floating);
          });
        }
        update();
      });
      if (referenceEl && !animationFrame) {
        resizeObserver.observe(referenceEl);
      }
      if (floating) {
        resizeObserver.observe(floating);
      }
    }
    let frameId;
    let prevRefRect = animationFrame ? getBoundingClientRect(reference) : null;
    if (animationFrame) {
      frameLoop();
    }
    function frameLoop() {
      const nextRefRect = getBoundingClientRect(reference);
      if (prevRefRect && !rectsAreEqual(prevRefRect, nextRefRect)) {
        update();
      }
      prevRefRect = nextRefRect;
      frameId = requestAnimationFrame(frameLoop);
    }
    update();
    return () => {
      var _resizeObserver2;
      ancestors.forEach((ancestor) => {
        ancestorScroll && ancestor.removeEventListener("scroll", update);
        ancestorResize && ancestor.removeEventListener("resize", update);
      });
      cleanupIo == null || cleanupIo();
      (_resizeObserver2 = resizeObserver) == null || _resizeObserver2.disconnect();
      resizeObserver = null;
      if (animationFrame) {
        cancelAnimationFrame(frameId);
      }
    };
  }
  var offset2 = offset;
  var shift2 = shift;
  var flip2 = flip;
  var size2 = size;
  var hide2 = hide;
  var arrow2 = arrow;
  var limitShift2 = limitShift;
  var computePosition2 = (reference, floating, options) => {
    const cache = /* @__PURE__ */ new Map();
    const mergedOptions = options != null ? options : {};
    const platformWithCache = {
      ...platform,
      ...mergedOptions.platform,
      _c: cache
    };
    return computePosition(reference, floating, {
      ...mergedOptions,
      platform: platformWithCache
    });
  };

  // node_modules/.pnpm/@floating-ui+react-dom@2.1._13108dbe147a342dbac6e3fd00194951/node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs
  var React9 = __toESM(require_react_shim(), 1);
  var import_react = __toESM(require_react_shim(), 1);
  var ReactDOM2 = __toESM(require_react_dom_shim(), 1);
  var isClient = typeof document !== "undefined";
  var noop = function noop2() {
  };
  var index = isClient ? import_react.useLayoutEffect : noop;
  function deepEqual(a, b) {
    if (a === b) {
      return true;
    }
    if (typeof a !== typeof b) {
      return false;
    }
    if (typeof a === "function" && a.toString() === b.toString()) {
      return true;
    }
    let length;
    let i;
    let keys;
    if (a && b && typeof a === "object") {
      if (Array.isArray(a)) {
        length = a.length;
        if (length !== b.length) return false;
        for (i = length; i-- !== 0; ) {
          if (!deepEqual(a[i], b[i])) {
            return false;
          }
        }
        return true;
      }
      keys = Object.keys(a);
      length = keys.length;
      if (length !== Object.keys(b).length) {
        return false;
      }
      for (i = length; i-- !== 0; ) {
        if (!{}.hasOwnProperty.call(b, keys[i])) {
          return false;
        }
      }
      for (i = length; i-- !== 0; ) {
        const key = keys[i];
        if (key === "_owner" && a.$$typeof) {
          continue;
        }
        if (!deepEqual(a[key], b[key])) {
          return false;
        }
      }
      return true;
    }
    return a !== a && b !== b;
  }
  function getDPR(element) {
    if (typeof window === "undefined") {
      return 1;
    }
    const win = element.ownerDocument.defaultView || window;
    return win.devicePixelRatio || 1;
  }
  function roundByDPR(element, value) {
    const dpr = getDPR(element);
    return Math.round(value * dpr) / dpr;
  }
  function useLatestRef(value) {
    const ref = React9.useRef(value);
    index(() => {
      ref.current = value;
    });
    return ref;
  }
  function useFloating(options) {
    if (options === void 0) {
      options = {};
    }
    const {
      placement = "bottom",
      strategy = "absolute",
      middleware = [],
      platform: platform2,
      elements: {
        reference: externalReference,
        floating: externalFloating
      } = {},
      transform = true,
      whileElementsMounted,
      open
    } = options;
    const [data, setData] = React9.useState({
      x: 0,
      y: 0,
      strategy,
      placement,
      middlewareData: {},
      isPositioned: false
    });
    const [latestMiddleware, setLatestMiddleware] = React9.useState(middleware);
    if (!deepEqual(latestMiddleware, middleware)) {
      setLatestMiddleware(middleware);
    }
    const [_reference, _setReference] = React9.useState(null);
    const [_floating, _setFloating] = React9.useState(null);
    const setReference = React9.useCallback((node) => {
      if (node !== referenceRef.current) {
        referenceRef.current = node;
        _setReference(node);
      }
    }, []);
    const setFloating = React9.useCallback((node) => {
      if (node !== floatingRef.current) {
        floatingRef.current = node;
        _setFloating(node);
      }
    }, []);
    const referenceEl = externalReference || _reference;
    const floatingEl = externalFloating || _floating;
    const referenceRef = React9.useRef(null);
    const floatingRef = React9.useRef(null);
    const dataRef = React9.useRef(data);
    const hasWhileElementsMounted = whileElementsMounted != null;
    const whileElementsMountedRef = useLatestRef(whileElementsMounted);
    const platformRef = useLatestRef(platform2);
    const openRef = useLatestRef(open);
    const update = React9.useCallback(() => {
      if (!referenceRef.current || !floatingRef.current) {
        return;
      }
      const config = {
        placement,
        strategy,
        middleware: latestMiddleware
      };
      if (platformRef.current) {
        config.platform = platformRef.current;
      }
      computePosition2(referenceRef.current, floatingRef.current, config).then((data2) => {
        const fullData = {
          ...data2,
          // The floating element's position may be recomputed while it's closed
          // but still mounted (such as when transitioning out). To ensure
          // `isPositioned` will be `false` initially on the next open, avoid
          // setting it to `true` when `open === false` (must be specified).
          isPositioned: openRef.current !== false
        };
        if (isMountedRef.current && !deepEqual(dataRef.current, fullData)) {
          dataRef.current = fullData;
          ReactDOM2.flushSync(() => {
            setData(fullData);
          });
        }
      });
    }, [latestMiddleware, placement, strategy, platformRef, openRef]);
    index(() => {
      if (open === false && dataRef.current.isPositioned) {
        dataRef.current.isPositioned = false;
        setData((data2) => ({
          ...data2,
          isPositioned: false
        }));
      }
    }, [open]);
    const isMountedRef = React9.useRef(false);
    index(() => {
      isMountedRef.current = true;
      return () => {
        isMountedRef.current = false;
      };
    }, []);
    index(() => {
      if (referenceEl) referenceRef.current = referenceEl;
      if (floatingEl) floatingRef.current = floatingEl;
      if (referenceEl && floatingEl) {
        if (whileElementsMountedRef.current) {
          return whileElementsMountedRef.current(referenceEl, floatingEl, update);
        }
        update();
      }
    }, [referenceEl, floatingEl, update, whileElementsMountedRef, hasWhileElementsMounted]);
    const refs = React9.useMemo(() => ({
      reference: referenceRef,
      floating: floatingRef,
      setReference,
      setFloating
    }), [setReference, setFloating]);
    const elements = React9.useMemo(() => ({
      reference: referenceEl,
      floating: floatingEl
    }), [referenceEl, floatingEl]);
    const floatingStyles = React9.useMemo(() => {
      const initialStyles = {
        position: strategy,
        left: 0,
        top: 0
      };
      if (!elements.floating) {
        return initialStyles;
      }
      const x = roundByDPR(elements.floating, data.x);
      const y = roundByDPR(elements.floating, data.y);
      if (transform) {
        return {
          ...initialStyles,
          transform: "translate(" + x + "px, " + y + "px)",
          ...getDPR(elements.floating) >= 1.5 && {
            willChange: "transform"
          }
        };
      }
      return {
        position: strategy,
        left: x,
        top: y
      };
    }, [strategy, transform, elements.floating, data.x, data.y]);
    return React9.useMemo(() => ({
      ...data,
      update,
      refs,
      elements,
      floatingStyles
    }), [data, update, refs, elements, floatingStyles]);
  }
  var arrow$1 = (options) => {
    function isRef(value) {
      return {}.hasOwnProperty.call(value, "current");
    }
    return {
      name: "arrow",
      options,
      fn(state) {
        const {
          element,
          padding
        } = typeof options === "function" ? options(state) : options;
        if (element && isRef(element)) {
          if (element.current != null) {
            return arrow2({
              element: element.current,
              padding
            }).fn(state);
          }
          return {};
        }
        if (element) {
          return arrow2({
            element,
            padding
          }).fn(state);
        }
        return {};
      }
    };
  };
  var offset3 = (options, deps) => {
    const result = offset2(options);
    return {
      name: result.name,
      fn: result.fn,
      options: [options, deps]
    };
  };
  var shift3 = (options, deps) => {
    const result = shift2(options);
    return {
      name: result.name,
      fn: result.fn,
      options: [options, deps]
    };
  };
  var limitShift3 = (options, deps) => {
    const result = limitShift2(options);
    return {
      fn: result.fn,
      options: [options, deps]
    };
  };
  var flip3 = (options, deps) => {
    const result = flip2(options);
    return {
      name: result.name,
      fn: result.fn,
      options: [options, deps]
    };
  };
  var size3 = (options, deps) => {
    const result = size2(options);
    return {
      name: result.name,
      fn: result.fn,
      options: [options, deps]
    };
  };
  var hide3 = (options, deps) => {
    const result = hide2(options);
    return {
      name: result.name,
      fn: result.fn,
      options: [options, deps]
    };
  };
  var arrow3 = (options, deps) => {
    const result = arrow$1(options);
    return {
      name: result.name,
      fn: result.fn,
      options: [options, deps]
    };
  };

  // node_modules/.pnpm/@radix-ui+react-use-size@1._ec2cc53205bf3811cb0d111f4cb21e48/node_modules/@radix-ui/react-use-size/dist/index.mjs
  init_define_import_meta_env();
  var React10 = __toESM(require_react_shim(), 1);
  var __defProp10 = Object.defineProperty;
  var __name9 = (target, value) => __defProp10(target, "name", { value, configurable: true });
  function useSize(element) {
    const [size4, setSize] = React10.useState(void 0);
    useLayoutEffect2(() => {
      if (element) {
        setSize({ width: element.offsetWidth, height: element.offsetHeight });
        const resizeObserver = new ResizeObserver((entries) => {
          if (!Array.isArray(entries)) {
            return;
          }
          if (!entries.length) {
            return;
          }
          const entry = entries[0];
          let width;
          let height;
          if ("borderBoxSize" in entry) {
            const borderSizeEntry = entry["borderBoxSize"];
            const borderSize = Array.isArray(borderSizeEntry) ? borderSizeEntry[0] : borderSizeEntry;
            width = borderSize["inlineSize"];
            height = borderSize["blockSize"];
          } else {
            width = element.offsetWidth;
            height = element.offsetHeight;
          }
          setSize({ width, height });
        });
        resizeObserver.observe(element, { box: "border-box" });
        return () => resizeObserver.unobserve(element);
      } else {
        setSize(void 0);
      }
    }, [element]);
    return size4;
  }
  __name9(useSize, "useSize");

  // node_modules/.pnpm/@radix-ui+react-popper@1.3._52cb9ef0cc07f4aeb883eb1cebc5f1e0/node_modules/@radix-ui/react-popper/dist/index.mjs
  var import_jsx_runtime4 = __toESM(require_react_shim(), 1);
  var __defProp11 = Object.defineProperty;
  var __name10 = (target, value) => __defProp11(target, "name", { value, configurable: true });
  var POPPER_NAME = "Popper";
  var [createPopperContext, createPopperScope] = createContextScope(POPPER_NAME);
  var [PopperProvider, usePopperContext] = createPopperContext(POPPER_NAME);
  var Popper = /* @__PURE__ */ __name10((props) => {
    const { __scopePopper, children } = props;
    const [anchor, setAnchor] = React11.useState(null);
    const [placementState, setPlacementState] = React11.useState(void 0);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      PopperProvider,
      {
        scope: __scopePopper,
        anchor,
        onAnchorChange: setAnchor,
        placementState,
        setPlacementState,
        children
      }
    );
  }, "Popper");
  var ANCHOR_NAME = "PopperAnchor";
  var PopperAnchor = /* @__PURE__ */ React11.forwardRef(
    /* @__PURE__ */ __name10(function PopperAnchor2(props, forwardedRef) {
      const { __scopePopper, virtualRef, ...anchorProps } = props;
      const context = usePopperContext(ANCHOR_NAME, __scopePopper);
      const ref = React11.useRef(null);
      const onAnchorChange = context.onAnchorChange;
      const callbackRef = React11.useCallback(
        (node) => {
          ref.current = node;
          if (node) {
            onAnchorChange(node);
          }
        },
        [onAnchorChange]
      );
      const composedRefs = useComposedRefs(forwardedRef, callbackRef);
      const anchorRef = React11.useRef(null);
      React11.useEffect(() => {
        if (!virtualRef) {
          return;
        }
        const previousAnchor = anchorRef.current;
        anchorRef.current = virtualRef.current;
        if (previousAnchor !== anchorRef.current) {
          onAnchorChange(anchorRef.current);
        }
      });
      const sideAndAlign = context.placementState && getSideAndAlignFromPlacement(context.placementState);
      const placedSide = sideAndAlign?.[0];
      const placedAlign = sideAndAlign?.[1];
      return virtualRef ? null : /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        Primitive.div,
        {
          "data-radix-popper-side": placedSide,
          "data-radix-popper-align": placedAlign,
          ...anchorProps,
          ref: composedRefs
        }
      );
    }, "PopperAnchor")
  );
  var CONTENT_NAME = "PopperContent";
  var [PopperContentProvider, useContentContext] = createPopperContext(CONTENT_NAME);
  var PopperContent = /* @__PURE__ */ React11.forwardRef(
    /* @__PURE__ */ __name10(function PopperContent2(props, forwardedRef) {
      const {
        __scopePopper,
        side = "bottom",
        sideOffset = 0,
        align = "center",
        alignOffset = 0,
        arrowPadding = 0,
        avoidCollisions = true,
        collisionBoundary = [],
        collisionPadding: collisionPaddingProp = 0,
        sticky = "partial",
        hideWhenDetached = false,
        updatePositionStrategy = "optimized",
        onPlaced,
        ...contentProps
      } = props;
      const context = usePopperContext(CONTENT_NAME, __scopePopper);
      const [content, setContent] = React11.useState(null);
      const composedRefs = useComposedRefs(forwardedRef, setContent);
      const [arrow4, setArrow] = React11.useState(null);
      const arrowSize = useSize(arrow4);
      const arrowWidth = arrowSize?.width ?? 0;
      const arrowHeight = arrowSize?.height ?? 0;
      const desiredPlacement = side + (align !== "center" ? "-" + align : "");
      const collisionPadding = typeof collisionPaddingProp === "number" ? collisionPaddingProp : { top: 0, right: 0, bottom: 0, left: 0, ...collisionPaddingProp };
      const boundary = Array.isArray(collisionBoundary) ? collisionBoundary : [collisionBoundary];
      const hasExplicitBoundaries = boundary.length > 0;
      const detectOverflowOptions = {
        padding: collisionPadding,
        boundary: boundary.filter(isNotNull),
        // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
        altBoundary: hasExplicitBoundaries
      };
      const { refs, floatingStyles, placement, isPositioned, middlewareData } = useFloating({
        // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
        strategy: "fixed",
        placement: desiredPlacement,
        whileElementsMounted: /* @__PURE__ */ __name10((...args) => {
          const cleanup = autoUpdate(...args, {
            animationFrame: updatePositionStrategy === "always"
          });
          return cleanup;
        }, "whileElementsMounted"),
        elements: {
          reference: context.anchor
        },
        middleware: [
          offset3({ mainAxis: sideOffset + arrowHeight, alignmentAxis: alignOffset }),
          avoidCollisions && shift3({
            mainAxis: true,
            crossAxis: false,
            limiter: sticky === "partial" ? limitShift3() : void 0,
            ...detectOverflowOptions
          }),
          avoidCollisions && flip3({ ...detectOverflowOptions }),
          size3({
            ...detectOverflowOptions,
            apply: /* @__PURE__ */ __name10(({ elements, rects, availableWidth, availableHeight }) => {
              const { width: anchorWidth, height: anchorHeight } = rects.reference;
              const contentStyle = elements.floating.style;
              contentStyle.setProperty("--radix-popper-available-width", `${availableWidth}px`);
              contentStyle.setProperty("--radix-popper-available-height", `${availableHeight}px`);
              contentStyle.setProperty("--radix-popper-anchor-width", `${anchorWidth}px`);
              contentStyle.setProperty("--radix-popper-anchor-height", `${anchorHeight}px`);
            }, "apply")
          }),
          arrow4 && arrow3({ element: arrow4, padding: arrowPadding }),
          transformOrigin({ arrowWidth, arrowHeight }),
          hideWhenDetached && hide3({
            strategy: "referenceHidden",
            ...detectOverflowOptions,
            // `hide` detects whether the anchor (reference) is clipped, so when
            // no explicit `collisionBoundary` is set we fall back to Floating
            // UI's default clipping ancestors (e.g. a scrollable menu). This
            // lets an occluded submenu hide once its anchor scrolls out of view
            // (#3237). The collision/size middlewares deliberately keep the
            // viewport-based default to avoid clamping content rendered inside
            // transformed or overflow-clipping portal containers.
            boundary: hasExplicitBoundaries ? detectOverflowOptions.boundary : void 0
          })
        ]
      });
      const setPlacementState = context.setPlacementState;
      useLayoutEffect2(() => {
        setPlacementState(placement);
        return () => {
          setPlacementState(void 0);
        };
      }, [placement, setPlacementState]);
      const [placedSide, placedAlign] = getSideAndAlignFromPlacement(placement);
      const handlePlaced = useCallbackRef(onPlaced);
      useLayoutEffect2(() => {
        if (isPositioned) {
          handlePlaced?.();
        }
      }, [isPositioned, handlePlaced]);
      const arrowX = middlewareData.arrow?.x;
      const arrowY = middlewareData.arrow?.y;
      const cannotCenterArrow = middlewareData.arrow?.centerOffset !== 0;
      const [contentZIndex, setContentZIndex] = React11.useState();
      useLayoutEffect2(() => {
        if (content) setContentZIndex(window.getComputedStyle(content).zIndex);
      }, [content]);
      return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "div",
        {
          ref: refs.setFloating,
          "data-radix-popper-content-wrapper": "",
          style: {
            ...floatingStyles,
            transform: isPositioned ? floatingStyles.transform : "translate(0, -200%)",
            // keep off the page when measuring
            minWidth: "max-content",
            zIndex: contentZIndex,
            "--radix-popper-transform-origin": [
              middlewareData.transformOrigin?.x,
              middlewareData.transformOrigin?.y
            ].join(" "),
            // hide the content if using the hide middleware and should be hidden
            // set visibility to hidden and disable pointer events so the UI behaves
            // as if the PopperContent isn't there at all
            ...middlewareData.hide?.referenceHidden && {
              visibility: "hidden",
              pointerEvents: "none"
            }
          },
          dir: props.dir,
          children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            PopperContentProvider,
            {
              scope: __scopePopper,
              placedSide,
              placedAlign,
              onArrowChange: setArrow,
              arrowX,
              arrowY,
              shouldHideArrow: cannotCenterArrow,
              children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                Primitive.div,
                {
                  "data-side": placedSide,
                  "data-align": placedAlign,
                  ...contentProps,
                  ref: composedRefs,
                  style: {
                    ...contentProps.style,
                    // if the PopperContent hasn't been placed yet (not all
                    // measurements done) we prevent animations so that users'
                    // animations don't kick in too early from the wrong sides.
                    animation: !isPositioned ? "none" : contentProps.style?.animation
                  }
                }
              )
            }
          )
        }
      );
    }, "PopperContent")
  );
  function isNotNull(value) {
    return value !== null;
  }
  __name10(isNotNull, "isNotNull");
  var transformOrigin = /* @__PURE__ */ __name10((options) => ({
    name: "transformOrigin",
    options,
    fn(data) {
      const { placement, rects, middlewareData } = data;
      const cannotCenterArrow = middlewareData.arrow?.centerOffset !== 0;
      const isArrowHidden = cannotCenterArrow;
      const arrowWidth = isArrowHidden ? 0 : options.arrowWidth;
      const arrowHeight = isArrowHidden ? 0 : options.arrowHeight;
      const [placedSide, placedAlign] = getSideAndAlignFromPlacement(placement);
      const noArrowAlign = { start: "0%", center: "50%", end: "100%" }[placedAlign];
      const arrowXCenter = (middlewareData.arrow?.x ?? 0) + arrowWidth / 2;
      const arrowYCenter = (middlewareData.arrow?.y ?? 0) + arrowHeight / 2;
      let x = "";
      let y = "";
      if (placedSide === "bottom") {
        x = isArrowHidden ? noArrowAlign : `${arrowXCenter}px`;
        y = `${-arrowHeight}px`;
      } else if (placedSide === "top") {
        x = isArrowHidden ? noArrowAlign : `${arrowXCenter}px`;
        y = `${rects.floating.height + arrowHeight}px`;
      } else if (placedSide === "right") {
        x = `${-arrowHeight}px`;
        y = isArrowHidden ? noArrowAlign : `${arrowYCenter}px`;
      } else if (placedSide === "left") {
        x = `${rects.floating.width + arrowHeight}px`;
        y = isArrowHidden ? noArrowAlign : `${arrowYCenter}px`;
      }
      return { data: { x, y } };
    }
  }), "transformOrigin");
  function getSideAndAlignFromPlacement(placement) {
    const [side, align = "center"] = placement.split("-");
    return [side, align];
  }
  __name10(getSideAndAlignFromPlacement, "getSideAndAlignFromPlacement");
  var Root2 = Popper;
  var Anchor = PopperAnchor;
  var Content = PopperContent;

  // node_modules/.pnpm/@radix-ui+react-portal@1.1._65c27490a2aa4fdd5da450fb7112d2ff/node_modules/@radix-ui/react-portal/dist/index.mjs
  init_define_import_meta_env();
  var React12 = __toESM(require_react_shim(), 1);
  var ReactDOM3 = __toESM(require_react_dom_shim(), 1);
  var import_jsx_runtime5 = __toESM(require_react_shim(), 1);
  var __defProp12 = Object.defineProperty;
  var __name11 = (target, value) => __defProp12(target, "name", { value, configurable: true });
  var Portal = /* @__PURE__ */ React12.forwardRef(
    /* @__PURE__ */ __name11(function Portal2(props, forwardedRef) {
      const { container: containerProp, ...portalProps } = props;
      const [mounted, setMounted] = React12.useState(false);
      useLayoutEffect2(() => setMounted(true), []);
      const container = containerProp || mounted && globalThis?.document?.body;
      return container ? ReactDOM3.createPortal(/* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Primitive.div, { ...portalProps, ref: forwardedRef }), container) : null;
    }, "Portal")
  );

  // node_modules/.pnpm/@radix-ui+react-presence@1._aecf8f93d195cafc2dc901ef3fe993a3/node_modules/@radix-ui/react-presence/dist/index.mjs
  init_define_import_meta_env();
  var React22 = __toESM(require_react_shim(), 1);
  var React13 = __toESM(require_react_shim(), 1);
  var __defProp13 = Object.defineProperty;
  var __name12 = (target, value) => __defProp13(target, "name", { value, configurable: true });
  function useStateMachine(initialState, machine) {
    return React13.useReducer((state, event) => {
      const nextState = machine[state][event];
      return nextState ?? state;
    }, initialState);
  }
  __name12(useStateMachine, "useStateMachine");
  var Presence = /* @__PURE__ */ __name12((props) => {
    const { present, children } = props;
    const presence = usePresence(present);
    const child = typeof children === "function" ? children({ present: presence.isPresent }) : React22.Children.only(children);
    const ref = useStableComposedRefs(presence.ref, getElementRef2(child));
    const forceMount = typeof children === "function";
    return forceMount || presence.isPresent ? React22.cloneElement(child, { ref }) : null;
  }, "Presence");
  function usePresence(present) {
    const [node, setNode] = React22.useState();
    const stylesRef = React22.useRef(null);
    const prevPresentRef = React22.useRef(present);
    const prevAnimationNameRef = React22.useRef("none");
    const mountAnimationNameRef = React22.useRef(void 0);
    const initialState = present ? "mounted" : "unmounted";
    const [state, send] = useStateMachine(initialState, {
      mounted: {
        UNMOUNT: "unmounted",
        ANIMATION_OUT: "unmountSuspended"
      },
      unmountSuspended: {
        MOUNT: "mounted",
        ANIMATION_END: "unmounted"
      },
      unmounted: {
        MOUNT: "mounted"
      }
    });
    React22.useEffect(() => {
      if (state === "mounted") {
        prevAnimationNameRef.current = mountAnimationNameRef.current ?? getAnimationName(stylesRef.current);
        mountAnimationNameRef.current = void 0;
      } else {
        prevAnimationNameRef.current = "none";
      }
    }, [state]);
    useLayoutEffect2(() => {
      const styles = stylesRef.current;
      const wasPresent = prevPresentRef.current;
      const hasPresentChanged = wasPresent !== present;
      if (hasPresentChanged) {
        const prevAnimationName = prevAnimationNameRef.current;
        const currentAnimationName = getAnimationName(styles);
        if (present) {
          mountAnimationNameRef.current = currentAnimationName;
          send("MOUNT");
        } else if (currentAnimationName === "none" || styles?.display === "none") {
          send("UNMOUNT");
        } else {
          const isAnimating = prevAnimationName !== currentAnimationName;
          if (wasPresent && isAnimating) {
            send("ANIMATION_OUT");
          } else {
            send("UNMOUNT");
          }
        }
        prevPresentRef.current = present;
      }
    }, [present, send]);
    useLayoutEffect2(() => {
      if (node) {
        let timeoutId;
        const ownerWindow = node.ownerDocument.defaultView ?? window;
        const handleAnimationEnd = /* @__PURE__ */ __name12((event) => {
          const currentAnimationName = getAnimationName(stylesRef.current);
          const isCurrentAnimation = currentAnimationName.includes(CSS.escape(event.animationName));
          if (event.target === node && isCurrentAnimation) {
            send("ANIMATION_END");
            if (!prevPresentRef.current) {
              const currentFillMode = node.style.animationFillMode;
              node.style.animationFillMode = "forwards";
              timeoutId = ownerWindow.setTimeout(() => {
                if (node.style.animationFillMode === "forwards") {
                  node.style.animationFillMode = currentFillMode;
                }
              });
            }
          }
        }, "handleAnimationEnd");
        const handleAnimationStart = /* @__PURE__ */ __name12((event) => {
          if (event.target === node) {
            prevAnimationNameRef.current = getAnimationName(stylesRef.current);
          }
        }, "handleAnimationStart");
        node.addEventListener("animationstart", handleAnimationStart);
        node.addEventListener("animationcancel", handleAnimationEnd);
        node.addEventListener("animationend", handleAnimationEnd);
        return () => {
          ownerWindow.clearTimeout(timeoutId);
          node.removeEventListener("animationstart", handleAnimationStart);
          node.removeEventListener("animationcancel", handleAnimationEnd);
          node.removeEventListener("animationend", handleAnimationEnd);
        };
      } else {
        send("ANIMATION_END");
      }
    }, [node, send]);
    return {
      isPresent: ["mounted", "unmountSuspended"].includes(state),
      ref: React22.useCallback((node2) => {
        if (node2) {
          const styles = getComputedStyle(node2);
          stylesRef.current = styles;
          mountAnimationNameRef.current = getAnimationName(styles);
        } else {
          stylesRef.current = null;
        }
        setNode(node2);
      }, [])
    };
  }
  __name12(usePresence, "usePresence");
  function setRef2(ref, value) {
    if (typeof ref === "function") {
      return ref(value);
    } else if (ref !== null && ref !== void 0) {
      ref.current = value;
    }
  }
  __name12(setRef2, "setRef");
  function useStableComposedRefs(...refs) {
    const refsRef = React22.useRef(refs);
    refsRef.current = refs;
    return React22.useCallback((node) => {
      const currentRefs = refsRef.current;
      let hasCleanup = false;
      const cleanups = currentRefs.map((ref) => {
        const cleanup = setRef2(ref, node);
        if (!hasCleanup && typeof cleanup === "function") {
          hasCleanup = true;
        }
        return cleanup;
      });
      if (hasCleanup) {
        return () => {
          for (let i = 0; i < cleanups.length; i++) {
            const cleanup = cleanups[i];
            if (typeof cleanup === "function") {
              cleanup();
            } else {
              setRef2(currentRefs[i], null);
            }
          }
        };
      }
    }, []);
  }
  __name12(useStableComposedRefs, "useStableComposedRefs");
  function getAnimationName(styles) {
    return styles?.animationName || "none";
  }
  __name12(getAnimationName, "getAnimationName");
  function getElementRef2(element) {
    let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
    let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
    if (mayWarn) {
      return element.ref;
    }
    getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
    mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
    if (mayWarn) {
      return element.props.ref;
    }
    return element.props.ref || element.ref;
  }
  __name12(getElementRef2, "getElementRef");

  // node_modules/.pnpm/@radix-ui+react-use-control_0414eff6b23384214497ec3f04104431/node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
  init_define_import_meta_env();
  var React15 = __toESM(require_react_shim(), 1);

  // node_modules/.pnpm/@radix-ui+primitive@1.1.7/node_modules/@radix-ui/primitive/dist/internal/is-development.false.mjs
  init_define_import_meta_env();
  var IS_DEVELOPMENT = false;

  // node_modules/.pnpm/@radix-ui+react-use-control_0414eff6b23384214497ec3f04104431/node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
  var React23 = __toESM(require_react_shim(), 1);

  // node_modules/.pnpm/@radix-ui+react-use-effect-_5caeba6ae6135f7a8c6d6df29f82dd17/node_modules/@radix-ui/react-use-effect-event/dist/index.mjs
  init_define_import_meta_env();
  var React14 = __toESM(require_react_shim(), 1);
  var __defProp14 = Object.defineProperty;
  var __name13 = (target, value) => __defProp14(target, "name", { value, configurable: true });
  var useReactEffectEvent = React14[" useEffectEvent ".trim().toString()];
  var useReactInsertionEffect = React14[" useInsertionEffect ".trim().toString()];
  function useEffectEvent(callback) {
    if (typeof useReactEffectEvent === "function") {
      return useReactEffectEvent(callback);
    }
    const ref = React14.useRef(() => {
      throw new Error("Cannot call an event handler while rendering.");
    });
    if (typeof useReactInsertionEffect === "function") {
      useReactInsertionEffect(() => {
        ref.current = callback;
      });
    } else {
      useLayoutEffect2(() => {
        ref.current = callback;
      });
    }
    return React14.useMemo(() => ((...args) => ref.current?.(...args)), []);
  }
  __name13(useEffectEvent, "useEffectEvent");

  // node_modules/.pnpm/@radix-ui+react-use-control_0414eff6b23384214497ec3f04104431/node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
  var __defProp15 = Object.defineProperty;
  var __name14 = (target, value) => __defProp15(target, "name", { value, configurable: true });
  var useInsertionEffect = React15[" useInsertionEffect ".trim().toString()] || useLayoutEffect2;
  function useControllableState({
    prop,
    defaultProp,
    onChange = /* @__PURE__ */ __name14(() => {
    }, "onChange"),
    caller
  }) {
    const [uncontrolledProp, setUncontrolledProp, onChangeRef] = useUncontrolledState({
      defaultProp,
      onChange
    });
    const isControlled = prop !== void 0;
    const value = isControlled ? prop : uncontrolledProp;
    if (IS_DEVELOPMENT) {
      const isControlledRef = React15.useRef(prop !== void 0);
      React15.useEffect(() => {
        const wasControlled = isControlledRef.current;
        if (wasControlled !== isControlled) {
          const from = wasControlled ? "controlled" : "uncontrolled";
          const to = isControlled ? "controlled" : "uncontrolled";
          console.warn(
            `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
          );
        }
        isControlledRef.current = isControlled;
      }, [isControlled, caller]);
    }
    const setValue = React15.useCallback(
      (nextValue) => {
        if (isControlled) {
          const value2 = isFunction(nextValue) ? nextValue(prop) : nextValue;
          if (value2 !== prop) {
            onChangeRef.current?.(value2);
          }
        } else {
          setUncontrolledProp(nextValue);
        }
      },
      [isControlled, prop, setUncontrolledProp, onChangeRef]
    );
    return [value, setValue];
  }
  __name14(useControllableState, "useControllableState");
  function useUncontrolledState({
    defaultProp,
    onChange
  }) {
    const [value, setValue] = React15.useState(defaultProp);
    const prevValueRef = React15.useRef(value);
    const onChangeRef = React15.useRef(onChange);
    useInsertionEffect(() => {
      onChangeRef.current = onChange;
    }, [onChange]);
    React15.useEffect(() => {
      if (prevValueRef.current !== value) {
        onChangeRef.current?.(value);
        prevValueRef.current = value;
      }
    }, [value, prevValueRef]);
    return [value, setValue, onChangeRef];
  }
  __name14(useUncontrolledState, "useUncontrolledState");
  function isFunction(value) {
    return typeof value === "function";
  }
  __name14(isFunction, "isFunction");
  var SYNC_STATE = /* @__PURE__ */ Symbol("RADIX:SYNC_STATE");
  function useControllableStateReducer(reducer, userArgs, initialArg, init) {
    const { prop: controlledState, defaultProp, onChange: onChangeProp, caller } = userArgs;
    const isControlled = controlledState !== void 0;
    const onChange = useEffectEvent(onChangeProp);
    if (IS_DEVELOPMENT) {
      const isControlledRef = React23.useRef(controlledState !== void 0);
      React23.useEffect(() => {
        const wasControlled = isControlledRef.current;
        if (wasControlled !== isControlled) {
          const from = wasControlled ? "controlled" : "uncontrolled";
          const to = isControlled ? "controlled" : "uncontrolled";
          console.warn(
            `${caller} is changing from ${from} to ${to}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
          );
        }
        isControlledRef.current = isControlled;
      }, [isControlled, caller]);
    }
    const args = [{ ...initialArg, state: defaultProp }];
    if (init) {
      args.push(init);
    }
    const [internalState, dispatch] = React23.useReducer(
      (state2, action) => {
        if (action.type === SYNC_STATE) {
          return { ...state2, state: action.state };
        }
        const next = reducer(state2, action);
        if (isControlled && !Object.is(next.state, state2.state)) {
          onChange(next.state);
        }
        return next;
      },
      ...args
    );
    const uncontrolledState = internalState.state;
    const prevValueRef = React23.useRef(uncontrolledState);
    React23.useEffect(() => {
      if (prevValueRef.current !== uncontrolledState) {
        prevValueRef.current = uncontrolledState;
        if (!isControlled) {
          onChange(uncontrolledState);
        }
      }
    }, [uncontrolledState, prevValueRef, isControlled]);
    const state = React23.useMemo(() => {
      const isControlled2 = controlledState !== void 0;
      if (isControlled2) {
        return { ...internalState, state: controlledState };
      }
      return internalState;
    }, [internalState, controlledState]);
    React23.useEffect(() => {
      if (isControlled && !Object.is(controlledState, internalState.state)) {
        dispatch({ type: SYNC_STATE, state: controlledState });
      }
    }, [controlledState, internalState.state, isControlled]);
    return [state, dispatch];
  }
  __name14(useControllableStateReducer, "useControllableStateReducer");

  // node_modules/.pnpm/@radix-ui+react-visually-hi_a1e4ac96c6609c7633611349b7441981/node_modules/@radix-ui/react-visually-hidden/dist/index.mjs
  init_define_import_meta_env();
  var React16 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime6 = __toESM(require_react_shim(), 1);
  var __defProp16 = Object.defineProperty;
  var __name15 = (target, value) => __defProp16(target, "name", { value, configurable: true });
  var VISUALLY_HIDDEN_STYLES = Object.freeze({
    // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
  });
  var VisuallyHidden = /* @__PURE__ */ React16.forwardRef(
    /* @__PURE__ */ __name15(function VisuallyHidden2(props, forwardedRef) {
      return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Primitive.span,
        {
          ...props,
          ref: forwardedRef,
          style: { ...VISUALLY_HIDDEN_STYLES, ...props.style }
        }
      );
    }, "VisuallyHidden")
  );
  var Root = VisuallyHidden;

  // node_modules/.pnpm/@radix-ui+react-tooltip@1.2_a9853968d49b444bec3ceccc37be5362/node_modules/@radix-ui/react-tooltip/dist/index.mjs
  var import_jsx_runtime7 = __toESM(require_react_shim(), 1);
  var __defProp17 = Object.defineProperty;
  var __name16 = (target, value) => __defProp17(target, "name", { value, configurable: true });
  var [createTooltipContext, createTooltipScope] = createContextScope("Tooltip", [
    createPopperScope
  ]);
  var usePopperScope = createPopperScope();
  var PROVIDER_NAME = "TooltipProvider";
  var DEFAULT_DELAY_DURATION = 700;
  var TOOLTIP_OPEN = "tooltip.open";
  var [TooltipProviderContextProvider, useTooltipProviderContext] = createTooltipContext(PROVIDER_NAME);
  var TooltipProvider = /* @__PURE__ */ __name16((props) => {
    const {
      __scopeTooltip,
      delayDuration = DEFAULT_DELAY_DURATION,
      skipDelayDuration = 300,
      disableHoverableContent = false,
      children
    } = props;
    const isOpenDelayedRef = React17.useRef(true);
    const isPointerInTransitRef = React17.useRef(false);
    const skipDelayTimerRef = React17.useRef(0);
    React17.useEffect(() => {
      const skipDelayTimer = skipDelayTimerRef.current;
      return () => window.clearTimeout(skipDelayTimer);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      TooltipProviderContextProvider,
      {
        scope: __scopeTooltip,
        isOpenDelayedRef,
        delayDuration,
        onOpen: React17.useCallback(() => {
          if (skipDelayDuration <= 0) return;
          window.clearTimeout(skipDelayTimerRef.current);
          isOpenDelayedRef.current = false;
        }, [skipDelayDuration]),
        onClose: React17.useCallback(() => {
          if (skipDelayDuration <= 0) return;
          window.clearTimeout(skipDelayTimerRef.current);
          skipDelayTimerRef.current = window.setTimeout(
            () => isOpenDelayedRef.current = true,
            skipDelayDuration
          );
        }, [skipDelayDuration]),
        isPointerInTransitRef,
        onPointerInTransitChange: React17.useCallback((inTransit) => {
          isPointerInTransitRef.current = inTransit;
        }, []),
        disableHoverableContent,
        children
      }
    );
  }, "TooltipProvider");
  var TOOLTIP_NAME = "Tooltip";
  var [TooltipContextProvider, useTooltipContext] = createTooltipContext(TOOLTIP_NAME);
  var Tooltip = /* @__PURE__ */ __name16((props) => {
    const {
      __scopeTooltip,
      children,
      open: openProp,
      defaultOpen,
      onOpenChange,
      disableHoverableContent: disableHoverableContentProp,
      delayDuration: delayDurationProp
    } = props;
    const providerContext = useTooltipProviderContext(TOOLTIP_NAME, props.__scopeTooltip);
    const popperScope = usePopperScope(__scopeTooltip);
    const [trigger, setTrigger] = React17.useState(null);
    const [contentIdState, setContentId] = React17.useState(void 0);
    const generatedContentId = useId();
    const openTimerRef = React17.useRef(0);
    const disableHoverableContent = disableHoverableContentProp ?? providerContext.disableHoverableContent;
    const delayDuration = delayDurationProp ?? providerContext.delayDuration;
    const wasOpenDelayedRef = React17.useRef(false);
    const [open, setOpen] = useControllableState({
      prop: openProp,
      defaultProp: defaultOpen ?? false,
      onChange: /* @__PURE__ */ __name16((open2) => {
        if (open2) {
          providerContext.onOpen();
          document.dispatchEvent(new CustomEvent(TOOLTIP_OPEN));
        } else {
          providerContext.onClose();
        }
        onOpenChange?.(open2);
      }, "onChange"),
      caller: TOOLTIP_NAME
    });
    const stateAttribute = React17.useMemo(() => {
      return open ? wasOpenDelayedRef.current ? "delayed-open" : "instant-open" : "closed";
    }, [open]);
    const handleOpen = React17.useCallback(() => {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = 0;
      wasOpenDelayedRef.current = false;
      setOpen(true);
    }, [setOpen]);
    const handleClose = React17.useCallback(() => {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = 0;
      setOpen(false);
    }, [setOpen]);
    const handleDelayedOpen = React17.useCallback(() => {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = window.setTimeout(() => {
        wasOpenDelayedRef.current = true;
        setOpen(true);
        openTimerRef.current = 0;
      }, delayDuration);
    }, [delayDuration, setOpen]);
    React17.useEffect(() => {
      return () => {
        if (openTimerRef.current) {
          window.clearTimeout(openTimerRef.current);
          openTimerRef.current = 0;
        }
      };
    }, []);
    const contentId = contentIdState ?? generatedContentId;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Root2, { ...popperScope, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
      TooltipContextProvider,
      {
        scope: __scopeTooltip,
        contentId,
        setContentId,
        open,
        stateAttribute,
        trigger,
        onTriggerChange: setTrigger,
        onTriggerEnter: React17.useCallback(() => {
          if (providerContext.isOpenDelayedRef.current) handleDelayedOpen();
          else handleOpen();
        }, [providerContext.isOpenDelayedRef, handleDelayedOpen, handleOpen]),
        onTriggerLeave: React17.useCallback(() => {
          if (disableHoverableContent) {
            handleClose();
          } else {
            window.clearTimeout(openTimerRef.current);
            openTimerRef.current = 0;
          }
        }, [handleClose, disableHoverableContent]),
        onOpen: handleOpen,
        onClose: handleClose,
        disableHoverableContent,
        children
      }
    ) });
  }, "Tooltip");
  var TRIGGER_NAME = "TooltipTrigger";
  var TooltipTrigger = /* @__PURE__ */ React17.forwardRef(
    /* @__PURE__ */ __name16(function TooltipTrigger2(props, forwardedRef) {
      const { __scopeTooltip, ...triggerProps } = props;
      const context = useTooltipContext(TRIGGER_NAME, __scopeTooltip);
      const providerContext = useTooltipProviderContext(TRIGGER_NAME, __scopeTooltip);
      const popperScope = usePopperScope(__scopeTooltip);
      const ref = React17.useRef(null);
      const composedRefs = useComposedRefs(forwardedRef, ref, context.onTriggerChange);
      const isPointerDownRef = React17.useRef(false);
      const hasPointerMoveOpenedRef = React17.useRef(false);
      const handlePointerUp = React17.useCallback(() => isPointerDownRef.current = false, []);
      React17.useEffect(() => {
        return () => document.removeEventListener("pointerup", handlePointerUp);
      }, [handlePointerUp]);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Anchor, { asChild: true, ...popperScope, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        Primitive.button,
        {
          "aria-describedby": context.open ? context.contentId : void 0,
          "data-state": context.stateAttribute,
          ...triggerProps,
          ref: composedRefs,
          onPointerMove: composeEventHandlers(props.onPointerMove, (event) => {
            if (event.pointerType === "touch") return;
            if (!hasPointerMoveOpenedRef.current && !providerContext.isPointerInTransitRef.current) {
              context.onTriggerEnter();
              hasPointerMoveOpenedRef.current = true;
            }
          }),
          onPointerLeave: composeEventHandlers(props.onPointerLeave, () => {
            context.onTriggerLeave();
            hasPointerMoveOpenedRef.current = false;
          }),
          onPointerDown: composeEventHandlers(props.onPointerDown, () => {
            if (context.open) {
              context.onClose();
            }
            isPointerDownRef.current = true;
            document.addEventListener("pointerup", handlePointerUp, { once: true });
          }),
          onFocus: composeEventHandlers(props.onFocus, () => {
            if (!isPointerDownRef.current) context.onOpen();
          }),
          onBlur: composeEventHandlers(props.onBlur, context.onClose),
          onClick: composeEventHandlers(props.onClick, context.onClose)
        }
      ) });
    }, "TooltipTrigger")
  );
  var PORTAL_NAME = "TooltipPortal";
  var [PortalProvider, usePortalContext] = createTooltipContext(PORTAL_NAME, {
    forceMount: void 0
  });
  var TooltipPortal = /* @__PURE__ */ __name16((props) => {
    const { __scopeTooltip, forceMount, children, container } = props;
    const context = useTooltipContext(PORTAL_NAME, __scopeTooltip);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(PortalProvider, { scope: __scopeTooltip, forceMount, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Presence, { present: forceMount || context.open, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Portal, { asChild: true, container, children }) }) });
  }, "TooltipPortal");
  var CONTENT_NAME2 = "TooltipContent";
  var TooltipContent = /* @__PURE__ */ React17.forwardRef(
    /* @__PURE__ */ __name16(function TooltipContent2(props, forwardedRef) {
      const portalContext = usePortalContext(CONTENT_NAME2, props.__scopeTooltip);
      const { forceMount = portalContext.forceMount, side = "top", ...contentProps } = props;
      const context = useTooltipContext(CONTENT_NAME2, props.__scopeTooltip);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Presence, { present: forceMount || context.open, children: context.disableHoverableContent ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TooltipContentImpl, { side, ...contentProps, ref: forwardedRef }) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TooltipContentHoverable, { side, ...contentProps, ref: forwardedRef }) });
    }, "TooltipContent")
  );
  var TooltipContentHoverable = /* @__PURE__ */ React17.forwardRef(/* @__PURE__ */ __name16(function TooltipContentHoverable2(props, forwardedRef) {
    const context = useTooltipContext(CONTENT_NAME2, props.__scopeTooltip);
    const providerContext = useTooltipProviderContext(CONTENT_NAME2, props.__scopeTooltip);
    const ref = React17.useRef(null);
    const composedRefs = useComposedRefs(forwardedRef, ref);
    const [pointerGraceArea, setPointerGraceArea] = React17.useState(null);
    const { trigger, onClose } = context;
    const content = ref.current;
    const { onPointerInTransitChange } = providerContext;
    const handleRemoveGraceArea = React17.useCallback(() => {
      setPointerGraceArea(null);
      onPointerInTransitChange(false);
    }, [onPointerInTransitChange]);
    const handleCreateGraceArea = React17.useCallback(
      (event, hoverTarget) => {
        const currentTarget = event.currentTarget;
        const exitPoint = { x: event.clientX, y: event.clientY };
        const exitSide = getExitSideFromRect(exitPoint, currentTarget.getBoundingClientRect());
        const paddedExitPoints = getPaddedExitPoints(exitPoint, exitSide);
        const hoverTargetPoints = getPointsFromRect(hoverTarget.getBoundingClientRect());
        const graceArea = getHull([...paddedExitPoints, ...hoverTargetPoints]);
        setPointerGraceArea(graceArea);
        onPointerInTransitChange(true);
      },
      [onPointerInTransitChange]
    );
    React17.useEffect(() => {
      return () => handleRemoveGraceArea();
    }, [handleRemoveGraceArea]);
    React17.useEffect(() => {
      if (trigger && content) {
        const handleTriggerLeave = /* @__PURE__ */ __name16((event) => handleCreateGraceArea(event, content), "handleTriggerLeave");
        const handleContentLeave = /* @__PURE__ */ __name16((event) => handleCreateGraceArea(event, trigger), "handleContentLeave");
        trigger.addEventListener("pointerleave", handleTriggerLeave);
        content.addEventListener("pointerleave", handleContentLeave);
        return () => {
          trigger.removeEventListener("pointerleave", handleTriggerLeave);
          content.removeEventListener("pointerleave", handleContentLeave);
        };
      }
    }, [trigger, content, handleCreateGraceArea, handleRemoveGraceArea]);
    React17.useEffect(() => {
      if (pointerGraceArea) {
        const handleTrackPointerGrace = /* @__PURE__ */ __name16((event) => {
          const target = event.target;
          const pointerPosition = { x: event.clientX, y: event.clientY };
          const hasEnteredTarget = trigger?.contains(target) || content?.contains(target);
          const isPointerOutsideGraceArea = !isPointInPolygon(pointerPosition, pointerGraceArea);
          if (hasEnteredTarget) {
            handleRemoveGraceArea();
          } else if (isPointerOutsideGraceArea) {
            handleRemoveGraceArea();
            onClose();
          }
        }, "handleTrackPointerGrace");
        document.addEventListener("pointermove", handleTrackPointerGrace);
        return () => document.removeEventListener("pointermove", handleTrackPointerGrace);
      }
    }, [trigger, content, pointerGraceArea, onClose, handleRemoveGraceArea]);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(TooltipContentImpl, { ...props, ref: composedRefs });
  }, "TooltipContentHoverable"));
  var Slottable = createSlottable("TooltipContent");
  var TooltipContentImpl = /* @__PURE__ */ React17.forwardRef(
    // blank line to reduce diff noise
    /* @__PURE__ */ __name16(function TooltipContentImpl2(props, forwardedRef) {
      const {
        __scopeTooltip,
        children,
        "aria-label": ariaLabel,
        id: idProp,
        onEscapeKeyDown,
        onPointerDownOutside,
        ...contentProps
      } = props;
      const context = useTooltipContext(CONTENT_NAME2, __scopeTooltip);
      const popperScope = usePopperScope(__scopeTooltip);
      const { onClose } = context;
      React17.useEffect(() => {
        document.addEventListener(TOOLTIP_OPEN, onClose);
        return () => document.removeEventListener(TOOLTIP_OPEN, onClose);
      }, [onClose]);
      React17.useEffect(() => {
        if (context.trigger) {
          const handleScroll = /* @__PURE__ */ __name16((event) => {
            if (event.target instanceof Node && event.target.contains(context.trigger)) {
              onClose();
            }
          }, "handleScroll");
          window.addEventListener("scroll", handleScroll, { capture: true });
          return () => window.removeEventListener("scroll", handleScroll, { capture: true });
        }
      }, [context.trigger, onClose]);
      const { setContentId } = context;
      useLayoutEffect2(() => {
        setContentId(idProp);
        return () => {
          setContentId(void 0);
        };
      }, [idProp, setContentId]);
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        DismissableLayer,
        {
          asChild: true,
          disableOutsidePointerEvents: false,
          onEscapeKeyDown,
          onPointerDownOutside,
          onFocusOutside: (event) => event.preventDefault(),
          onDismiss: onClose,
          children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(
            Content,
            {
              "data-state": context.stateAttribute,
              role: ariaLabel ? void 0 : "tooltip",
              id: ariaLabel ? void 0 : context.contentId,
              ...popperScope,
              ...contentProps,
              ref: forwardedRef,
              style: {
                ...contentProps.style,
                // re-namespace exposed content custom properties
                ...{
                  "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                  "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                  "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                  "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                  "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                }
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Slottable, { children }),
                ariaLabel ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Root, { id: context.contentId, role: "tooltip", children: ariaLabel }) : null
              ]
            }
          )
        }
      );
    }, "TooltipContentImpl")
  );
  function getExitSideFromRect(point, rect) {
    const top = Math.abs(rect.top - point.y);
    const bottom = Math.abs(rect.bottom - point.y);
    const right = Math.abs(rect.right - point.x);
    const left = Math.abs(rect.left - point.x);
    switch (Math.min(top, bottom, right, left)) {
      case left:
        return "left";
      case right:
        return "right";
      case top:
        return "top";
      case bottom:
        return "bottom";
      default:
        throw new Error("unreachable");
    }
  }
  __name16(getExitSideFromRect, "getExitSideFromRect");
  function getPaddedExitPoints(exitPoint, exitSide, padding = 5) {
    const paddedExitPoints = [];
    switch (exitSide) {
      case "top":
        paddedExitPoints.push(
          { x: exitPoint.x - padding, y: exitPoint.y + padding },
          { x: exitPoint.x + padding, y: exitPoint.y + padding }
        );
        break;
      case "bottom":
        paddedExitPoints.push(
          { x: exitPoint.x - padding, y: exitPoint.y - padding },
          { x: exitPoint.x + padding, y: exitPoint.y - padding }
        );
        break;
      case "left":
        paddedExitPoints.push(
          { x: exitPoint.x + padding, y: exitPoint.y - padding },
          { x: exitPoint.x + padding, y: exitPoint.y + padding }
        );
        break;
      case "right":
        paddedExitPoints.push(
          { x: exitPoint.x - padding, y: exitPoint.y - padding },
          { x: exitPoint.x - padding, y: exitPoint.y + padding }
        );
        break;
    }
    return paddedExitPoints;
  }
  __name16(getPaddedExitPoints, "getPaddedExitPoints");
  function getPointsFromRect(rect) {
    const { top, right, bottom, left } = rect;
    return [
      { x: left, y: top },
      { x: right, y: top },
      { x: right, y: bottom },
      { x: left, y: bottom }
    ];
  }
  __name16(getPointsFromRect, "getPointsFromRect");
  function isPointInPolygon(point, polygon) {
    const { x, y } = point;
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const ii = polygon[i];
      const jj = polygon[j];
      const xi = ii.x;
      const yi = ii.y;
      const xj = jj.x;
      const yj = jj.y;
      const intersect = yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }
  __name16(isPointInPolygon, "isPointInPolygon");
  function getHull(points) {
    const newPoints = points.slice();
    newPoints.sort((a, b) => {
      if (a.x < b.x) return -1;
      else if (a.x > b.x) return 1;
      else if (a.y < b.y) return -1;
      else if (a.y > b.y) return 1;
      else return 0;
    });
    return getHullPresorted(newPoints);
  }
  __name16(getHull, "getHull");
  function getHullPresorted(points) {
    if (points.length <= 1) return points.slice();
    const upperHull = [];
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      while (upperHull.length >= 2) {
        const q = upperHull[upperHull.length - 1];
        const r2 = upperHull[upperHull.length - 2];
        if ((q.x - r2.x) * (p.y - r2.y) >= (q.y - r2.y) * (p.x - r2.x)) upperHull.pop();
        else break;
      }
      upperHull.push(p);
    }
    upperHull.pop();
    const lowerHull = [];
    for (let i = points.length - 1; i >= 0; i--) {
      const p = points[i];
      while (lowerHull.length >= 2) {
        const q = lowerHull[lowerHull.length - 1];
        const r2 = lowerHull[lowerHull.length - 2];
        if ((q.x - r2.x) * (p.y - r2.y) >= (q.y - r2.y) * (p.x - r2.x)) lowerHull.pop();
        else break;
      }
      lowerHull.push(p);
    }
    lowerHull.pop();
    if (upperHull.length === 1 && lowerHull.length === 1 && upperHull[0].x === lowerHull[0].x && upperHull[0].y === lowerHull[0].y) {
      return upperHull;
    } else {
      return upperHull.concat(lowerHull);
    }
  }
  __name16(getHullPresorted, "getHullPresorted");
  var Provider = TooltipProvider;
  var Root3 = Tooltip;
  var Trigger = TooltipTrigger;
  var Portal3 = TooltipPortal;
  var Content2 = TooltipContent;

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/lucide-react.js
  init_define_import_meta_env();

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/createLucideIcon.js
  init_define_import_meta_env();
  var import_react3 = __toESM(require_react_shim());

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/shared/src/utils.js
  init_define_import_meta_env();
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var toCamelCase = (string) => string.replace(
    /^([A-Z])|[\s-_]+(\w)/g,
    (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase()
  );
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };
  var mergeClasses = (...classes) => classes.filter((className, index2, array) => {
    return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index2;
  }).join(" ").trim();
  var hasA11yProp = (props) => {
    for (const prop in props) {
      if (prop.startsWith("aria-") || prop === "role" || prop === "title") {
        return true;
      }
    }
  };

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/Icon.js
  init_define_import_meta_env();
  var import_react2 = __toESM(require_react_shim());

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/defaultAttributes.js
  init_define_import_meta_env();
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react2.forwardRef)(
    ({
      color = "currentColor",
      size: size4 = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      iconNode,
      ...rest
    }, ref) => (0, import_react2.createElement)(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size4,
        height: size4,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size4) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => (0, import_react2.createElement)(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    )
  );

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react3.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react3.createElement)(Icon, {
        ref,
        iconNode,
        className: mergeClasses(
          `lucide-${toKebabCase(toPascalCase(iconName))}`,
          `lucide-${iconName}`,
          className
        ),
        ...props
      })
    );
    Component.displayName = toPascalCase(iconName);
    return Component;
  };

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/bot.js
  init_define_import_meta_env();
  var __iconNode = [
    ["path", { d: "M12 8V4H8", key: "hb8ula" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" }],
    ["path", { d: "M2 14h2", key: "vft8re" }],
    ["path", { d: "M20 14h2", key: "4cs60a" }],
    ["path", { d: "M15 13v2", key: "1xurst" }],
    ["path", { d: "M9 13v2", key: "rq6x2g" }]
  ];
  var Bot = createLucideIcon("bot", __iconNode);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/chart-pie.js
  init_define_import_meta_env();
  var __iconNode2 = [
    [
      "path",
      {
        d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z",
        key: "pzmjnu"
      }
    ],
    ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83", key: "k2fpak" }]
  ];
  var ChartPie = createLucideIcon("chart-pie", __iconNode2);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/chevrons-up-down.js
  init_define_import_meta_env();
  var __iconNode3 = [
    ["path", { d: "m7 15 5 5 5-5", key: "1hf1tw" }],
    ["path", { d: "m7 9 5-5 5 5", key: "sgt6xg" }]
  ];
  var ChevronsUpDown = createLucideIcon("chevrons-up-down", __iconNode3);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/circle-plus.js
  init_define_import_meta_env();
  var __iconNode4 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M8 12h8", key: "1wcyev" }],
    ["path", { d: "M12 8v8", key: "napkw2" }]
  ];
  var CirclePlus = createLucideIcon("circle-plus", __iconNode4);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/database.js
  init_define_import_meta_env();
  var __iconNode5 = [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
    ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
  ];
  var Database = createLucideIcon("database", __iconNode5);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/files.js
  init_define_import_meta_env();
  var __iconNode6 = [
    ["path", { d: "M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8", key: "14sh0y" }],
    [
      "path",
      {
        d: "M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z",
        key: "1970lx"
      }
    ],
    ["path", { d: "M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1", key: "l4dndm" }]
  ];
  var Files = createLucideIcon("files", __iconNode6);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/folder.js
  init_define_import_meta_env();
  var __iconNode7 = [
    [
      "path",
      {
        d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
        key: "1kt360"
      }
    ]
  ];
  var Folder = createLucideIcon("folder", __iconNode7);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/house.js
  init_define_import_meta_env();
  var __iconNode8 = [
    ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
    [
      "path",
      {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
        key: "r6nss1"
      }
    ]
  ];
  var House = createLucideIcon("house", __iconNode8);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/layers.js
  init_define_import_meta_env();
  var __iconNode9 = [
    [
      "path",
      {
        d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
        key: "zw3jo"
      }
    ],
    [
      "path",
      {
        d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
        key: "1wduqc"
      }
    ],
    [
      "path",
      {
        d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
        key: "kqbvx6"
      }
    ]
  ];
  var Layers = createLucideIcon("layers", __iconNode9);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/layout-dashboard.js
  init_define_import_meta_env();
  var __iconNode10 = [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1", key: "10lvy0" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1", key: "16une8" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1", key: "1hutg5" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1", key: "ldoo1y" }]
  ];
  var LayoutDashboard = createLucideIcon("layout-dashboard", __iconNode10);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/message-square.js
  init_define_import_meta_env();
  var __iconNode11 = [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p"
      }
    ]
  ];
  var MessageSquare = createLucideIcon("message-square", __iconNode11);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/search.js
  init_define_import_meta_env();
  var __iconNode12 = [
    ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
  ];
  var Search = createLucideIcon("search", __iconNode12);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/settings.js
  init_define_import_meta_env();
  var __iconNode13 = [
    [
      "path",
      {
        d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
        key: "1i5ecw"
      }
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ];
  var Settings = createLucideIcon("settings", __iconNode13);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/sparkles.js
  init_define_import_meta_env();
  var __iconNode14 = [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr"
      }
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
  ];
  var Sparkles = createLucideIcon("sparkles", __iconNode14);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/users.js
  init_define_import_meta_env();
  var __iconNode15 = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
  ];
  var Users = createLucideIcon("users", __iconNode15);

  // node_modules/.pnpm/lucide-react@0.562.0_react@19.3.0/node_modules/lucide-react/dist/esm/icons/wallet.js
  init_define_import_meta_env();
  var __iconNode16 = [
    [
      "path",
      {
        d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
        key: "18etb6"
      }
    ],
    ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
  ];
  var Wallet = createLucideIcon("wallet", __iconNode16);

  // changes/components/Sidebar.stories.tsx
  var import_react4 = __toESM(require_react_shim());

  // ds-shim:ds:Button
  var ds_Button_exports = {};
  __export(ds_Button_exports, {
    default: () => ds_Button_default
  });
  init_define_import_meta_env();
  __reExport(ds_Button_exports, __toESM(require_ds_raw()));
  var g = window.DevartUI;
  var ds_Button_default = g["Button"] !== void 0 ? g["Button"] : g;

  // ds-shim:ds:Counter
  var ds_Counter_exports = {};
  __export(ds_Counter_exports, {
    default: () => ds_Counter_default
  });
  init_define_import_meta_env();
  __reExport(ds_Counter_exports, __toESM(require_ds_raw()));
  var g2 = window.DevartUI;
  var ds_Counter_default = g2["Counter"] !== void 0 ? g2["Counter"] : g2;

  // ds-shim:ds:Sidebar
  var ds_Sidebar_exports = {};
  __export(ds_Sidebar_exports, {
    default: () => ds_Sidebar_default
  });
  init_define_import_meta_env();
  __reExport(ds_Sidebar_exports, __toESM(require_ds_raw()));
  var g3 = window.DevartUI;
  var ds_Sidebar_default = g3["Sidebar"] !== void 0 ? g3["Sidebar"] : g3;

  // ds-shim:ds:Typography
  var ds_Typography_exports = {};
  __export(ds_Typography_exports, {
    default: () => ds_Typography_default
  });
  init_define_import_meta_env();
  __reExport(ds_Typography_exports, __toESM(require_ds_raw()));
  var g4 = window.DevartUI;
  var ds_Typography_default = g4["Typography"] !== void 0 ? g4["Typography"] : g4;

  // src/lib/utils.ts
  init_define_import_meta_env();

  // node_modules/.pnpm/clsx@2.1.1/node_modules/clsx/dist/clsx.mjs
  init_define_import_meta_env();
  function r(e) {
    var t, f, n = "";
    if ("string" == typeof e || "number" == typeof e) n += e;
    else if ("object" == typeof e) if (Array.isArray(e)) {
      var o = e.length;
      for (t = 0; t < o; t++) e[t] && (f = r(e[t])) && (n && (n += " "), n += f);
    } else for (f in e) e[f] && (n && (n += " "), n += f);
    return n;
  }
  function clsx() {
    for (var e, t, f = 0, n = "", o = arguments.length; f < o; f++) (e = arguments[f]) && (t = r(e)) && (n && (n += " "), n += t);
    return n;
  }

  // node_modules/.pnpm/tailwind-merge@3.6.0/node_modules/tailwind-merge/dist/bundle-mjs.mjs
  init_define_import_meta_env();
  var concatArrays = (array1, array2) => {
    const combinedArray = new Array(array1.length + array2.length);
    for (let i = 0; i < array1.length; i++) {
      combinedArray[i] = array1[i];
    }
    for (let i = 0; i < array2.length; i++) {
      combinedArray[array1.length + i] = array2[i];
    }
    return combinedArray;
  };
  var createClassValidatorObject = (classGroupId, validator) => ({
    classGroupId,
    validator
  });
  var createClassPartObject = (nextPart = /* @__PURE__ */ new Map(), validators = null, classGroupId) => ({
    nextPart,
    validators,
    classGroupId
  });
  var CLASS_PART_SEPARATOR = "-";
  var EMPTY_CONFLICTS = [];
  var ARBITRARY_PROPERTY_PREFIX = "arbitrary..";
  var createClassGroupUtils = (config) => {
    const classMap = createClassMap(config);
    const {
      conflictingClassGroups,
      conflictingClassGroupModifiers
    } = config;
    const getClassGroupId = (className) => {
      if (className.startsWith("[") && className.endsWith("]")) {
        return getGroupIdForArbitraryProperty(className);
      }
      const classParts = className.split(CLASS_PART_SEPARATOR);
      const startIndex = classParts[0] === "" && classParts.length > 1 ? 1 : 0;
      return getGroupRecursive(classParts, startIndex, classMap);
    };
    const getConflictingClassGroupIds = (classGroupId, hasPostfixModifier) => {
      if (hasPostfixModifier) {
        const modifierConflicts = conflictingClassGroupModifiers[classGroupId];
        const baseConflicts = conflictingClassGroups[classGroupId];
        if (modifierConflicts) {
          if (baseConflicts) {
            return concatArrays(baseConflicts, modifierConflicts);
          }
          return modifierConflicts;
        }
        return baseConflicts || EMPTY_CONFLICTS;
      }
      return conflictingClassGroups[classGroupId] || EMPTY_CONFLICTS;
    };
    return {
      getClassGroupId,
      getConflictingClassGroupIds
    };
  };
  var getGroupRecursive = (classParts, startIndex, classPartObject) => {
    const classPathsLength = classParts.length - startIndex;
    if (classPathsLength === 0) {
      return classPartObject.classGroupId;
    }
    const currentClassPart = classParts[startIndex];
    const nextClassPartObject = classPartObject.nextPart.get(currentClassPart);
    if (nextClassPartObject) {
      const result = getGroupRecursive(classParts, startIndex + 1, nextClassPartObject);
      if (result) return result;
    }
    const validators = classPartObject.validators;
    if (validators === null) {
      return void 0;
    }
    const classRest = startIndex === 0 ? classParts.join(CLASS_PART_SEPARATOR) : classParts.slice(startIndex).join(CLASS_PART_SEPARATOR);
    const validatorsLength = validators.length;
    for (let i = 0; i < validatorsLength; i++) {
      const validatorObj = validators[i];
      if (validatorObj.validator(classRest)) {
        return validatorObj.classGroupId;
      }
    }
    return void 0;
  };
  var getGroupIdForArbitraryProperty = (className) => className.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
    const content = className.slice(1, -1);
    const colonIndex = content.indexOf(":");
    const property = content.slice(0, colonIndex);
    return property ? ARBITRARY_PROPERTY_PREFIX + property : void 0;
  })();
  var createClassMap = (config) => {
    const {
      theme,
      classGroups
    } = config;
    return processClassGroups(classGroups, theme);
  };
  var processClassGroups = (classGroups, theme) => {
    const classMap = createClassPartObject();
    for (const classGroupId in classGroups) {
      const group = classGroups[classGroupId];
      processClassesRecursively(group, classMap, classGroupId, theme);
    }
    return classMap;
  };
  var processClassesRecursively = (classGroup, classPartObject, classGroupId, theme) => {
    const len = classGroup.length;
    for (let i = 0; i < len; i++) {
      const classDefinition = classGroup[i];
      processClassDefinition(classDefinition, classPartObject, classGroupId, theme);
    }
  };
  var processClassDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
    if (typeof classDefinition === "string") {
      processStringDefinition(classDefinition, classPartObject, classGroupId);
      return;
    }
    if (typeof classDefinition === "function") {
      processFunctionDefinition(classDefinition, classPartObject, classGroupId, theme);
      return;
    }
    processObjectDefinition(classDefinition, classPartObject, classGroupId, theme);
  };
  var processStringDefinition = (classDefinition, classPartObject, classGroupId) => {
    const classPartObjectToEdit = classDefinition === "" ? classPartObject : getPart(classPartObject, classDefinition);
    classPartObjectToEdit.classGroupId = classGroupId;
  };
  var processFunctionDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
    if (isThemeGetter(classDefinition)) {
      processClassesRecursively(classDefinition(theme), classPartObject, classGroupId, theme);
      return;
    }
    if (classPartObject.validators === null) {
      classPartObject.validators = [];
    }
    classPartObject.validators.push(createClassValidatorObject(classGroupId, classDefinition));
  };
  var processObjectDefinition = (classDefinition, classPartObject, classGroupId, theme) => {
    const entries = Object.entries(classDefinition);
    const len = entries.length;
    for (let i = 0; i < len; i++) {
      const [key, value] = entries[i];
      processClassesRecursively(value, getPart(classPartObject, key), classGroupId, theme);
    }
  };
  var getPart = (classPartObject, path) => {
    let current = classPartObject;
    const parts = path.split(CLASS_PART_SEPARATOR);
    const len = parts.length;
    for (let i = 0; i < len; i++) {
      const part = parts[i];
      let next = current.nextPart.get(part);
      if (!next) {
        next = createClassPartObject();
        current.nextPart.set(part, next);
      }
      current = next;
    }
    return current;
  };
  var isThemeGetter = (func) => "isThemeGetter" in func && func.isThemeGetter === true;
  var createLruCache = (maxCacheSize) => {
    if (maxCacheSize < 1) {
      return {
        get: () => void 0,
        set: () => {
        }
      };
    }
    let cacheSize = 0;
    let cache = /* @__PURE__ */ Object.create(null);
    let previousCache = /* @__PURE__ */ Object.create(null);
    const update = (key, value) => {
      cache[key] = value;
      cacheSize++;
      if (cacheSize > maxCacheSize) {
        cacheSize = 0;
        previousCache = cache;
        cache = /* @__PURE__ */ Object.create(null);
      }
    };
    return {
      get(key) {
        let value = cache[key];
        if (value !== void 0) {
          return value;
        }
        if ((value = previousCache[key]) !== void 0) {
          update(key, value);
          return value;
        }
      },
      set(key, value) {
        if (key in cache) {
          cache[key] = value;
        } else {
          update(key, value);
        }
      }
    };
  };
  var IMPORTANT_MODIFIER = "!";
  var MODIFIER_SEPARATOR = ":";
  var EMPTY_MODIFIERS = [];
  var createResultObject = (modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition, isExternal) => ({
    modifiers,
    hasImportantModifier,
    baseClassName,
    maybePostfixModifierPosition,
    isExternal
  });
  var createParseClassName = (config) => {
    const {
      prefix,
      experimentalParseClassName
    } = config;
    let parseClassName = (className) => {
      const modifiers = [];
      let bracketDepth = 0;
      let parenDepth = 0;
      let modifierStart = 0;
      let postfixModifierPosition;
      const len = className.length;
      for (let index2 = 0; index2 < len; index2++) {
        const currentCharacter = className[index2];
        if (bracketDepth === 0 && parenDepth === 0) {
          if (currentCharacter === MODIFIER_SEPARATOR) {
            modifiers.push(className.slice(modifierStart, index2));
            modifierStart = index2 + 1;
            continue;
          }
          if (currentCharacter === "/") {
            postfixModifierPosition = index2;
            continue;
          }
        }
        if (currentCharacter === "[") bracketDepth++;
        else if (currentCharacter === "]") bracketDepth--;
        else if (currentCharacter === "(") parenDepth++;
        else if (currentCharacter === ")") parenDepth--;
      }
      const baseClassNameWithImportantModifier = modifiers.length === 0 ? className : className.slice(modifierStart);
      let baseClassName = baseClassNameWithImportantModifier;
      let hasImportantModifier = false;
      if (baseClassNameWithImportantModifier.endsWith(IMPORTANT_MODIFIER)) {
        baseClassName = baseClassNameWithImportantModifier.slice(0, -1);
        hasImportantModifier = true;
      } else if (
        /**
         * In Tailwind CSS v3 the important modifier was at the start of the base class name. This is still supported for legacy reasons.
         * @see https://github.com/dcastil/tailwind-merge/issues/513#issuecomment-2614029864
         */
        baseClassNameWithImportantModifier.startsWith(IMPORTANT_MODIFIER)
      ) {
        baseClassName = baseClassNameWithImportantModifier.slice(1);
        hasImportantModifier = true;
      }
      const maybePostfixModifierPosition = postfixModifierPosition && postfixModifierPosition > modifierStart ? postfixModifierPosition - modifierStart : void 0;
      return createResultObject(modifiers, hasImportantModifier, baseClassName, maybePostfixModifierPosition);
    };
    if (prefix) {
      const fullPrefix = prefix + MODIFIER_SEPARATOR;
      const parseClassNameOriginal = parseClassName;
      parseClassName = (className) => className.startsWith(fullPrefix) ? parseClassNameOriginal(className.slice(fullPrefix.length)) : createResultObject(EMPTY_MODIFIERS, false, className, void 0, true);
    }
    if (experimentalParseClassName) {
      const parseClassNameOriginal = parseClassName;
      parseClassName = (className) => experimentalParseClassName({
        className,
        parseClassName: parseClassNameOriginal
      });
    }
    return parseClassName;
  };
  var createSortModifiers = (config) => {
    const modifierWeights = /* @__PURE__ */ new Map();
    config.orderSensitiveModifiers.forEach((mod, index2) => {
      modifierWeights.set(mod, 1e6 + index2);
    });
    return (modifiers) => {
      const result = [];
      let currentSegment = [];
      for (let i = 0; i < modifiers.length; i++) {
        const modifier = modifiers[i];
        const isArbitrary = modifier[0] === "[";
        const isOrderSensitive = modifierWeights.has(modifier);
        if (isArbitrary || isOrderSensitive) {
          if (currentSegment.length > 0) {
            currentSegment.sort();
            result.push(...currentSegment);
            currentSegment = [];
          }
          result.push(modifier);
        } else {
          currentSegment.push(modifier);
        }
      }
      if (currentSegment.length > 0) {
        currentSegment.sort();
        result.push(...currentSegment);
      }
      return result;
    };
  };
  var createConfigUtils = (config) => ({
    cache: createLruCache(config.cacheSize),
    parseClassName: createParseClassName(config),
    sortModifiers: createSortModifiers(config),
    postfixLookupClassGroupIds: createPostfixLookupClassGroupIds(config),
    ...createClassGroupUtils(config)
  });
  var createPostfixLookupClassGroupIds = (config) => {
    const lookup = /* @__PURE__ */ Object.create(null);
    const classGroupIds = config.postfixLookupClassGroups;
    if (classGroupIds) {
      for (let i = 0; i < classGroupIds.length; i++) {
        lookup[classGroupIds[i]] = true;
      }
    }
    return lookup;
  };
  var SPLIT_CLASSES_REGEX = /\s+/;
  var mergeClassList = (classList, configUtils) => {
    const {
      parseClassName,
      getClassGroupId,
      getConflictingClassGroupIds,
      sortModifiers,
      postfixLookupClassGroupIds
    } = configUtils;
    const classGroupsInConflict = [];
    const classNames = classList.trim().split(SPLIT_CLASSES_REGEX);
    let result = "";
    for (let index2 = classNames.length - 1; index2 >= 0; index2 -= 1) {
      const originalClassName = classNames[index2];
      const {
        isExternal,
        modifiers,
        hasImportantModifier,
        baseClassName,
        maybePostfixModifierPosition
      } = parseClassName(originalClassName);
      if (isExternal) {
        result = originalClassName + (result.length > 0 ? " " + result : result);
        continue;
      }
      let hasPostfixModifier = !!maybePostfixModifierPosition;
      let classGroupId;
      if (hasPostfixModifier) {
        const baseClassNameWithoutPostfix = baseClassName.substring(0, maybePostfixModifierPosition);
        classGroupId = getClassGroupId(baseClassNameWithoutPostfix);
        const classGroupIdWithPostfix = classGroupId && postfixLookupClassGroupIds[classGroupId] ? getClassGroupId(baseClassName) : void 0;
        if (classGroupIdWithPostfix && classGroupIdWithPostfix !== classGroupId) {
          classGroupId = classGroupIdWithPostfix;
          hasPostfixModifier = false;
        }
      } else {
        classGroupId = getClassGroupId(baseClassName);
      }
      if (!classGroupId) {
        if (!hasPostfixModifier) {
          result = originalClassName + (result.length > 0 ? " " + result : result);
          continue;
        }
        classGroupId = getClassGroupId(baseClassName);
        if (!classGroupId) {
          result = originalClassName + (result.length > 0 ? " " + result : result);
          continue;
        }
        hasPostfixModifier = false;
      }
      const variantModifier = modifiers.length === 0 ? "" : modifiers.length === 1 ? modifiers[0] : sortModifiers(modifiers).join(":");
      const modifierId = hasImportantModifier ? variantModifier + IMPORTANT_MODIFIER : variantModifier;
      const classId = modifierId + classGroupId;
      if (classGroupsInConflict.indexOf(classId) > -1) {
        continue;
      }
      classGroupsInConflict.push(classId);
      const conflictGroups = getConflictingClassGroupIds(classGroupId, hasPostfixModifier);
      for (let i = 0; i < conflictGroups.length; ++i) {
        const group = conflictGroups[i];
        classGroupsInConflict.push(modifierId + group);
      }
      result = originalClassName + (result.length > 0 ? " " + result : result);
    }
    return result;
  };
  var twJoin = (...classLists) => {
    let index2 = 0;
    let argument;
    let resolvedValue;
    let string = "";
    while (index2 < classLists.length) {
      if (argument = classLists[index2++]) {
        if (resolvedValue = toValue(argument)) {
          string && (string += " ");
          string += resolvedValue;
        }
      }
    }
    return string;
  };
  var toValue = (mix) => {
    if (typeof mix === "string") {
      return mix;
    }
    let resolvedValue;
    let string = "";
    for (let k = 0; k < mix.length; k++) {
      if (mix[k]) {
        if (resolvedValue = toValue(mix[k])) {
          string && (string += " ");
          string += resolvedValue;
        }
      }
    }
    return string;
  };
  var createTailwindMerge = (createConfigFirst, ...createConfigRest) => {
    let configUtils;
    let cacheGet;
    let cacheSet;
    let functionToCall;
    const initTailwindMerge = (classList) => {
      const config = createConfigRest.reduce((previousConfig, createConfigCurrent) => createConfigCurrent(previousConfig), createConfigFirst());
      configUtils = createConfigUtils(config);
      cacheGet = configUtils.cache.get;
      cacheSet = configUtils.cache.set;
      functionToCall = tailwindMerge;
      return tailwindMerge(classList);
    };
    const tailwindMerge = (classList) => {
      const cachedResult = cacheGet(classList);
      if (cachedResult) {
        return cachedResult;
      }
      const result = mergeClassList(classList, configUtils);
      cacheSet(classList, result);
      return result;
    };
    functionToCall = initTailwindMerge;
    return (...args) => functionToCall(twJoin(...args));
  };
  var fallbackThemeArr = [];
  var fromTheme = (key) => {
    const themeGetter = (theme) => theme[key] || fallbackThemeArr;
    themeGetter.isThemeGetter = true;
    return themeGetter;
  };
  var arbitraryValueRegex = /^\[(?:(\w[\w-]*):)?(.+)\]$/i;
  var arbitraryVariableRegex = /^\((?:(\w[\w-]*):)?(.+)\)$/i;
  var fractionRegex = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/;
  var tshirtUnitRegex = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/;
  var lengthUnitRegex = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/;
  var colorFunctionRegex = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/;
  var shadowRegex = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/;
  var imageRegex = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/;
  var isFraction = (value) => fractionRegex.test(value);
  var isNumber = (value) => !!value && !Number.isNaN(Number(value));
  var isInteger = (value) => !!value && Number.isInteger(Number(value));
  var isPercent = (value) => value.endsWith("%") && isNumber(value.slice(0, -1));
  var isTshirtSize = (value) => tshirtUnitRegex.test(value);
  var isAny = () => true;
  var isLengthOnly = (value) => (
    // `colorFunctionRegex` check is necessary because color functions can have percentages in them which which would be incorrectly classified as lengths.
    // For example, `hsl(0 0% 0%)` would be classified as a length without this check.
    // I could also use lookbehind assertion in `lengthUnitRegex` but that isn't supported widely enough.
    lengthUnitRegex.test(value) && !colorFunctionRegex.test(value)
  );
  var isNever = () => false;
  var isShadow = (value) => shadowRegex.test(value);
  var isImage = (value) => imageRegex.test(value);
  var isAnyNonArbitrary = (value) => !isArbitraryValue(value) && !isArbitraryVariable(value);
  var isNamedContainerQuery = (value) => value.startsWith("@container") && (value[10] === "/" && value[11] !== void 0 || value[11] === "s" && value[16] !== void 0 && value.startsWith("-size/", 10) || value[11] === "n" && value[18] !== void 0 && value.startsWith("-normal/", 10));
  var isArbitrarySize = (value) => getIsArbitraryValue(value, isLabelSize, isNever);
  var isArbitraryValue = (value) => arbitraryValueRegex.test(value);
  var isArbitraryLength = (value) => getIsArbitraryValue(value, isLabelLength, isLengthOnly);
  var isArbitraryNumber = (value) => getIsArbitraryValue(value, isLabelNumber, isNumber);
  var isArbitraryWeight = (value) => getIsArbitraryValue(value, isLabelWeight, isAny);
  var isArbitraryFamilyName = (value) => getIsArbitraryValue(value, isLabelFamilyName, isNever);
  var isArbitraryPosition = (value) => getIsArbitraryValue(value, isLabelPosition, isNever);
  var isArbitraryImage = (value) => getIsArbitraryValue(value, isLabelImage, isImage);
  var isArbitraryShadow = (value) => getIsArbitraryValue(value, isLabelShadow, isShadow);
  var isArbitraryVariable = (value) => arbitraryVariableRegex.test(value);
  var isArbitraryVariableLength = (value) => getIsArbitraryVariable(value, isLabelLength);
  var isArbitraryVariableFamilyName = (value) => getIsArbitraryVariable(value, isLabelFamilyName);
  var isArbitraryVariablePosition = (value) => getIsArbitraryVariable(value, isLabelPosition);
  var isArbitraryVariableSize = (value) => getIsArbitraryVariable(value, isLabelSize);
  var isArbitraryVariableImage = (value) => getIsArbitraryVariable(value, isLabelImage);
  var isArbitraryVariableShadow = (value) => getIsArbitraryVariable(value, isLabelShadow, true);
  var isArbitraryVariableWeight = (value) => getIsArbitraryVariable(value, isLabelWeight, true);
  var getIsArbitraryValue = (value, testLabel, testValue) => {
    const result = arbitraryValueRegex.exec(value);
    if (result) {
      if (result[1]) {
        return testLabel(result[1]);
      }
      return testValue(result[2]);
    }
    return false;
  };
  var getIsArbitraryVariable = (value, testLabel, shouldMatchNoLabel = false) => {
    const result = arbitraryVariableRegex.exec(value);
    if (result) {
      if (result[1]) {
        return testLabel(result[1]);
      }
      return shouldMatchNoLabel;
    }
    return false;
  };
  var isLabelPosition = (label) => label === "position" || label === "percentage";
  var isLabelImage = (label) => label === "image" || label === "url";
  var isLabelSize = (label) => label === "length" || label === "size" || label === "bg-size";
  var isLabelLength = (label) => label === "length";
  var isLabelNumber = (label) => label === "number";
  var isLabelFamilyName = (label) => label === "family-name";
  var isLabelWeight = (label) => label === "number" || label === "weight";
  var isLabelShadow = (label) => label === "shadow";
  var getDefaultConfig = () => {
    const themeColor = fromTheme("color");
    const themeFont = fromTheme("font");
    const themeText = fromTheme("text");
    const themeFontWeight = fromTheme("font-weight");
    const themeTracking = fromTheme("tracking");
    const themeLeading = fromTheme("leading");
    const themeBreakpoint = fromTheme("breakpoint");
    const themeContainer = fromTheme("container");
    const themeSpacing = fromTheme("spacing");
    const themeRadius = fromTheme("radius");
    const themeShadow = fromTheme("shadow");
    const themeInsetShadow = fromTheme("inset-shadow");
    const themeTextShadow = fromTheme("text-shadow");
    const themeDropShadow = fromTheme("drop-shadow");
    const themeBlur = fromTheme("blur");
    const themePerspective = fromTheme("perspective");
    const themeAspect = fromTheme("aspect");
    const themeEase = fromTheme("ease");
    const themeAnimate = fromTheme("animate");
    const scaleBreak = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"];
    const scalePosition = () => [
      "center",
      "top",
      "bottom",
      "left",
      "right",
      "top-left",
      // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
      "left-top",
      "top-right",
      // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
      "right-top",
      "bottom-right",
      // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
      "right-bottom",
      "bottom-left",
      // Deprecated since Tailwind CSS v4.1.0, see https://github.com/tailwindlabs/tailwindcss/pull/17378
      "left-bottom"
    ];
    const scalePositionWithArbitrary = () => [...scalePosition(), isArbitraryVariable, isArbitraryValue];
    const scaleOverflow = () => ["auto", "hidden", "clip", "visible", "scroll"];
    const scaleOverscroll = () => ["auto", "contain", "none"];
    const scaleUnambiguousSpacing = () => [isArbitraryVariable, isArbitraryValue, themeSpacing];
    const scaleInset = () => [isFraction, "full", "auto", ...scaleUnambiguousSpacing()];
    const scaleGridTemplateColsRows = () => [isInteger, "none", "subgrid", isArbitraryVariable, isArbitraryValue];
    const scaleGridColRowStartAndEnd = () => ["auto", {
      span: ["full", isInteger, isArbitraryVariable, isArbitraryValue]
    }, isInteger, isArbitraryVariable, isArbitraryValue];
    const scaleGridColRowStartOrEnd = () => [isInteger, "auto", isArbitraryVariable, isArbitraryValue];
    const scaleGridAutoColsRows = () => ["auto", "min", "max", "fr", isArbitraryVariable, isArbitraryValue];
    const scaleAlignPrimaryAxis = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"];
    const scaleAlignSecondaryAxis = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"];
    const scaleMargin = () => ["auto", ...scaleUnambiguousSpacing()];
    const scaleSizing = () => [isFraction, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
    const scaleSizingInline = () => [isFraction, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...scaleUnambiguousSpacing()];
    const scaleSizingBlock = () => [isFraction, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...scaleUnambiguousSpacing()];
    const scaleColor = () => [themeColor, isArbitraryVariable, isArbitraryValue];
    const scaleBgPosition = () => [...scalePosition(), isArbitraryVariablePosition, isArbitraryPosition, {
      position: [isArbitraryVariable, isArbitraryValue]
    }];
    const scaleBgRepeat = () => ["no-repeat", {
      repeat: ["", "x", "y", "space", "round"]
    }];
    const scaleBgSize = () => ["auto", "cover", "contain", isArbitraryVariableSize, isArbitrarySize, {
      size: [isArbitraryVariable, isArbitraryValue]
    }];
    const scaleGradientStopPosition = () => [isPercent, isArbitraryVariableLength, isArbitraryLength];
    const scaleRadius = () => [
      // Deprecated since Tailwind CSS v4.0.0
      "",
      "none",
      "full",
      themeRadius,
      isArbitraryVariable,
      isArbitraryValue
    ];
    const scaleBorderWidth = () => ["", isNumber, isArbitraryVariableLength, isArbitraryLength];
    const scaleLineStyle = () => ["solid", "dashed", "dotted", "double"];
    const scaleBlendMode = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"];
    const scaleMaskImagePosition = () => [isNumber, isPercent, isArbitraryVariablePosition, isArbitraryPosition];
    const scaleBlur = () => [
      // Deprecated since Tailwind CSS v4.0.0
      "",
      "none",
      themeBlur,
      isArbitraryVariable,
      isArbitraryValue
    ];
    const scaleRotate = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
    const scaleScale = () => ["none", isNumber, isArbitraryVariable, isArbitraryValue];
    const scaleSkew = () => [isNumber, isArbitraryVariable, isArbitraryValue];
    const scaleTranslate = () => [isFraction, "full", ...scaleUnambiguousSpacing()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [isTshirtSize],
        breakpoint: [isTshirtSize],
        color: [isAny],
        container: [isTshirtSize],
        "drop-shadow": [isTshirtSize],
        ease: ["in", "out", "in-out"],
        font: [isAnyNonArbitrary],
        "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
        "inset-shadow": [isTshirtSize],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
        radius: [isTshirtSize],
        shadow: [isTshirtSize],
        spacing: ["px", isNumber],
        text: [isTshirtSize],
        "text-shadow": [isTshirtSize],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
      },
      classGroups: {
        // --------------
        // --- Layout ---
        // --------------
        /**
         * Aspect Ratio
         * @see https://tailwindcss.com/docs/aspect-ratio
         */
        aspect: [{
          aspect: ["auto", "square", isFraction, isArbitraryValue, isArbitraryVariable, themeAspect]
        }],
        /**
         * Container
         * @see https://tailwindcss.com/docs/container
         * @deprecated since Tailwind CSS v4.0.0
         */
        container: ["container"],
        /**
         * Container Type
         * @see https://tailwindcss.com/docs/responsive-design#container-queries
         */
        "container-type": [{
          "@container": ["", "normal", "size", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Container Name
         * @see https://tailwindcss.com/docs/responsive-design#named-containers
         */
        "container-named": [isNamedContainerQuery],
        /**
         * Columns
         * @see https://tailwindcss.com/docs/columns
         */
        columns: [{
          columns: [isNumber, isArbitraryValue, isArbitraryVariable, themeContainer]
        }],
        /**
         * Break After
         * @see https://tailwindcss.com/docs/break-after
         */
        "break-after": [{
          "break-after": scaleBreak()
        }],
        /**
         * Break Before
         * @see https://tailwindcss.com/docs/break-before
         */
        "break-before": [{
          "break-before": scaleBreak()
        }],
        /**
         * Break Inside
         * @see https://tailwindcss.com/docs/break-inside
         */
        "break-inside": [{
          "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
        }],
        /**
         * Box Decoration Break
         * @see https://tailwindcss.com/docs/box-decoration-break
         */
        "box-decoration": [{
          "box-decoration": ["slice", "clone"]
        }],
        /**
         * Box Sizing
         * @see https://tailwindcss.com/docs/box-sizing
         */
        box: [{
          box: ["border", "content"]
        }],
        /**
         * Display
         * @see https://tailwindcss.com/docs/display
         */
        display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
        /**
         * Screen Reader Only
         * @see https://tailwindcss.com/docs/display#screen-reader-only
         */
        sr: ["sr-only", "not-sr-only"],
        /**
         * Floats
         * @see https://tailwindcss.com/docs/float
         */
        float: [{
          float: ["right", "left", "none", "start", "end"]
        }],
        /**
         * Clear
         * @see https://tailwindcss.com/docs/clear
         */
        clear: [{
          clear: ["left", "right", "both", "none", "start", "end"]
        }],
        /**
         * Isolation
         * @see https://tailwindcss.com/docs/isolation
         */
        isolation: ["isolate", "isolation-auto"],
        /**
         * Object Fit
         * @see https://tailwindcss.com/docs/object-fit
         */
        "object-fit": [{
          object: ["contain", "cover", "fill", "none", "scale-down"]
        }],
        /**
         * Object Position
         * @see https://tailwindcss.com/docs/object-position
         */
        "object-position": [{
          object: scalePositionWithArbitrary()
        }],
        /**
         * Overflow
         * @see https://tailwindcss.com/docs/overflow
         */
        overflow: [{
          overflow: scaleOverflow()
        }],
        /**
         * Overflow X
         * @see https://tailwindcss.com/docs/overflow
         */
        "overflow-x": [{
          "overflow-x": scaleOverflow()
        }],
        /**
         * Overflow Y
         * @see https://tailwindcss.com/docs/overflow
         */
        "overflow-y": [{
          "overflow-y": scaleOverflow()
        }],
        /**
         * Overscroll Behavior
         * @see https://tailwindcss.com/docs/overscroll-behavior
         */
        overscroll: [{
          overscroll: scaleOverscroll()
        }],
        /**
         * Overscroll Behavior X
         * @see https://tailwindcss.com/docs/overscroll-behavior
         */
        "overscroll-x": [{
          "overscroll-x": scaleOverscroll()
        }],
        /**
         * Overscroll Behavior Y
         * @see https://tailwindcss.com/docs/overscroll-behavior
         */
        "overscroll-y": [{
          "overscroll-y": scaleOverscroll()
        }],
        /**
         * Position
         * @see https://tailwindcss.com/docs/position
         */
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        /**
         * Inset
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        inset: [{
          inset: scaleInset()
        }],
        /**
         * Inset Inline
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        "inset-x": [{
          "inset-x": scaleInset()
        }],
        /**
         * Inset Block
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        "inset-y": [{
          "inset-y": scaleInset()
        }],
        /**
         * Inset Inline Start
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         * @todo class group will be renamed to `inset-s` in next major release
         */
        start: [{
          "inset-s": scaleInset(),
          /**
           * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-s-*` utilities.
           * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
           */
          start: scaleInset()
        }],
        /**
         * Inset Inline End
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         * @todo class group will be renamed to `inset-e` in next major release
         */
        end: [{
          "inset-e": scaleInset(),
          /**
           * @deprecated since Tailwind CSS v4.2.0 in favor of `inset-e-*` utilities.
           * @see https://github.com/tailwindlabs/tailwindcss/pull/19613
           */
          end: scaleInset()
        }],
        /**
         * Inset Block Start
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        "inset-bs": [{
          "inset-bs": scaleInset()
        }],
        /**
         * Inset Block End
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        "inset-be": [{
          "inset-be": scaleInset()
        }],
        /**
         * Top
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        top: [{
          top: scaleInset()
        }],
        /**
         * Right
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        right: [{
          right: scaleInset()
        }],
        /**
         * Bottom
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        bottom: [{
          bottom: scaleInset()
        }],
        /**
         * Left
         * @see https://tailwindcss.com/docs/top-right-bottom-left
         */
        left: [{
          left: scaleInset()
        }],
        /**
         * Visibility
         * @see https://tailwindcss.com/docs/visibility
         */
        visibility: ["visible", "invisible", "collapse"],
        /**
         * Z-Index
         * @see https://tailwindcss.com/docs/z-index
         */
        z: [{
          z: [isInteger, "auto", isArbitraryVariable, isArbitraryValue]
        }],
        // ------------------------
        // --- Flexbox and Grid ---
        // ------------------------
        /**
         * Flex Basis
         * @see https://tailwindcss.com/docs/flex-basis
         */
        basis: [{
          basis: [isFraction, "full", "auto", themeContainer, ...scaleUnambiguousSpacing()]
        }],
        /**
         * Flex Direction
         * @see https://tailwindcss.com/docs/flex-direction
         */
        "flex-direction": [{
          flex: ["row", "row-reverse", "col", "col-reverse"]
        }],
        /**
         * Flex Wrap
         * @see https://tailwindcss.com/docs/flex-wrap
         */
        "flex-wrap": [{
          flex: ["nowrap", "wrap", "wrap-reverse"]
        }],
        /**
         * Flex
         * @see https://tailwindcss.com/docs/flex
         */
        flex: [{
          flex: [isNumber, isFraction, "auto", "initial", "none", isArbitraryValue]
        }],
        /**
         * Flex Grow
         * @see https://tailwindcss.com/docs/flex-grow
         */
        grow: [{
          grow: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Flex Shrink
         * @see https://tailwindcss.com/docs/flex-shrink
         */
        shrink: [{
          shrink: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Order
         * @see https://tailwindcss.com/docs/order
         */
        order: [{
          order: [isInteger, "first", "last", "none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Grid Template Columns
         * @see https://tailwindcss.com/docs/grid-template-columns
         */
        "grid-cols": [{
          "grid-cols": scaleGridTemplateColsRows()
        }],
        /**
         * Grid Column Start / End
         * @see https://tailwindcss.com/docs/grid-column
         */
        "col-start-end": [{
          col: scaleGridColRowStartAndEnd()
        }],
        /**
         * Grid Column Start
         * @see https://tailwindcss.com/docs/grid-column
         */
        "col-start": [{
          "col-start": scaleGridColRowStartOrEnd()
        }],
        /**
         * Grid Column End
         * @see https://tailwindcss.com/docs/grid-column
         */
        "col-end": [{
          "col-end": scaleGridColRowStartOrEnd()
        }],
        /**
         * Grid Template Rows
         * @see https://tailwindcss.com/docs/grid-template-rows
         */
        "grid-rows": [{
          "grid-rows": scaleGridTemplateColsRows()
        }],
        /**
         * Grid Row Start / End
         * @see https://tailwindcss.com/docs/grid-row
         */
        "row-start-end": [{
          row: scaleGridColRowStartAndEnd()
        }],
        /**
         * Grid Row Start
         * @see https://tailwindcss.com/docs/grid-row
         */
        "row-start": [{
          "row-start": scaleGridColRowStartOrEnd()
        }],
        /**
         * Grid Row End
         * @see https://tailwindcss.com/docs/grid-row
         */
        "row-end": [{
          "row-end": scaleGridColRowStartOrEnd()
        }],
        /**
         * Grid Auto Flow
         * @see https://tailwindcss.com/docs/grid-auto-flow
         */
        "grid-flow": [{
          "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
        }],
        /**
         * Grid Auto Columns
         * @see https://tailwindcss.com/docs/grid-auto-columns
         */
        "auto-cols": [{
          "auto-cols": scaleGridAutoColsRows()
        }],
        /**
         * Grid Auto Rows
         * @see https://tailwindcss.com/docs/grid-auto-rows
         */
        "auto-rows": [{
          "auto-rows": scaleGridAutoColsRows()
        }],
        /**
         * Gap
         * @see https://tailwindcss.com/docs/gap
         */
        gap: [{
          gap: scaleUnambiguousSpacing()
        }],
        /**
         * Gap X
         * @see https://tailwindcss.com/docs/gap
         */
        "gap-x": [{
          "gap-x": scaleUnambiguousSpacing()
        }],
        /**
         * Gap Y
         * @see https://tailwindcss.com/docs/gap
         */
        "gap-y": [{
          "gap-y": scaleUnambiguousSpacing()
        }],
        /**
         * Justify Content
         * @see https://tailwindcss.com/docs/justify-content
         */
        "justify-content": [{
          justify: [...scaleAlignPrimaryAxis(), "normal"]
        }],
        /**
         * Justify Items
         * @see https://tailwindcss.com/docs/justify-items
         */
        "justify-items": [{
          "justify-items": [...scaleAlignSecondaryAxis(), "normal"]
        }],
        /**
         * Justify Self
         * @see https://tailwindcss.com/docs/justify-self
         */
        "justify-self": [{
          "justify-self": ["auto", ...scaleAlignSecondaryAxis()]
        }],
        /**
         * Align Content
         * @see https://tailwindcss.com/docs/align-content
         */
        "align-content": [{
          content: ["normal", ...scaleAlignPrimaryAxis()]
        }],
        /**
         * Align Items
         * @see https://tailwindcss.com/docs/align-items
         */
        "align-items": [{
          items: [...scaleAlignSecondaryAxis(), {
            baseline: ["", "last"]
          }]
        }],
        /**
         * Align Self
         * @see https://tailwindcss.com/docs/align-self
         */
        "align-self": [{
          self: ["auto", ...scaleAlignSecondaryAxis(), {
            baseline: ["", "last"]
          }]
        }],
        /**
         * Place Content
         * @see https://tailwindcss.com/docs/place-content
         */
        "place-content": [{
          "place-content": scaleAlignPrimaryAxis()
        }],
        /**
         * Place Items
         * @see https://tailwindcss.com/docs/place-items
         */
        "place-items": [{
          "place-items": [...scaleAlignSecondaryAxis(), "baseline"]
        }],
        /**
         * Place Self
         * @see https://tailwindcss.com/docs/place-self
         */
        "place-self": [{
          "place-self": ["auto", ...scaleAlignSecondaryAxis()]
        }],
        // Spacing
        /**
         * Padding
         * @see https://tailwindcss.com/docs/padding
         */
        p: [{
          p: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Inline
         * @see https://tailwindcss.com/docs/padding
         */
        px: [{
          px: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Block
         * @see https://tailwindcss.com/docs/padding
         */
        py: [{
          py: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Inline Start
         * @see https://tailwindcss.com/docs/padding
         */
        ps: [{
          ps: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Inline End
         * @see https://tailwindcss.com/docs/padding
         */
        pe: [{
          pe: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Block Start
         * @see https://tailwindcss.com/docs/padding
         */
        pbs: [{
          pbs: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Block End
         * @see https://tailwindcss.com/docs/padding
         */
        pbe: [{
          pbe: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Top
         * @see https://tailwindcss.com/docs/padding
         */
        pt: [{
          pt: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Right
         * @see https://tailwindcss.com/docs/padding
         */
        pr: [{
          pr: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Bottom
         * @see https://tailwindcss.com/docs/padding
         */
        pb: [{
          pb: scaleUnambiguousSpacing()
        }],
        /**
         * Padding Left
         * @see https://tailwindcss.com/docs/padding
         */
        pl: [{
          pl: scaleUnambiguousSpacing()
        }],
        /**
         * Margin
         * @see https://tailwindcss.com/docs/margin
         */
        m: [{
          m: scaleMargin()
        }],
        /**
         * Margin Inline
         * @see https://tailwindcss.com/docs/margin
         */
        mx: [{
          mx: scaleMargin()
        }],
        /**
         * Margin Block
         * @see https://tailwindcss.com/docs/margin
         */
        my: [{
          my: scaleMargin()
        }],
        /**
         * Margin Inline Start
         * @see https://tailwindcss.com/docs/margin
         */
        ms: [{
          ms: scaleMargin()
        }],
        /**
         * Margin Inline End
         * @see https://tailwindcss.com/docs/margin
         */
        me: [{
          me: scaleMargin()
        }],
        /**
         * Margin Block Start
         * @see https://tailwindcss.com/docs/margin
         */
        mbs: [{
          mbs: scaleMargin()
        }],
        /**
         * Margin Block End
         * @see https://tailwindcss.com/docs/margin
         */
        mbe: [{
          mbe: scaleMargin()
        }],
        /**
         * Margin Top
         * @see https://tailwindcss.com/docs/margin
         */
        mt: [{
          mt: scaleMargin()
        }],
        /**
         * Margin Right
         * @see https://tailwindcss.com/docs/margin
         */
        mr: [{
          mr: scaleMargin()
        }],
        /**
         * Margin Bottom
         * @see https://tailwindcss.com/docs/margin
         */
        mb: [{
          mb: scaleMargin()
        }],
        /**
         * Margin Left
         * @see https://tailwindcss.com/docs/margin
         */
        ml: [{
          ml: scaleMargin()
        }],
        /**
         * Space Between X
         * @see https://tailwindcss.com/docs/margin#adding-space-between-children
         */
        "space-x": [{
          "space-x": scaleUnambiguousSpacing()
        }],
        /**
         * Space Between X Reverse
         * @see https://tailwindcss.com/docs/margin#adding-space-between-children
         */
        "space-x-reverse": ["space-x-reverse"],
        /**
         * Space Between Y
         * @see https://tailwindcss.com/docs/margin#adding-space-between-children
         */
        "space-y": [{
          "space-y": scaleUnambiguousSpacing()
        }],
        /**
         * Space Between Y Reverse
         * @see https://tailwindcss.com/docs/margin#adding-space-between-children
         */
        "space-y-reverse": ["space-y-reverse"],
        // --------------
        // --- Sizing ---
        // --------------
        /**
         * Size
         * @see https://tailwindcss.com/docs/width#setting-both-width-and-height
         */
        size: [{
          size: scaleSizing()
        }],
        /**
         * Inline Size
         * @see https://tailwindcss.com/docs/width
         */
        "inline-size": [{
          inline: ["auto", ...scaleSizingInline()]
        }],
        /**
         * Min-Inline Size
         * @see https://tailwindcss.com/docs/min-width
         */
        "min-inline-size": [{
          "min-inline": ["auto", ...scaleSizingInline()]
        }],
        /**
         * Max-Inline Size
         * @see https://tailwindcss.com/docs/max-width
         */
        "max-inline-size": [{
          "max-inline": ["none", ...scaleSizingInline()]
        }],
        /**
         * Block Size
         * @see https://tailwindcss.com/docs/height
         */
        "block-size": [{
          block: ["auto", ...scaleSizingBlock()]
        }],
        /**
         * Min-Block Size
         * @see https://tailwindcss.com/docs/min-height
         */
        "min-block-size": [{
          "min-block": ["auto", ...scaleSizingBlock()]
        }],
        /**
         * Max-Block Size
         * @see https://tailwindcss.com/docs/max-height
         */
        "max-block-size": [{
          "max-block": ["none", ...scaleSizingBlock()]
        }],
        /**
         * Width
         * @see https://tailwindcss.com/docs/width
         */
        w: [{
          w: [themeContainer, "screen", ...scaleSizing()]
        }],
        /**
         * Min-Width
         * @see https://tailwindcss.com/docs/min-width
         */
        "min-w": [{
          "min-w": [
            themeContainer,
            "screen",
            /** Deprecated. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
            "none",
            ...scaleSizing()
          ]
        }],
        /**
         * Max-Width
         * @see https://tailwindcss.com/docs/max-width
         */
        "max-w": [{
          "max-w": [
            themeContainer,
            "screen",
            "none",
            /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
            "prose",
            /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
            {
              screen: [themeBreakpoint]
            },
            ...scaleSizing()
          ]
        }],
        /**
         * Height
         * @see https://tailwindcss.com/docs/height
         */
        h: [{
          h: ["screen", "lh", ...scaleSizing()]
        }],
        /**
         * Min-Height
         * @see https://tailwindcss.com/docs/min-height
         */
        "min-h": [{
          "min-h": ["screen", "lh", "none", ...scaleSizing()]
        }],
        /**
         * Max-Height
         * @see https://tailwindcss.com/docs/max-height
         */
        "max-h": [{
          "max-h": ["screen", "lh", ...scaleSizing()]
        }],
        // ------------------
        // --- Typography ---
        // ------------------
        /**
         * Font Size
         * @see https://tailwindcss.com/docs/font-size
         */
        "font-size": [{
          text: ["base", themeText, isArbitraryVariableLength, isArbitraryLength]
        }],
        /**
         * Font Smoothing
         * @see https://tailwindcss.com/docs/font-smoothing
         */
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        /**
         * Font Style
         * @see https://tailwindcss.com/docs/font-style
         */
        "font-style": ["italic", "not-italic"],
        /**
         * Font Weight
         * @see https://tailwindcss.com/docs/font-weight
         */
        "font-weight": [{
          font: [themeFontWeight, isArbitraryVariableWeight, isArbitraryWeight]
        }],
        /**
         * Font Stretch
         * @see https://tailwindcss.com/docs/font-stretch
         */
        "font-stretch": [{
          "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", isPercent, isArbitraryValue]
        }],
        /**
         * Font Family
         * @see https://tailwindcss.com/docs/font-family
         */
        "font-family": [{
          font: [isArbitraryVariableFamilyName, isArbitraryFamilyName, themeFont]
        }],
        /**
         * Font Feature Settings
         * @see https://tailwindcss.com/docs/font-feature-settings
         */
        "font-features": [{
          "font-features": [isArbitraryValue]
        }],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-normal": ["normal-nums"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-ordinal": ["ordinal"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-slashed-zero": ["slashed-zero"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        /**
         * Font Variant Numeric
         * @see https://tailwindcss.com/docs/font-variant-numeric
         */
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        /**
         * Letter Spacing
         * @see https://tailwindcss.com/docs/letter-spacing
         */
        tracking: [{
          tracking: [themeTracking, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Line Clamp
         * @see https://tailwindcss.com/docs/line-clamp
         */
        "line-clamp": [{
          "line-clamp": [isNumber, "none", isArbitraryVariable, isArbitraryNumber]
        }],
        /**
         * Line Height
         * @see https://tailwindcss.com/docs/line-height
         */
        leading: [{
          leading: [
            /** Deprecated since Tailwind CSS v4.0.0. @see https://github.com/tailwindlabs/tailwindcss.com/issues/2027#issuecomment-2620152757 */
            themeLeading,
            ...scaleUnambiguousSpacing()
          ]
        }],
        /**
         * List Style Image
         * @see https://tailwindcss.com/docs/list-style-image
         */
        "list-image": [{
          "list-image": ["none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * List Style Position
         * @see https://tailwindcss.com/docs/list-style-position
         */
        "list-style-position": [{
          list: ["inside", "outside"]
        }],
        /**
         * List Style Type
         * @see https://tailwindcss.com/docs/list-style-type
         */
        "list-style-type": [{
          list: ["disc", "decimal", "none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Text Alignment
         * @see https://tailwindcss.com/docs/text-align
         */
        "text-alignment": [{
          text: ["left", "center", "right", "justify", "start", "end"]
        }],
        /**
         * Placeholder Color
         * @deprecated since Tailwind CSS v3.0.0
         * @see https://v3.tailwindcss.com/docs/placeholder-color
         */
        "placeholder-color": [{
          placeholder: scaleColor()
        }],
        /**
         * Text Color
         * @see https://tailwindcss.com/docs/text-color
         */
        "text-color": [{
          text: scaleColor()
        }],
        /**
         * Text Decoration
         * @see https://tailwindcss.com/docs/text-decoration
         */
        "text-decoration": ["underline", "overline", "line-through", "no-underline"],
        /**
         * Text Decoration Style
         * @see https://tailwindcss.com/docs/text-decoration-style
         */
        "text-decoration-style": [{
          decoration: [...scaleLineStyle(), "wavy"]
        }],
        /**
         * Text Decoration Thickness
         * @see https://tailwindcss.com/docs/text-decoration-thickness
         */
        "text-decoration-thickness": [{
          decoration: [isNumber, "from-font", "auto", isArbitraryVariable, isArbitraryLength]
        }],
        /**
         * Text Decoration Color
         * @see https://tailwindcss.com/docs/text-decoration-color
         */
        "text-decoration-color": [{
          decoration: scaleColor()
        }],
        /**
         * Text Underline Offset
         * @see https://tailwindcss.com/docs/text-underline-offset
         */
        "underline-offset": [{
          "underline-offset": [isNumber, "auto", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Text Transform
         * @see https://tailwindcss.com/docs/text-transform
         */
        "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
        /**
         * Text Overflow
         * @see https://tailwindcss.com/docs/text-overflow
         */
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        /**
         * Text Wrap
         * @see https://tailwindcss.com/docs/text-wrap
         */
        "text-wrap": [{
          text: ["wrap", "nowrap", "balance", "pretty"]
        }],
        /**
         * Text Indent
         * @see https://tailwindcss.com/docs/text-indent
         */
        indent: [{
          indent: scaleUnambiguousSpacing()
        }],
        /**
         * Tab Size
         * @see https://tailwindcss.com/docs/tab-size
         */
        "tab-size": [{
          tab: [isInteger, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Vertical Alignment
         * @see https://tailwindcss.com/docs/vertical-align
         */
        "vertical-align": [{
          align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Whitespace
         * @see https://tailwindcss.com/docs/whitespace
         */
        whitespace: [{
          whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
        }],
        /**
         * Word Break
         * @see https://tailwindcss.com/docs/word-break
         */
        break: [{
          break: ["normal", "words", "all", "keep"]
        }],
        /**
         * Overflow Wrap
         * @see https://tailwindcss.com/docs/overflow-wrap
         */
        wrap: [{
          wrap: ["break-word", "anywhere", "normal"]
        }],
        /**
         * Hyphens
         * @see https://tailwindcss.com/docs/hyphens
         */
        hyphens: [{
          hyphens: ["none", "manual", "auto"]
        }],
        /**
         * Content
         * @see https://tailwindcss.com/docs/content
         */
        content: [{
          content: ["none", isArbitraryVariable, isArbitraryValue]
        }],
        // -------------------
        // --- Backgrounds ---
        // -------------------
        /**
         * Background Attachment
         * @see https://tailwindcss.com/docs/background-attachment
         */
        "bg-attachment": [{
          bg: ["fixed", "local", "scroll"]
        }],
        /**
         * Background Clip
         * @see https://tailwindcss.com/docs/background-clip
         */
        "bg-clip": [{
          "bg-clip": ["border", "padding", "content", "text"]
        }],
        /**
         * Background Origin
         * @see https://tailwindcss.com/docs/background-origin
         */
        "bg-origin": [{
          "bg-origin": ["border", "padding", "content"]
        }],
        /**
         * Background Position
         * @see https://tailwindcss.com/docs/background-position
         */
        "bg-position": [{
          bg: scaleBgPosition()
        }],
        /**
         * Background Repeat
         * @see https://tailwindcss.com/docs/background-repeat
         */
        "bg-repeat": [{
          bg: scaleBgRepeat()
        }],
        /**
         * Background Size
         * @see https://tailwindcss.com/docs/background-size
         */
        "bg-size": [{
          bg: scaleBgSize()
        }],
        /**
         * Background Image
         * @see https://tailwindcss.com/docs/background-image
         */
        "bg-image": [{
          bg: ["none", {
            linear: [{
              to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
            }, isInteger, isArbitraryVariable, isArbitraryValue],
            radial: ["", isArbitraryVariable, isArbitraryValue],
            conic: [isInteger, isArbitraryVariable, isArbitraryValue]
          }, isArbitraryVariableImage, isArbitraryImage]
        }],
        /**
         * Background Color
         * @see https://tailwindcss.com/docs/background-color
         */
        "bg-color": [{
          bg: scaleColor()
        }],
        /**
         * Gradient Color Stops From Position
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-from-pos": [{
          from: scaleGradientStopPosition()
        }],
        /**
         * Gradient Color Stops Via Position
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-via-pos": [{
          via: scaleGradientStopPosition()
        }],
        /**
         * Gradient Color Stops To Position
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-to-pos": [{
          to: scaleGradientStopPosition()
        }],
        /**
         * Gradient Color Stops From
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-from": [{
          from: scaleColor()
        }],
        /**
         * Gradient Color Stops Via
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-via": [{
          via: scaleColor()
        }],
        /**
         * Gradient Color Stops To
         * @see https://tailwindcss.com/docs/gradient-color-stops
         */
        "gradient-to": [{
          to: scaleColor()
        }],
        // ---------------
        // --- Borders ---
        // ---------------
        /**
         * Border Radius
         * @see https://tailwindcss.com/docs/border-radius
         */
        rounded: [{
          rounded: scaleRadius()
        }],
        /**
         * Border Radius Start
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-s": [{
          "rounded-s": scaleRadius()
        }],
        /**
         * Border Radius End
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-e": [{
          "rounded-e": scaleRadius()
        }],
        /**
         * Border Radius Top
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-t": [{
          "rounded-t": scaleRadius()
        }],
        /**
         * Border Radius Right
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-r": [{
          "rounded-r": scaleRadius()
        }],
        /**
         * Border Radius Bottom
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-b": [{
          "rounded-b": scaleRadius()
        }],
        /**
         * Border Radius Left
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-l": [{
          "rounded-l": scaleRadius()
        }],
        /**
         * Border Radius Start Start
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-ss": [{
          "rounded-ss": scaleRadius()
        }],
        /**
         * Border Radius Start End
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-se": [{
          "rounded-se": scaleRadius()
        }],
        /**
         * Border Radius End End
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-ee": [{
          "rounded-ee": scaleRadius()
        }],
        /**
         * Border Radius End Start
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-es": [{
          "rounded-es": scaleRadius()
        }],
        /**
         * Border Radius Top Left
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-tl": [{
          "rounded-tl": scaleRadius()
        }],
        /**
         * Border Radius Top Right
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-tr": [{
          "rounded-tr": scaleRadius()
        }],
        /**
         * Border Radius Bottom Right
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-br": [{
          "rounded-br": scaleRadius()
        }],
        /**
         * Border Radius Bottom Left
         * @see https://tailwindcss.com/docs/border-radius
         */
        "rounded-bl": [{
          "rounded-bl": scaleRadius()
        }],
        /**
         * Border Width
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w": [{
          border: scaleBorderWidth()
        }],
        /**
         * Border Width Inline
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-x": [{
          "border-x": scaleBorderWidth()
        }],
        /**
         * Border Width Block
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-y": [{
          "border-y": scaleBorderWidth()
        }],
        /**
         * Border Width Inline Start
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-s": [{
          "border-s": scaleBorderWidth()
        }],
        /**
         * Border Width Inline End
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-e": [{
          "border-e": scaleBorderWidth()
        }],
        /**
         * Border Width Block Start
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-bs": [{
          "border-bs": scaleBorderWidth()
        }],
        /**
         * Border Width Block End
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-be": [{
          "border-be": scaleBorderWidth()
        }],
        /**
         * Border Width Top
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-t": [{
          "border-t": scaleBorderWidth()
        }],
        /**
         * Border Width Right
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-r": [{
          "border-r": scaleBorderWidth()
        }],
        /**
         * Border Width Bottom
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-b": [{
          "border-b": scaleBorderWidth()
        }],
        /**
         * Border Width Left
         * @see https://tailwindcss.com/docs/border-width
         */
        "border-w-l": [{
          "border-l": scaleBorderWidth()
        }],
        /**
         * Divide Width X
         * @see https://tailwindcss.com/docs/border-width#between-children
         */
        "divide-x": [{
          "divide-x": scaleBorderWidth()
        }],
        /**
         * Divide Width X Reverse
         * @see https://tailwindcss.com/docs/border-width#between-children
         */
        "divide-x-reverse": ["divide-x-reverse"],
        /**
         * Divide Width Y
         * @see https://tailwindcss.com/docs/border-width#between-children
         */
        "divide-y": [{
          "divide-y": scaleBorderWidth()
        }],
        /**
         * Divide Width Y Reverse
         * @see https://tailwindcss.com/docs/border-width#between-children
         */
        "divide-y-reverse": ["divide-y-reverse"],
        /**
         * Border Style
         * @see https://tailwindcss.com/docs/border-style
         */
        "border-style": [{
          border: [...scaleLineStyle(), "hidden", "none"]
        }],
        /**
         * Divide Style
         * @see https://tailwindcss.com/docs/border-style#setting-the-divider-style
         */
        "divide-style": [{
          divide: [...scaleLineStyle(), "hidden", "none"]
        }],
        /**
         * Border Color
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color": [{
          border: scaleColor()
        }],
        /**
         * Border Color Inline
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-x": [{
          "border-x": scaleColor()
        }],
        /**
         * Border Color Block
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-y": [{
          "border-y": scaleColor()
        }],
        /**
         * Border Color Inline Start
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-s": [{
          "border-s": scaleColor()
        }],
        /**
         * Border Color Inline End
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-e": [{
          "border-e": scaleColor()
        }],
        /**
         * Border Color Block Start
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-bs": [{
          "border-bs": scaleColor()
        }],
        /**
         * Border Color Block End
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-be": [{
          "border-be": scaleColor()
        }],
        /**
         * Border Color Top
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-t": [{
          "border-t": scaleColor()
        }],
        /**
         * Border Color Right
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-r": [{
          "border-r": scaleColor()
        }],
        /**
         * Border Color Bottom
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-b": [{
          "border-b": scaleColor()
        }],
        /**
         * Border Color Left
         * @see https://tailwindcss.com/docs/border-color
         */
        "border-color-l": [{
          "border-l": scaleColor()
        }],
        /**
         * Divide Color
         * @see https://tailwindcss.com/docs/divide-color
         */
        "divide-color": [{
          divide: scaleColor()
        }],
        /**
         * Outline Style
         * @see https://tailwindcss.com/docs/outline-style
         */
        "outline-style": [{
          outline: [...scaleLineStyle(), "none", "hidden"]
        }],
        /**
         * Outline Offset
         * @see https://tailwindcss.com/docs/outline-offset
         */
        "outline-offset": [{
          "outline-offset": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Outline Width
         * @see https://tailwindcss.com/docs/outline-width
         */
        "outline-w": [{
          outline: ["", isNumber, isArbitraryVariableLength, isArbitraryLength]
        }],
        /**
         * Outline Color
         * @see https://tailwindcss.com/docs/outline-color
         */
        "outline-color": [{
          outline: scaleColor()
        }],
        // ---------------
        // --- Effects ---
        // ---------------
        /**
         * Box Shadow
         * @see https://tailwindcss.com/docs/box-shadow
         */
        shadow: [{
          shadow: [
            // Deprecated since Tailwind CSS v4.0.0
            "",
            "none",
            themeShadow,
            isArbitraryVariableShadow,
            isArbitraryShadow
          ]
        }],
        /**
         * Box Shadow Color
         * @see https://tailwindcss.com/docs/box-shadow#setting-the-shadow-color
         */
        "shadow-color": [{
          shadow: scaleColor()
        }],
        /**
         * Inset Box Shadow
         * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-shadow
         */
        "inset-shadow": [{
          "inset-shadow": ["none", themeInsetShadow, isArbitraryVariableShadow, isArbitraryShadow]
        }],
        /**
         * Inset Box Shadow Color
         * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-shadow-color
         */
        "inset-shadow-color": [{
          "inset-shadow": scaleColor()
        }],
        /**
         * Ring Width
         * @see https://tailwindcss.com/docs/box-shadow#adding-a-ring
         */
        "ring-w": [{
          ring: scaleBorderWidth()
        }],
        /**
         * Ring Width Inset
         * @see https://v3.tailwindcss.com/docs/ring-width#inset-rings
         * @deprecated since Tailwind CSS v4.0.0
         * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
         */
        "ring-w-inset": ["ring-inset"],
        /**
         * Ring Color
         * @see https://tailwindcss.com/docs/box-shadow#setting-the-ring-color
         */
        "ring-color": [{
          ring: scaleColor()
        }],
        /**
         * Ring Offset Width
         * @see https://v3.tailwindcss.com/docs/ring-offset-width
         * @deprecated since Tailwind CSS v4.0.0
         * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
         */
        "ring-offset-w": [{
          "ring-offset": [isNumber, isArbitraryLength]
        }],
        /**
         * Ring Offset Color
         * @see https://v3.tailwindcss.com/docs/ring-offset-color
         * @deprecated since Tailwind CSS v4.0.0
         * @see https://github.com/tailwindlabs/tailwindcss/blob/v4.0.0/packages/tailwindcss/src/utilities.ts#L4158
         */
        "ring-offset-color": [{
          "ring-offset": scaleColor()
        }],
        /**
         * Inset Ring Width
         * @see https://tailwindcss.com/docs/box-shadow#adding-an-inset-ring
         */
        "inset-ring-w": [{
          "inset-ring": scaleBorderWidth()
        }],
        /**
         * Inset Ring Color
         * @see https://tailwindcss.com/docs/box-shadow#setting-the-inset-ring-color
         */
        "inset-ring-color": [{
          "inset-ring": scaleColor()
        }],
        /**
         * Text Shadow
         * @see https://tailwindcss.com/docs/text-shadow
         */
        "text-shadow": [{
          "text-shadow": ["none", themeTextShadow, isArbitraryVariableShadow, isArbitraryShadow]
        }],
        /**
         * Text Shadow Color
         * @see https://tailwindcss.com/docs/text-shadow#setting-the-shadow-color
         */
        "text-shadow-color": [{
          "text-shadow": scaleColor()
        }],
        /**
         * Opacity
         * @see https://tailwindcss.com/docs/opacity
         */
        opacity: [{
          opacity: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Mix Blend Mode
         * @see https://tailwindcss.com/docs/mix-blend-mode
         */
        "mix-blend": [{
          "mix-blend": [...scaleBlendMode(), "plus-darker", "plus-lighter"]
        }],
        /**
         * Background Blend Mode
         * @see https://tailwindcss.com/docs/background-blend-mode
         */
        "bg-blend": [{
          "bg-blend": scaleBlendMode()
        }],
        /**
         * Mask Clip
         * @see https://tailwindcss.com/docs/mask-clip
         */
        "mask-clip": [{
          "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
        }, "mask-no-clip"],
        /**
         * Mask Composite
         * @see https://tailwindcss.com/docs/mask-composite
         */
        "mask-composite": [{
          mask: ["add", "subtract", "intersect", "exclude"]
        }],
        /**
         * Mask Image
         * @see https://tailwindcss.com/docs/mask-image
         */
        "mask-image-linear-pos": [{
          "mask-linear": [isNumber]
        }],
        "mask-image-linear-from-pos": [{
          "mask-linear-from": scaleMaskImagePosition()
        }],
        "mask-image-linear-to-pos": [{
          "mask-linear-to": scaleMaskImagePosition()
        }],
        "mask-image-linear-from-color": [{
          "mask-linear-from": scaleColor()
        }],
        "mask-image-linear-to-color": [{
          "mask-linear-to": scaleColor()
        }],
        "mask-image-t-from-pos": [{
          "mask-t-from": scaleMaskImagePosition()
        }],
        "mask-image-t-to-pos": [{
          "mask-t-to": scaleMaskImagePosition()
        }],
        "mask-image-t-from-color": [{
          "mask-t-from": scaleColor()
        }],
        "mask-image-t-to-color": [{
          "mask-t-to": scaleColor()
        }],
        "mask-image-r-from-pos": [{
          "mask-r-from": scaleMaskImagePosition()
        }],
        "mask-image-r-to-pos": [{
          "mask-r-to": scaleMaskImagePosition()
        }],
        "mask-image-r-from-color": [{
          "mask-r-from": scaleColor()
        }],
        "mask-image-r-to-color": [{
          "mask-r-to": scaleColor()
        }],
        "mask-image-b-from-pos": [{
          "mask-b-from": scaleMaskImagePosition()
        }],
        "mask-image-b-to-pos": [{
          "mask-b-to": scaleMaskImagePosition()
        }],
        "mask-image-b-from-color": [{
          "mask-b-from": scaleColor()
        }],
        "mask-image-b-to-color": [{
          "mask-b-to": scaleColor()
        }],
        "mask-image-l-from-pos": [{
          "mask-l-from": scaleMaskImagePosition()
        }],
        "mask-image-l-to-pos": [{
          "mask-l-to": scaleMaskImagePosition()
        }],
        "mask-image-l-from-color": [{
          "mask-l-from": scaleColor()
        }],
        "mask-image-l-to-color": [{
          "mask-l-to": scaleColor()
        }],
        "mask-image-x-from-pos": [{
          "mask-x-from": scaleMaskImagePosition()
        }],
        "mask-image-x-to-pos": [{
          "mask-x-to": scaleMaskImagePosition()
        }],
        "mask-image-x-from-color": [{
          "mask-x-from": scaleColor()
        }],
        "mask-image-x-to-color": [{
          "mask-x-to": scaleColor()
        }],
        "mask-image-y-from-pos": [{
          "mask-y-from": scaleMaskImagePosition()
        }],
        "mask-image-y-to-pos": [{
          "mask-y-to": scaleMaskImagePosition()
        }],
        "mask-image-y-from-color": [{
          "mask-y-from": scaleColor()
        }],
        "mask-image-y-to-color": [{
          "mask-y-to": scaleColor()
        }],
        "mask-image-radial": [{
          "mask-radial": [isArbitraryVariable, isArbitraryValue]
        }],
        "mask-image-radial-from-pos": [{
          "mask-radial-from": scaleMaskImagePosition()
        }],
        "mask-image-radial-to-pos": [{
          "mask-radial-to": scaleMaskImagePosition()
        }],
        "mask-image-radial-from-color": [{
          "mask-radial-from": scaleColor()
        }],
        "mask-image-radial-to-color": [{
          "mask-radial-to": scaleColor()
        }],
        "mask-image-radial-shape": [{
          "mask-radial": ["circle", "ellipse"]
        }],
        "mask-image-radial-size": [{
          "mask-radial": [{
            closest: ["side", "corner"],
            farthest: ["side", "corner"]
          }]
        }],
        "mask-image-radial-pos": [{
          "mask-radial-at": scalePosition()
        }],
        "mask-image-conic-pos": [{
          "mask-conic": [isNumber]
        }],
        "mask-image-conic-from-pos": [{
          "mask-conic-from": scaleMaskImagePosition()
        }],
        "mask-image-conic-to-pos": [{
          "mask-conic-to": scaleMaskImagePosition()
        }],
        "mask-image-conic-from-color": [{
          "mask-conic-from": scaleColor()
        }],
        "mask-image-conic-to-color": [{
          "mask-conic-to": scaleColor()
        }],
        /**
         * Mask Mode
         * @see https://tailwindcss.com/docs/mask-mode
         */
        "mask-mode": [{
          mask: ["alpha", "luminance", "match"]
        }],
        /**
         * Mask Origin
         * @see https://tailwindcss.com/docs/mask-origin
         */
        "mask-origin": [{
          "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
        }],
        /**
         * Mask Position
         * @see https://tailwindcss.com/docs/mask-position
         */
        "mask-position": [{
          mask: scaleBgPosition()
        }],
        /**
         * Mask Repeat
         * @see https://tailwindcss.com/docs/mask-repeat
         */
        "mask-repeat": [{
          mask: scaleBgRepeat()
        }],
        /**
         * Mask Size
         * @see https://tailwindcss.com/docs/mask-size
         */
        "mask-size": [{
          mask: scaleBgSize()
        }],
        /**
         * Mask Type
         * @see https://tailwindcss.com/docs/mask-type
         */
        "mask-type": [{
          "mask-type": ["alpha", "luminance"]
        }],
        /**
         * Mask Image
         * @see https://tailwindcss.com/docs/mask-image
         */
        "mask-image": [{
          mask: ["none", isArbitraryVariable, isArbitraryValue]
        }],
        // ---------------
        // --- Filters ---
        // ---------------
        /**
         * Filter
         * @see https://tailwindcss.com/docs/filter
         */
        filter: [{
          filter: [
            // Deprecated since Tailwind CSS v3.0.0
            "",
            "none",
            isArbitraryVariable,
            isArbitraryValue
          ]
        }],
        /**
         * Blur
         * @see https://tailwindcss.com/docs/blur
         */
        blur: [{
          blur: scaleBlur()
        }],
        /**
         * Brightness
         * @see https://tailwindcss.com/docs/brightness
         */
        brightness: [{
          brightness: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Contrast
         * @see https://tailwindcss.com/docs/contrast
         */
        contrast: [{
          contrast: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Drop Shadow
         * @see https://tailwindcss.com/docs/drop-shadow
         */
        "drop-shadow": [{
          "drop-shadow": [
            // Deprecated since Tailwind CSS v4.0.0
            "",
            "none",
            themeDropShadow,
            isArbitraryVariableShadow,
            isArbitraryShadow
          ]
        }],
        /**
         * Drop Shadow Color
         * @see https://tailwindcss.com/docs/filter-drop-shadow#setting-the-shadow-color
         */
        "drop-shadow-color": [{
          "drop-shadow": scaleColor()
        }],
        /**
         * Grayscale
         * @see https://tailwindcss.com/docs/grayscale
         */
        grayscale: [{
          grayscale: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Hue Rotate
         * @see https://tailwindcss.com/docs/hue-rotate
         */
        "hue-rotate": [{
          "hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Invert
         * @see https://tailwindcss.com/docs/invert
         */
        invert: [{
          invert: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Saturate
         * @see https://tailwindcss.com/docs/saturate
         */
        saturate: [{
          saturate: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Sepia
         * @see https://tailwindcss.com/docs/sepia
         */
        sepia: [{
          sepia: ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Filter
         * @see https://tailwindcss.com/docs/backdrop-filter
         */
        "backdrop-filter": [{
          "backdrop-filter": [
            // Deprecated since Tailwind CSS v3.0.0
            "",
            "none",
            isArbitraryVariable,
            isArbitraryValue
          ]
        }],
        /**
         * Backdrop Blur
         * @see https://tailwindcss.com/docs/backdrop-blur
         */
        "backdrop-blur": [{
          "backdrop-blur": scaleBlur()
        }],
        /**
         * Backdrop Brightness
         * @see https://tailwindcss.com/docs/backdrop-brightness
         */
        "backdrop-brightness": [{
          "backdrop-brightness": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Contrast
         * @see https://tailwindcss.com/docs/backdrop-contrast
         */
        "backdrop-contrast": [{
          "backdrop-contrast": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Grayscale
         * @see https://tailwindcss.com/docs/backdrop-grayscale
         */
        "backdrop-grayscale": [{
          "backdrop-grayscale": ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Hue Rotate
         * @see https://tailwindcss.com/docs/backdrop-hue-rotate
         */
        "backdrop-hue-rotate": [{
          "backdrop-hue-rotate": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Invert
         * @see https://tailwindcss.com/docs/backdrop-invert
         */
        "backdrop-invert": [{
          "backdrop-invert": ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Opacity
         * @see https://tailwindcss.com/docs/backdrop-opacity
         */
        "backdrop-opacity": [{
          "backdrop-opacity": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Saturate
         * @see https://tailwindcss.com/docs/backdrop-saturate
         */
        "backdrop-saturate": [{
          "backdrop-saturate": [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Backdrop Sepia
         * @see https://tailwindcss.com/docs/backdrop-sepia
         */
        "backdrop-sepia": [{
          "backdrop-sepia": ["", isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        // --------------
        // --- Tables ---
        // --------------
        /**
         * Border Collapse
         * @see https://tailwindcss.com/docs/border-collapse
         */
        "border-collapse": [{
          border: ["collapse", "separate"]
        }],
        /**
         * Border Spacing
         * @see https://tailwindcss.com/docs/border-spacing
         */
        "border-spacing": [{
          "border-spacing": scaleUnambiguousSpacing()
        }],
        /**
         * Border Spacing X
         * @see https://tailwindcss.com/docs/border-spacing
         */
        "border-spacing-x": [{
          "border-spacing-x": scaleUnambiguousSpacing()
        }],
        /**
         * Border Spacing Y
         * @see https://tailwindcss.com/docs/border-spacing
         */
        "border-spacing-y": [{
          "border-spacing-y": scaleUnambiguousSpacing()
        }],
        /**
         * Table Layout
         * @see https://tailwindcss.com/docs/table-layout
         */
        "table-layout": [{
          table: ["auto", "fixed"]
        }],
        /**
         * Caption Side
         * @see https://tailwindcss.com/docs/caption-side
         */
        caption: [{
          caption: ["top", "bottom"]
        }],
        // ---------------------------------
        // --- Transitions and Animation ---
        // ---------------------------------
        /**
         * Transition Property
         * @see https://tailwindcss.com/docs/transition-property
         */
        transition: [{
          transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Transition Behavior
         * @see https://tailwindcss.com/docs/transition-behavior
         */
        "transition-behavior": [{
          transition: ["normal", "discrete"]
        }],
        /**
         * Transition Duration
         * @see https://tailwindcss.com/docs/transition-duration
         */
        duration: [{
          duration: [isNumber, "initial", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Transition Timing Function
         * @see https://tailwindcss.com/docs/transition-timing-function
         */
        ease: [{
          ease: ["linear", "initial", themeEase, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Transition Delay
         * @see https://tailwindcss.com/docs/transition-delay
         */
        delay: [{
          delay: [isNumber, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Animation
         * @see https://tailwindcss.com/docs/animation
         */
        animate: [{
          animate: ["none", themeAnimate, isArbitraryVariable, isArbitraryValue]
        }],
        // ------------------
        // --- Transforms ---
        // ------------------
        /**
         * Backface Visibility
         * @see https://tailwindcss.com/docs/backface-visibility
         */
        backface: [{
          backface: ["hidden", "visible"]
        }],
        /**
         * Perspective
         * @see https://tailwindcss.com/docs/perspective
         */
        perspective: [{
          perspective: [themePerspective, isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Perspective Origin
         * @see https://tailwindcss.com/docs/perspective-origin
         */
        "perspective-origin": [{
          "perspective-origin": scalePositionWithArbitrary()
        }],
        /**
         * Rotate
         * @see https://tailwindcss.com/docs/rotate
         */
        rotate: [{
          rotate: scaleRotate()
        }],
        /**
         * Rotate X
         * @see https://tailwindcss.com/docs/rotate
         */
        "rotate-x": [{
          "rotate-x": scaleRotate()
        }],
        /**
         * Rotate Y
         * @see https://tailwindcss.com/docs/rotate
         */
        "rotate-y": [{
          "rotate-y": scaleRotate()
        }],
        /**
         * Rotate Z
         * @see https://tailwindcss.com/docs/rotate
         */
        "rotate-z": [{
          "rotate-z": scaleRotate()
        }],
        /**
         * Scale
         * @see https://tailwindcss.com/docs/scale
         */
        scale: [{
          scale: scaleScale()
        }],
        /**
         * Scale X
         * @see https://tailwindcss.com/docs/scale
         */
        "scale-x": [{
          "scale-x": scaleScale()
        }],
        /**
         * Scale Y
         * @see https://tailwindcss.com/docs/scale
         */
        "scale-y": [{
          "scale-y": scaleScale()
        }],
        /**
         * Scale Z
         * @see https://tailwindcss.com/docs/scale
         */
        "scale-z": [{
          "scale-z": scaleScale()
        }],
        /**
         * Scale 3D
         * @see https://tailwindcss.com/docs/scale
         */
        "scale-3d": ["scale-3d"],
        /**
         * Skew
         * @see https://tailwindcss.com/docs/skew
         */
        skew: [{
          skew: scaleSkew()
        }],
        /**
         * Skew X
         * @see https://tailwindcss.com/docs/skew
         */
        "skew-x": [{
          "skew-x": scaleSkew()
        }],
        /**
         * Skew Y
         * @see https://tailwindcss.com/docs/skew
         */
        "skew-y": [{
          "skew-y": scaleSkew()
        }],
        /**
         * Transform
         * @see https://tailwindcss.com/docs/transform
         */
        transform: [{
          transform: [isArbitraryVariable, isArbitraryValue, "", "none", "gpu", "cpu"]
        }],
        /**
         * Transform Origin
         * @see https://tailwindcss.com/docs/transform-origin
         */
        "transform-origin": [{
          origin: scalePositionWithArbitrary()
        }],
        /**
         * Transform Style
         * @see https://tailwindcss.com/docs/transform-style
         */
        "transform-style": [{
          transform: ["3d", "flat"]
        }],
        /**
         * Translate
         * @see https://tailwindcss.com/docs/translate
         */
        translate: [{
          translate: scaleTranslate()
        }],
        /**
         * Translate X
         * @see https://tailwindcss.com/docs/translate
         */
        "translate-x": [{
          "translate-x": scaleTranslate()
        }],
        /**
         * Translate Y
         * @see https://tailwindcss.com/docs/translate
         */
        "translate-y": [{
          "translate-y": scaleTranslate()
        }],
        /**
         * Translate Z
         * @see https://tailwindcss.com/docs/translate
         */
        "translate-z": [{
          "translate-z": scaleTranslate()
        }],
        /**
         * Translate None
         * @see https://tailwindcss.com/docs/translate
         */
        "translate-none": ["translate-none"],
        /**
         * Zoom
         * @see https://tailwindcss.com/docs/zoom
         */
        zoom: [{
          zoom: [isInteger, isArbitraryVariable, isArbitraryValue]
        }],
        // ---------------------
        // --- Interactivity ---
        // ---------------------
        /**
         * Accent Color
         * @see https://tailwindcss.com/docs/accent-color
         */
        accent: [{
          accent: scaleColor()
        }],
        /**
         * Appearance
         * @see https://tailwindcss.com/docs/appearance
         */
        appearance: [{
          appearance: ["none", "auto"]
        }],
        /**
         * Caret Color
         * @see https://tailwindcss.com/docs/just-in-time-mode#caret-color-utilities
         */
        "caret-color": [{
          caret: scaleColor()
        }],
        /**
         * Color Scheme
         * @see https://tailwindcss.com/docs/color-scheme
         */
        "color-scheme": [{
          scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
        }],
        /**
         * Cursor
         * @see https://tailwindcss.com/docs/cursor
         */
        cursor: [{
          cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", isArbitraryVariable, isArbitraryValue]
        }],
        /**
         * Field Sizing
         * @see https://tailwindcss.com/docs/field-sizing
         */
        "field-sizing": [{
          "field-sizing": ["fixed", "content"]
        }],
        /**
         * Pointer Events
         * @see https://tailwindcss.com/docs/pointer-events
         */
        "pointer-events": [{
          "pointer-events": ["auto", "none"]
        }],
        /**
         * Resize
         * @see https://tailwindcss.com/docs/resize
         */
        resize: [{
          resize: ["none", "", "y", "x"]
        }],
        /**
         * Scroll Behavior
         * @see https://tailwindcss.com/docs/scroll-behavior
         */
        "scroll-behavior": [{
          scroll: ["auto", "smooth"]
        }],
        /**
         * Scrollbar Thumb Color
         * @see https://tailwindcss.com/docs/scrollbar-color
         */
        "scrollbar-thumb-color": [{
          "scrollbar-thumb": scaleColor()
        }],
        /**
         * Scrollbar Track Color
         * @see https://tailwindcss.com/docs/scrollbar-color
         */
        "scrollbar-track-color": [{
          "scrollbar-track": scaleColor()
        }],
        /**
         * Scrollbar Gutter
         * @see https://tailwindcss.com/docs/scrollbar-gutter
         */
        "scrollbar-gutter": [{
          "scrollbar-gutter": ["auto", "stable", "both"]
        }],
        /**
         * Scrollbar Width
         * @see https://tailwindcss.com/docs/scrollbar-width
         */
        "scrollbar-w": [{
          scrollbar: ["auto", "thin", "none"]
        }],
        /**
         * Scroll Margin
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-m": [{
          "scroll-m": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Inline
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mx": [{
          "scroll-mx": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Block
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-my": [{
          "scroll-my": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Inline Start
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-ms": [{
          "scroll-ms": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Inline End
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-me": [{
          "scroll-me": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Block Start
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mbs": [{
          "scroll-mbs": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Block End
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mbe": [{
          "scroll-mbe": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Top
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mt": [{
          "scroll-mt": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Right
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mr": [{
          "scroll-mr": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Bottom
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-mb": [{
          "scroll-mb": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Margin Left
         * @see https://tailwindcss.com/docs/scroll-margin
         */
        "scroll-ml": [{
          "scroll-ml": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-p": [{
          "scroll-p": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Inline
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-px": [{
          "scroll-px": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Block
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-py": [{
          "scroll-py": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Inline Start
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-ps": [{
          "scroll-ps": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Inline End
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pe": [{
          "scroll-pe": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Block Start
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pbs": [{
          "scroll-pbs": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Block End
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pbe": [{
          "scroll-pbe": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Top
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pt": [{
          "scroll-pt": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Right
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pr": [{
          "scroll-pr": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Bottom
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pb": [{
          "scroll-pb": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Padding Left
         * @see https://tailwindcss.com/docs/scroll-padding
         */
        "scroll-pl": [{
          "scroll-pl": scaleUnambiguousSpacing()
        }],
        /**
         * Scroll Snap Align
         * @see https://tailwindcss.com/docs/scroll-snap-align
         */
        "snap-align": [{
          snap: ["start", "end", "center", "align-none"]
        }],
        /**
         * Scroll Snap Stop
         * @see https://tailwindcss.com/docs/scroll-snap-stop
         */
        "snap-stop": [{
          snap: ["normal", "always"]
        }],
        /**
         * Scroll Snap Type
         * @see https://tailwindcss.com/docs/scroll-snap-type
         */
        "snap-type": [{
          snap: ["none", "x", "y", "both"]
        }],
        /**
         * Scroll Snap Type Strictness
         * @see https://tailwindcss.com/docs/scroll-snap-type
         */
        "snap-strictness": [{
          snap: ["mandatory", "proximity"]
        }],
        /**
         * Touch Action
         * @see https://tailwindcss.com/docs/touch-action
         */
        touch: [{
          touch: ["auto", "none", "manipulation"]
        }],
        /**
         * Touch Action X
         * @see https://tailwindcss.com/docs/touch-action
         */
        "touch-x": [{
          "touch-pan": ["x", "left", "right"]
        }],
        /**
         * Touch Action Y
         * @see https://tailwindcss.com/docs/touch-action
         */
        "touch-y": [{
          "touch-pan": ["y", "up", "down"]
        }],
        /**
         * Touch Action Pinch Zoom
         * @see https://tailwindcss.com/docs/touch-action
         */
        "touch-pz": ["touch-pinch-zoom"],
        /**
         * User Select
         * @see https://tailwindcss.com/docs/user-select
         */
        select: [{
          select: ["none", "text", "all", "auto"]
        }],
        /**
         * Will Change
         * @see https://tailwindcss.com/docs/will-change
         */
        "will-change": [{
          "will-change": ["auto", "scroll", "contents", "transform", isArbitraryVariable, isArbitraryValue]
        }],
        // -----------
        // --- SVG ---
        // -----------
        /**
         * Fill
         * @see https://tailwindcss.com/docs/fill
         */
        fill: [{
          fill: ["none", ...scaleColor()]
        }],
        /**
         * Stroke Width
         * @see https://tailwindcss.com/docs/stroke-width
         */
        "stroke-w": [{
          stroke: [isNumber, isArbitraryVariableLength, isArbitraryLength, isArbitraryNumber]
        }],
        /**
         * Stroke
         * @see https://tailwindcss.com/docs/stroke
         */
        stroke: [{
          stroke: ["none", ...scaleColor()]
        }],
        // ---------------------
        // --- Accessibility ---
        // ---------------------
        /**
         * Forced Color Adjust
         * @see https://tailwindcss.com/docs/forced-color-adjust
         */
        "forced-color-adjust": [{
          "forced-color-adjust": ["auto", "none"]
        }]
      },
      conflictingClassGroups: {
        "container-named": ["container-type"],
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
        "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"]
      },
      conflictingClassGroupModifiers: {
        "font-size": ["leading"]
      },
      postfixLookupClassGroups: ["container-type"],
      orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
    };
  };
  var mergeConfigs = (baseConfig, {
    cacheSize,
    prefix,
    experimentalParseClassName,
    extend = {},
    override = {}
  }) => {
    overrideProperty(baseConfig, "cacheSize", cacheSize);
    overrideProperty(baseConfig, "prefix", prefix);
    overrideProperty(baseConfig, "experimentalParseClassName", experimentalParseClassName);
    overrideConfigProperties(baseConfig.theme, override.theme);
    overrideConfigProperties(baseConfig.classGroups, override.classGroups);
    overrideConfigProperties(baseConfig.conflictingClassGroups, override.conflictingClassGroups);
    overrideConfigProperties(baseConfig.conflictingClassGroupModifiers, override.conflictingClassGroupModifiers);
    overrideProperty(baseConfig, "postfixLookupClassGroups", override.postfixLookupClassGroups);
    overrideProperty(baseConfig, "orderSensitiveModifiers", override.orderSensitiveModifiers);
    mergeConfigProperties(baseConfig.theme, extend.theme);
    mergeConfigProperties(baseConfig.classGroups, extend.classGroups);
    mergeConfigProperties(baseConfig.conflictingClassGroups, extend.conflictingClassGroups);
    mergeConfigProperties(baseConfig.conflictingClassGroupModifiers, extend.conflictingClassGroupModifiers);
    mergeArrayProperties(baseConfig, extend, "postfixLookupClassGroups");
    mergeArrayProperties(baseConfig, extend, "orderSensitiveModifiers");
    return baseConfig;
  };
  var overrideProperty = (baseObject, overrideKey, overrideValue) => {
    if (overrideValue !== void 0) {
      baseObject[overrideKey] = overrideValue;
    }
  };
  var overrideConfigProperties = (baseObject, overrideObject) => {
    if (overrideObject) {
      for (const key in overrideObject) {
        overrideProperty(baseObject, key, overrideObject[key]);
      }
    }
  };
  var mergeConfigProperties = (baseObject, mergeObject) => {
    if (mergeObject) {
      for (const key in mergeObject) {
        mergeArrayProperties(baseObject, mergeObject, key);
      }
    }
  };
  var mergeArrayProperties = (baseObject, mergeObject, key) => {
    const mergeValue = mergeObject[key];
    if (mergeValue !== void 0) {
      baseObject[key] = baseObject[key] ? baseObject[key].concat(mergeValue) : mergeValue;
    }
  };
  var extendTailwindMerge = (configExtension, ...createConfig) => typeof configExtension === "function" ? createTailwindMerge(getDefaultConfig, configExtension, ...createConfig) : createTailwindMerge(() => mergeConfigs(getDefaultConfig(), configExtension), ...createConfig);

  // src/lib/cva.ts
  init_define_import_meta_env();

  // node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs
  init_define_import_meta_env();
  var falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
  var cx = clsx;
  var cva = (base, config) => (props) => {
    var _config_compoundVariants;
    if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
    const { variants, defaultVariants } = config;
    const getVariantClassNames = Object.keys(variants).map((variant) => {
      const variantProp = props === null || props === void 0 ? void 0 : props[variant];
      const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
      if (variantProp === null) return null;
      const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
      return variants[variant][variantKey];
    });
    const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
      let [key, value] = param;
      if (value === void 0) {
        return acc;
      }
      acc[key] = value;
      return acc;
    }, {});
    const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
      let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
      return Object.entries(compoundVariantOptions).every((param2) => {
        let [key, value] = param2;
        return Array.isArray(value) ? value.includes({
          ...defaultVariants,
          ...propsWithoutUndefined
        }[key]) : {
          ...defaultVariants,
          ...propsWithoutUndefined
        }[key] === value;
      }) ? [
        ...acc,
        cvClass,
        cvClassName
      ] : acc;
    }, []);
    return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
  };

  // src/lib/cva.ts
  var cva2 = (...args) => Object.assign(cva(...args), {
    config: args[1]
  });

  // src/lib/utils.ts
  var twMerge = extendTailwindMerge({
    extend: {
      classGroups: {
        "font-size": [{ text: ["xxs", "compact", "display"] }],
        tracking: [{ tracking: ["caps", "display"] }]
      }
    }
  });
  function cn(...inputs) {
    return twMerge(clsx(inputs));
  }
  var focusRing = cn(
    "focus-visible:outline-none",
    "focus-visible:ring-2 focus-visible:ring-offset-2",
    "focus-visible:ring-offset-surface-card",
    "focus-visible:ring-focus-ring-brand"
  );
  var borderedDisabled = cn(
    "disabled:border-btn-secondary-border disabled:bg-transparent disabled:text-ink-body disabled:opacity-disabled",
    "disabled:hover:border-btn-secondary-border disabled:hover:bg-transparent",
    "aria-disabled:border-btn-secondary-border aria-disabled:bg-transparent aria-disabled:text-ink-body aria-disabled:opacity-disabled",
    "aria-disabled:hover:border-btn-secondary-border aria-disabled:hover:bg-transparent",
    "aria-disabled:pressed:border-btn-secondary-border aria-disabled:pressed:bg-transparent"
  );
  var borderlessDisabled = cn(
    "disabled:bg-transparent disabled:text-ink-body disabled:opacity-disabled",
    "disabled:hover:bg-transparent disabled:hover:text-ink-body",
    "aria-disabled:bg-transparent aria-disabled:text-ink-body aria-disabled:opacity-disabled",
    "aria-disabled:hover:bg-transparent aria-disabled:hover:text-ink-body",
    "aria-disabled:pressed:bg-transparent aria-disabled:pressed:text-ink-body"
  );
  var liftOnHoverVariants = cva2(
    cn(
      "transition-[box-shadow,border-color,transform] duration-base",
      "hover:border-card-lift-border hover:shadow-lift-hover"
    ),
    {
      variants: {
        distance: {
          1: "hover:-translate-y-px",
          2: "hover:-translate-y-0.5"
        }
      },
      defaultVariants: { distance: 1 }
    }
  );

  // changes/Harness.tsx
  init_define_import_meta_env();

  // changes/journal.ts
  init_define_import_meta_env();

  // DESIGN-SYSTEM-CHANGES.md?raw
  var DESIGN_SYSTEM_CHANGES_default = "# Design-system changes found while building on it\n\nWhere **`@devart/ui-react`** differs from the developers' library — `upstream`,\n`devart/components/devart.ui.react`, at their 1.4.0 (f69ebc9). A change the\ndevelopers have since shipped, and this package has taken, leaves this file and\nits number is listed under *Retired numbers*; what is left is what a developer\nwould not find in `upstream`.\n\nEvery one was found the same way: by assembling a real screen out of real\ncomponents. In Storybook a component stands alone. On a page it stands next to\nothers, and that is where states, sizes and colours drift apart.\n\nIt is kept as its own file rather than inside each component's `.md`: component\nsources are periodically refreshed from upstream, and anything written into them\nis lost on the next sync.\n\n## The constraint that shapes all of this\n\n**Two products share one library**, and a change that fixes one and breaks the\nother is not a fix. Section 9 is a worked example of that mistake — made,\ncaught, and corrected.\n\nThe sidebar is the web shape and only that: the product mark, the name and the\ncollapse control live in it, because a browser tab is no place for them.\n\n## How a fix reaches the products\n\nThe fixes are in the source, so both products get them — but propagation is a\n**copy, not a subscription**:\n\n- `ds-bundle` must be rebuilt and copied into each product.\n- The corporate repository `devart/components/devart.ui.react` has none of this;\n  the work sits on `design-sync/insightis-audit` in `katerynak/design-system`.\n\nAny bridge duplicating a fix in a product's own CSS — `_shared/pages.css` carries\na few, each signed with a comment — must be removed once the bundle lands. Left\nin place it does not merely duplicate, it **masks**: the next regression in the\nlibrary would look fine on the page carrying the override and ship broken to the\none without it.\n\n---\n\n## What changed\n\nBy component, its changes in number order; the number is its section below.\n`draft` — new and not signed off: nothing should be built on it yet. `open` —\nfound and written down, not fixed.\n\nAn entry that adds a part, or changes what a part does by default, says\n**From** — the product it was made for — and **Used in** — where each product\nuses it, with the date it was checked (since 2026-11-03; older entries do not\ncarry it yet). Both products are searched before a default moves, Insightis's\n`h(D.Name, …)` as well as LinkAI's `<Name>`. A change to an entry's own draft\nrewrites that entry; it does not add a section beside it.\n\n| Component | Changes |\n|---|---|\n| `Accordion` | §49 `AccordionItem` `standalone` — an item that is its own surface<br>§69 `AccordionTrigger` `size` — a trigger that is a section heading · draft |\n| `ActivityTray` | §233 the stories' check glyph took the fill half<br>§79 the kit's values on their tray — the chevron, the scrollbar, the exits<br>§228 `placement` · `strategy` — it docks itself in a corner · draft |\n| `Alert` | §247 the warning glyph took the fill half of a pair that did not exist yet, and answers to 3:1, not 4.5<br>§95 a description with no title is the message, and reads like one<br>§259 `bleed` — a strip edge to edge · draft |\n| `Annotation` | §121 **new** — `AnnotationGroup`, labels that point at controls inside a lit area · draft |\n| `Avatar` | §215 the ladder is spelled as IconButton's, with the 24 step it lacked; the initials follow it |\n| `Autocomplete` | §235 `isMultipleSelect` — the row leads with a checkbox, not a trailing tick · draft |\n| `Badge` | §250 **the chip's own colours** — the attention label reaches 4.5:1, and `brand` stops failing at 4.34<br>§247 the attention label went 2.40 to 3.05:1; the rest is Badge's own colour to come<br>§192 `tooltip` — a status that can explain itself, and `flat`, the opt-out from the hairline<br>§65 a fixed-height pill whose label could wrap<br>§83 `leading-none` clipped every descender<br>§86 `xs` was the same pill as `sm` — removed |\n| `Banner` | §85 the dismiss was a tertiary button on a painting<br>§90 `sm` kept the default's line gap<br>§237 the close button reserves a corner, not the whole right edge |\n| `Button` and `IconButton` |§208 the label sat up to 1.7px above the middle — `ButtonLabel` trims on the capitals<br>§240 `Button` reaches 24px (`2xs`) and takes a `square` axis<br>§252 `flush` — a borderless button’s first ink on the text edge around it (a table column) · draft |\n| `Card` | §4 `outline` — the hover border tint is gone<br>§59 `liftOnHover` — one elevation recipe, 1px<br>§60 `elevated` and `ghost` carry the card's box<br>§78 `variant=\"row\"` — its height is padding, not a ceiling<br>§123 `CardFooter` `sticky` and `divided` — a tall card keeps its actions in reach, as a band of its own · draft<br>§162 `CardHeader` `actions` — the head's trailing link or button, on the title's line, a link at 14px · draft<br>§171 `CardHeader` — 4px between title and description, on the 4px step |\n| `File` | §191 the chip is a surface, and an interactive one says so |\n| `Foundations` | §194 **new** — the token system as pages, generated from the live tokens · draft |\n| `ChoiceCard` | §202 the card handed its click to its own description<br>§236 `indicatorSide` — which edge the mark stands on<br>§241 `iconVariant` — a leading element that is a mark of its own |\n| `ClampedText` | §153 **new** — a text cut to N lines, See more only when there is more · draft |\n| `CodeBlock` | §48 a snippet and the control that copies it — a header, line numbers, a height, wrapping, an error tint, syntax colours, the kit's scrollbar · draft<br>§200 Copy stood on the scrolling code — the body holds a lane open at its end<br>§207 `copyValue` — show one string, copy another; the control is `CopyButton` now |\n| `ConfirmationDialog` | §157 `description` — a paragraph that may name its subject in bold |\n| `ConnectorLogo` | §16 connector marks as data-URIs, a monogram for the rest; DB2 and SQLite · draft<br>§243 `2xs` — 16px, the mark that fits inside a chip |\n| `Counter` | §213 a circle at one digit, widening sideways from there <br>§248 it dissolved into the surface, and its digit sat high <br>§249 the quiet fill is a wash over the surface, not a colour |\n| `CopyButton` | §207 **new** — copy a value and say so in the control that was pressed · draft |\n| `CountDisclosure` | §210 **new** — a count that opens what it counts, on the column’s text edge · draft |\n| `DeltaBadge` | §254 **new** — how much a value moved, coloured by whether that is good (`goodWhen`), never by colour alone · draft |\n| `DropdownMenu` | §43 two rows it could not draw — `accent`, `DropdownMenuRow` · draft<br>§55 a link may open a menu · draft<br>§130 `DropdownMenuItem` `isExternal`<br>§131 **new** — `DropdownMenuSegmentedItem`, a choice that keeps the menu open · draft<br>§222 `DropdownMenuSeparator` runs edge to edge · draft |\n| `FilterMenu` | §148 the hierarchy — a source, its mark, its connections under it; the pill itself is theirs now · draft<br>§224 `searchable` — a field over a long list, narrowing it as you type · draft<br>§225 `multiple` — several choices at once, a checkbox on each row, a count and Clear instead of an All row · draft |\n| `HighlightText` | §109 **new** — what a search matched, marked in the name; `breakAfterSeparators` · **theirs is its own** (2.0.0) |\n| `IconCard` | §221 the action follows hover, not width — a mouse at any width, none on a touch screen |\n| `IconHint` | §152 **new** — a glyph beside a name that says one thing on hover · draft |\n| `LineChart` | §255 **new** — one value over time, read point by point: crosshair, tooltip, the arrow keys · draft |\n| `InlineRename` | §132 **new** — a row title edited in place · draft |\n| `InputGroup` | §7 `InputGroupAddon` resized glyphs it did not own<br>§9 a field label as loud as the hint beneath it — `TextArea`'s half<br>§45 `InputGroupAction` — the docked-icon inks<br>§196 `hintText` — the field explains itself; hint or error from one `FieldMessage`<br>§197 `labelHint` — the required asterisk before the caller's ⓘ, not after it |\n| `LinkButton` | §199 the inline rule was a quarter of the link's ink<br>§201 the quiet link had a colour of its own<br>§206 `tooltip` — a refused link that can say why |\n| `ListPageLayout` | §133 the header condenses, and the body takes a class<br>§260 `pinnedHeader` — sticky and condensing at every width · draft |\n| `ListSelectionBar` | §204 select-all was a copy of the link recipe — it IS the `LinkButton` now, and its labels are sentence case |\n| `ListSkeleton` | §219 **new** — a table's body while its rows are on their way |\n| `MetaRow` | §245 **new** — `MetaRowAction`, a selection action whose words go to the tooltip below `md` · draft |\n| `Modal` | §71 a `size` ladder — sm, md, lg, xl — and a height it cannot pass · draft<br>§198 `ModalBody` — a scrolling body cut its last field in mid-air (with `ScrollShadow`) |\n| `PageHeader` | §15 the back control and the slots; `condensed`, moving as one; the title truncates, `wrapTitle` · draft<br>§258 `titleBadge` — the title’s chip at one size · draft |\n| `Pagination` | §82 `showPageNumbers` — a stream read in order · draft<br>§93 a `size` rung, and the `pageFloor` recipe · draft<br>§161 `totalItems` + `pageSize` — \"Showing x–y of z\" beside the pager · draft<br>§205 `hideOnSinglePage` — one page draws no pager · draft<br>§239 one ladder — every button in the row is the same square |\n| `PinToggle` | §136 **new** — pin a row · draft |\n| `Popover` | §34 a closed panel stayed painted<br>§88 floated on the page colour |\n| `PortalContainer` | §203 **new** — overlays render inside a themed subtree, not `document.body` · draft |\n| `ProgressBar` | §247 the attention bar moves to the ink half, as green and destructive already had<br>§105 `trackVariant` — a bar split in two · draft<br>§226 `indeterminate` — a progress with no known end · draft |\n| `PromoCard` | §116 the hover holds over the dismiss |\n| `RowMenuButton` | §137 **new** — the ⋮ at the end of a list row · draft<br>§227 the reveal keys on keyboard focus — the ⋮ no longer stays up after a click · draft |\n| `SearchInput` | §216 `noun` — one word writes the placeholder and the accessible name |\n| `SegmentedControl` | §73 `tone`, `tinted`, `deselectable`, `semantics` — a fact with a consequence, a value in effect, none chosen, a radio group · draft |<br>§232 `size` — a middle step (`md` 32, level with Button sm); the old `md` is `lg` · draft<br>§244 `sm` is 28, level with Button xs — it was 26, level with nothing · draft\n| `Select` and `TextArea` | §217 `labelHint` — the ⓘ the two fields had to be assembled by hand |\n| `Select` and `Autocomplete` | §223 the list's action row — `variant: 'accent'` and `icon` on an option · draft |\n| `SelectableListCard` | §138 keyboard, `aria-selected`, `menu`<br>§190 the checkbox of a row whose content is two lines; `checkboxAlign` |\n| `Separator` | §170 a border, not a filled pixel — thick at 125% display scaling |\n| `Sheet` | §156 the edge in the system's line — a white stripe down a dark sheet<br>§178 `SheetBody` — the bar against the sheet's edge, the content inset alike |\n| `Sidebar` | §10 `SidebarHeader` owns the horizontal inset<br>§11 `SidebarMenuButton` tooltips had no styling<br>§12 `SidebarMenuButton` — a 32px box its padding did not fit<br>§14 collapsing could remove the only way to expand<br>§35 the fixed panel was pinned to the viewport<br>§39 `SidebarMenu` rows 4px apart where the kit says 2<br>§64 `SidebarContent` — the nav column had no gutter<br>§72 the collapsed rail was never finished<br>§94 the product shape — sections, chat row, promo slot, compact footer<br>§139 `SidebarUser` — the rail lost the name<br>§140 `SidebarProvider` — the sheet outlived the phone layout<br>§141 `SidebarChatItem` — the ⋮ where there is no hover, `countLabel`<br>§142 `SidebarNavItem` `badge`, an element as `icon`; the label at its icon on a button<br>§143 the triggers' tooltips<br>§144 `SidebarStat` `asChild`<br>§238 `SidebarUser` — the monogram follows the disc it sits in |\n| `SortableList` | §242 **new** — `SortableList`, `SortHandle`, `useSortable`: rows reordered by a handle or Alt+arrows, `canMove` for frozen rows · draft |\n| `Spinner` | §247 the warning spinner took the fill half of the attention pair |\n| `SplitPane` | §211 **new** — a list beside what is picked in it, the list pinned and scrolling on its own · draft |\n| `Sparkline` | §253 **new** — a value's recent points as a line beside its number; `sparklinePath` · draft |\n| `Spotlight` | §119 **new** — the scrim around a lit target, and `useTargetRect` · draft |\n| `StatusMark` | §247 the warning mark took the fill half<br>§188 **new** — one glyph that says the state, with its reason on hover · draft |\n| `StatusLine` | §209 **new** — a state said as a sentence: `StatusMark` and the words, an Alert without its box · draft |\n| `StatusView` | §233 the illustration took the fill half of the red/green pair where it needed the ink<br>§229 the page rung — `surface=\"page\"` + `size=\"xl\"` + `kind`, the whole window as one state<br>§230 `GlyphIllustration` — a glyph made large enough to be the picture<br>§51 the illustration is a pack — empty, and empty search<br>§104 a wider message, 48ch inside the default block<br>§107 `EmptySearchIllustration` visible on a white card<br>§246 `actionsFill` — a pair of actions stacked below `sm`, opted into · draft |\n| `StepProgress` | §117 `size=\"sm\"`, a state on each bar, no tooltip without a title · draft |\n| `Stepper` | §36 `StepperIndicator` — the numbered rail the headless Stepper never shipped · draft |\n| `Table` | §6 `TableHead` — the sort glyph did not hover with its label<br>§42 `TableCell` — a row that could not grow<br>§50 `TableCell` — pressed belonged to whatever was pressed<br>§53 `TableHead` `width` — a share, not a size<br>§54 `TableRow` `nested` — the child row's 8px<br>§56 `density` — a compact row step · draft<br>§76 a clickable row kept the text cursor<br>§195 `TableActionsCell` — a disabled row action lit up under the pointer <br>§218 the frame counts its own columns; `TableCell spanAll`<br>§227 `TableActionsCell` — the reveal keys on keyboard focus, as `RowMenuButton` · draft<br>§242 `TableSortCell`; `TableRow` dims a dragged row and draws the landing line · draft<br>§256 `TableRow variant=\"group\"` — a group head on the second surface; `hideBelow` — a column that folds away on a phone<br>§257 `TableGroupTitle` — a group head’s name, count and actions · draft |\n| `TableRowName` | §251 **new** — the name cell of a list row: label14 primary, link over the cell, a line under, marks beside · draft |\n| `Tabs` | §8 `TabsContent` — the inactive panel came back as an empty box<br>§171 the list's line out of the layout — the strip was 39.8px at 125% scaling<br>§214 `count` on a trigger, and the label that says what it means<br>§220 `TabsList overflow` — a strip that does not fit: a scroll unasked, or equal parts and a More tab; `TabsTrigger disabledReason`, `current` · draft<br>§234 a reason nobody could reach, a class with nothing to reach, a margin only `cn()` held down · draft |\n| `Toast` | §247 the warning row joined the attention ink half<br>§233 the success icon disagreed with its own surface<br>§75 a stack of toasts, each a different width; on a phone it ran off the screen, and it rises from the bottom |\n| `Tooltip` |§189 a long press where there is no hover · draft |\n| `Tour` | §122 **new** — a guided walk: Spotlight, their `GuideCard`, annotations; the card's placement, sheet, role and focus · draft |\n| `Tree` | §150 **new** — a hierarchy row by row: one step a level (12px below `sm`), a +/− toggle, an icon on every level, a long name wrapped below `sm` · **theirs is its own** (2.0.0)<br>§212 `pruneTree`, `filterTree`, `useTreeState` — the caller's half: search, filter, branches read on demand · **theirs is its own** (2.0.0) |\n| `Typography` | §247 the warning rung joined the attention ink half<br>§231 `textStyle=\"display\"` did not survive its own component<br>§100 an 18px rung, as prod sets it<br>§113 `lineThrough` ran along the tops of the lowercase<br>§261 `lineThrough` was as long as the box — the strike ran past the name in a tree row below `sm`<br>§193 `h3` has no size below `md` — `texl-xl` in their file compiles to nothing |\n| Tokens and colour | §2 dark destructive border — hover made it *less* visible<br>§5 `--ink-icon` / `--ink-icon-hover` — a standalone icon<br>§6a table rows as washes that stack; `--brand-300` retuned<br>§87 **new** — colour packs, `palettes.css` · draft<br>§48 `--code-*` — syntax colours, AA in both themes<br>§124 the chat-landing backgrounds were one product's — removed<br>§125 dark scrim on the page's grey, not on a navy<br>§167 green split like red — `--fb-green` a fill in both themes, `--fb-green-text` the ink<br>§174 dark `--ink-inactive` is grey — the placeholder no longer reads blue beside a faded control |\n| Sizes and glyphs |§92 glyph stroke — one weight, set in CSS |\n| Across components | §99 disabled controls — the not-allowed cursor<br>§155 `pressed:` — an open disclosure is not a held press<br>§186 a field's label — one owner, so `InputGroup`, `TextArea` and `Autocomplete` step together; `Autocomplete` takes `required` |\n| Build and tooling | §19 a variant that is not enumerated is never compiled<br>§20 `pnpm bundle` and `pnpm check-bundle-css`<br>§37 `bg-surface-card/85` compiles to nothing · open<br>§84 the class list — list markers, `last:` borders |\n| Synced from upstream | §97 the developers' 1.1.0 parts — what stays different<br>§146 the developers' 1.2.0 parts — what stays different<br>§154 the developers' 1.3.0 and 1.4.0 parts — what stays different |\n\nRetired numbers, and where what they said lives now: §18 → §51 · §21 → §33 ·\n§23 → §75 · §27 → §142 · §58, §61, §77 → §97 (`IconCard`) · §110 → §15 · §118 → in `upstream` (`ChoiceCard`, `ChoiceGroup`) · §120 → in `upstream` as\n`GuideCard`, its placement in §122 ·\n§41, §70, §145 → in `upstream` (!41 and !40, merged 2026-11-24) ·\n§1, §17, §25, §28, §30, §68, §89, §91 → in `upstream` · §57, §163, §164 and §99's `Checkbox` → in `upstream` (1f6a577, MR !22):\nLucide `Check` / `Minus`, 10px at `stroke-[3.6]` · one entry per part made here (2026-11-03): §81, §127, §128, §129 → §48 (`CodeBlock`) · §108, §115 → §16 (`ConnectorLogo`) · §158 → §46 (`LinkButton`) · §134 → §52 (`MetaRow`) · §67, §111, §135 → §15 (`PageHeader`) · §96, §103, §168 → §73 (`SegmentedControl`) · §116 was given twice —\n`PromoCard` keeps it, `SearchInput` is §145 · §147 withdrawn (2026-11-10): the developers' name\n`destructiveOutline` is kept, and its disabled form is §80 ·\n§3, §62, §126 (`Autocomplete`), §98, §102, §106, §160, §169, §173, §175, and the parts\n§9's `InputGroup`, §74's `DropdownMenu`, §99's `Switch`, §151's `Switch` → in `upstream`\n(the eight merge requests !25 !26 !29 !30 !31 !37 !38 !39, merged 2026-11-16…18, master at\n`796efa7`): what is left of §9 is `TextArea`'s label, of §74 the tooltip that opens on\nkeyboard focus, of §99 the five controls and the menu rows, of §151 `Button` and `IconButton`.\n\n§46 (`LinkButton`), §47 (`StatTile`), §52 (`MetaRow`), §149 (`AlertStack`) and §33's hairline\n(`Badge`) → **in `upstream`, carried over by the developers themselves** rather than by a merge\nrequest of ours (AIINS-1742, AIINS-2176, AIINS-2177, AIINS-2179, AIINS-2282, 2026-11-10…18), and\ntaken back into this library on 2026-11-20, so those four components are now byte-identical to\ntheirs. They renamed on the way, and the names here follow theirs: `LinkButton` carries\n`variant` (`primary` / `secondary` / `white`) with `inline` as a boolean axis, not `tone`;\n`MetaRow` takes `align` rather than `variant` and exports `MetaRowCount` / `MetaRowActions`\ninstead of `MetaRow.Count` / `MetaRow.End`. What did not come with them is numbered: §148 (the\n`FilterMenu` hierarchy, which they removed in a commit of its own) and §192 (`Badge`'s `tooltip`\nand `flat`).\n\n§172, §40, §44, §66, §80, §165, §179, §180, §181, §182, §183, §13, §63, §177, §184 and\nwhat was left of §74 and of §151 → in `upstream` (!42 !44 !45 !46 !47, merged 2026-12-01…03,\nmaster at `8d202d7`). Andrii refactored each on the way — `digitsOnly` is `allow=\"digits\"`,\n`secondaryDisabled` / `ghostDisabled` are `borderedDisabled` / `borderlessDisabled`, `toRadix`\nis `toRadixValue`, and `TooltipContent` keeps `max-w-72` alone — and all of it is in this\nlibrary since 2026-12-04. Still ahead on those components: `duration-fast`, §92's `glyphStroke`,\n`data-variant` (with `Table`) and `Tooltip`'s `portalContainer` (with §203's `PortalContainer`).\n\n§159, §176 and §185 → in `upstream` (!48, merged 2026-12-07), and §101 → in `upstream` by\ntheir own hand (`661c366`): Andrii added `IconButton` `3xs` himself, the same `size-5`\n`[&_svg]:size-3` and the same 4px radius. All of it is **released in 2.0.0** (2026-12-10), the\nfirst major — its only major entry is §40 §44 §66 §80 §151 §165 §179–§183, the `Button` and\n`IconButton` MR. Still ahead on `Modal`: §71's size ladder (theirs has no `size` variant —\n`ConfirmationDialog` writes `max-w-[22.5rem]`), §198's `useTrailingGap`, and §157's\n`description` as a `ReactNode`. Andrii refactored §176 on the way (`0aa2e88`):\n`useGutterInset` split into `getScrollbarWidth` / `getEndPadding`, reading\n`paddingInlineStart` and returning a number, and `ModalBody` composing refs with\n`composeRefs` — in this library since 2026-12-14, with their `SearchInput` `onBlur` /\n`onSubmit` (`6200e41`, oleksiip).\n\n§109 (`HighlightText`) and §150 §212 (`Tree`) → **they built their own** (`661c366`,\n`cff804f`, AIINS-2237, for LinkAI's Data model), in a shape of their own: a tree described by\ndata (`items` + `getId` / `getLabel` / `getChildren`, render props per part) where ours is\ncomposed of `TreeItem` rows with `pruneTree` / `filterTree` / `useTreeState` beside them,\nand a `HighlightText` whose mark takes `text-inherit` where ours forces `text-ink-primary`.\nTheir shape is theirs to pick; ours stays, because LinkAI (`AccessTree`, `workspaces`,\n`principals`) and Insightis (`DatasetBuilder`) call ours today. **Neither is handed over, and\nneither is refreshed from `upstream`** — a sync that overwrote them would break those pages.\nSame standing as §148 (the `FilterMenu` hierarchy) and §192 (`Badge`'s `tooltip` / `flat`).\n\nOpen, and the same in `upstream`, so under *Open against the kit*: §22, §24,\n§26, §29, §31, §32, §38.\n\n---\n\n# `Accordion`\n\n## 49. `AccordionItem` — an item that is its own surface\n\n`src/components/Accordion/AccordionItem.tsx`\n\n```ts\nvariant: 'divided' | 'standalone'   // default 'divided'\n```\n\n`divided` is what it always did: a rule under every item but the last, items\nstacked inside one surface — `border-b last:border-b-0` since §97 (it was\nwritten as `not-last:border-b`, a Tailwind v4 variant this build compiles to\nnothing). `standalone` drops the rule, for one `Card` per section.\n\nThe two are not a style choice. A shut section inside a shared surface reads as\na gap in that surface; a shut section that IS a card reads as a closed object,\nwhich is what it is. Without the variant the consumer cancels the divider with\n`border-b-0` on every item — a page overriding a component because the component\nhas one layout and the page needs two.\n\n**Both products.** Additive; every existing item keeps the divider.\n\n## 69. `AccordionTrigger` — `size` · **DRAFT**\n\nOne size, `text-sm`, which is right for an accordion inside a card and wrong for\nan accordion that IS the section. In the connection form each settings group is\nits own card with the trigger as its heading, so the heading of a section read\none step smaller than the `title16` headings of the sections around it — the\nreviewer's note was that the section names had to be *more prominent*.\n\n`size=\"md\"` puts the trigger on `text-base`, matching `title16`. `sm` stays the\ndefault, so nothing that exists changes.\n\nDraft: it was made for one form, LinkAI's connection form.\n\n---\n\n# `ActivityTray`\n\n## 79. `ActivityTray` — the kit's values on their tray\n\n`src/components/ActivityTray/`\n\nThe tray is the developers' (their AIINS-1948, in `upstream` since). On top of\nit:\n\n- **The chevron** takes `iconButtonVariants({ variant: 'tertiary', size: 'xs' })`.\n- **The list** carries `scrollbar-thin` (§98) under its 14rem cap, the kit's\n  `.upl-list`.\n- **A row's error** is `text-balance` — the kit's\n  `.upl-item-err{text-wrap:balance}`.\n- **Leaving** — a row or the plate on its way out is `pointer-events-none`\n  (`.animate-row-out`, `.animate-panel-out`).\n\n## 228. `ActivityTray` — `placement` · `strategy` · draft\n\n`src/components/ActivityTray/index.tsx`\n\nThe tray was positioning-neutral and both products docked it by hand in the bottom-right corner —\nInsightis `fixed` 20px in (`.ik-dlt-dock`), LinkAI `absolute` in its content area 24px in\n(`ConfigurationTray`). The dock is the component's own now, the corner the default.\n\n- **`placement`** — `'bottom-end'` (default) · `'bottom-start'` · `'top-end'` · `'top-start'` ·\n  `'inline'` (in the flow, where the page puts it — a drawer, a panel, a states page).\n- **`strategy`** — `'fixed'` (default, to the viewport) · `'absolute'` (to the nearest positioned\n  ancestor — a dock inside a content area or a frame). Ignored inline.\n- **20px** (`5`) from both edges; `z-40` — over the page, under the overlays (`Sheet`, `Modal` z-50).\n- **Width** 26rem capped at what the edges leave (`max-w-[calc(100%-2.5rem)]`); **below `sm`** it\n  spans the width, 16px in (`inset-x-4`, `w-auto`) — a 26rem plate does not fit a phone.\n- `data-placement` on the root.\n- **Breaking for a consumer that docked it itself:** pass `placement=\"inline\"` to keep your own\n  dock, or drop the dock and use the props (LinkAI's `ConfigurationTray`: `placement=\"bottom-end\"\n  strategy=\"absolute\"`, its wrapper gone).\n\n**minor** (`.changeset/activity-tray-placement.md`).\n\n---\n\n# `Alert`\n\n## 95. `Alert` — a description with no title is the message, and reads like one\n\n`title?: string` itself is in `upstream` (9cec0c2): without it the title line is\nnot rendered and the glyph sits on the description's first line. What is still\nours is what that description then reads as.\n\n- **`Alert`** — a description with no title reads in `text-ink-primary`;\n  under a title it stays `text-ink-secondary`.\n- **Stories** — new `DescriptionOnly`.\n\nRaised by the workspaces prototype: the Permissions and Effective Access panes\nexplain the rules of the tree in a paragraph (PRD Workspaces F-25, F-31). As a\ntitled Alert the first sentence had to be lifted out of the paragraph to serve\nas a title, which read as a heading that repeated the copy beneath it. There\nwas no way to say \"an info block, no headline\" short of passing an empty string,\nwhich still rendered an empty line box above the text.\n\nWithout a title the description is the message, and in secondary ink the whole\nblock read grey — a footnote under a heading that is not there.\n\n---\n\n# `Annotation`\n\n## 121. New — `AnnotationGroup` · `Annotation` · **DRAFT**\n\n`src/components/Annotation/index.tsx`\n\nLabels that point at specific controls inside a lit area. Every label sits on\none line (`top`) and fans out from its target without overlapping its\nneighbour; a curved Brand/Primary arrow runs from it to a dashed ring 3px\naround the target, concentric with it (the target's radius + 3). Rings side\nby side never touch — they split the gap and keep 6px apart.\n`<Annotation target icon>text</Annotation>` renders nothing on its own — the\ngroup reads its children and draws them, portalled above the spotlight;\n`leaving` fades it out. Hidden at 640px and below, where the guide card lists\nthe same texts instead (`Tour` does that).\n\n**Both products.** New components, no call sites in the package.\n\n---\n\n# `Autocomplete`\n\n# `Avatar`\n## 215. `Avatar` — the 24 step, and initials that follow the avatar\n\n`src/components/Avatar/index.tsx`\n\nTwo faults, one component. The ladder had no 24, which is the size a product's\nown account avatar is drawn at; and `avatarFallbackVariants` had no size axis at\nall, so the initials were one size at every step — 14px inside a 20px mark,\nwhere there is no room for them, and the same 14px inside a 44px one, sitting in\nthe middle of an empty disc. The developers' package has no size variant there\neither, so there was nothing to take.\n\n**The ladder is now spelled as `IconButton` spells its own:**\n\n| | 3xs | 2xs | xs | sm | md | lg | xl |\n|---|---|---|---|---|---|---|---|\n| box | 20 | **24 — new** | 28 | 32 | 36 | 40 | 44 |\n| initials | 10 | 10 | 12 | 12 | 14 | 16 | 16 |\n\n**`xxs` is gone and the 20 step is `3xs`.** Not a rename for its own sake: this\npackage already draws 20 and 24 as `3xs` and `2xs` on `IconButton`, and adding a\n24 beside an `xxs` would have put `xxs` and `2xs` — two spellings a reader takes\nfor one thing — on one ladder two steps apart. Nothing in the library used\n`size=\"xxs\"`, and neither did `linkai-kit` or `insightis-kit`.\n\n**Where the initials' numbers come from.** No source states them, so the basis is\nwritten down instead of the numbers alone: the letters hold about 40% of the\ndiameter, snapped to the type scale the package already has. 20 and 24 share\n10px because the scale stops at `--font-size-xxs`; 40 and 44 share 16px for the\nsame reason at the other end, `text-lg` being a heading step rather than a\nlabel's.\n\n`rounded` already came from the avatar through `AvatarContext`; `size` now comes\nthe same way, so a fallback still takes no size prop of its own and cannot\ndisagree with the mark it fills.\n\n**major** (`.changeset/avatar-ladder.md`) — the bump is for the one removed name.\nNothing found uses it, but the package is published, and a consumer outside\nthese two products would break on it rather than on anything it could see.\n\n---\n\n# `Badge`\n\n## 65. `Badge` — a fixed-height pill whose label could wrap\n\n`src/components/Badge/index.tsx`\n\n```diff\n  'inline-flex items-center border border-badge-border',\n+ 'whitespace-nowrap overflow-hidden',\n```\n\n```diff\n- <span className=\"inline-block align-text-top leading-none\">\n+ <span className=\"inline-block min-w-0 truncate align-text-top leading-none\">\n    {children}\n  </span>\n```\n\nwith `leftSlot` and `rightSlot` wrapped in `shrink-0` spans, as the dot and the\ndelete control already were.\n\nEvery size sets the height (`xs`/`sm` 20px, `md` 28px, `lg` 32px, `xl` 36px), so a\nlabel that wraps does not make the pill taller — the second line is drawn\noutside it, across the border and whatever sits below. Found on a dashboard\ntile: `1 not configured` in a 213px tile broke across two lines and the chip\nread as a rendering fault.\n\n`Badge.md` already carried the rule in prose — \"keep the label to one or two\nwords; a chip that wraps is a sentence wearing a chip's clothes\" — which holds\nonly while the author can see the narrow case. A three-digit count, a longer\nlocale or a column the page did not size is exactly where they cannot.\n\n**When a badge does not fit, the one allowed outcome is a truncated label.** Not\na second line, and not text running out over the neighbour: `nowrap` alone would\nhave swapped one broken frame for another. `overflow-hidden` is what makes the\npill able to give way at all — a flex item's automatic minimum size is its\ncontent width until the item hides its overflow, and then it is 0 — and\n`truncate` on the label span puts the ellipsis inside the border. The glyphs\nhold their size, so a squeezed chip reads `⚠ Not config…`, never half a glyph.\n\nThe ellipsis is a fallback, not a layout: it says the label wants shortening or\nthe column widening, and a badge whose text can be cut should carry `tooltip`.\n\n## 83. `Badge` — the pill cut the tail off a g\n\n`src/components/Badge/index.tsx`\n\nReported as text being cut in a badge, and it was — downward, not sideways.\n`PostgreSQL` lost the bottom of its **g** while every other letter looked\nwhole, which is why it read as a rendering fault rather than as a measurement.\n\nThe label carried `leading-none`: a line box exactly the size of the font, 14px\nfor a 14px label. A descender lives BELOW that box, and the pill hides its\noverflow (§65) — so the tail was clipped by the chip that was\nsupposed to contain it. Nothing was wrong with the width, which is where the\nfirst look goes.\n\n`leading-none` and the `align-text-top` beside it are gone. The label now takes\nthe line-height the type scale pairs with its size, which is also what the kit\nstates for `.badge` — `line-height: var(--ts-label-m-lh)`. Measured across the\nfour sizes, every line box is 4px taller than its font and sits clear of both\nedges:\n\n| Pill | Font | Line box | Clearance |\n|---|---|---|---|\n| 20px | 12 | 16 | 2 / 2 |\n| 28px | 12 | 16 | 6 / 6 |\n| 32px | 14 | 20 | 6 / 6 |\n| 36px | 14 | 20 | 8 / 8 |\n\nThe pill does not grow: its height comes from `size` and the row is\n`items-center`, so the taller line box centres inside the same chip.\n\n## 86. `Badge` — a step that was not a step\n\n`src/components/Badge/index.tsx`\n\nReported from a call site moving a pill from `sm` to `xs`: the result looked\nlike a mistake, because nothing anyone could see had changed.\n\nMeasured, it had not. Both steps were **20px tall with 12px text** and differed\nonly in their sides — and backwards at that: the step named smaller carried the\nLARGER inset.\n\n| | Height | Sides |\n|---|---|---|\n| `xs` | 20px | 8px |\n| `sm` | 20px | 6px |\n| `md` | 28px | 10px |\n\n`xs` is gone and `sm` keeps its own 6px. Nothing in the kit is contradicted by\neither half: the kit has **one** badge — 28px with 10px sides, which is this\nladder's `md` — so `xs`, `sm`, `lg` and `xl` are all the package's own, and\nthe one that was indistinguishable from its neighbour is the one that went.\n\nCall sites: `BADGE_SIZE_MAP` in `Autocomplete/BadgeList.tsx` now maps the\nfield's two smallest steps onto the same badge step, since there is no second\n20px rung to tell them apart with; the catalogue's `Sizes` story and its\n`size` control lost the rung; the LinkAI prototype moved 12 pills.\n## 192. `Badge` — a status that can explain itself, and the opt-out from the hairline\n\n`src/components/Badge/index.tsx`\n\nThe hairline itself is in `upstream` since AIINS-2282, identical to ours (§33, retired). Two parts\nof that entry did not go with it.\n\n```ts\ntooltip?: ReactNode\ntooltipSide?: 'top' | 'right' | 'bottom' | 'left'   // default 'top'\nflat?: boolean                                      // default false\n```\n\n- **`tooltip`.** A badge is a status, never a control: it carries no action, and a tooltip is the\n  only behaviour it is allowed to have. Without the prop every page that wanted one wrapped the\n  badge in a `<button>` — which gives it `role=\"button\"`, a press state and a promise of an action\n  it does not keep. Insightis's `DsLastCheck` is that wrapper. Here the trigger stays the badge,\n  made reachable with `tabIndex` and nothing else.\n- **`flat`** puts `border-transparent` back for a chip on a surface it already contrasts with —\n  the opt-out the kit's own `.badge-flat` has.\n\n**Both products.** Additive; every call site keeps the look it has.\n\n**minor.**\n\n\n---\n\n# `Banner`\n\n## 237. `Banner` — the close button reserves a CORNER, not the whole right edge\n\n**⬆ HAND OVER FIRST** — the owner marked this one for the developers' package (`devart/components/devart.ui.react`) ahead of the rest (2026-12-15).\n\n`src/components/Banner/index.tsx`\n\nA dismissible banner padded its right side 56px (`pr-14 max-sm:pr-14\n`max-md:pr-14`) so the action would clear the close button. The close button is\n`absolute top-3 right-3` — it occupies a 32px square in the top-right corner —\nand only a row that reaches that corner has to clear it.\n\nStacked (below `md`) nothing does. The icon, the title, the description and the\naction are a column, the action is `w-full`, and the close button sits above all\nof them. So the reserve was dead space: measured on `Banner/Dismissible`, the\nbanner is 992 wide with `padding-left: 24px` and `padding-right: 56px`, the body\nends 208 from the right edge and the action 57 — against a left edge of 24. In\nLinkAI, where the same banner is the connection page's one notice, the text\nwrapped early and the full-width button stopped short of its own card (owner,\n2026-12-15: «щоб текст і кнопка повністю доходили до правого краю так само, як\nвони доходять до лівого краю»).\n\nIt is `md:pr-14` now: beside the action, where the button really is under the\nclose button, the reserve stays; stacked, the banner keeps its own `px-5` /\n`p-4` on both sides.\n\nLinkAI has no bridge for this in `_shared/pages.css`: the page gets the rule\nwhen the bundle is rebuilt, and there is nothing there to retire with it.\n\n## 85. `Banner` — the dismiss answers with colour, not a fill\n\n`src/components/Banner/index.tsx`\n\n`upstream`'s dismiss is `IconButton variant=\"tertiary\" size=\"xs\"`, a box with a\nhover fill, as the kit's `.banner-close` fills on hover (`--state-hover`). On the\ngradient variants that fill is a pale box sitting on the artwork, and the ✕\nstops reading as part of the banner.\n\nHere it answers with colour only — `--ink-icon` to `--ink-icon-hover` on the\nsolid variant, `--banner-grad-sub` to `--banner-grad-text` on the gradients — in\na 32px box, which is the hit area. Measured: background `rgba(0, 0, 0, 0)` on\nboth, ink `rgb(90, 106, 128)` solid and white at 80% on the gradient.\n\nThe same rule as `InputGroupAction` (§45): an icon docked on a surface that\nalready owns hover does not get a surface of its own.\n\n## 90. `Banner` — `sm` kept a line gap chosen for a larger title\n\n- **`Banner`** — `size=\"sm\"`: title→description gap `gap-1.5` → **`gap-0.5`**.\n- **`Banner`** — the body gains `data-slot=\"banner-body\"`, so the size can reach it.\n\n`sm` already steps the title down to 14/20, but the gap under it stayed at the\ndefault's 6px — a value chosen for a 16px title. Beside an `Alert size=\"md\"`,\nwhich states the same kind of thing at the same type with 2px between its\nlines, the two read as different components rather than as two sizes of one\nsystem.\n\nThe default size is untouched: its 16px title and taller block still want the\nair.\n\n---\n\n# `Button` and `IconButton`\n\n## 208. `Button` — the label sat up to 1.7px above the middle\n\n`src/components/Button/ButtonLabel.tsx`, `group-text-runs.ts`, `index.tsx`\n\nReported on LinkAI, the outline destructive \"Delete User\": the gap above the capitals is smaller\nthan the gap under the baseline. Geometrically the label was already centred — DM Sans' ascent\n(0.992 em), descent (0.310 em) and cap height (0.700 em) leave the capitals 0.13px high at 14px.\nWhat the eye sees is the baseline snapped to whole device pixels, and the snap went up. Measured\non rendered pixels (headless Chromium, `HELT`, ink edges, 4 DPRs × 5 sizes × 4 page offsets):\n\n| bottom gap − top gap | before | `text-box` | 1px nudge |\n|---|---|---|---|\n| DPR 1.25 (Windows 125%), sm / md | +0.88 avg, +1.68 worst | +0.08 | −1.12 |\n| all cases, mean / mean abs / max abs | 0.49 / 0.56 / 1.68 | 0.09 / 0.43 / 1.30 | −1.51 / 1.51 / 3.20 |\n\n- **The label box is trimmed to the capitals**: `text-box: trim-both cap alphabetic`, so the\n  flex row centres the letters, not the font's ascent and descent. The button's height does not\n  change; an icon's centre lands on the capitals' centre (0.00px at every size).\n- **A text label is now wrapped in `<span data-slot=\"button-label\">`.** The trim does nothing on\n  a flex container or on its anonymous text item. Adjacent strings and numbers stay ONE label\n  (`{n} items`); element children, `leftSlot`, `rightSlot` and `asChild` are left as they were.\n- **`fullWidth` truncates with `overflow-x-clip` instead of `truncate`.** The trimmed box is\n  cap-high, and `overflow: hidden` cut descenders and accents; the ellipsis stays.\n- **The 1px nudge was rejected** on the numbers above: it over-corrects at every DPR.\n- Firefox has no `text-box` and keeps today's position.\n\n**patch.**\n\n## 240. `Button` — the ladder reaches 24px, and a button can be a square\n\n`src/components/Button/index.tsx`, `Button.stories.tsx`, `Button.md`\n\n- **New `size` value `2xs`** — `h-6` (24px) with `text-xs`, a 14px glyph\n  (`[&_svg]:size-3.5`), `px-2`, the `rounded` radius (4px, as `xs`) and the `xs`\n  spinner. The two ladders now read the same from 24 to 44: `2xs` `xs` `sm` `md`\n  `lg` `xl` = 24 / 28 / 32 / 36 / 40 / 44px on both `Button` and `IconButton`.\n  `IconButton` keeps one rung below, `3xs` (20px, §101), which no labelled\n  button has a use for.\n- **New boolean axis `square`** — `aspect-square !w-auto px-0`: the box is as\n  wide as it is tall and the label no longer sets the width, so a row of them\n  does not reflow as the labels change (\"1\" and \"15\" are the same button). The\n  width is marked important because `fullWidth: false` always emits `w-fit`,\n  and Tailwind emits `w-fit` after `w-auto` in the stylesheet — a consumer\n  reading `buttonVariants` without `cn()` would otherwise get the label's width\n  back. Default `false`, so nothing that exists moves.\n\n**Why now.** `Button` stopped at `xs` = 28px while `IconButton` went down to\n`2xs` = 24px, so there was no 24px labelled button in the library. `Pagination`\nneeded one for the footer rung and wrote its own box map instead (§93), which\nis where §239's defect came from. The owner, on the pager (2026-12-15):\n«Створювати нові компоненти треба було поправити ті кнопки, які є.»\n\nMeasured in Storybook, `Components/Button` → `Sizes`: 24 / 28 / 32 / 36 / 40 /\n44px tall, radius 4 / 4 / 6 / 6 / 6 / 6 — the radius rule of §182 holds at the\nnew rung without a line of its own.\n\n**minor** (`.changeset/button-2xs-square.md`).\n\n\n# `Card`\n\n## 4. `Card` / `outline` — the hover border tint is gone\n\n`src/components/Card/index.tsx`\n\n```diff\n- border border-stroke hover:border-card-border-hover\n+ border border-stroke\n```\n\nOne line against the released library. An `outline` card is a surface, not a\ncontrol: it tinted its border toward brand on hover while doing nothing when\nclicked, so the tint promised an interaction the card did not have. Cards that\nare controls say so — `Card variant=\"ghost\"` is the browse-more tile, and a\nclickable row uses the table's own interactive states.\n\n> Filed originally as \"a surface that wrongly answered hover **and press**\".\n> The press half never existed in any published version — it was added and\n> removed inside this branch — so only the hover line is a change anybody\n> outside it can see.\n\n## 59. `liftOnHover` — one elevation recipe, 1px\n\n`src/lib/utils.ts`, `src/components/Card/index.tsx`,\n`src/components/IconCard/index.tsx`\n\n`upstream` writes the lift into `Card` `elevated` —\n`transition-all duration-slow hover:-translate-y-0.5` — and `IconCard` inherits\nit, 2px. Here it is one recipe both import:\n\n```ts\nexport const liftOnHover = (distance: 1 | 2 = 1) => cn(\n  'transition-[box-shadow,border-color,transform] duration-base',\n  distance === 1 ? 'hover:-translate-y-px' : 'hover:-translate-y-0.5',\n  'hover:border-card-lift-border hover:shadow-lift-hover'\n);\n```\n\nThe distance is a parameter because it is the one part that legitimately\ndiffers — the kit lifts a catalog tile 1px and a larger card 2px, since the\nsame travel reads bigger on a smaller box. Everything else is fixed, and the\ntransition is a scoped list: a card that animates every property also animates\nits own content reflowing.\n\n**Not a component.** `Card` is a `<div>` surface, the tile a `role=\"button\"`\nwith a hover scrim and a revealed action, so the shared part is a recipe both\nimport, not a base component both extend.\n\n## 60. `Card` — `elevated` and `ghost` carry the card's box\n\n`src/components/Card/index.tsx`\n\n`secondary` and `outline` draw `flex flex-col gap-3 p-4`. In `upstream`\n`elevated` and `ghost` draw neither layout nor padding, so the card that lifts\non hover is the one every page pads itself, and an `outline` card beside an\n`elevated` one sits on a different inset. Here all four carry the same box, and\n`ghost`'s `items-center justify-center` has a `flex` to act on.\n\n## 78. A list item that could only ever be one line\n\n`Card variant=\"row\"` is the product’s clickable list item, and it carried `h-11`.\n44px is right for the row it was drawn from — one line of `text-sm` — but a fixed\nheight states it as a ceiling as well as a floor, so the first consumer with a\nname over a description had two bad choices: clip, or argue the component out of\nits own height at the call site. The connection form did the second, with\n`h-auto min-h-11 items-start py-3` — three layout classes to undo one.\n\nThe size is **padding** now: `px-4 py-3`, and no height at all. One line of\n`text-sm` is 20px, plus 12 above and below, is the same 44 — so nothing that used\nthe row before changes height — and two lines grow to 64 instead of being cut off.\nA list item does not know how many lines its consumer has; it knows how much air\nbelongs around them.\n\nThe horizontal inset is its own decision and it is 16, not the 12 the fixed-height\nversion carried: 12 read as tight the moment the row held two lines, and 16 is\nwhere text starts from the edge in every other card in the system.\n\nNothing else in the variant changes: the pointer, the hover fill, the focus ring,\nthe press scale and the `:has()` guard that keeps the press off the card while a\nbutton inside it is pressed or its menu is open are what make this a component\nrather than a bordered div, and they are why the call site should not have been\nreaching for its own box in the first place.\n\n## 123. `CardFooter` — `sticky` and `divided` · **DRAFT**\n\n`src/components/Card/CardFooter.tsx`\n\n```ts\nsticky?: boolean    // default false; true → sticky bottom-0 z-10 rounded-b-[inherit] bg-surface-card\ndivided?: boolean   // default false; true → a rule across the top (border-stroke border-t)\n```\n\n- **`divided`** (2026-10-26) — the footer as a band of its own under the\n  content, not a row of it: the commit apart from what it commits. In a card\n  whose sections run edge to edge (`p-0`) the footer takes the card's padding\n  itself (`px-6 py-4`).\n- **The bottom corners** (2026-10-26) — pinned over a rounded card, the\n  footer's square corners let the content scrolling under it show through at\n  the card's edge. It inherits the card's bottom radius now.\n- The LinkAI prototype drew this band itself (`ActionBand`: a\n  separator, the card's surface, `rounded-b-lg`, sticky) under the Data model,\n  Permissions and the setup page; it is this footer now.\n\nA card taller than the window keeps its actions in reach. Without it the footer\nscrolls with the card, so the actions of a long card sit below the fold until\nthe reader reaches its end. With `sticky` the footer sticks to the bottom of\nthe scroller while the card scrolls under it, and settles in place at the\ncard's end. It carries the card's own surface, so the content passing under it\ndoes not show through, and `z-10`, so that content stays under it.\n\n`cardFooterVariants` is exported from `@devart/ui-react/Card` now — it was\ndeclared and never reachable — so a consumer can tell whether its build has\nthe variant (`cardFooterVariants({ sticky: true })` yields `sticky`).\n\n**Both products.** Additive; every existing footer keeps scrolling with its\ncard.\n\n## 162. `CardHeader` — `actions`, `actionsAlign` · **DRAFT**\n\n`src/components/Card/CardHeader.tsx`\n\n```ts\nactions?: ReactNode                // the head's trailing action\nactionsAlign?: 'title' | 'center'  // default 'title'\n```\n\n- **What** — a trailing slot for what the card's head offers: a \"Permissions\n  →\" link, Export, Delete Workspace (2026-10-27). The prototype hand-built the\n  head as `title16` + a `body14` sentence + a trailing link or button at eight\n  places, because the header had nowhere to put it.\n- **`actionsAlign=\"title\"`** (default) — the slot is one title line tall\n  (`h-6`, `CardTitle`'s 24px line) and centres what it holds on that line\n  (`items-center`), so a link, a 24px icon button and a 32px button all sit on\n  the title's middle however many lines the description runs: a link or a count\n  that belongs to the title, over content that goes on below.\n- **`actionsAlign=\"center\"`** — the slot is centred on the title and the\n  description together (`self-center`): the card's one act, a card that is only\n  its head and a button — Delete connection, Delete workspace. On the title's\n  line it stood at the card's top edge, over a two-line head (2026-11-03). The\n  same as `title` when there is no description.\n  - **It goes under the text when narrow** — the row wraps (`flex-wrap`), the\n    text column keeps at least 20rem (`basis-80`), and once there is less the\n    button moves under the text, at the start, 16px below it (`gap-y-4`). On a\n    phone the sentence had been squeezed into a column a few words wide beside\n    the button (2026-11-04). The Insightis kit's own card already did this\n    (2026-10-22, \"кнопка мала опускатись під\"); both products now take it\n    from here.\n- **Text size** — the slot is `text-sm`: a `LinkButton` takes the size of the\n  text around it, so a head link is 14px under the 16px title, as in the\n  product's prototype (a 12px link under a 13.5px title). Buttons carry their\n  own size and do not move.\n- **Layout** — with `actions` the vertical head becomes a row: the title and\n  description in a `min-w-0 flex-1` column that keeps the head's 4px rhythm,\n  the slot after it, 12px apart; `ms-auto`, `shrink-0`, `gap-2` between\n  several. The horizontal head adds the slot after its column.\n- `false` / `null` (a conditional action) render no slot.\n- Known difference, not restyled: `CardTitle` is `title16` plus\n  `tracking-tight` (other products use it as it is), the prototype's heads set\n  `title16` with no tracking. (Title to description is 4px since §171.)\n- **From** — LinkAI, the workspace cards. The one-act card was built in both\n  products' kits — LinkAI's `DangerZoneCard`, Insightis's Overview row.\n- **Used in** (2026-11-04) — LinkAI: Members with access, Connections\n  (Workspaces → Overview), the connection form's workspaces count (`title`);\n  `DangerZoneCard` — Delete connection, Delete workspace (`center`). Insightis:\n  a workspace's Overview — Delete workspace, Leave workspace (`center`).\n\n**minor** (`.changeset/card.md`).\n## 171. Off the device-pixel grid at 125% — `Tabs`, `CardHeader`\n\n`src/components/Tabs/TabsList.tsx` · `TabsTrigger.tsx` · `src/components/Card/CardHeader.tsx`\n\nAt 125% display scaling one CSS pixel is 1.25 device pixels; only multiples of 4px land on whole device\npixels (4px = 5). Two parts put everything under them on a fraction — on a workspace's Overview the\nseparator under the card head stood at 393.25 device pixels (2026-11-03):\n\n- `Tabs`\n  - the list's bottom line was its own `border-b`, which the browser renders 0.8px there, while the\n    triggers stepped down onto it by a full 1px (`-mb-px`): the strip came out 39.8px, not 40 — a\n    quarter device pixel off for the whole page below it;\n  - the line is now a border on the list's `::before` — no height, out of the layout, painted before the\n    triggers so the active underline lies over it; the triggers lose `-mb-px`, the underline sits on\n    their own bottom edge (`after:bottom-0`). The strip is 40px; the look is unchanged.\n- `CardHeader`\n  - title to description was 6px (`space-y-1.5`) — off the 4px step, 7.5 device pixels: half a pixel\n    for everything under the head;\n  - now 4px (`space-y-1`), in the plain head and in the text column beside `actions`. Products' card\n    heads tighten by 2px.\n\n**patch** (`.changeset/device-pixel-grid.md`).\n\n\n---\n\n\n# `ChoiceCard`\n\n## 202. `ChoiceCard` — the card handed its click to its own description\n\n`src/components/ChoiceCard/ChoiceCardLabel.tsx`\n\nA checkbox card is a `<label>`, and a label hands a click on itself to its **first labelable\ndescendant**. The body was first and the checkbox after it, so on a card whose description ends\nin a `ClampedText` — whose \"See more\" is a `<button>` — the press went to See more. The card\nfolded its own description and chose nothing.\n\nMeasured in LinkAI, the Add workspaces dialog, on the one row whose description runs past three\nlines. One press on the card's TITLE raised two clicks, both `isTrusted`, both `detail: 1`, both\nat the same point: the first at `choice-card-title`, the second at `link-button`. The second is\nthe label's, and it is why nothing could tell the two apart by the event alone — only by the\npoint, which lies outside the box of the control it was handed to.\n\n- **The `Checkbox` is first in the DOM and last on screen.** `order-1` is already on the\n  indicator (`choiceCardIndicatorVariants`), so the trailing edge is unchanged and no card moves\n  by a pixel. What changes is which control the label activates.\n- **Nothing else in the component changes.** The radio shape is a `<button>` (`ChoiceCardButton`)\n  and never had this; a card with no control in its description already reached its checkbox.\n- **A test holds it**: the label's first `button, input, select, textarea` is the one with\n  `role=\"checkbox\"`. That is the invariant, and it is cheaper to assert than the forwarding.\n\n**How it was found, and what it cost.** It had been reported more than once as \"the card does not\ntick\" and patched at the call sites — one of them with an `onClickCapture` that stopped any click\non a control. React dispatches capture BEFORE the target, so that killed the press as well: there\nthe card did nothing and See more did nothing. Two products, five call sites, two different wrong\nguards, and the fault was one line of DOM order (owner, 2026-11-30: \"кожен раз говоримо про те,\nщо клік на картку має її вибирати… в кількох місцях ти постійно це ламаєш\").\n\n**patch.**\n\n\n---\n\n## 241. `ChoiceCard` — a leading element that is a MARK brings its own ground\n\n**⬆ HAND OVER FIRST** — it travels with §236; both are the picker row, and a\npackage that takes one without the other draws that row half-fixed (2026-12-15).\n\n`src/components/ChoiceCard/ChoiceCardIcon.tsx` · `src/components/ChoiceCard/ChoiceCard.tsx` ·\n`src/components/ChoiceCard/types.ts`\n\n`iconVariant`: `'well' | 'bare'`, **`well` by default** — the shape the card has\nalways had: a flat glyph on a 36px `bg-brand-primary/5` disc, top-aligned so it\nstays level with the title of a two-line card.\n\n`bare` is for a leading element that is a mark of its own — an avatar, a\nconnector logo, a monogram. Two things follow, and both were being written by\nhand in the products:\n\n- **no disc.** The mark arrives with its own ground, so the card's disc is a\n  second ground around the first, and `size-9` fights a size the mark has\n  already chosen. `bare` drops the ground, the fixed size and `[&_svg]:size-4`.\n- **centred.** Top alignment is right for a checkbox and wrong for an avatar:\n  measured in LinkAI's directory picker, a 28px mark on a 60px row stood 11\n  from the top and 21 from the bottom. `self-center` makes it 16 and 16, and it\n  holds at whatever size the mark is given.\n\nThe row also carries `data-icon-variant`, so a product can see which shape it\nasked for — and so a kit's bridge over `[data-slot=\"choice-card-icon\"]` has a\nstring to retire itself against.\n\nFound in LinkAI's directory picker. `_shared/pages.css` carries no bridge for\nit, so there is nothing there to retire against `data-icon-variant`; the row\nsimply drew the disc under a mark that brings its own ground. Insightis builds\nthe same row in `WsDialogs`, which is what leaving this to the products costs:\none picker row, two looks.\n\n**minor.**\n\n## 236. `ChoiceCard` — which edge the mark stands on, as a prop\n\n**⬆ HAND OVER FIRST** — the owner marked this one for the developers' package (`devart/components/devart.ui.react`) ahead of the rest (2026-12-15).\n\n`src/components/ChoiceCard/ChoiceCard.tsx` · `src/components/ChoiceCard/types.ts` ·\n`src/components/ChoiceCard/ChoiceCardLabel.tsx`\n\n`indicatorSide`: `'leading' | 'trailing'`, **`trailing` by default** — the side the card\nhas had since it was written. `order-1` moves off the base class and becomes the\n`trailing` variant of `choiceCardIndicatorVariants`; nothing changes for a call site that\nsays nothing.\n\n**Why a prop and not a new default.** LinkAI's picker windows ask one question two ways:\n`PickWindow` builds its own row, ticking on the leading edge because that is what a table\ndoes, while `PickList` + `PickRow` are `ChoiceCard`, ticking on the trailing one (owner,\n2026-12-14: «чого чекбокси в тебе на одних попапах з лівого боку, з іншого з правого?»).\nThat is LinkAI's inconsistency to settle, and settling it by moving the library's default\nwould move a product that never asked. Insightis' chat is the case: `AskUserPanel` answers\na question with these rows — `indicator: 'checkbox'` for a multi answer — and the\ncomponent's own story states the shape in words, \"a DevartUI Checkbox on its right\". A new\ndefault would rewrite that chat the next time Insightis rebuilds its bundle, silently, in a\nround nobody there is reviewing (owner, 2026-12-14: «навіть коли бандл перезбереться, воно\nне має зламатись»).\n\n**What the market says, for whoever sets the prop.** The split is by SHAPE, not by whether\nthe row carries a description, and no system found holds two sides inside one list:\n\n- a **card or tile** ticks on the trailing edge — Carbon's multi-select Tile (measured in\n  their storybook: the mark at x=949 on a tile spanning 42→982), Cloudscape's Cards (the box\n  in the card's top-right corner, measured on their Cards demo);\n- a **row in a list** ticks on the leading one — Carbon's Checkbox page states \"Checkbox\n  labels are positioned to the right of their inputs\"; Primer's SelectPanel puts\n  `ActionList.Selection` first at x=32 in the 32px row AND in the 52px row that carries a\n  second line, in its anchored and its modal variant alike;\n- GOV.UK keeps the box leading even when a grey hint paragraph sits under the label, which\n  is why \"has a description\" is not the line to cut on.\n\nThe accessibility reading favours leading for a row: a magnifier user finds a control where\nthe reading starts, and WCAG's G162 checks that the label comes immediately after the box.\n\n**What it moves, measured: nothing.** LinkAI has 7 call sites (`PickRow` and one direct\n`ChoiceCard`), Insightis has 4 checkbox cards (`WsDialogs` ×3, `AskUserPanel`), 2 radio\n(`OnbSetup`) and 3 `ChoiceGroup multiple` — and none of them passes the prop, so all of\nthem keep the side they have. A product that wants the other edge passes one word, per\nwindow, and keeps one side inside that window.\n\nThe DOM order is §202's and does not move: the mark is first, so the `<label>` activates\nthe checkbox rather than a `See more` button inside the description. From §236 the DOM\norder and the painted order differ on purpose, and the comment in `ChoiceCardLabel` says so.\n\n**The developers' package has neither §202 nor this.** `devart/components/devart.ui.react`\nat HEAD renders `{children}` then `<Checkbox>` in `ChoiceCardLabel`, with `order-1` on the\nindicator — so a press on a long description's `See more` still lands wrong there, and the\nside is fixed with no way to ask for the other one.\n\n## 48. New — `CodeBlock` · **DRAFT**\n\n`src/components/CodeBlock/index.tsx` · `globals.css` · `src/lib/constants.ts`\n\nA snippet the user is meant to paste somewhere else and the button that copies\nit, as one object: a copy control beside a block is not obviously attached to\nanything.\n\n- **`code`** — what is shown and what is copied, so they cannot drift.\n  `children` renders highlighted markup in its place and must render the same\n  lines. `copyValue` (§207) separates the two for a masked secret, and for\n  nothing else.\n- **Copy** — `copyable` (on by default), `copyLabel` / `copiedLabel`. The\n  confirmation is the control itself — the glyph becomes a tick for two\n  seconds — not a toast. `navigator.clipboard` needs a secure context, which a\n  `file://` page is not: the component falls back to `execCommand`, so the\n  button keeps its promise there.\n- **`header`** — a bar above the code (`data-slot=\"code-block-header\"`) on\n  Surface/Card with a hairline under it: a file name, a language glyph, a\n  status `Badge`; a bare `<svg>` in it is 14px. Copy moves into it, at its end,\n  on the spot it held in the corner — the bar is 40px at `md`, so the button\n  stays 8px from the top and the end.\n- **`lineNumbers`** — a gutter in Ink/Inactive that a selection and a screen\n  reader both skip (`select-none`, `aria-hidden`). It counts the lines of\n  `code`: a trailing newline is not a line, CRLF is one break. Not meant with\n  `wrap`.\n- **`maxHeight`** — the code scrolls inside it; the header stays put.\n- **`wrap`** — output read as prose (a log, a traceback) wraps instead of\n  scrolling sideways.\n- **`variant=\"error\"`** — the code tinted Feedback/Red-text at 8% over the\n  block's Surface/Page (`[&>[data-slot=code-block-body]]:bg-fb-red-text/8`),\n  the kit's mix, no new token. The border and the header stay neutral: the\n  header names the failure, the code under it is what failed.\n- **Syntax colours** — no parser, the palette a caller's highlighter paints\n  with: `codeSyntaxVariants({ variant: 'keyword' | 'string' | 'number' | 'comment' })`\n  is a span's class; `code` stays the plain text Copy copies.\n\n  | Token | Light | Dark |\n  |---|---|---|\n  | `--code-keyword` | Violet-600 #7C3AED | Violet-400 #A78BFA |\n  | `--code-string` | Green-700 #047857 | Green-500 #10B981 |\n  | `--code-number` | Blue-600 #2563EB | Blue-400 #60A5FA |\n  | `--code-comment` | Text/Secondary | Text/Secondary |\n\n  All four AA on Surface/Page (light 4.9–5.5:1, dark 7.1–7.6:1). New\n  primitives `--violet-400`, `--violet-600`, `--green-700`: Chart Violet is\n  4.6:1 on dark, Green-600 3.6:1 on light. Comments are Text/Secondary, not the\n  kit's Ink/Inactive, which is 3.3:1 and fails AA. `--code-comment` is one of\n  the scoped-theme mirrors.\n- **The scrollbar** — the kit's hairline, `scrollbar-thin` on the `<pre>`:\n  10px track, 4px thumb, `--stroke-border` at rest and `--ink-inactive` on\n  hover, as every menu in the package. The platform's 16px trough with arrows\n  made it the one scroller that looked like the operating system — and the\n  utility was copied from the kit's `.cp-code-pre` in the first place.\n- **Padding** is on the `<pre>` and the root clips, so the header and both\n  scrollbars reach the edges; the horizontal scrollbar sits on the box's\n  bottom edge.\n- **From** — LinkAI, the MCP setup panel's snippets. The header, line numbers,\n  height, wrapping, error tint and syntax colours came from Insightis's chat\n  answers that ran code: its kit carried its own copy (owner's call,\n  2026-10-19 — what a kit duplicates comes from the library).\n- **Used in** (2026-11-03) — LinkAI: the connection form's help panel, a\n  workspace's MCP panel. Insightis: `ChatToolCalls` (`header`, `lineNumbers`,\n  `wrap`, `codeSyntaxVariants`). `variant=\"error\"`: neither yet.\n\n**minor** (`.changeset/code-block-header.md`).\n## 200. `CodeBlock` — Copy stood on the code it was copying\n\n`src/components/CodeBlock/index.tsx`\n\nFound in the LinkAI prototype, in the expanded row of a query log: a one-line SQL statement in a\nblock 554px wide, no header. Measured there:\n\n- `pre[data-slot=\"code-block-body\"]` — width 554, `overflow: auto`, `padding: 16px`,\n  `scrollWidth` 1531. The line scrolls.\n- The Copy button is `position: absolute`, its box 705→729 while the `pre`'s right edge is 737. It\n  stands 32px **inside** the scrollport.\n- The only thing that tried to clear it was `[&>code]:pe-8` on the code element. That padding is at\n  the end of the code — after 1531px — so it clears the button at exactly one scroll position, the\n  last one. Everywhere else the 24px strip under the button hid whatever was there, and the reader\n  could not get it out from under: scrolling moves the text, not the control.\n\nSo it was never a padding bug, and no padding could fix it: padding belongs to the content, and the\ncontent is what moves. A control over the viewport of a scroller has to leave the viewport.\n\n**The body holds a lane open at its end.** `border-inline-end: 2.5rem` on the `<pre>`, transparent,\nwith `padding-inline-end: 0`. A border is outside the scrollport at every scroll position, so no\ncharacter can be brought under the button; and a background paints to the border edge, so the\n`error` tint still reaches the block's own edge and the lane is not a pale strip. 40px is the\nbutton's 24px, the 8px it sits from the end, and 8px of air before it.\n\nMeasured after, same component at 554px, one statement of `scrollWidth` 1255 in a 512px port:\nthe scrollport's end is at 529.2 and the button's start at 537.2 — **8.0px clear at scrollLeft 0,\n372 and 741.6 (the end)**, and at the end the last glyph's right edge is 529.8, 7.4px before the\nbutton. One number answers for every scroll position, which is the point of the shape.\n\nEvery way the component is used, measured in Storybook, light and dark:\n\n| Case | Lane | Clearance |\n|---|---|---|\n| `code`, no header, one long line (`sm` and `md`) | 40px | 8.0px at the start, the middle and the end |\n| `children` + `lineNumbers`, no header (the `<pre>` is `flex`) | 40px | 8.0px at all three |\n| `wrap`, no header | 40px | 7.1px — the widest wrapped line ends at 488.1, the button at 495.2 |\n| `maxHeight`, no header | 40px | the vertical scrollbar is 9px wide ending at 487.2, 8px before the button; it used to run under it |\n| `variant=\"error\"`, no header | 40px | the tinted box still reaches 527.2 of the block's 528 — `elementFromPoint` in the lane returns `code-block-body` |\n| `header` | none | Copy is the bar's last item; nothing is beneath it |\n| `copyable={false}` | none | `border-inline-end: 0`, padding as before — nothing reserved for a control that is not there |\n\n**Copy in a bar of its own was the other shape, and it was rejected on height.** It is the cleaner\nstructure — the control would not be positioned over anything at all — but the bar is `min-h-9` at\n`sm`, and the inline rung is a one-line command inside a card or a step: the `Inline` block is\n40.6px tall, so a bar would take it to 76.6px, +89%, to carry one 24px button. The library would be\nfixing a scrolling block by making every non-scrolling one twice as tall. A fade over the trailing\nedge was not considered a candidate: it makes the hidden text prettier, not readable.\n\n**Both products.** Any `CodeBlock` without a header loses 40px of code width and gains a Copy that\ncan be read past. No API changed, nothing moved: the button is where it was, 8px from the top and\nthe end.\n\n**patch**, in `CodeBlock`'s own entry (`.changeset/code-block-header.md`).\n## 207. New — `CopyButton`, and `CodeBlock` `copyValue` · **DRAFT**\n\n`src/components/CopyButton/index.tsx`, `write-to-clipboard.ts`,\n`src/components/CodeBlock/index.tsx`\n\nTwo candidates from the LinkAI kit, both about copying. The library already had the behaviour and\nalready had the control — both locked inside `CodeBlock`, where a value that is not a block of code\ncannot reach them. So the products wrote it again, three times: LinkAI's `ActivationCode`, LinkAI's\nAPI-key block, and Insightis's `IK.ChatCopyButton` (`insightis-kit/ChatThread/ChatThread.js:101`),\nbefore LinkAI folded its two into `linkai-kit/CopyButton`. Three copies of one `useState`, one\n`setTimeout` and one glyph swap.\n\nAnd a worse symptom than duplication: in LinkAI a workspace's API key shipped as\n`CodeBlock copyable={false}` — the key could not be copied **at all**. The reason was not the key,\nit was the component: `CodeBlock` copies the string it draws, and a masked secret has to show\n`dvk_••••••••86` while the clipboard gets the real one (`linkai-kit/CopyPlate/CopyPlate.jsx:27`,\n`_shared/principals.jsx:1082` and `:1102`).\n\n- **`CopyButton`** — `IconButton` with the answer attached: the glyph becomes a tick, the tooltip\n  becomes `Copied`, both go back after two seconds. `value`, `copyLabel` (`'Copy'`),\n  `copiedLabel` (`'Copied'`), `aria-label`, plus `IconButton`'s own props; `size` defaults to\n  `2xs` and `variant` to `tertiary`, the row-action rung `CodeBlock` was already using.\n- **The answer is in the control, never a toast.** A notice over the page, for an act the reader\n  performed on purpose and whose result they already know, is an interruption. This is not a new\n  decision — it is `CodeBlock`'s, made explicit and given a name so the third hand-written copy has\n  somewhere to go.\n- **The accessible name reports too.** While the tick is up the button is called `Copied`. The\n  kit's copy swapped only the tooltip, so a screen reader was read a button still offering to copy;\n  `CodeBlock` had it right from the start and the behaviour is taken back from there.\n- **`value` may be a function**, read at the press. Insightis's copy reads the rendered text of a\n  chat bubble, which is not known at render; a string prop would have to be recomputed on every\n  render to stay right. This is the one place the API serves the other kit rather than LinkAI's.\n- **A copy that did not happen reports nothing.** `write-to-clipboard.ts` returns whether the text\n  got there — `navigator.clipboard` where there is a secure context, the deprecated command where\n  there is not (a page opened from the filesystem), `false` on anything that throws or is refused.\n  The kit's version swallowed the failure and showed the tick anyway, which is a control claiming\n  a success it did not have.\n- **`aria-label`, not `ariaLabel`** — `IconButton`'s own name, since this extends its props. The\n  kit migration is a rename at every call site.\n- **`CodeBlock` renders `CopyButton`** instead of its own copy of the same state. Nothing moved: the\n  control is the same size, the same variant and in the same two places (the header's end, or the\n  corner over the lane of §200).\n- **`CodeBlock` `copyValue`** — what Copy puts on the clipboard when that is not what the block\n  shows. `code` still owns everything on screen: it is what is drawn, what the reader selects and\n  what the gutter counts. Documented for the masked secret and nothing else — copying a string the\n  reader cannot see is a surprise anywhere the mask is not the whole point.\n\n**What it retires.** `linkai-kit/CopyButton` and the two hand-written copies behind it;\n`IK.ChatCopyButton` in the Insightis kit, whose `getText` is this `value` as a function. Both kit\ncomponents are marked `ds-candidate` for exactly this. `linkai-kit/CopyPlate` loses its reason to\navoid `CodeBlock`, but not necessarily its reason to exist: the plate is `surface-card2`, 14px and\ntruncating where a code block is `surface-page`, mono and scrolling. Whether it becomes a\n`CodeBlock` is the kit's call, not the library's.\n\n**From** — LinkAI, a workspace's API key and the activation code. **Used in** (2026-12-03) — the\nlibrary itself (`CodeBlock`); neither product yet, both pending the bundle.\n\n**minor.**\n\n\n---\n\n# `ConfirmationDialog`\n\n## 157. `ConfirmationDialog` — `description` takes inline marks\n\n`src/components/ConfirmationDialog/index.tsx`\n\n`description` was typed `string`. A confirmation names what it acts on, and products bold that name —\n\"Remove **Finance warehouse** from **Data Analyze**?\" — so every product that had a question like that\nbuilt the dialog again from `Modal` parts rather than lose the bold (the LinkAI prototype had\ntwelve such copies). It renders inside a `<p>` already; the type is now `ReactNode` — inline content,\none paragraph. A second block still goes in `bodySlot`.\n\n**patch** (`.changeset/confirmation-description-node.md`).\n\n\n---\n\n# `ConnectorLogo`\n\n## 16. `ConnectorLogo` · **DRAFT**\n\n`src/components/ConnectorLogo/` + `scripts/gen-connector-logos.mjs`\n\n- **Data-URIs** — nothing is fetched at runtime, so a mark cannot arrive as a\n  broken image in a consumer's build, in Storybook or on a design canvas.\n- **A monogram** for an unknown connector, not an empty square.\n- **Names resolve loosely** — `PostgreSQL`, `postgresql`, `Postgres` find the\n  same mark, so a page never needs the slug.\n- **The pack is generated** from the Insightis app's SVG folder by the\n  script: extending it is a re-run, not a code change.\n- **Two marks the folder does not have**, both Devart's own from the dotConnect\n  pages (`cdn0.devart.com/images/logo/database/logo-db2.svg`, `…/logo-sqlite.svg`,\n  60×60), in `logos.ts` in alphabetical order:\n  - `db2` — its tile filled 90% of the file, a size larger than the marks\n    beside it, so it is drawn in a 94-unit box (`viewBox=\"-17 -17 94 94\"`): 57%,\n    as FreshBooks' (146 of 256);\n  - `sqlite` — the blue square and the feather filled 81% where the marks\n    beside it fill 64–70% (PostgreSQL 64, MySQL 63, SQL Server 70, Oracle 70,\n    measured off the rendered images), so it is drawn in a 74-unit box\n    (`viewBox=\"-7 -7 74 74\"`): 66%.\n\n  Before the generator is next run against the app's folder, put the same files\n  there as `db2.svg` and `sqlite.svg`, or the run drops them.\n- **From** — Insightis, its connector list; DB2 and SQLite for LinkAI's\n  catalog, where they fell back to a letter on a grey tile.\n- **Used in** (2026-11-03) — LinkAI: the catalog tiles, the source badge, list\n  rows and tree rows. Insightis: inside `IK.ConnectorMark`, with the old\n  prototype's logos where the pack has none.\n\n**minor** (`.changeset/connector-logo.md`).\n\n## 243. `ConnectorLogo` — a 16px tile, for the mark that goes inside a chip\n\n`src/components/ConnectorLogo/index.tsx`\n\n**`size=\"2xs\"` — 16px.** The ladder started at `xs` 24 and a `Badge` at `sm` is\n**20px** tall and clips what it holds, so a round mark came out flattened top\nand bottom: measured on LinkAI's source chip beside a page title, the logo\nrendered 24×24 inside a 20px pill. 16 keeps the 8px step the\nladder already walks — 16 · 24 · 32 · 40 · 48 — and leaves 2px of air on each\nside inside that pill.\n\n- **Deliberately above the badge's own glyph step.** `Badge size=\"sm\"` sets\n  `[&_svg]:size-3`, 12px, and a 12px connector tile is a colour, not a mark —\n  the thing the chip is there to say is which source this is. The badge's step\n  is for a glyph; this is a picture, and it is the one place the two ladders\n  do not meet.\n- The monogram tile keeps `text-xxs` at `2xs`: the type scale has no step\n  below it, and a monogram is one letter.\n- **Held by** the `Sizes` story, which now walks all five, and `InASmallBadge`,\n  which stands the chip at `sm` beside the same chip at `lg`.\n- **From** LinkAI, the source chip beside the connection form’s title on a\n  phone, where the badge steps down to `sm` (DBM-25474).\n\n**minor** — a new value on an existing axis.\n\n---\n\n# `Counter`\n\n## 213. `Counter` — a circle at one digit, widening sideways from there\n\n`src/components/Counter/index.tsx`\n\nThe box was a fixed 1:1 at any value — `size-5` at `md`, `size-4` at `sm` — with the rule\nwritten beside it that a count which outgrows the circle grows on BOTH axes or is\nabbreviated, and never becomes an oval. It is now `h-5 min-w-5 px-1.5` and `h-4 min-w-4\npx-1`: the minimum width is the box's own height, so one digit is a true circle, and two or\nthree widen the box sideways while the height never moves.\n\nMeasured at `md`, before → after:\n\n| value | before | after |\n|---|---|---|\n| `1` | 20×20 | 20×20 |\n| `10` | 20×20 | 24.3×20 |\n| `100` | 20×20, content outside the box | 32.4×20 |\n| `1000` | 20×20, content outside the box | 40.5×20 |\n\nAt `sm`: 16×16, 18.2×16, 24.9×16, 31.6×16. Nothing spills at any value now.\n\n**What the old rule cost.** A count that outgrew the circle had nowhere to go: the content\nran out of the box from three digits up, and no caller abbreviates — so the products that\nneeded a wider count reached for `Badge variant=\"secondary\" size=\"sm\" rounded=\"full\"`\ninstead. `Badge` sizes itself to its label, so at one digit it is 17.7×20 and at \"3\" 20.8×20\n— a vertical ellipse, a different width per digit, and the digit reading off-centre inside a\nshape that is meant to be a circle. That is what is on LinkAI's tab strip and card heads\ntoday, through the kit's `CountBadge`, written out eighteen times before it became a\ncomponent.\n\n**Which of the two draws a count was never written down**, and that is the other half of\nthis. `Counter`'s own source says it: a badge labels a thing and sizes itself to its label,\nso it is a pill; this holds a number, and the number is the whole content. By that rule the\nround count beside a name is a `Counter`. The products read the shapes rather than the rule,\nand the shapes said otherwise. Now they agree.\n\n**Owner's call, 2026-12-07** — the count widens sideways rather than growing on both axes or\nabbreviating. Both readings were defensible and the two written rules contradicted each\nother: hers of 2026-12-04 (\"коло по дефолту та за необхідності розширятись\") against the\ncomponent's own \"never an oval\". The height staying put is what keeps a column of counts on\none rung, which was the fixed box's actual job.\n\n`active`, both sizes, the tokens and the API are untouched; a caller passing one digit sees\nno change at all. `tabular-nums` and `justify-center` were already in the base and are what\nmake the widened box land symmetrically.\n\n**Not done here**: LinkAI's `CountBadge` can be retired for `Counter` once the bundle lands,\nand `Tabs` still has no count in its API — a count in a tab is drawn by hand.\n\n**patch** (`.changeset/counter-widens.md`).\n\n---\n\n## 248. `Counter` — it dissolved into the surface, and its digit sat high\n\n`src/components/Counter/index.tsx`, `globals.css`, `src/lib/constants.ts`\n\nTwo faults a count has nowhere to hide from, both reported off a built screen.\n\n**It had no edge.** The quiet fill is `--surface-card2`, and a count sits on the\npage, on a card, on a hovered row — surfaces it can land on almost exactly.\nMeasured on Insightis' tab strip: the chip `rgb(241,245,249)` on\n`rgb(248,250,252)`, about **1.06:1**, with no border at all. `Badge` has carried\na hairline in its BASE for precisely this, with the reason written beside the\ntoken — \"a Secondary badge is `--surface-card2`, which is also what a hovered or\na selected table row lands on, and the chip dissolves into the row\". `Counter`\nis the same case and did not have it.\n\n**Its own strength, not `Badge`'s.** The first pass reused `--badge-border` (25%)\nand read as a drawn ring rather than an edge: 25% around a 28px badge is a\nhairline, and the identical rule around a 20px disc is a circle somebody drew.\n`--counter-border` is the same `color-mix` from `currentColor` at **14%** — a\nLayer-3 token, since it is one control in one state. The mix still follows the\nchip's own ink, so the `active` chip rules itself in white over teal with no\nsecond token.\n\n**The digit sat high.** `leading-none` centres the font's em box, and DM Sans\nleaves lining figures above the middle of it — the same geometry §208 measured\non `Button`'s label. The fix is §208's: `[text-box:trim-both cap alphabetic]`,\nwhich centres the capitals instead. Where `text-box` is unsupported the digit\nkeeps its full line box, as the label does.\n\n`box-border` was already on the base, so the rule is drawn inside and no box\nmoved: every rung measures what it measured before.\n\n**patch** (`.changeset/counter-hairline.md`).\n\n---\n\n## 249. `Counter` — the quiet fill is a wash over the surface, not a colour\n\n`globals.css`, `src/lib/constants.ts`, `src/components/Counter/index.tsx`\n\n§220 gave the count an edge. It did not fix why the count needed one: the quiet\nfill was `--surface-card2`, a **fixed value**, and a count lands wherever it is\nput — on the page, on a card, on a chip band.\n\nMeasured, that is both halves of the fault at once:\n\n| the chip against | `--surface-card2` | a 6% wash |\n|---|---|---|\n| `--surface-page` | **1.047** | 1.14 |\n| `--surface-card` | 1.096 | 1.14 |\n| `--surface-chips` | **1.047** | 1.14 |\n\nSo the chip all but vanished on two of the three, **and** it was a different\nthing on each — which is what a reader sees as \"it works on the card and not in\nthe tabs\".\n\n`--counter-bg` is a wash instead: `color-mix` of `--state-overlay` at\n`--tint-6`, the same shape the interaction states use. It gives the same step on\nevery surface, to three decimals. `--state-overlay` is `--brand-300` on light and\n`--slate-400` on dark, so one strength serves both themes and the token needs no\n`.dark` line — verified: light resolves to `#46A6B9` at 6%, dark to `#94A3B8` at\n6%, with nothing declared twice.\n\n**6% is the owner's pick** (2026-12-08), from a ladder measured at 6 · 8 · 10 ·\n12 · 15. The hairline stays: the two do different work, the wash giving the chip\npresence and the rule giving it an edge where the surface happens to match.\n\n`active` is untouched — it is an opaque brand fill, and a state that paints\nitself has no surface to follow.\n\n**patch** (`.changeset/counter-tint.md`).\n\n---\n\n# `DropdownMenu`\n\n## 43. `DropdownMenu` — two kinds of row it could not draw · **DRAFT**\n\n`src/components/DropdownMenu/DropdownMenuItem.tsx`,\n`src/components/DropdownMenu/DropdownMenuRow.tsx` (new)\n\nA menu could only draw one kind of row: an item that highlights on hover and\ndoes something when clicked. Two shapes the kit specifies had nowhere to go, so\npages built them out of a `Popover` instead.\n\n**`variant=\"accent\"`** — the one row in a menu that *is* the action, such as\n\"Choose File\" or \"Manage Connections\":\n\n```\naccent: 'font-medium text-ink-highlight'   // + the same hover/pressed as any row\n```\n\nInk and weight, on the same rail as everything else. Not a bordered button: at\n4px of menu padding a second edge lands against the divider and outweighs the\nlist it belongs to. `--ink-highlight` is Brand-600 on light and Tertiary-400 on\ndark, so one value holds AA in both.\n\n**`DropdownMenuRow`** — a label with its own control (a switch, a badge, a\ncounter) or a plain reading. Same `px-3 py-1.5` as an item, so every label in\nthe menu shares one left edge. **No hover fill, no pointer cursor** — a hover\nsurface promises the row does something.\n\n`DropdownMenuLabel` is not this: it is the 10px caps heading that captions a\ngroup.\n\n## 55. `DropdownMenu` — a link may open a menu · **DRAFT**\n\n`src/components/DropdownMenu/DropdownMenu.md`, `changes/Harness.tsx`\n\n**Nothing in the library changed.** `DropdownMenuTrigger asChild` already\naccepts any child and `Link` already inherits its font-size from the line it\nsits in. What is new is the statement that this is allowed, and the two rules\nthat go with it — one menu whatever the handle, and the state glyph outside the\ntrigger, because it marks the row rather than the destination.\n\n**Why it is marked draft.** It is written down for one of three design concepts\nfor the Connections list. The concept that keeps a Workspaces *column* hangs\nthe menu off a disclosure control and has no use for this; the concept that\ncarries the answer as a sentence under the connection's name has no other\nhandle that fits. If that concept is not chosen the section goes and nothing\nelse moves, so nothing should be built on it meanwhile.\n\nThe storybook harness gained a `draft` state for exactly this\n(`changes/Harness.tsx`), distinct from `proposed`: a proposal has not been\nmade yet, a draft has — what is undecided is whether it gets to stay. It paints\non the attention tokens, which is what this system already uses for \"needs a\ndecision\".\n\n**Both products.** Documentation and a storybook state; no component code.\n\n## 130. `DropdownMenuItem` — `isExternal`\n\n`src/components/DropdownMenu/DropdownMenuItem.tsx`\n\nA menu row that opens a new tab — Help, Terms — says so the way\n`SidebarMenuRow` already does: a 14px trailing arrow in Text/Secondary, and\nvisually hidden text, `externalLabel` (default \"(opens in new tab)\"). With\n`asChild` both go inside the caller's link. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.\n\n## 131. New — `DropdownMenuSegmentedItem` · **DRAFT**\n\n`src/components/DropdownMenu/DropdownMenuSegmentedItem.tsx`\n\nA menu row holding a segmented choice — the theme in an account menu — changed\nwithout closing the menu. `label`, `options` (`{ value, label, icon? }`),\n`value` / `defaultValue` / `onValueChange`, `hint`, `disabled`.\n\n- ←/→ step and wrap; Enter and Space step forward; the menu stays open. A click\n  picks the segment under it.\n- A screen reader hears \"Theme: Light\" and the hint.\n- Icon-only options name themselves in a tooltip, so it needs a\n  `TooltipProvider` above.\n\nThe label sits on the left and the control on the right. The kit's row was the\ncontrol alone, full width, so the Insightis account menu changes when it moves\nonto this. Both are **minor** (`.changeset/dropdown-menu-external-and-segmented.md`).\n\n---\n\n## 222. `DropdownMenuSeparator` — edge to edge · **DRAFT**\n\n`src/components/DropdownMenu/DropdownMenuSeparator.tsx`\n\n- **`w-auto`** in place of `Separator`'s horizontal `w-full`. With the menu's `-mx-1` pull the line was 100% wide and shifted 4px left: flush on the left edge, 8px short of the right one (Insightis review, 2026-12-09). Auto width lets both negative margins stretch it across the 4px padding.\n- Regression test: `DropdownMenu/__tests__/dropdown-menu-separator.test.tsx` (jsdom has no layout — the classes are the contract).\n\n## 223. `Select` and `Autocomplete` — the list's action row · **DRAFT**\n\n`src/components/Select/types.ts`, `Select/SelectItem.tsx`, `Select/Select.tsx`, `Autocomplete/OptionItem.tsx`\n\n- **`variant: 'accent'`** on an option — the list's action row (\"+ Create new connection\", \"+ Create dataset\") in `DropdownMenuItem`'s own `accent` recipe: `text-ink-highlight` (the link colour), `font-medium`, over the option row's `text-ink-primary`. One per list, last. Insightis built it by hand twice — a button under the field, then a `renderOption` whose ink lost to the row's (review, 2026-12-09: «кольору лінка хайлайтом … паттерном перевикористовуваним»).\n- **`icon`** on an option — a leading 16px glyph (the action's plus), before the label.\n- The same two optional fields on both: `SelectOptionBase`, and the option an `Autocomplete` row reads (`OptionItem`'s `OptionBase`). Choosing the row still reports it; the caller acts on it instead of keeping it as the value. A search that should keep it passes a `filterOptions` that always returns it (story `WithActionOption`).\n- Recipes: `selectItemVariants` and the new `optionItemVariants` take `variant: default | accent`; the row sets `data-variant`.\n- Regression test: `Autocomplete/__tests__/action-option.test.tsx`. Stories: `Select › WithActionOption`, `Autocomplete › WithActionOption`.\n\n# `File`\n\n## 191. `File` — the chip is a surface, and an interactive one says so\n\n`src/components/File/index.tsx`\n\n`upstream` has the component; these are the differences the audit of 2026-11-20 found, none of\nwhich had a number before.\n\n| | `upstream` | here |\n|---|---|---|\n| `default` fill | border only | `border-stroke bg-surface-card` — the kit's 1px `--border` on a `--card` surface |\n| inset | `px-2.5 py-1` | `px-2 py-1` — the kit's 4px / 8px |\n| a chip with `onClick` | no hover, no press | `hover:bg-state-hover`, and `State/Pressed` while held; skipped on error so the red tint is not overpainted |\n| focus | ring on the content area | ring on the whole chip, read through `:has([data-slot=file-action]:focus-visible)` — focus still lands on the content area |\n| the name | `weight=\"normal\"` | `weight=\"medium\"` |\n\nThe press follows the content area, which is the row's action: a press on retry or dismiss is not\na press on the row. The content area is a sibling of those controls rather than their parent — a\nbutton that contains buttons is unreachable for assistive technology — which is what `data-slot`\nis for here.\n\n`duration-fast` on the `tertiary` variant is held with the rest of the motion decision.\n\n**Taken from them (2026-11-20):** `dismissLabel` (AIINS-2282), the accessible name of the ✕,\ndefaulting to `Dismiss`.\n\n**Both products.** Additive; a chip with no `onClick` is unchanged.\n\n**patch.**\n\n\n---\n\n# `Foundations`\n\n## 194. New — `Foundations`, the token system as pages · **DRAFT**\n\n`src/components/Foundations/` — `index.tsx`, `tokens.ts`, five `*.stories.tsx`, four `*.md`\n\n`upstream` has no documentation of its own token system: a developer reaching for a colour reads\n`globals.css`. These are the pages that answer it — Primitives, Colors, Radius, Shadows, Spacing,\nMotion — and they are generated rather than written: `tokens.ts` reads the live custom properties\noff the document (`declarationsFor(':root')` / `'.dark'`), resolves aliases, groups the ramps and\nconverts triplets to hex, so a page cannot fall behind the tokens it documents.\n\nIt is reachable as `@devart/ui-react/Foundations` through the package's `./*` wildcard and ships in\n`dist`, so it is public surface, not a local scratch area — `SPEC.md` calling it \"docs-only\" says\nwhat it draws, not where it lives.\n\nIt goes over **after** the token sections it illustrates (§2, §5, §87, §40, §44, §48, §124, §125,\n§167, §174), and not before it is split: `index.tsx` holds thirteen components in one file, which\nis the first thing their review asks about. The split follows the pages it already has —\n`Colors.tsx`, `Radius.tsx`, `Shadows.tsx`, `Spacing.tsx`, `Motion.tsx`, `Primitives.tsx` over a\nshared `Grid` / `Group`, with `index.tsx` re-exporting.\n\n**Both products.** Documentation; nothing imports it.\n\n**minor.**\n\n\n---\n\n# `HighlightText`\n\n## 109. `HighlightText` — what a search matched, marked · **DRAFT**\n\n- **`HighlightText`** — new: `text`, `query`, `className`. Every occurrence of\n  the query, case-insensitive, plain substring, as a `<mark>`:\n  `bg-badge-brand-bg text-ink-primary font-medium rounded-sm`\n  (`data-slot=\"highlight-text-match\"`). An empty query renders the text as it is.\n- **Stories** — `Default`, `InATree`, `BreaksAfterSeparators`.\n- **`breakAfterSeparators`** — a `<wbr>` after every `_` and `.`, so an identifier that may wrap\n  (`customer_order_line_items`, `sales.orders`) breaks between its words first. Nothing changes\n  where the text does not wrap. `TreeItem` passes it (§150), for its names below `sm`\n  (DBM-25471, 2026-12-03).\n\n**Where it goes: a tree, or text long enough to hide the match** — not a flat\nlist of short names filtered by name. There the filter already says why a row\nstayed, and most products leave the rows unmarked; a mark on every row is\nnoise. In a tree a search shows each match with the path above it (catalog,\nschema, table), and only the mark tells the matching row from the rows shown\nto place it — a table kept for a column inside it, a schema kept for one of a\nthousand tables.\n\nA highlighter, because that is what a reader recognises as \"this is what you\nsearched for\": the brand tint behind the match — `--badge-brand-bg`, the\n`brand` badge's fill, 1.34:1 against the card in light and 1.31:1 in dark —\nunder the name's own ink (`text-ink-primary`, 13:1 and 11:1 on it), with one\nstep of weight so the mark does not rest on colour alone. No new token: the\nfill is the one the system already uses for a brand chip.\n\nTwo tries went before it, both not seen on the connections list: ink alone\n(`--ink-highlight`, no fill) on a 500-weight name, and the Primary badge's\nBrand-50 fill (1.14:1 against white). The `brand` badge's own text is not\nused — 4.30:1 on its fill in dark. The kit's weight-only `.cl-mention-hl`\nsays even less on a 400 body.\n\nWhat is marked is the test the list keeps a row by (`includes`, lowercased), so\nthe mark is exactly why the row is there. No regular expressions: a query is\ntext, and `a.b` means a, a dot, b.\n\nUsed in the LinkAI prototype's data trees — the Data model, the\nconfigure window and page, Permissions — and the connection form's scope tree.\nTried on the flat lists and pickers too, and taken off them again.\n\n**minor** (`.changeset/highlight-text.md`).\n\n---\n\n# `IconCard`\n\n## 221. `IconCard` — the action follows hover, not width\n\n`src/components/IconCard/index.tsx`\n\n- **The overlay is drawn where the device can hover** —\n  `[@media(hover:hover)]:flex`, where it was `lg:flex`. A width is not a\n  pointer: below 1024 a mouse got no action on the tile at all, and a tablet\n  in landscape (wider than `lg`, no hover) was offered one it could not open.\n- **Where nothing can hover there is no action at rest** — no scrim, no line\n  under the name. The tile is the control: a tap on it is the action\n  (`onActivate`), and its `aria-label` names it. A line under the name at\n  rest was proposed and turned down (katerynak/design-system!4, closed\n  2026-11-20: «На пристроях без наведення плитка не показує дії — ні плівки,\n  ні рядка під назвою. Натискання на картку відкриває форму підключення, і\n  цього достатньо»).\n- **Keyboard** is unchanged where the overlay is drawn: `focus-visible` shows\n  it as hover does.\n- **From** LinkAI DBM-25475, katerynak/linkai!5: the owner's call in its\n  review, 2026-11-20 — «Межа тут — можливість наведення, а не ширина»; the\n  call to make it a separate design-system MR, 2026-12-04.\n- **Used in** (2026-12-08): LinkAI `linkai-kit/CatalogTile` — the connector\n  catalog (`pages/connections/#/catalog`). Insightis not checked: no clone on\n  this machine.\n- **Held by** `icon-card.test.tsx` (the overlay's classes: hover-gated, no\n  `lg:flex`) and the `NarrowWithMouse` story (the overlay shows on focus in\n  a phone-wide window).\n\n---\n\n# `InlineRename`\n\n## 132. New — `InlineRename` · **DRAFT**\n\n`src/components/InlineRename/index.tsx`\n\nA row's title becomes a 24px field in place — Rename in a row menu. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.\n\n`defaultValue`, `aria-label` (required), `onCommit(trimmed)`, `onCancel()`.\nEnter or blur commits, once; Esc, an empty value and an unchanged one cancel;\nEnter while an IME is composing is ignored. Its clicks and keys never reach the\nrow it sits in.\n\nIt focuses and selects one tick after mounting: Radix runs a menu item's\n`onSelect` while the menu's focus trap still holds, so focusing at once would\nblur and commit before the person typed anything. Built on the bare `Input` at\n24px with `-my-0.5`, so a 44px row stays 44px — `InputGroup`'s smallest is 28px.\n\n**minor** (`.changeset/list-row-actions.md`).\n\n---\n\n# `Input`\n\n# `InputGroup`\n## 7. `InputGroupAddon` resized glyphs it did not own\n\n`src/components/InputGroup/InputGroupAddon.tsx`\n\n```diff\n- xs: '[&_svg]:size-4',  sm: '[&_svg]:size-5',  md: '[&_svg]:size-5',\n+ xs: '[&>svg]:size-4',  sm: '[&>svg]:size-5',  md: '[&>svg]:size-5',\n```\n\nA descendant selector reaches into every control nested in the addon and\nout-specifies its own size step. The rule now means what it was meant to mean:\nthe addon sizes **its own** decorative glyph; a nested control sizes its own.\n\n### The \"before\", measured rather than remembered\n\nAn earlier draft of this section described the old behaviour from the diff and\ngot it wrong in the detail. Measured in the published Storybook\n(`origin/master`, the pre-audit baseline), `PasswordInput` rendered:\n\n| field | leading `Lock` | trailing `Eye`, inside an `IconButton` |\n|---|---|---|\n| xs · 28px | 16 | **18** |\n| sm · 32px | 20 | **18** |\n| md · 36px | 20 | **18** |\n| lg · 40px | 20 | **18** |\n| xl · 44px | 20 | **18** |\n\nTwo things follow, and neither is what the first draft said.\n\n**The leading glyph carried no override at all.** It tracked the addon's ladder\nexactly — 16 at `xs`, 20 everywhere else — because it is a direct child and the\naddon was entitled to size it. Nothing was fighting there.\n\n**The trailing glyph was pinned to 18px with `!important`** — `!size-[1.125rem]`\non both `Eye` and `EyeOff`. That is the real cost of the descendant rule: a\nnested control could not state its own size, so the only way out was `!` plus a\nliteral. And 18px is on **no** ladder — not the old 16/20, not the kit's\n14/16/16/20/24, not anything. It was chosen to sit between the 20px lock and\nwhatever looked balanced, which is what a workaround looks like when the system\ngives you no step to ask for.\n\nSo the field's two glyphs disagreed at every size except one, and the disagreement\nwas invisible in review because both halves looked deliberate: one followed a\nladder, the other was explicitly pinned.\n\n> The earlier text claimed \"three `!size-4`\" and a clear button rendering 20px.\n> The overrides were one `!size-4` and two `!size-[1.125rem]`, and the trailing\n> glyph measured 18px, not 20px. Corrected against the published build rather\n> than the diff — the diff shows what changed, not what rendered.\n\n### It took two more passes to actually finish\n\nRemoving the `!` marks was necessary and not sufficient. The lock then followed\nthe addon (correct), while the toggle fell back to whatever the nested\n`IconButton`'s own `size` prop said — a hardcoded `sm`, so 16px at every step.\nThe two ends of the field still disagreed, just less visibly.\n\nThe ladder is only shared once the size is passed **to the button** rather than\nwritten on the icon (§44): a class on the glyph loses to the addon's child\nselector in one direction and to the IconButton's own descendant selector in the\nother, so the icon's own `className` was never going to decide anything.\n\n## 9. A field label as loud as the hint beneath it\n\n`src/components/TextArea/index.tsx` — `InputGroup`'s half is in `upstream` (MR !29)\n\n```diff\n- textColor=\"secondary\"\n+ textColor=\"body\"\n```\n\nLabel and helper both resolved to `--ink-secondary`; only weight separated them.\nA hint as loud as the label it belongs to stops being subordinate to it.\n\nThe hint was **not** moved down instead: `--ink-secondary` is its role, and the\nstep below (`--ink-inactive`) is the placeholder/disabled role — a hint rendered\nin it says \"this field is switched off\". Moving the label up gives the pair a\nclean step of hierarchy with no new token.\n\n## 45. `InputGroupAction` — the docked-icon inks\n\n`src/components/InputGroup/InputGroupAction.tsx`\n\nThe action is `upstream`'s — a 24px box around a 16px glyph, no surface, the\nfield's `pe-2` inset. It answers the pointer in the inks every docked icon here\nuses: `--ink-icon` → `--ink-icon-hover` (§5), where `upstream`'s goes\n`text-ink-secondary` → `hover:text-ink-primary`.\n## 196. `InputGroup` — the field with no line under it, and the prop that said nothing\n\n`src/components/InputGroup/index.tsx`, `InputGroupContext.ts`, `InputGroupInput.tsx`,\n`FieldMessage.tsx` (new), `get-field-message.ts` (new), `src/components/TextArea/TextAreaFooter.tsx`\n\n`TextArea` takes `hintText` — \"guidance under the field, beside the counter; an error takes its\nplace\". `InputGroup` took `isInvalid` + `errorText` and had no hint slot at all, so the two field\ncomponents of the same library disagreed about whether a field may explain itself. Every form built\non `InputGroup` — which is `Select`, `PasswordInput` and `SearchInput` too — had to write the line\nitself, which is what the component doc told it to do: *\"pair it with a message in `body12` at\n`textColor=\"secondary\"`\"*.\n\n**Where the sibling's slot comes from, for whoever ports this:** `TextArea`'s `hintText` is ours as\nwell (§41, typed in §70) and is not in `upstream` either — on `upstream/master` (796efa7, 2026-11-10)\nneither field has a hint. So this is not \"bring `InputGroup` up to `TextArea`\" in their tree; it is\nboth halves at once, and `FieldLabel` and `get-field-message.ts` do not exist there yet.\n\n```diff\n  isInvalid?: boolean;\n  errorText?: string;\n+ /** Guidance under the field; an error takes its place. */\n+ hintText?: ReactNode;\n  label?: ReactNode;\n```\n\n**The failure is that nothing failed.** LinkAI's forms wrote `hint=\"…\"` and `error={…}` on dozens of\n`InputGroup`s and got neither line. `InputGroupProps extends ComponentProps<'div'>` and the\ncomponent spreads the rest onto its box, so an unknown prop is not a type error and not a runtime\nwarning — it lands on the `<div>` as an attribute nobody reads. The words were simply absent, and\nthat was found by a person reading a finished form and asking where they had gone. A field\ncomponent inherits the DOM's whole prop surface; it therefore cannot reject a wrong name, so the\nonly protection is that the right name exists.\n\nThree parts:\n\n- **The line itself.** `getFieldMessage` resolves hint-or-error — the error wins while `isInvalid` —\n  and `FieldMessage` draws it: feedback red at medium weight for an error, secondary ink at normal\n  weight for a hint. Both are new files in `InputGroup/`, beside `FieldLabel`, which is where this\n  package already keeps the field chrome three components share. `TextArea` was drawing the same\n  decision and the same `Typography` from its own copy (`get-footer-message.ts`, now deleted); its\n  footer keeps the counter and the `min-w-0 flex-1` that lets the hint share the row, and takes the\n  line from `FieldMessage`. Pixel-identical on both sides — `textColor=\"destructive\"` *is*\n  `text-fb-red-text` — and the two fields can no longer drift apart.\n- **It is announced.** The line carries `${fieldId}-hint` / `${fieldId}-error` and\n  `InputGroupInput` puts that id in `aria-describedby`, merged after any the caller passed. The\n  error text used to be rendered with no id and no relation to the input at all, so a screen reader\n  announced the field as invalid and never said why; that is fixed by the same wiring. `fieldId`\n  falls back to `useId()` when there is no `inputId`.\n- **Nothing else moved.** `isInvalid` + `errorText` behave exactly as before, down to the markup;\n  the hint is rendered only when there is no error to show.\n\n**Should `InputGroup` also accept `error` as an alias for `isInvalid` + `errorText`? It does not,\nand that is a decision to take rather than a thing left undone.** For: callers demonstrably write\nit — that is the second half of what LinkAI's `Field` wrapper maps, and the argument that a name\nshould exist because people reach for it is exactly the argument that won for `hintText`. Against:\n`error` would have to carry both the flag and the words, so `error=\"…\"` with `isInvalid={false}`\nhas no honest answer, and a second spelling of one state is a question every reader of the props\nhas to resolve. And it cannot be an `InputGroup` decision: `TextArea`, `Autocomplete` and `Select`\nall spell it `isInvalid` + `errorText`, so adding `error` to one of them trades a missing prop for\na library that names the same state two ways. It is a rename across the field components or\nnothing, and that is the owner's call, not this entry's. Until it is taken, the wrapper's remaining\njob is one rename — `error` → `errorText` + `isInvalid` — with no behaviour behind it.\n\n**Both products.** Additive; every call site keeps the look it has. The LinkAI wrapper's hint half\ngoes.\n\n**minor.**\n## 197. `InputGroup` — the asterisk on the wrong side of the info mark\n\n`src/components/InputGroup/index.tsx`, `FieldLabel.tsx`, `LabelHint.tsx` (new)\n\nLinkAI's connection form puts an `IconHint` beside a field's label — its own rule for a form where\nhalf the fields need a word of explanation. The library gave it no way to say so, so the product\nsaid it in markup: a flex row passed as `label`. `FieldLabel` draws the required asterisk *after*\nwhatever the label is, so the row came out\n\n```\nHost ⓘ *        ← and with a block flex as the label, the * on a line of its own\n```\n\ninstead of `Host * ⓘ`. The asterisk is the component's, the mark is the caller's, and the only\nthing deciding their order was which of them the component happened to append last.\n\n```diff\n  label?: ReactNode;\n+ /**\n+  * The ⓘ after the label and its asterisk. A string becomes the library's own\n+  * mark with that string as its tooltip; a node is drawn as given.\n+  */\n+ labelHint?: ReactNode;\n```\n\nThe owner's call of 2026-11-23: *«знак інфо має бути доданий в бібліотеці»* — the field owns the\nmark, not the product.\n\n- **A string is the common case.** `labelHint=\"The server that accepts the connection.\"` renders the\n  library's `IconHint` with that string as its tooltip and `About <label>` as its accessible name,\n  so the label stays a plain string. That is the whole point: every hinted field in the product had\n  markup in `label` only to get a glyph next to it, and markup in `label` is what broke the order.\n  A node is still accepted and drawn as given, at the same place in the row.\n- **The mark sits outside the `<label>`.** `FieldLabel` gained `hint`, and with one it wraps the\n  label and the mark in a row (`flex items-center gap-2`, the spacing `IconHint` already uses beside\n  a name) rather than putting the mark inside the label element. It has to: `IconHint` is a\n  `role=\"img\"` with an `aria-label`, and inside a `<label>` that name is folded into the field's own\n  — the input would answer to \"Host About Host\". Outside it, the input is named `Host`, the asterisk\n  stays `aria-hidden` and the mark is a separate stop. Without a hint `FieldLabel` renders exactly\n  what it rendered before, no wrapper, so `TextArea`, `Autocomplete` and every existing field are\n  untouched down to the DOM.\n- **It composes with §196.** The mark beside the label and the line under the field are independent\n  slots: either, both or neither, and an error still replaces the line. `Guidance` and `LabelHint`\n  are the two stories.\n- **One consequence to carry.** A string `labelHint` renders a `Tooltip`, so the field now needs a\n  `TooltipProvider` above it — both products have one at the root, and the story carries a decorator\n  because Storybook does not.\n\n`FieldLabel` is shared, so `TextArea` and `Autocomplete` are one prop away from the same mark. Not\nadded here: nobody has asked for it, and the three fields should gain it together with a name agreed\nonce.\n\n**Both products.** Additive. Insightis gets a slot it does not use yet; LinkAI's hinted fields drop\nthe markup they were passing as `label`, and the asterisk lands where it belongs.\n\n**minor.**\n\n\n---\n\n# `LinkButton`\n\n## 199. `LinkButton` — an inline link's rule was a quarter of its ink\n\nAn inline link (`inline` — the one inside a sentence, where the rule is always drawn) underlined\nitself in `--link-underline`: `color-mix()` at 25% of the ink. The reasoning was in the code —\na full-strength rule cuts the line of text in half — and on screen it did the opposite of what it\npromised. Under dark body text a pale grey line does not read as restraint, it reads as a\nrendering fault: the link looks like text with something wrong under it, and only hovering\n(`hover:decoration-current`) made the rule agree with the word above it.\n\nSo the rest state was the exception and the hover state was the honest one. Now there is one:\n\n- **`inline: true` is `underline decoration-current`.** The rule takes the link's own colour, at\n  rest and on hover alike, and follows `variant` for free — `secondary`'s `hover:text-ink-highlight`\n  carries the rule with it.\n- **Nothing else changes.** The rule is still one pixel (`decoration-1`) and still sits a quarter\n  of a line below the text (`underline-offset-[25%]`) — that is what keeps it out of the way, and\n  it is a geometry argument rather than a colour one.\n- **`--link-underline` is no longer read by a component.** It survives in `src/lib/constants.ts`,\n  where the token map names it for the Foundations page; it can go when that map stops naming it.\n\nFound in LinkAI, on a name in the User management section (owner's call, 2026-11-25: «підкреслення\nв колір тексту»).\n\n**patch.**\n## 201. `LinkButton` — the quiet link had a colour of its own\n\n`src/components/LinkButton/index.tsx`\n\n`variant=\"secondary\"` is the link for a name that is read far more often than it is followed — a\nrow's name, a source in a cell, a crumb, a group under a role. It was written as two inks:\n`text-ink-body hover:text-ink-highlight`. So it painted twice, and neither paint was the text\naround it.\n\n- **`secondary` is `text-inherit`.** The link takes the colour of the line it stands in — body,\n  secondary, a heading's ink, the ink of a status — and says that it is a link with the rule\n  alone: nothing at rest, the underline on hover (`no-underline hover:underline`), or always,\n  in its own ink, with `inline` (§199).\n- **One link type now serves a highlighted line and an ordinary one.** Naming an ink cannot: a\n  link put in a line of `--ink-secondary` was `--ink-body`, a link put in a heading was\n  `--ink-body` too. That is the reason for the change, and it is a capability rather than a\n  repaint (owner's call, 2026-11-30: «ідея в тому, щоб цей тип лінка можна було використати і\n  там, де текст хайлайтний, і там, де він будь-який інший»).\n- **The disabled treatment is untouched.** `aria-disabled:text-ink-inactive` is a variant utility\n  and still outranks the inherited colour, so a refused link is grey as in every other variant.\n- **`primary`, `white` and `inline` are untouched.** `primary` is the brand ink by design — the\n  link inside prose that has to be found; `white` sits on a solid fill and has nowhere to inherit\n  from.\n\n**Why the hover colour was the louder half of the fault.** `--ink-highlight` is the brand hue in\nevery palette (`#3870B8` in LinkAI's Blue), so the hover did not emphasise the link, it\nreclassified it: a column of plain-looking names turned blue one by one as the pointer crossed\nthem, and the same name read as two different things a second apart. The underline already says\neverything a hover has to say here.\n\n**Measured** (LinkAI, Blue palette, the privilege matrix of the User management section, the\n`Source` column — a cell of group names inside a sentence set in `--ink-secondary`):\n\n| | Surrounding text | Link at rest | Link on hover |\n|---|---|---|---|\n| Before | `rgb(90, 106, 128)` | `rgb(51, 65, 85)` | `rgb(56, 112, 184)` + underline |\n| After | `rgb(90, 106, 128)` | `rgb(90, 106, 128)` | `rgb(90, 106, 128)` + underline |\n\nOne line, three colours, became one line, one colour. The rule is 1px at a 25% offset in both\nstates, as before.\n\n**Where it shows.** Every `ObjectLink` and `UsersLink` in LinkAI — the first column of each list,\nthe `Source` and `Through` cells, the breadcrumb trail, the lines of a role window — and anything\nin Insightis on the same variant. A caller that wants a fixed ink passes one: `className` wins\nover the variant through `cn`.\n\n**A story for it.** `SecondaryInherits` puts the same link in four surroundings and shows it as\nfour colours, with `primary` beside it as one colour in all four.\n\n**patch.**\n## 206. `LinkButton` — `tooltip`, and a refused link that can say why\n\n`src/components/LinkButton/index.tsx`\n\n```ts\ntooltip?: ReactNode | true   // true shows the aria-label\ntooltipSide?: TooltipSide    // default 'top'\n```\n\n`LinkButton` was the one control in the library that did not go through\n`disabledProps(disabled, hasTooltip)` (`src/components/Tooltip/ControlTooltip.tsx`). It had no\n`tooltip` prop at all and hardcoded the native `disabled` on the `<button>` it renders without\n`href`. `Button`, `IconButton` and `Switch` all use that helper, and its reason is written into\nits own JSDoc: a natively disabled button takes no hover and no focus, so its tooltip would never\nopen.\n\n- **The prop is `Button`'s, spelled the same** — `resolveTooltip(tooltip, props['aria-label'])`,\n  the element built into a variable, the whole thing returned inside `ControlTooltip`. Nothing new\n  was invented for this: a reader who knows one control knows the other.\n- **Only the `<button>` branch takes `disabledProps`**, spread last so it can replace `onClick`.\n  With no tooltip it returns `{ disabled: true }` and nothing moves. With one it returns\n  `aria-disabled`, `data-disabled` and a swallowed click, so Tab reaches the control and the\n  reason opens.\n- **The `<a>` and `asChild` branches are untouched.** `disabled` is not an attribute an anchor\n  has, and both already carried the soft-disabled shape — `aria-disabled` plus a cancelled click —\n  so a tooltip opens on them as they were.\n- **`aria-disabled` stays on all three branches**, set as before rather than left to the helper.\n  `disabledProps` returns it only in the tooltip case, and `linkButtonVariants` paints the refused\n  state through `aria-disabled:` utilities, so taking it out would have lost the\n  `--ink-inactive` ink on every plain disabled link.\n\n**Nothing in the repository was broken when this was written.** No `LinkButton` is wrapped in a\n`Tooltip` today, and the only call site passing `disabled` is `ListSelectionBar`'s select-all\n(§204), which has no tooltip and keeps the native attribute. This closes the gap before it is\nstood on: owner's call, 2026-12-07, \"колись може бути задізейблена і треба буде тултіп\".\n\n**Checked against the industry, not only against the repository.** The rule the sources give is\nthe same one the helper encodes — the native attribute by default, `aria-disabled` when the\ncontrol must stay focusable or show a tooltip ([PatternFly](https://patternfly.org/components/button/accessibility),\n[James Scholes on the W3C ARIA Practices list](https://lists.w3.org/Archives/Public/public-aria-practices/2023Jul/0006.html),\n[MDN](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled)).\nThe APG itself is mid-revision on whether disabled controls should be focusable at all\n([issue 2318, October 2025](https://www.w3.org/2025/10/28-aria-apg-minutes.html)), so there is no\nsettled outside answer that would overrule the library's; this change does not pick a side in\nthat, it only stops one control from answering differently from its three siblings.\n\n**Five tests and a `WithTooltip` story** hold both halves: soft-disabled with a tooltip\n(`aria-disabled`, no native attribute, `data-disabled`, focusable, click blocked), natively\ndisabled without one, and a disabled `<a>` unchanged.\n\n**minor** (`.changeset/link-button-tooltip.md`).\n\n\n---\n\n# `ListPageLayout`\n\n## 133. `ListPageLayout` — the header condenses, and the body takes a class\n\n`src/components/ListPageLayout/index.tsx` · `use-list-header-height.ts`\n\nThe layout owns the scroller, so it is where condensing is decided; `PageHeader`\nstill has no scroll listener (§15). Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.\n\n- `condenseAfter` — past that many pixels, below `lg`, the header condenses: its\n  padding tightens to 6px over `--motion-slow` and the wrapper carries\n  `data-condensed`. From `lg` up the header scrolls away and never condenses.\n- `stickyHeader` also takes a function, `({ condensed }) => node`, so the header\n  can pass `condensed` on to `PageHeader`. No context, no new hook, no\n  `cloneElement` guessing which child is the header. The type is\n  `ListPageLayoutHeaderState`.\n- `bodyClassName` reaches the body's own `pb-3` and `gap-3`, which\n  `contentClassName` cannot — it sits on the column that also holds the header,\n  so its padding stacks. A page's 4rem bottom room is `bodyClassName=\"pb-16\"`.\n- `data-slot` on both parts: `list-page-layout-header`, `list-page-layout-body`.\n\n**A flicker the simple rule has.** `scrollTop > 60` — what the Insightis kit did\n— loops under scroll anchoring: stop just past the line, the header shrinks, the\nbrowser takes the difference off `scrollTop`, the header grows back, and it\nrepeats every frame (62 ↔ 48, measured in Chromium). The layout adds back the\nheight the header lost since it condensed, so the test is stable; a unit test\nholds it there.\n\n**minor** (`.changeset/list-page-layout.md`).\n\n---\n\n# `ListSelectionBar`\n\n## 204. `ListSelectionBar` — select-all was a copy of the link recipe\n\n`src/components/ListSelectionBar/index.tsx`\n\nThe select-all control was a `Button variant=\"transparent\" size=\"sm\"` carrying five\nlines of `linkButtonVariants` by hand. It is the `LinkButton` now, `variant=\"primary\"`,\nand the copied classes are gone.\n\nThree measurable drifts the copy had (measured in Storybook, `Idle` and `EmptyList`):\n\n- **The underline sat 1.5px high.** `underline-offset-2` is 2px flat; the system's link\n  is `underline-offset-[25%]`, which at 14px is 3.5px. Every other link in the library\n  drew its rule lower than this one.\n- **It carried a button's box.** `size=\"sm\"` is `h-8 px-3` — a 32px control with 12px\n  of padding each side, beside a 20px caption. Computed now: `padding: 0px`,\n  `margin: 0px`, 20px tall, top-aligned with the caption to the pixel. The bar's own\n  `min-h-[37px]` is unchanged, so nothing around it moves.\n- **It named its own size.** A link takes the size of the text it sits in, and the row\n  it sits in named none — so the row sets `text-sm` once, for the caption and the link\n  alike. Both measure 14px, as the `size=\"sm\"` button did.\n\n**What did not change, and is worth knowing.** The expectation was that the swap would\nmove the refused state from `disabled` to `aria-disabled` and keep the control in the\ntab order. It does not: `LinkButton` without `href` renders a `<button>` and gives it\nthe native `disabled` as well as `aria-disabled` — its own documented rule, \"disabled\nblocks the click, not only the colour\". Measured on `EmptyList`: `aria-disabled=\"true\"`,\nthe `disabled` attribute present, `focus()` refused, ink `--ink-inactive`. Whether a\nlink-styled control should stay focusable while refused is a question for `LinkButton`\nand every caller of it, not for this bar, and it is not answered here.\n\n**The two labels drop to sentence case** — `Select all` / `Deselect all` (owner's call,\n2026-12-06). `CONTENT-RULES.md` had held them as Title Case for one reason, written into\nthe rule itself: \"(`ListSelectionBar` — a `Button`)\". It is not a `Button` any more, and\nthe file's other rule — \"a `LinkButton` is sentence case, whatever it does\" — is the one\nthat now applies. The rest of the library had already settled there: every `Select all` in\n`MetaRow`, in `LinkButton`'s own stories and in `ClampedText`'s `See more` is sentence\ncase, and this bar was the only Title Case holdout among them. The pair moves out of the\nTitle Case list in `CONTENT-RULES.md` and into the `LinkButton` rule as its example; the\nthree tooltip defaults beside it — `Exit Selection`, `Clear Selection`, `Clear Search` —\nare unaffected, and so is this bar's own `exitSelectionLabel`.\n\nA caller passing `selectAllLabel` / `deselectAllLabel` is unaffected; one taking the\ndefaults sees the new casing. Props, the `toggleSelectAll` branch and both callbacks are\nunchanged, and `onSelectAll` / `onClearSelection` fire as before. Two tests hold the swap:\nthe control is `data-slot=\"link-button\"` with `underline-offset-[25%]` and no box, and a\nrefused one carries `aria-disabled`.\n\n**patch** (`.changeset/list-selection-bar-link.md`).\n\n---\n\n# `ListSkeleton`\n\n## 219. New — `ListSkeleton`, a table's body while its rows are on their way\n\n`src/components/ListSkeleton/index.tsx`\n\n```tsx\n<Table>\n  {header}\n  <ListSkeleton rows={5} />\n</Table>\n```\n\nThe package had `Skeleton` and nothing that spent it on a table, so every paged\nlist drew its own: a different number of rows each time, bars of different\nwidths, and in two places a body that was simply **empty** while it loaded —\nwhich reads as \"nothing here\" rather than as \"not yet\". A list before its rows\narrive is not about any one product (candidate 8).\n\n- **It IS the body**, not something put inside one: it renders `TableBody`, so\n  it goes where `TableBody` would. The rows then carry the table's own dividers\n  and padding, and a consumer cannot put a skeleton row in a body that styles it\n  differently.\n- **The columns come from the table**, through the same count §218 gave\n  `TableCell spanAll` — so the bars stand under the columns they stand in for\n  and nobody writes the number. `columns` is for a skeleton outside the table it\n  imitates; with neither it draws one column rather than none.\n- **`rows` defaults to 5** — enough that the block reads as a list rather than\n  as one stray row, few enough that it does not promise a page of data that may\n  turn out to be three.\n- **The bars are three widths, cycled by column.** A column of identical bars\n  reads as a pattern, and the eye stops taking it for content at all; three\n  widths read as rows of words without pretending to know the words.\n\n**minor** (`.changeset/list-skeleton.md`).\n\n---\n\n# `MetaRow`\n\n## 245. New — `MetaRowAction` · **DRAFT**\n\n`src/components/MetaRow/MetaRowAction.tsx`\n\n`MetaRow` is in `upstream` and identical to theirs since 2026-11-20 (§52,\nretired). This part is ours on top of it: one action in `MetaRowActions`.\n\n```ts\nicon: ReactNode\nchildren: string                                // the words\nvariant?: 'tertiary' | 'destructiveTertiary'    // default 'tertiary'\n// …and every Button prop but its shape: ref, aria-label, disabled, isLoading, onClick, …\n```\n\n- **From `md` (768) up** — the row's `sm` tertiary `Button`, glyph and words.\n  Its classes are the `metaRowActionVariants` recipe (`button`, `label`).\n- **Below `md`** — the words are visually hidden (`max-md:sr-only`) and go to\n  the tooltip; the button closes to the 32px square of an `sm` `IconButton`.\n  Weight, size and place in the row stay.\n- **Why** — on a phone the row holds the count, the link, the actions and the\n  ✕ on one line (\"20 selected · Deselect all · ⟳ 🗑 ✕\"); with the words in,\n  two actions push it onto a second line at 375, and a row that wraps when a\n  selection appears is the jump its 44px floor exists to prevent.\n- **One element at every width** (review of design-system !6, 2026-11-19,\n  `COMPONENT-RULES.md` › \"A child keeps its place in the tree\"). It was an\n  `IconButton` below `md` and a `Button` above, so turning a phone (375 →\n  812) remounted it: focus dropped, `isLoading` reset. Now the label is hidden\n  by CSS and the tooltip is always mounted, kept shut from `md` up through\n  `useMaxWidth(BREAKPOINTS.md)`. A disabled action is soft-disabled\n  (`aria-disabled`), as any control with a tooltip is, so its tooltip opens.\n- **Opt-in** — a plain `Button` in `MetaRowActions` keeps its label at every\n  width. Whether \"below `md` an action keeps its glyph\" becomes the library's\n  rule is the owner's to decide (2026-11-20); until then a row opts in.\n- **How many fit** (measured, \"Deselect all\" and the ✕ in the row): at 320,\n  two actions while the count is \"99 selected\" or shorter — \"999 selected\"\n  already wraps the row to 84px; at 360, three with a two-digit count, two up\n  to \"1,240 selected\". A fourth action, or a longer count at 320, wraps the\n  row; nothing folds actions away yet, and that is an open question, not a\n  rule (`MetaRow.md` › How many fit on one line).\n\n**Used in** — nowhere yet. LinkAI's Connections and Workspaces selection rows\nare built by hand today from `MetaRow`, `MetaRowCount`, `LinkButton` and\n`MetaRowActions` with buttons of their own (`_shared/connections.jsx`,\n`_shared/workspaces.jsx`); they take this part once the bundle carries it\n(DBM-25175). Insightis's chat library is the other candidate.\n\n**Both products.** Additive; a part of our own beside `upstream`'s `MetaRow`.\n\n**minor** (`.changeset/meta-row-action.md`).\n\n---\n\n# `Modal`\n\n## 71. `Modal` — a `size` ladder, and a height it cannot pass · **DRAFT**\n\n`src/components/Modal/ModalContent.tsx`, `globals.css`\n\n`upstream`'s `ModalContent` is one width and one cap: `max-w-lg`,\n`max-h-[90dvh]`. Here it takes `size` — `sm` 22.5rem, `md` 30rem (the default),\n`lg` 36rem, `xl` 56rem — from `--modal-w-*` (`max-w-modal-*`), and caps at\n`--modal-max-h`.\n\n**`xl`.** The ladder stopped at `lg`, 36rem, described as \"for a multi-step wizard\" —\nwhich is a column of fields, the widest thing a form needs. A dialog holding\na **tree** or a **table** is not that: a row of the connection-scope tree\ncarries a disclosure, a name, a row count and a two-state control, and the\ncontrol alone is 150px. At 36rem the table names truncated to one word.\n\n`xl` is 56rem — the same ratio step as 30 → 36 — and still leaves a page\ngutter on a 1280px window, which is inside the 900px minimum this product\ndeclares only because the dialog caps at the viewport anyway.\n\nIt is a last resort, and the docblock says so: a surface this wide covering\nthe page is usually the sign that the thing belongs on a screen of its own.\nThe case for using it has to say why the context behind must not be lost.\n\n`--modal-w-xl` in `globals.css`, `max-w-modal-xl` in the preset, and the class\nlisted in `gen-classlist.mjs` — a `max-w` the enumeration does not know about\ncompiles to nothing (§19), and the ladder is enumerated by name.\n\n### And a height it cannot pass\n\nWidening the ladder made the other axis the problem: a dialog holding a tree\ngrows with its content, and `ModalContent` had `max-h-[90dvh]` — 10% of the\nwindow left over, split between two ends, so on a 900px window the dialog\nstopped 45px short of each edge and read as a page with a hairline round it.\nA dialog has to be visibly ON something.\n\n`--modal-max-h: 80dvh` in `globals.css`, `maxHeight: { modal: … }` in the\npreset, `max-h-modal` on `ModalContent`, and `modal` in the `max-h` cross in\n`gen-classlist.mjs`. Measured on a 900px window: 720px, with the tree\nscrolling inside its own body. The arbitrary value had to go for the same\nreason `max-w-[56rem]` could not stay — `max-h-[90dvh]` is not enumerated, so\nit compiled to nothing and the cap was never applied at all.\n\n`dvh`, not `vh`: on a window whose chrome can retract, `vh` measures the\nlarger state and a dialog sized against it is clipped in the smaller one.\n\n## 198. `ModalBody` and `ScrollShadow` — a body that scrolls cut its last field in mid-air\n\n`src/components/Modal/ModalBody.tsx`, `src/hooks/use-trailing-gap/index.ts` (new),\n`src/hooks/use-scroll-shadow/index.ts`, `get-mask-image.ts`\n\nInsightis's \"Create metric\" is 588px tall; the cap is 80dvh (§71), so on any window under ~735px\nits body scrolls — 12px at 720. Scrolling was never the problem. What it looked like was: the last\nfield, the Data Source picker, ended with no bottom border, dissolving into an empty band, and the\nfooter's divider ran 16px below that band. The dialog read as cut off, not as a body that scrolls.\nTwo things did it:\n\n- **The body ended a gap above the divider.** `ModalFooter`'s `mt-4` is a margin *outside* the\n  scrolling body, so the scroll edge — where content is cut — sat 16px above the footer's line, in\n  mid-air, with nothing there to pass under.\n- **The fade was 40px whatever was hidden.** `useScrollShadow` knew only *whether* there was more\n  to scroll, so 12px out of sight got the same 40px fade as 400 — over a field that was almost\n  entirely in view.\n\nThe owner's call of 2026-11-24: *«Воно може скролитись. Питання в тому, щоб воно не обрізалося, і\nтінь не обрізала попап.»*\n\n**`ModalBody` takes the footer's gap inside.** `useTrailingGap` measures the next element's top\nmargin (the footer's `mt-4`), adds it to the body's bottom padding and pulls the body's margin back\nby as much. At rest nothing moves — the content, the divider and the dialog's height are where they\nwere, in every dialog. But the scroll edge is the divider now: what scrolls passes under the\nfooter's line. And a body that overflows by less than the gap shows all of its content — at 720\nthe picker sits whole, 4px above the line, only part of the padding out of sight.\n\nMeasured rather than a class (`-mb-4 pb-4`), because callers change both sides:\n`ConfirmationDialog`'s footer is `mt-0` (nothing to move, so nothing set), its body `pb-5`; Insightis's\naccount modal gives its body `p-5` and no footer. The move adds to whatever the body's own padding\nis; with no gap, or nothing after the body, no style is set. A caller's own inline bottom padding\nor margin turns it off. The header's `mb-3` stays outside: it has no divider to pass under.\n\n**The fade is what is hidden.** Per end: the scroll left that way less the area's own padding on\nthat end — padding under the fold is empty space and earns no fade — capped at `size`. So the fade\ngrows in from nothing as content passes under the edge instead of popping in at full length after\none pixel, and it never dims content that is in view. `getMaskImage` takes a length per end\nalongside the old `true`/`false`. The area's own `style` and `class` are watched as well: a padding\nchange need not resize the content box (the move above leaves it as it was), so the\n`ResizeObserver` would not have seen it.\n\n`onVisibilityChange` still fires only when an end starts or stops fading, not on every length.\n\n**Both products.** Every `ModalBody` followed by a `ModalFooter` now scrolls under its divider;\nevery `ScrollShadow` (`ActivityTray`, `FilterChips`, lists) fades by what is hidden — the same at\nrest and at full length, gentler at the ends. No API removed.\n\n**patch.**\n\n\n---\n\n# `PageHeader`\n\n## 15. `PageHeader` — the back control, the slots, `condensed`, the title · **DRAFT**\n\n`src/components/PageHeader/index.tsx`\n\n`upstream`'s `PageHeader` is `titleLeft`, the `h2` title, `titleRight` and\n`actions`: a `div` with `mb-2`, the title cluster at `gap-2`, the actions at the\nfar edge at `gap-2`. On top of that, here:\n\n- **`onBack`** (`backLabel`) — a tertiary back control before the title: a 36px\n  box with a 24px glyph, the glyph 12px from the title (the cluster's `gap-1`\n  plus `me-0.5`). At 12px the arrow still reads as the title's own; the rest of\n  the row is spaced wider.\n- **`titleLeft` opens the row** — before the back control when there is one;\n  the mobile sidebar trigger goes there. `upstream` describes it as immediately\n  before the title.\n- **`titleRight`** sits 12px from the title (`ms-2` on the cluster's `gap-1`).\n- **The row** is a `<header data-slot=\"page-header\">` with no margin of its\n  own, its parts and its actions 12px apart (`gap-3`).\n- **`condensed`** — the header once the page scrolls: the same row with the\n  title at `heading20` (the kit's `.cl-page-title` once its sticky head has\n  scrolled) where the full title is `upstream`'s `h2` (`text-2xl md:text-3xl`),\n  and the back control at 32/16, sized against the title. Every part keeps its\n  column, so it is a shrink, not a relayout. On a 900px window a header that\n  stays put is a fifth of the height in front of the form.\n  - **The consumer decides when** — no scroll listener: which element scrolls\n    is the page's fact (`ListPageLayout condenseAfter`, §133, decides it for a\n    list page).\n  - **It moves as one** — the title (30 → 20px), the back control's box and its\n    glyph (24 → 16px) over `--motion-slow` (240ms) on the standard curve\n    (`transition-all duration-slow`), `motion-reduce:transition-none`; a\n    consumer animates its padding over the same. In one frame it read as a\n    jump; a font-size transition reflows one line of one header for a quarter\n    of a second, the cost that did not show. The kit's `.cl-page-title`\n    animates its size too.\n- **The title truncates**, one line beside the actions; `wrapTitle` wraps it\n  instead (`min-w-0 break-words`), so on a phone \"Data Sources\" beside Create\n  Connection does not read \"Data So…\". `upstream`'s always wraps.\n- **From** — LinkAI, the connection form (the back control, `condensed`).\n  `wrapTitle` from Insightis, whose kit carried its own copy (owner's call,\n  2026-10-19).\n- **Used in** (2026-11-03) — LinkAI: Connections, the connection form,\n  Workspaces, the catalog (`onBack`, `condensed`). Insightis: `ListPage`\n  (`onBack`, `wrapTitle`).\n\n```jsx\n<PageHeader\n  title=\"Connect to DB2\"\n  onBack={…}\n  titleRight={<Badge variant=\"secondary\" leftSlot={<ConnectorLogo connector=\"DB2\" size=\"2xs\" />}>DB2</Badge>}\n/>\n```\n\n**minor** (`.changeset/page-header.md`; `wrapTitle` in `.changeset/list-page-layout.md`).\n\n---\n\n# `Pagination`\n\n## 82. `Pagination` — a stream read in order has no use for page numbers · **DRAFT**\n\n`src/components/Pagination/index.tsx`\n\nNew prop: `showPageNumbers` (default `true`, so nothing that exists moves).\n\nThe component always drew the numbered buttons. That is right wherever a page\nnumber is a DESTINATION — a table somebody searches, sorts and comes back to,\nwhere \"page 4\" is a place you meant to be. It is wrong for a stream that is read\nin order. A connection's log is the case that raised it: three pages, three\nnumber buttons, all of them doing what Next does, and the one that is current\ndoing nothing at all. What keeps the reader's place there is the range beside\nthe control — *Showing 51–100 of 118* — and what moves it is Prev and Next.\n\n```jsx\n<Pagination\n  currentPage={page}\n  totalPages={pages}\n  onPageChange={setPage}\n  showFirstLast={false}\n  showPageNumbers={false}\n/>\n```\n\nPair it with `showFirstLast={false}`: First and Last are jumps of the same kind,\nand leaving them in while the numbers go is half a decision.\n\n## 93. `Pagination` takes a rung, and the page gets a floor · **DRAFT**\n\n- **`Pagination`** — new `size` prop: `sm` (32px, default) · `xs` (24px).\n  Threaded to `PageButton`, `NavButton` and `EllipsisIndicator`; the row gap\n  closes with it (8px → 4px). New `Pagination/size.ts` holds the type and the\n  box map, so one file decides what a rung measures.\n- **`lib/utils`** — new `pageFloor` recipe (`pb-8`), beside `focusRing` and\n  `glyphStroke`.\n\n### The rung\n\nEvery part was hard-coded to `size-8` with `size=\"sm\"` underneath it. That is\nright when the pager is the page’s own control, and wrong under a table: there\nit shares a footer band with the range it annotates — \"Showing 1–20 of 300\" at\n`body12` — and a 32px control beside 12px text is the loudest thing in a strip\nwhose whole job is to be quiet. 24px is the floor for the hit target, so the\nladder is two rungs and stops.\n\n### The floor\n\nRaised by the connections prototype, where the last table row finished flush\nagainst the bottom of the window — for the second time.\n\nThe reason it comes back is that the padding looks present and does nothing.\nA page puts `pb-8` on its content box, that box is `min-h-0 flex-1`, and such\na box is sized to the SCROLLPORT: its padding is drawn at its own bottom edge,\nwhich is the bottom of the window, and the content scrolls straight past it.\n\nPadding on the scroll container is the other wrong answer — it moves the sticky\nconstraint rectangle, and a `sticky bottom-0` commit bar then stops short of the\nwindow with the form scrolling visibly underneath it.\n\nSo the recipe names where it goes as much as what it is: the element that GROWS\nwith the content. `lib/utils` is re-exported into the design-sync bundle, so a\nconsumer gets the name rather than a number it picks for itself.\n\n## 161. `Pagination` — `totalItems` and `pageSize`, the range · **DRAFT**\n\n`src/components/Pagination/index.tsx`\n\n```ts\ntotalItems?: number   // with pageSize → \"Showing {from}–{to} of {total}\"\npageSize?: number\n```\n\n- **What** — the readout `Pagination.md` and the `showPageNumbers` / `size`\n  docs already ask for (\"always show the current range and the total\"), built\n  by hand beside the pager at three places in the prototype (2026-10-27).\n- **Look** — \"Showing 26–50 of 60\" (en dash), `body12`, `--ink-secondary`, on\n  the leading edge of one band; the pager on the trailing edge; `flex-wrap\n  justify-between gap-3`, the band every one of the three drew. Pair it with\n  `size=\"xs\"` under a table.\n- **Arithmetic** — from `(currentPage − 1) × pageSize + 1` to\n  `min(currentPage × pageSize, totalItems)`; an empty list reads 0–0 of 0.\n- `totalPages` is still the caller's; without both new props the pager renders\n  alone, as before.\n\n**minor** (`.changeset/pagination-range.md`).\n\n---\n\n## 205. `Pagination` — `hideOnSinglePage`, the guard every caller wrote · **DRAFT**\n\n`src/components/Pagination/index.tsx`\n\n```ts\nhideOnSinglePage?: boolean   // default false — at totalPages <= 1, render nothing\n```\n\n- **What** — one page has nowhere to go: First, Prev, Next and Last are all disabled and\n  the single number is already current. Ten call sites in the LinkAI prototype wrote that\n  guard themselves (2026-12-06), and wrote it in two spellings — `rows.length > PER_PAGE`\n  at some, `pageCount > 1` at others — which is the whole reason the kit grew a wrapper\n  component around the pager. Ant ships the prop under this exact name; Cloudscape simply\n  draws no pager at one page.\n- **Default `false`, so the prop is opt-in.** That is what this component already does\n  with every prop it has gained: `showPageNumbers`, `showFirstLast` and `showPrevNext`\n  each default to the behaviour that was there before them, and `totalItems` / `pageSize`\n  leave the pager \"alone, as before\" when absent (§161). A default of `true` would take a\n  control away from every caller that never asked, which is the one thing a new prop here\n  must not do. The cost is that each call site passes it.\n- **The range readout goes with it.** At `totalPages <= 1` the component returns `null`\n  before the band is built: \"Showing 1–12 of 12\" annotates controls, and there are none\n  left. A caller that wants the count without the pager puts the count on its own page.\n- `totalPages={0}` — an empty list — is hidden too. A test holds both, and a story shows\n  the three cases side by side: hidden, the same page with the prop off, and two pages.\n\n**minor** (`.changeset/pagination-hide-on-single-page.md`).\n\n---\n\n## 239. `Pagination` — one ladder, so every button in the row is the same square\n\n**⬆ HAND OVER FIRST** — the owner marked this one for the developers' package (`devart/components/devart.ui.react`) ahead of the rest (2026-12-15).\n\n`src/components/Pagination/size.ts`, `PageButton.tsx`, `NavButton.tsx`,\n`EllipsisIndicator.tsx`, `index.tsx`\n\nThe owner, on the pager in the prototype (2026-12-15): «Досі не виправлена\nпагінація. Тут різні розміри кнопок.» And on the fix: «Створювати нові\nкомпоненти треба було поправити ті кнопки, які є.»\n\n**Measured in Storybook, `Compositions/Pagination` → `WithRange`\n(the footer rung), `getBoundingClientRect()`:**\n\n| | before | after |\n|---|---|---|\n| Prev / Next | 28 × 28, glyph 14 | 24 × 24, glyph 14 |\n| Page number | 24 × 24, text 12px | 24 × 24, text 12px |\n| Ellipsis | 24 × 24 | 24 × 24 |\n\n`Default` (`sm`) was already one square — 32 × 32 everywhere — and is\npixel-identical after the change, \"10\" included.\n\n- **Cause** — the pager carried a THIRD size ladder. `size.ts` named two rungs\n  of its own, `{ sm: 'size-8', xs: 'size-6' }` (32 and 24), and `NavButton`\n  passed those letters straight to `IconButton`:\n\n  ```tsx\n  <IconButton size={size} … />   // 'xs' here meant 24; on IconButton it is 28\n  ```\n\n  `Button` and `IconButton` agree letter for letter — `xs` 28, `sm` 32, `md` 36,\n  `lg` 40, `xl` 44 — so the rule \"the same size is the same height\" held\n  everywhere except here. It broke because `xs` meant 24px in one file and 28px\n  in another, and because `'xs'` is a real `IconButton` size, TypeScript had\n  nothing to say. `sm` happened to agree at 32 in both, which is why only the\n  footer rung showed it.\n- **Why the third ladder existed** — `Button`'s own ladder stopped at `xs` = 28,\n  so the library had no 24px labelled button for a table footer. §93 wrote a\n  local box map rather than add the rung. §240 adds it: `Button` gains `2xs`\n  (24px) and a `square` axis.\n- **Changed** — `PaginationSize` is now `'sm' | '2xs'`, the shared ladder's own\n  names, and the pager owns no size map: the numbers take the rung from\n  `Button` (`size={size} square`), the arrows from `IconButton` (`size={size}`,\n  passed through, which is now correct). `paginationBoxVariants` is deleted, and\n  with it the hand-written `px-0` on `PageButton`.\n- **One recipe stays** — `paginationEllipsisVariants`, because the \"…\" is a\n  `<span>` and not a button, and it has to hold the same width in the row.\n- **The rung is renamed, not re-measured** — `size=\"xs\"` becomes `size=\"2xs\"`,\n  the same 24px. A draft prop, but every consumer that passes `size` moves, and\n  **ten call sites in the LinkAI prototype pass `size=\"xs\"`**:\n  `_shared/connections.jsx`, `_shared/form.jsx`, `_shared/workspaces.jsx`,\n  `_shared/principals.jsx`, `_shared/principals-improved.jsx` (three) and\n  `prd/candidates.jsx` (two). Under the new type that letter names no rung, so\n  CVA falls back to the default and every table footer there grows from 24 to\n  32px. They draw 24 today only because the bundle predates this change. The\n  rename and those ten call sites travel together, or `xs` stays as a second\n  name for the same 24px — undecided. This package's own stories and review\n  page move with it either way.\n\n**minor** (`.changeset/pagination-shared-size-ladder.md`).\n\n---\n\n# `PinToggle`\n\n## 136. New — `PinToggle` · **DRAFT**\n\n`src/components/PinToggle/index.tsx`\n\nPin a row: an outline glyph when off (`tertiary`), a filled brand glyph turned\n30° when on (`primaryTertiary`), both keyed on `aria-pressed`. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.\n\n`pressed` / `defaultPressed` / `onPressedChange`, `pinLabel` (\"Pin\"),\n`unpinLabel` (\"Unpin\"), `size` (default `2xs`). The accessible name stays\n\"Pin\" in both states — the pressed state says the rest — and only the tooltip\nflips. Its clicks and keys never open the row. Not taken from the kit: the glyph\nstraightening on hover. **minor** (`.changeset/list-row-actions.md`).\n\n---\n\n# `Popover`\n\n## 34. `PopoverContent` — a closed panel stayed painted\n\n`src/components/Popover/PopoverContent.tsx`\n\n```diff\n  'data-[state=closed]:animate-out',\n+ 'data-[state=closed]:fill-mode-forwards',\n  'data-[state=closed]:fade-out-0',\n  'data-[state=closed]:zoom-out-95',\n```\n\nMeasured in the browser with the page's bridge removed: after clicking a second\nrow's trigger, the first popover held `display: block` and **`opacity: 1`** for\nover 700ms before Radix unmounted it — two panels on screen at once, one of them\nbelonging to a row already left.\n\nThe cause is in the compiled rule:\n\n```css\n.data-\\[state\\=closed\\]\\:animate-out[data-state=closed]{animation-name:exit;animation-duration:.15s}\n@keyframes exit{to{opacity:var(--tw-exit-opacity,1); transform:…}}\n```\n\n`exit` has only a `to` frame and nothing sets `animation-fill-mode`, so the\nmoment the 150ms run ends the element **snaps back** to its own opacity and sits\nthere fully painted until the unmount lands. `forwards` holds the faded-out end\nframe instead.\n\nThe page's bridge was `[role='dialog'][data-state='closed'] { display: none }`,\nwhich is worse than it looks: `display:none` also stops the animation, and the\n`animationend` Radix is waiting on to unmount never fires.\n\n**Both products.** Purely additive — it changes nothing while the popover is\nopen or opening. The same pattern (`animate-out` with no fill mode) is on\n`DropdownMenuContent`, `TooltipContent` and `SheetContent`; none of them was\nreported, so they are left alone and noted here rather than changed blind.\n\n## 88. `Popover` floated on the page colour\n\n- **`PopoverContent`** — background `bg-surface-page` → **`bg-surface-card`**.\n\nSurface/Page is the colour the page is painted. A popover wearing it had no\nsurface of its own: over the page body only the 1px border said where the\npanel began, and over a card — which is where most of them open — it read as\na hole cut in the card rather than a panel above it.\n\n`DropdownMenuContent` has always been `bg-surface-card`, and the two are the\nsame family of floating panel with the same elevation shadow. One of them\nwearing the page colour was the defect; the shade itself was never the\ndecision.\n\nRaised by the connections prototype, where a popover carrying a connection’s\ndescription and its problems opens over the catalog table.\n\n---\n\n# `PortalContainer`\n\n## 203. New — `PortalContainerProvider` · **DRAFT**\n\n`src/components/PortalContainer/index.tsx`, `src/lib/portal-container.ts`\n\nPortalled content — menus, popovers, tooltips, dialogs, sheets — renders inside\nthis element instead of `document.body`. Radix portals to the body, which is\nright for an app and wrong in two places:\n\n- **Scoped theming.** A `.dark` class on a subtree never reaches the body, so a\n  dropdown opened from a dark panel renders light. A page that shows light and\n  dark at once needs the overlay to re-theme with the subtree it came from.\n- **Containment.** An overlay that escapes its container paints over whatever is\n  beside it — a real problem inside a grid, a card, or a preview cell.\n\nThe element is `position: relative`, so Radix's absolute positioning resolves\nagainst it, and it carries a transform, which makes it a **containing block**:\nwithout that, `position: fixed` descendants (a modal, a sheet, Radix's popper)\nresolve against the viewport no matter which node they are portalled into, and\nescape anyway.\n\n`DropdownMenuContent`, `PopoverContent`, `TooltipContent`, `SelectList` and the\ntour's overlays (`Spotlight`, `Annotation`, through `usePortal`) read it with\n`usePortalContainer`. Each also takes an explicit `portalContainer`, which always\nwins over the context.\n\n- **From** — the dark-theme pass (2026-09-15): every component gained a\n  `DarkTheme` story, and a dark story is a dark subtree inside a light page.\n- **Used in** (2026-11-30) — LinkAI: every design page mounts it at the root\n  beside `TooltipProvider` (connections, kit, users, workspaces). Insightis: the\n  kit's storybook entries (`AskUserPanel`, `ChatFilePreview`, `Composer`,\n  `QueueBand`). The bundle's preview runtime wraps every example in it.\n\n**Not in `upstream`.** They switch the theme with a class on `<html>` —\n`darkMode: ['class']` in the preset, `withThemeByClassName` in Storybook — so one\ntheme paints the whole page and a portal to the body is already inside it. There\nis no `portalContainer` prop and no provider anywhere in their `src`, which is\nwhy `Tooltip`'s `portalContainer` is held back from !47: the prop has nothing to\nresolve against until this goes over.\n\n**minor** (`.changeset/portal-container.md`).\n\n---\n\n# `ProgressBar`\n\n## 105. `ProgressBar` — `trackVariant` · draft\n\n- **`ProgressBar`** — new `trackVariant?: 'default' | 'destructive'`. The\n  track's `bg-surface-chips` moves from the base into `default`;\n  `destructive` is `bg-fb-red`. The indicator's `variant` is unchanged.\n\nFor a bar that splits a whole into two answers — the workspaces prototype's\n\"Members with access\": 12 Allowed · 12 Denied — the grey track read as \"nothing\nyet\", so the Denied half looked empty. With `variant=\"green\"` and\n`trackVariant=\"destructive\"` both halves show.\n\n## 226. `ProgressBar` — `indeterminate` · draft\n\n`src/components/ProgressBar/index.tsx`, `ActivityTray/ActivityTrayItem.tsx`, `src/tailwind-preset.ts`\n\n```ts\nindeterminate?: boolean   // default false\n```\n\n**From** Insightis: the loads tray shows a file's upload as a percentage, but a dataset's or a\nmetric's load has nothing to count against, so its row had a moving bar Insightis drew itself\n(`MovingBar`, `.ik-dlt-bar-fill`) out of the bar's own classes. **Used in** (2026-12-14): Insightis\n— that one row, still on the stand-in until the bundle is re-vendored; LinkAI — none.\n\n- The track, the fill, the sizes and the rounding are the determinate bar's. The fill is a third of\n  the track and runs from off its left edge to past its right one (`animate-progress-indeterminate`:\n  1.6s, `cubic-bezier(0.4, 0, 0.2, 1)`, infinite). Under reduced motion it runs at 3.2s rather\n  than stopping — a still bar reads as stuck, or as done.\n- Radix gets `value={null}`: `data-state=\"indeterminate\"` on the bar and its indicator, no\n  `aria-valuenow` or `aria-valuetext`. The `aria-label` is all a screen reader gets, so keep it.\n- `indeterminate` wins over a `value` passed beside it.\n- A bar with no `value` and no `indeterminate` is still an empty bar, as before: `File` and\n  any other caller that leaves `value` out keep what they had.\n- **`ActivityTrayItem`** — `progress` is optional when `hasProgress` is set; left out, the bar is\n  indeterminate. `progress={0}` stays a determinate empty bar.\n\n---\n\n# `PromoCard`\n\n## 116. `PromoCard` — the hover holds over the dismiss\n\nThe dismiss is a sibling of the link laid over its corner, and `upstream`'s\nhover is `hover:bg-state-hover` on the link. So the pointer moving from the card onto\nthe ✕ left the link — and the card dropped its hover while the pointer was still\non it. The Insightis original does the same (`.promo-card:hover` on the anchor,\nthe ✕ beside it, and there the card also fell 1px as its lift went), which is\nhow it reached the package.\n\nThe hover now hangs on the root: `group/promo-card` there,\n`group-hover/promo-card:bg-state-hover` on the link. Over the ✕ the card keeps\nits fill and the ✕ adds its own tertiary wash on top. The hit areas do not change:\nthe link is still the card, the ✕ still its own control.\n\n---\n\n# `RowMenuButton`\n\n## 137. New — `RowMenuButton` · **DRAFT**\n\n`src/components/RowMenuButton/index.tsx`\n\nThe ⋮ at the end of a list row and the menu it opens — what every list with a\nrow menu hand-rolled. It is not a new look (`IconButton` `tertiary` `2xs`),\nso it is not a variant, and it is not a part of `SelectableListCard`: exports\nare by subpath, and a `TableRow` would otherwise import a list card to get a\nkebab. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.\n\n- `reveal` (default on) fades it in off `group/row` — hover, keyboard focus on\n  or inside the row, open — by opacity only, so nothing in the row moves. Below\n  `md` and with `(hover:none)` it is always there. (Keyboard focus, not\n  focus-within, since §227.)\n- Its clicks and keys, and the portalled menu's, never reach the row.\n- A menu item that moves focus keeps it: `DropdownMenuContent` hands focus back\n  to the trigger only when it went nowhere (`document.body`), so Rename's field is not robbed.\n- It names itself in a tooltip, the same as `SidebarChatItem`'s ⋮, so the two\n  row menus read alike. Needs a `TooltipProvider` above.\n\n**minor** (`.changeset/list-row-actions.md`).\n\n## 227. `RowMenuButton` · `TableActionsCell` — the reveal keys on keyboard focus · draft\n\n`src/components/RowMenuButton/index.tsx`, `src/components/Table/TableActionsCell.tsx`\n\nBoth revealed on `group-focus-within/row`. A closing menu hands the focus back to its trigger, so\nafter a click the row kept focus-within and the ⋮ stayed up on a row the pointer had already left\n(Insightis had fixed the same fault by hand in its `FavoriteToggle`).\n\n- **The reveal** — `group-focus-visible/row` (the row itself, a focusable card row) and\n  `group-has-[:focus-visible]/row` (anything in it) in place of `group-focus-within/row`. A focus a\n  script moves after a pointer press is not `:focus-visible`, so the ⋮ fades with the hover; a\n  keyboard user still sees it on every stop in the row.\n- Unchanged: `aria-expanded` holds it up while its menu is open; below `md` and with `(hover:none)`\n  it shows at rest.\n- Regression test: the trigger's class list carries no `focus-within`.\n\n**patch** (`.changeset/row-reveal-keyboard-focus.md`).\n\n---\n\n# `SearchInput`\n\n## 216. `SearchInput` — `noun`, one word for the placeholder and the name\n\n`src/components/SearchInput/types.ts`, `SearchInput.tsx`\n\n```tsx\n<SearchInput noun=\"connections\" />\n// placeholder \"Search connections…\"   accessible name \"Search connections\"\n```\n\n- **What** — sixteen sites wrote the placeholder and the accessible name by hand\n  and nothing checked that the two agreed (LinkAI, candidate 6). One noun now\n  writes both. Cloudscape and Polaris derive the rest from one label the same\n  way.\n- **The ellipsis belongs to the placeholder only.** `Search connections…` is text\n  cut off, which is what `CONTENT-RULES.md` keeps the character for; the spoken\n  name is `Search connections`, because a screen reader reads the character out.\n- **Either string still wins when given.** `placeholder` and `aria-label` are\n  unchanged and override what the noun writes, so a field that needs its own\n  words keeps them.\n- **`placeholder` is no longer required**, and a field given neither falls back to\n  `Search…` with no accessible name of its own.\n\n**The house rule did not fit, and that is worth recording.** `COMPONENT-RULES.md`\nsays a requirement like \"one of these two\" lives in the types as a union. Written\nthat way — `{ noun: string; placeholder?: string } | { noun?: undefined;\nplaceholder: string }` — the component itself compiles, and every story of\n`SearchInput` and `SearchInputWithResults` stops: Storybook builds a story's\n`args` type by intersecting a union's members, which collapses this one to\n`never`, taking the stories' own helpers with it. Three encodings were tried\n(`noun?: string`, `noun?: never`, `noun?: undefined`) and all three collapse. A\ntype nobody can use is worse than a requirement written down, so both props are\noptional, the reason sits in `types.ts` where the union would have been, and a\ntest holds what a field with neither does.\n\n**minor** (`.changeset/search-input-noun.md`).\n\n---\n\n# `SegmentedControl`\n\n## 73. `SegmentedControl` — `tone`, `tinted`, `deselectable`, `semantics` · **DRAFT**\n\n`src/components/SegmentedControl/*` · `SegmentedControl.md`\n\nThe control had one selected state, a raised card-tone pill — right when the\noptions are alternatives of one kind (Read / Read & write, Light / Dark), wrong\nwhen it states a **fact with a consequence**: Included / Excluded down a\nforty-row scope tree, read at a glance for the exceptions.\n\n- **`tone`** on `SegmentedControlTrigger`, `positive` / `negative` — the chosen\n  option is the fill, `--fb-green` / `--fb-red`, white on it\n  (`--content-on-solid`), no pill shadow, one green and one red in both themes\n  like the destructive button. On the trigger, not the control: only the option\n  knows whether it is the permissive one. Unchosen, both tones are the neutral\n  text of any trigger — the colour is the answer, not the offer. The dark fill\n  is stated (`dark:data-[state=active]:bg-fb-*`): the base's\n  `dark:data-[state=active]:bg-surface-chips` out-specified the bare tone, and\n  a chosen Allow was a grey chip.\n- **`tinted`** on a trigger — a value in effect without being chosen on this\n  row (inherited, a default), on an unchosen option: the tone's wash at 10%\n  under its ink, `--fb-green-text` / `--fb-red-text` (§167); neutral is\n  `bg-surface-card/60 text-ink-primary`. Sets `data-tinted`. 10%, a step under\n  a Badge's 15%, because it sits on the recessed track. Hover keeps the wash and\n  the ink and takes the rim every option takes — a 30% hover fell under 4.5:1\n  (green 2.4:1 on light). A plain unchosen option keeps the neutral hover\n  whatever its tone: a grey option turning red under the pointer offered a Deny\n  nobody had chosen.\n  - `tintedLabel` (default `'in effect'`) — read after the label while the\n    option is tinted and not chosen; a screen reader heard \"not checked\".\n- **`deselectable`** on the control — `value` may be `''`: a press (mouse down,\n  Enter / Space) on the chosen, enabled option clears it, `onValueChange('')`.\n  The consumer's own `onMouseDown` / `onKeyDown` run first; Radix's handler is\n  stopped. The root holds the value beside Radix and puts `deselectable`,\n  `value` and `clear()` on the context. The way back to \"inherit\" is the\n  control's: a page catching the press itself did it on one tree and not the\n  other.\n- **`semantics`** `'tabs' | 'radio'`, radio by default when deselectable — the\n  list a `radiogroup`, each option a `radio` with `aria-checked`; arrows, Tab\n  and Space as before. Built on Radix Tabs, every picker announced \"Allow, tab,\n  1 of 2\" and pointed `aria-controls` at a panel it never renders. A view\n  switcher with `SegmentedControlContent` stays `tabs`.\n- **Docs** — `SegmentedControl.md`: the one-active rule names its exception;\n  Tones, Nothing selected, Disabled (keeps tone and tint, dimmed), A tooltip on\n  a trigger (wrap it: `TooltipTrigger asChild` overwrites `data-state`).\n  Stories: Tones, Tinted, Deselectable, Disabled.\n- **Build** — listed in `gen-classlist.mjs`: `CV` carries\n  `data-[state=open|on|checked]`, not `active`, the state Radix Tabs stamps,\n  and a colour on it compiles to nothing otherwise (§19).\n- **From** — LinkAI, the workspace's Data model and Permissions trees.\n- **Used in** (2026-11-03) — LinkAI: `LevelToggle`, the row toggle of both\n  trees, and the review kit's access page. Insightis: none.\n\n\n## 232. `SegmentedControl` — `size`: a middle step, the old `md` is `lg` · draft\n\n`src/components/SegmentedControl/SegmentedControlTrigger.tsx` · `SegmentedControlContent.tsx` · `SegmentedControlContext.ts`\n\nTwo sizes with nothing between: `sm` 26px (the control's full height, the track's 2px inset and\n1px border included) and `md` 38px. `md` stood taller than the buttons beside it and read as\ngigantic on a page's view switch, so it was hardly usable; `sm` is a toolbar size.\n\n- **`sm`** 26 — unchanged (`h-5`).\n- **`md`** 32 — new, the default: a 26px trigger (`h-[1.625rem]`, `px-2.5`, `text-sm`, 14px icon),\n  level with `Button size=\"sm\"`.\n- **`lg`** 38 — what `md` was (`h-8`, `px-3`).\n- **Breaking, visually:** a control with no `size` or `size=\"md\"` is 6px lower. Pass `size=\"lg\"`\n  to keep the old height.\n\n**From** Insightis — the metric preview's period and view switches (2026-12-15).\n**Used in** (checked 2026-12-15) — Insightis: the review bar, the metric preview and editor, the\nDatasets page; LinkAI: six controls on the default size, one `sm`. None asked for 38 on purpose.\n\n**minor** (`.changeset/segmented-control-md-step.md`).\n\n## 244. `SegmentedControl` — `sm` is 28, level with `Button size=\"xs\"` · draft\n\n`src/components/SegmentedControl/SegmentedControlTrigger.tsx` · `src/components/DropdownMenu/DropdownMenuSegmentedItem.tsx`\n\n`sm` was 26px by the control's full height and stood beside `Button size=\"xs\"`, which is 28: in a\ntree row the level switch and Preview were 2px apart in height, on every row. Nothing in the\nlibrary or in either product was level with 26 — the one place that named the number, the menu row,\nnamed it as the reason the row was 2px over its neighbours.\n\n- **`sm`** 28 — a 22px trigger (`h-[1.375rem]`), the same `trigger + 6` as §232. Each of the two\n  small sizes is now a button's height: `sm` = Button `xs` (28), `md` = Button `sm` (32).\n- **`DropdownMenuSegmentedItem`** — `py-1` → `py-0.5`: the row is 32px, the height of the items\n  around it. It was 34.\n- `lg` stays 38. Button `md` is 36, so `lg` is level with no button — open, not changed here.\n\n**From** LinkAI — Include / Exclude beside Preview in the Data model's tree (owner, 2026-12-15:\n«підігнати сегмент-контрол … 26 нам не потрібно»).\n**Used in** (checked 2026-12-15) — LinkAI: `LevelToggle` (Data model, Permissions, the privilege\nmatrix), the MCP panel's OAuth / API key, the review bar; Insightis: no `sm` in product code.\n\n**patch** (`.changeset/segmented-control-sm-28.md`).\n\n---\n\n# `Select` and `TextArea`\n\n## 217. `labelHint` on both — the ⓘ that had to be assembled by hand\n\n`src/components/Select/types.ts`, `Select.tsx`, `src/components/TextArea/index.tsx`\n\n`InputGroup` has carried `labelHint` since §197 — the ⓘ at the end of the label\nrow, after the asterisk, a string becoming the library's own mark with that\nstring as its tooltip. `Select` and `TextArea` did not, so a form that needed one\nbeside those two built it: five labels in LinkAI's User management are a\n`Typography` and an `IconHint` put together by hand, each with its own spacing —\na third hint shape nobody chose (candidate 4).\n\nBoth now take the same prop, with the same type and the same words. Neither\ndraws anything new: `Select` already renders its label through `InputGroup`, so\nit passes the prop straight down; `TextArea` renders `FieldLabel` itself and now\nhands it `hint`. That is the whole change — the ⓘ, its spacing, its `About\n<label>` name and its tooltip are `FieldLabel`'s, in one place, for all three.\n\n- A hint with no label beside it draws, as it does on `InputGroup`.\n- `TextArea`'s early return — the one that skips the wrapper when a field has no\n  label, error, counter or hint — counts the hint now, or a lone hint would have\n  rendered nothing.\n- Both stories bring their own `TooltipProvider`: the mark is a tooltip, and\n  Storybook has no global one.\n\nThe kit's `LabelledField`, which existed to hold this together, can go.\n\n**minor** (`.changeset/label-hint-select-textarea.md`).\n\n---\n\n# `SelectableListCard`\n\n## 138. `SelectableListCard` — keyboard, `aria-selected`, `menu`\n\n`src/components/SelectableListCard/index.tsx`\n\nThe item opened on a click and nothing else. Now it is a tab stop; Enter and\nSpace call `onCardClick`, but only when the item itself has focus — a key from a\ncontrol inside it is that control's. It carries `aria-selected`, and the card\nlayout gets the system `focusRing`. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.\n\nThe row layout takes `menu` (`DropdownMenuItem`s) and `menuLabel` (default\n\"More actions\"): a `RowMenuButton` (§137) at the right edge, with `-my-0.5`\nso a row with a menu stays 44px. The card layout puts one in `rightSlot`.\n`aria-selected` means something to assistive tech only under a list or grid\nrole, which the caller gives. **minor** (`.changeset/list-row-actions.md`).\n## 190. `SelectableListCard` — the checkbox of a row whose content is two lines\n\n`src/components/SelectableListCard/index.tsx`\n\nFrom — LinkAI, both lists' cards below `md` (DBM-25175).\n\nIn `layout=\"row\"` the checkbox span is a flex child of the `Card`, and the\ncard's own `align-items` decides where it lands. On a one-line row that is\nthe title's line and it is right. On a card of two or three lines it is the\nmiddle of the whole card — measured on the connections card at 390px, the\ncheckbox's centre sat **16px below** the switch's and the name's. Passing\n`items-start` to move it up overshoots the other way: the checkbox is 18px\nand the title's line is 20px, so it then sat **3px above** them.\n\nA caller cannot reach that span, so the slot carries the line itself:\n`h-5 self-start`, and its own `items-center` lands the checkbox on the title\nwhatever the caller aligns the card to. The bridge LinkAI held meanwhile\n(`_shared/pages.css`, `.lk-card`) goes with this bundle.\n\nWhich line the checkbox belongs to is the caller’s to say, though: not\nevery multi-line row reads as a title over a description, and one that\nreads as a single block wants its checkbox in the middle. `checkboxAlign`\ncarries the two — `first-line`, the default and the measurement above, and\n`center`.\n\n- **The `menu` slot still centres against the whole card** (`-my-0.5\n  ms-auto`), so a multi-line row that wants its ⋮ level with the title still\n  has to draw its own — LinkAI does, which is a component being worked\n  around rather than used. Not fixed here; it is the same defect one slot\n  along.\n- **The 18px checkbox** is itself off the 4px step, and it is what makes\n  \"align to the top\" land 1px out even where the card is one line.\n\n\n---\n\n# `Separator`\n\n## 170. `Separator` — a border, not a filled pixel\n\n`src/components/Separator/index.tsx`\n\nThe line was a 1px box filled with the colour (`h-px bg-stroke`). A browser snaps a border to whole\ndevice pixels and leaves a fill where the layout puts it: at 125% display scaling — common on Windows\nlaptops — the fill is 1.25 device pixels, and wherever the content above lands it on a fraction it is\nsmeared over two rows and reads twice as thick as the card's own 1px border beside it (2026-11-03). What\nput it on a fraction is §171 — the Tabs strip and `CardHeader`'s 6px; this makes the line crisp wherever\nit lands.\n\nThe line is now a border on a box of no size: `h-0 w-full border-t` horizontal, `h-full w-0 border-s`\nvertical, the variants' colours as `border-*`. Same 1px, same colours, crisp at every scale and position.\nA caller that repainted it with a `bg-*` class has nothing to paint now — none in this package.\n\n- `Separator`\n  - horizontal: `h-px bg-stroke` → `h-0 border-t border-stroke`\n  - vertical: `w-px` → `w-0 border-s`\n  - `primary` / `secondary`: `bg-brand-*` → `border-brand-*`\n\n**patch** (`.changeset/separator-border.md`).\n\n\n---\n\n# `Sheet`\n\n## 156. `Sheet` — the edge in the system's line\n\n`src/components/Sheet/index.tsx`\n\nThe sides draw an edge — `border-r` on the left sheet, `border-t` / `border-b` on the bottom and\ntop ones — with no colour, so it took Tailwind's default (`#E5E7EB`): a white stripe down a dark\nsheet. The sidebar's phone drawer is a left `Sheet`, so it was the first place anyone saw it. The\nbase now names `border-stroke`, the line every other edge in the system uses.\n\n**patch** (`.changeset/sheet.md`).\n## 178. `SheetBody` — the scrollbar against the sheet's edge, the content inset alike\n\n`src/components/Sheet/index.tsx`, `src/hooks/use-gutter-inset`, `src/components/Modal/ModalBody.tsx`\n\n**From** Insightis (details panels, designer 2026-11-09, after §176: the same in the panels). **Used\nin** every sheet whose middle scrolls.\n\n`SheetBody` was a bare `overflow-y-auto`: the platform's bar (16px with arrows on Windows), inside\n`SheetContent`'s `p-6`, and the content lost the bar's width on the right only — in the Insightis\ndetails panel 24px on the left, 34px on the right while it scrolled, 24px when it did not, so the\ncontent changed width as it began to scroll.\n\nNow it is §176's `ModalBody` for a sheet: `scrollbar-thin`, it spans the sheet's width (`-mx-6\npx-6`, out over `p-6`), and the gutter and the right padding come from **`useGutterInset`** — the\ngutter reserved, the right padding the measured left padding less the bar. The bar sits against the\nsheet's edge; the content is inset alike on both sides, with a bar or without one. A sheet with no\npadding of its own (`p-0`) passes `mx-0`. `ModalBody` now takes the same hook instead of its own copy.\n\nTests: `use-gutter-inset.test.tsx` (the padding arithmetic: 16 and 20px, a 0px overlay bar, never\nbelow zero), `modal-body.test.tsx` (each body reaches over its surface's padding only by default,\n`mx-0` replaces it), and `ConfirmationDialog` keeps `mx-0` — it fails on the `mr-0` that §176 first\nleft beside the new `-mx-4`.\n\n**patch** (`.changeset/sheet.md`).\n\n\n---\n\n# `Sidebar`\n\n## 238. `SidebarUser` — the monogram follows the disc it sits in\n\n`src/components/Sidebar/SidebarUser.tsx`\n\nThe account row sizes the avatar from outside: `[&>*]:size-6 [&>*]:text-xs`.\n`[&>*]` reaches the `Avatar` and stops there, but the initials are one level\ndeeper in `AvatarFallback`, which carries the component's own `text-sm`. So a\ntwo-letter monogram was 14px type in a 24px circle — measured: circle 24×24,\nfont-size 14px, `overflow: hidden` — and read as cropped (owner, 2026-12-15:\n«що тут взагалі стається з кружечком?»).\n\n`[&_*]:text-xxs` takes the whole subtree, so the fallback follows the disc.\nMeasured after: 10px in the same 24px circle.\n\nLinkAI carries it as a bridge in `_shared/pages.css` until the next bundle.\n\n## 10. `SidebarHeader` owns the horizontal inset\n\n`src/components/Sidebar/SidebarHeader.tsx`\n\n`upstream`'s header is `flex gap-2 p-4`, and `SidebarPanelHeader` adds its own\n`pr-2 pl-4` on the row inside it. Here the header owns the inset —\n`ps-4 pe-2 pt-3 pb-2`, `px-2` in the collapsed rail (§72) — and\n`SidebarPanelHeader` has none, so the two never stack and a row laid out by hand\nlands on the same 16px line as the nav glyphs. `pe-2` matches the nav column, so\na trailing collapse control lines up with the menu edge. A row that genuinely\nneeds the edges opts out with `-ms-4 -me-2`.\n\n## 11. `SidebarMenuButton` rendered tooltips with no styling at all\n\n`src/components/Sidebar/SidebarMenuButton.tsx`\n\nIn the collapsed rail the labels showed as loose text floating over the page.\nMeasured, not guessed: the tooltip carried `className: \"\"` and\n`background-color: rgba(0, 0, 0, 0)`.\n\nThe component imported `Tooltip`, `TooltipContent` and `TooltipTrigger` from\n`@radix-ui/react-tooltip` — the **raw primitives** — instead of from `../Tooltip`.\nRadix ships behaviour, not appearance: no bubble, no arrow, and no portal\ncontainer. The last part matters beyond looks — `TooltipContent` is what honours\n`PortalContainerProvider`, so a sidebar tooltip was also ignoring scoped theming\nand portal retargeting that every other tooltip respects.\n\nNot configurable, and should not be: a sidebar tooltip has no reason to look\nunlike every other tooltip in the system.\n\n## 12. `SidebarMenuButton` — a 32px box its own padding did not fit\n\nThe account avatar was visibly clipped on its right side in the collapsed rail.\n\nCollapsed, the component forces `!size-8` — 32×32 — while the consumer keeps\n`px-2`, leaving **16px** of usable width. A 16px navigation icon fits exactly,\nwhich is why this surfaced on the 28px avatar and nowhere else; the overflow was\nthen cut by the component's own `overflow-hidden`. The trap was already known in\none place: the `lg` size carried `group-data-[collapsible=icon]:!p-0`, the\ndefault size did not.\n\n**The second half of the same defect.** Adding `justify-center` alone did\nnothing, because the label span was still in the row: `icon + text` is wider than\n32px, so the content overflowed and centring was meaningless — the icon stayed\npinned to the left edge.\n\nThree parts, all in the component: `!px-0` so the 32px box is usable,\n`justify-center` to replace the alignment the padding provided, and\n`[&>span:last-child]:hidden` so the label goes with it. That selector is the one\nthe neighbouring truncate rule already uses, chosen for what it does *not* match:\na nav row is `icon, span` so the label matches, while the footer row is `avatar,\nspan, chevron` — the span is not the last child, so an avatar-led row is left\nalone rather than blanked.\n\nVerified: every mark centres at **24** regardless of its own size — 16px icons,\nthe 28px avatar, and the window-bar logo.\n\n## 14. Collapsing could remove the only way to expand\n\n`src/components/Sidebar/Sidebar.md`, shell example\n\nReproduced on the prototype: with `collapsible=\"icon\"` and the trigger inside\n`SidebarHeader` under `group-data-[collapsible=icon]:hidden`, collapsing leaves\n**no control on screen that can expand it**. There is no expand-on-hover in this\npackage, and the doc's shell example did not include `SidebarRail` — so an app\nthat copied the doc inherited the dead end.\n\nNew rule, plus `SidebarRail` in the example: a `SidebarTrigger` may not be the\nonly way back if it hides when collapsed. Either render the rail, keep the\ntrigger visible, or move it outside the sidebar entirely — a page\nheader — where collapsing cannot take it away.\n\n## 35. `Sidebar` — the fixed panel was pinned to the viewport\n\n`src/components/Sidebar/index.tsx`\n\n```diff\n  'fixed inset-y-0 z-10',\n  'hidden lg:flex',\n- 'h-svh w-[--sidebar-width]',\n+ 'w-[--sidebar-width]',\n```\n\n`inset-y-0` already sets `top: 0; bottom: 0`, so the panel's height is its\ncontaining block's height. `h-svh` overrode that with the **viewport's** height,\nand the two are the same only while the app shell *is* the viewport.\n\n`position: fixed` resolves against the nearest transformed ancestor, and the\nshell that found this had one (`translateZ(0)`), with a bar above it. So\n`inset-y-0` was correct and `h-svh` was 40px too tall, which slid the account\nrow off the bottom edge. The page's answer was an override on a design-system component:\n\n```css\n.app-viewport div.fixed.inset-y-0 { height: 100%; }\n```\n\n**Both products.** Insightis is a web application with no transformed ancestor\nabove the shell, so its containing block *is* the viewport and `inset-y-0`\nresolves to exactly what `h-svh` was giving it. Nothing changes there. This is\nthe §8-class check the constraint at the top of this file asks for, and it comes\nout clean: one product is fixed, the other is unaffected, because the removed\ndeclaration was redundant in the case that still works.\n\n## 39. `SidebarMenu` — nav rows 4px apart where the kit says 2\n\n`src/components/Sidebar/SidebarMenu.tsx`\n\n```diff\n- 'flex w-full min-w-0 flex-col gap-1',\n+ 'flex w-full min-w-0 flex-col gap-0.5',\n```\n\nReported by eye, confirmed against the kit, which states both halves:\n\n```css\n.sbx-nav      { display:flex; flex-direction:column; gap:2px; padding:0 8px 16px }\n.sbx-nav-item { height:2rem; padding:0 .5rem; border-radius:.375rem; … }\n```\n\nand, in its spacing section, *\"Spacing on a 4px step with a **2px fine\nsub-step**\"* — so 2 is on the scale, not an exception to it. Everything else on\nthat row already matched: 32px height, 8px inset, 6px radius, 16px glyph.\n\n4px between 32px rows reads as a list of separate buttons; 2px reads as one\nnavigation block, which is what it is. The difference is small per row and\ncompounds: seven rows put the account footer 14px lower than the design.\n\nWorth noting **how this was missed**. Both bundles — the one committed and the\none rebuilt — carry `gap-1`, so this is not a regression and no rebuild\nintroduced it; the value has been wrong since the component was written, and the\nkit↔package audit walked components rather than composed screens, where\na 2px difference in a list of seven is what you actually see.\n\n**Both products.** The kit is the shared reference — Insightis' own sidebar is\nbuilt from `.sbx-nav`, which is already at 2px, so this moves the package\ntowards what that product ships rather than away from it.\n\n## 64. `SidebarContent` — the nav column had no gutter\n\n`src/components/Sidebar/SidebarContent.tsx`\n\n```diff\n- 'flex min-h-0 flex-1 flex-col gap-2'\n+ 'flex min-h-0 flex-1 flex-col gap-2 px-2 pb-4'\n```\n\nNothing between the sidebar edge and a row button supplied a horizontal inset,\nso the nav sat on 8px while §10 had moved the brand mark to 16. The catalog\nstory hid it by giving its own wrapper `p-2`, which meant the story certified a\nrail the library does not draw.\n\nMeasured after: the row fill starts 8px from the edge and the glyph lands on\n16 — the brand mark’s line, and what the product renders.\n\n## 72. The collapsed rail was never finished\n\nReported from the catalog's own `Collapsed Icon` story, where the product name\nran straight across a 48px rail and over the page behind it. Three things, one\ncause: the rail had been given its width and nothing else.\n\n**Nav rows had no tooltip.** `SidebarMenuButton` has carried a `tooltip` prop all\nalong — it renders the label to the side and hides it unless the sidebar is\ncollapsed — and `SidebarNavigationItems` passed it on none of the three rows it\ncan render collapsed. So the one state where a row has no label was the state\nwith nothing to supply one. Every collapsed row now passes its own title.\n\n**The delay was overridden to 500ms.** `SidebarProvider` wrapped the shell in\n`TooltipProvider delayDuration={500}`, with no note saying why. The package's\nown value is 300, the kit's. A collapsed rail has the strongest claim on the\nshorter one: the tooltip there is not extra information about the row, it is the\nname of it. The override is gone.\n\n**The header leaned 4px right of its own column.** `SidebarHeader` carries\n`ps-4 pe-2` — correct expanded, where the mark lines up with the nav glyphs.\nCollapsed, an asymmetric inset in a 48px rail stops being an inset: it put the\nsurviving control's centre on 28 while every nav glyph below centres on 24.\n`group-data-[collapsible=icon]:px-2` makes it the same 8px gutter the nav column\nuses. Measured after: both on 24.\n\n**The story was the fourth thing, and it is why none of this showed.** The\ncatalog's header row was a hand-rolled `div` with its own `px-2` and an `h5`,\nnot the brand part — so it stacked an inset on `SidebarHeader`'s own and had\nnothing to hide its label with, which is the overflow in the report. A story\nthat does not use the part cannot demonstrate the part. It uses\n`SidebarPanelHeader` now, with `SidebarTrigger` as the trailing control.\n\n## 94. The product sidebar — Pinned / Recent, the chat row, the promo slot, the compact footer\n\n`src/components/Sidebar/SidebarSection.tsx`, `SidebarChatItem.tsx`, `SidebarAccount.tsx`\n\nStorybook showed the old prod shape — Home / Search / a `Chats` row with a nested,\nleft-railed sub-list, a Settings line for a footer — long after Insightis had\nreplaced it. §10–§14, §35, §39, §64 and §72 ported the **shell**: insets, rows,\ngutter, the collapsed rail. The redesign inside the shell (`Insightis/legacy-html/changes/Sidebar.md`)\nis information architecture, and it never came across, because it needed parts the\npackage did not have. A `PromoCard` existed, but only as a separate story with\nnowhere in the sidebar to put it.\n\n**New parts**\n\n- **`SidebarSection`** — a flat list with an overline label (`Text/Inactive`,\n  brightening to `Text/Primary` under the pointer), a chevron that only appears on\n  hover and stays when closed, and an `action` slot for \"See all\" that reveals on\n  hover or focus and is always visible below `lg` and on touch. The whole label\n  toggles; the action is a sibling and never collapses. Spacing is the\n  component's: 16px under the nav, 12px between sections.\n- **`SidebarChatItem`** — h28, 14px `Text/Secondary`, radius `md`; hover\n  `State/Hover`, pressed and active `State/Pressed`, active ink `Text/Body`. The\n  title **fades** rather than ellipsising: a 36px gradient in the row's own\n  surface colour, widening to 72px on hover so the kebab sits on solid fill. The\n  gradient takes a *pre-composited* colour — `--state-hover` is a translucent\n  overlay, and a gradient ending in it would let the letters through.\n  `status=\"loading\" | \"new\"` (each with a spoken label) or a queue `count`\n  (`Counter sm`, the fade off so the title stops before the number) share the\n  right-edge slot and fade out for the kebab. `menu` takes `DropdownMenuItem`s;\n  the kebab is the shared `IconButton` tertiary `2xs` and a **sibling** of the\n  link.\n- **`SidebarPromo`** — the slot for one `PromoCard`, above the footer rule, 8px\n  gutter, hidden on the collapsed rail. No sidebar prop decides whether it shows:\n  that is the product's (free plan, not yet dismissed).\n- **`SidebarStat`** and **`SidebarUser`** — the compact footer. One figure,\n  label left and value right with a 12px glyph on a round `State/Hover` chip; and\n  the account row — 24px avatar, 12px semibold name, 10px meta, 14px up-down\n  chevron at 70%. Both are buttons with the neutral hover / pressed recipe.\n  Collapsed, the stat leaves and the account row keeps its avatar.\n\nMeasured against the kit's `chat-landing` at 1280×800: section, promo, footer, stat\nand avatar boxes land on the same pixels.\n\n**Stories.** Expanded, CollapsedIcon, Floating, Inset, AppShell and MobileOverlay\nrender the product shape; **Promo card** is a control on every one, and `WithPromo`\nhas it on. The nested-group tree moved to `NestedGroup`, since `NavigationGroup`\nstays for consumers whose second level really is navigation.\n\n**Not ported**, deliberately: the collapsed rail's single \"Chats\" icon that stands in\nfor the lists. It is a product affordance (where it links), not a sidebar part —\na `SidebarMenuButton` in the consumer's nav does it.\n\n## 139. `SidebarUser` — the rail kept the avatar and lost the name\n\n`src/components/Sidebar/SidebarAccount.tsx`\n\nOn the icon rail the name and the meta were `hidden`, so the account-menu\nbutton had no name. They are `sr-only` there now: off the screen, still spoken.\n**patch** (`.changeset/sidebar.md`).\n\n## 140. `SidebarProvider` — the sheet outlived the phone layout\n\n`src/components/Sidebar/SidebarProvider.tsx`\n\nWidening the window past `sheetBreakpoint` left `openMobile` true: the sheet\nstayed open behind the rail and came back the next time the window narrowed. It\ncloses when the layout stops being the phone one. **patch**\n(`.changeset/sidebar.md`).\n\n## 141. `SidebarChatItem` — the ⋮ where there is no hover, and `countLabel`\n\n`src/components/Sidebar/SidebarChatItem.tsx`\n\nOn a touch screen and below `lg` (the sheet) a ⋮ that waits for the pointer is\na ⋮ that is not there. It now stays, the link keeps 32px for it (`pr-8`), and\nthe title's fade ends where that room begins; the status stays beside it. The\nbreakpoint is `SidebarSection`'s \"See all\" one, so a 768–1023px window does not\nshow one always and the other on hover. The ⋮ names itself in a tooltip\n(`menuLabel`). `countLabel` says what the queue count means — \"3 messages\nqueued, still sending\" — in a tooltip, and is spoken in place of the bare\nnumber; the count is inside the link, so it is not a tab stop. Insightis carried its own copy of this in its custom kit; owner's call (2026-10-19): what the kit duplicates comes from the library, and what the library lacks is added here, one capability at a time.\n**minor** (`.changeset/sidebar.md`).\n\n## 142. `SidebarNavItem` — `badge`, and an element as `icon`\n\n`src/components/Sidebar/SidebarNavItem.tsx`\n\nA nav row takes a trailing `badge` — a `Counter` or a `Badge` —\nhidden on the rail and read as the row's description (`aria-describedby`).\n`icon` also takes an element, a product mark, set in the same 16/14px box as a\ncomponent icon. **minor** (`.changeset/sidebar.md`).\n\nOn a `<button>` (`asChild`, a row that acts rather than links) the label sat in\nthe middle of the row — a button centres its text. The row is `text-start`\n(2026-10-27). **patch** (`.changeset/sidebar.md`).\n\n## 143. `SidebarTrigger`, `SidebarMobileTrigger` — their tooltips\n\n`src/components/Sidebar/SidebarTrigger.tsx` · `SidebarMobileTrigger.tsx`\n\nOpening the sheet focuses its trigger, and the panel trigger's tooltip popped up\nover the sheet; it has none while `isMobile`. The mobile trigger can name\nitself the same way: `tooltip` and `tooltipSide` (default `bottom`). **minor**\n(`.changeset/sidebar.md`).\n\n## 144. `SidebarStat` — `asChild`\n\n`src/components/Sidebar/SidebarAccount.tsx`\n\nA figure that opens nothing — a balance — was still a `<button>`. With\n`asChild` the label and the value go inside the caller's element, a `<div>` or\na router link, with no `type` put on it. **minor**\n(`.changeset/sidebar.md`).\n\n---\n\n# `Spotlight`\n\n## 119. New — `Spotlight` and `useTargetRect` · **DRAFT**\n\n`src/components/Spotlight/index.tsx` · `src/hooks/use-target-rect/`\n\nDims and blurs the page around one or more targets. The cutout stays sharp\nand live — clicks reach the controls inside it — and everything else takes\nno clicks. The scrim is ONE layer over the bounds, the modal scrim under a\n3px blur, with a rounded hole cut by its `clip-path` (an `evenodd` path), so\nthe dim follows the ring's corners and no corner is left undimmed. A 2px\nBrand/Primary ring with a halo and a glow frames the cutout, concentric with\nwhat it lights, pulses, and glides to the next target: the hole and the\nring's position and corner move on one curve.\n\n`target` (a selector, an element, a ref, or an array of them — lit as one\nunion) or a measured `rect`; `radius` — the corner, by default the\ntargets' own radius + `padding`, else 12; `padding` (8); `boundary`, the\narea the scrim may cover, so a strip above it stays uncovered;\n`onScrimClick`; `pulse`; `leaving` — fades out and lets every click through\nwhile a tour closes. Portalled to `document.body`, or the nearest\n`PortalContainer`. While it is in the page, the Toaster drops one step under\nthe scrim (`--spotlight-z` − 1, through `:root:has()` on the layer itself):\nsonner's own layer would lay a toast over the dimmed page and the tour.\nWhat pops out of a lit control (Radix's popper wrapper: a tooltip, a menu, a\npopover) goes one step over it (`--spotlight-z` + 1) — under the scrim it read\nas a half-transparent grey box.\n\n`useTargetRect(target, { padding, boundary })` →\n`{ rect, bounds, radius, vw, vh }` comes from the same entry: the\nmeasurement the whole tour family shares, kept current through resize,\nscroll, document resize, DOM changes and font loading. `radius` is the\ntargets' `border-radius` — or, for a part with square corners such as a\ntable row, that of the nearest rounded ancestor up to four levels up — plus\nthe padding.\n\n**Tokens.** `--spotlight-blur` (3px, `backdrop-blur-spotlight`);\n`--spotlight-halo` and `--spotlight-glow` (Brand/Primary at `--tint-20` and\n`--tint-30`) composed into `--shadow-spotlight` (`shadow-spotlight`);\n`--spotlight-move`, one duration and curve for every move, read by a\n`transition` shorthand; `--spotlight-z` (70 — annotations +1, the guide card\n+2). The halo, the glow and the shadow are mirrored in `.dark` for scoped\nthemes. The scrim has no colour of its own: it is `--overlay-scrim`\n(`bg-overlay-scrim`).\n\nThe layer fades in and the ring breathes every 2.2s; all of it stops under\n`prefers-reduced-motion`.\n\n**Both products.** New component, no call sites in the package.\n\n---\n\n# `StatusMark`\n\n## 188. New — `StatusMark` · **DRAFT**\n\n`src/components/StatusMark/index.tsx`\n\nThe glyph that says a state and nothing else: the triangle for a warning, the\ncross in a circle for an error, the tick for success, the ⓘ for a note.\n\n- Decoration, always — `aria-hidden`, no focus, no words of its own. The words\n  beside it carry the meaning: a status line's mark, the mark on a row.\n- `variant` — `neutral` (the note and the description) · `warning` · `error`.\n  `Alert`'s glyph tones, so a state reads the same in a banner and beside a\n  name.\n- `size` — `sm` 14px beside a 14px name, `md` 16px beside a 16px title.\n- `interactive` — inside a control that can be hovered or focused, which\n  today is `IconHint`'s button (`group/icon-hint`). Only the neutral note has\n  a step to take: a state's colour **is** the state, and brightening it would\n  read as the state changing.\n\nIt was the `tooltip`-less half of `IconHint` (§152), where one prop swapped the\nwhole render — a focusable `role=\"img\"` with it, an `aria-hidden` span without.\nTwo renders and two accessibility contracts behind one prop is the thing\n`COMPONENT-RULES.md` › \"One component, one job\" names, and `IconHint` now\nrenders this inside its button rather than repainting the glyph itself.\n\n- **From** — the review of the Connections work on a phone (2026-11-19).\n- **Used in** — LinkAI: `RowMark`, `StatusLine` (the two call sites that\n  passed no `tooltip`). Insightis: no call sites.\n\n**minor**, in `IconHint`'s own entry (`.changeset/hint-and-clamp.md`): the\ncomponent has never been in a release, so the split is part of how it arrives.\n\n\n---\n\n# `StatusView`\n\n## 229. `StatusView` — the page rung: the whole window as one state\n\n`src/components/StatusView/index.tsx`\n\n```diff\n  size: { xs, sm, md, lg,\n+   xl: 'gap-5 px-6 py-12' }\n  surface: { embedded, standalone,\n+   page: 'size-full overflow-hidden bg-surface-page' }\n+ kind: notFound | auth | server | network | unknown\n```\n\nThe address was not found, the reader is not allowed in, the server failed, the connection\ndropped: a window with nothing else on it. **The same component, two more values** — not a\nsecond one. Which rung to reach for is a question about the surface and not about the error: a\npanel that failed inside a page that still works is `embedded` at `lg`, a window that is only\nthis state is `page` at `xl`.\n\nA reader meets one of them at a time and has to recognise the others as the same product, and\nthat is exactly what stops happening when they are written apart. A product whose root error,\nin-app 404 and panel error were three implementations shipped a white card against no card,\nbuttons at 32/6, 36/6 and 32/pill, and two different glyphs for the same unclassified failure.\nA page-level sibling component was built first and folded back here for the same reason (owner,\n2026-12-15): the block already existed, so the page is its rung.\n\n**Everything follows from `size=\"xl\"`.** The per-part ladders gain their page step, so a page\nsets two values and not a row of overrides:\n\n- `TITLE_BY_SIZE.xl` — a `title20` `<h1>`. The heading level is the point: a block inside a\n  working page must not claim the page's `h1`, and a block that IS the page must.\n- `DESCRIPTION_BY_SIZE.xl` — `body14`.\n- `CONTENT_WIDTH_BY_SIZE` is new, and makes `contentWidth` follow `size` where it was a flat\n  `md`: `xl` takes `sm`, the 384px column a page message is written against. Passing it still\n  wins.\n- `ACTIONS_OFFSET_BY_SIZE.xl` is empty — `xl` opens the block's own gap to 20 instead.\n- `haloVariants.size.xl` (80/40) exists so the axis is total; a page reaches for\n  `GlyphIllustration` with `withIconHalo={false}`, not a chip.\n\n**The inline action row now wraps.** A pair whose labels are wider than the row's `max-w-xs` cap\nused to shrink both buttons instead, which is how one of two ends up with a truncated label on a\nphone. Within the cap nothing moves.\n\n**`kind` carries the five states**: `notFound` · `auth` · `server` · `network` · `unknown`, each\nsetting a glyph and an accent and nothing else — `SearchX`/`info`, `ShieldAlert`/`error`,\n`ServerCrash`/`error`, `WifiOff`/`info`, `TriangleAlert`/`error`. Two accents and no third: `info`\nwhere nothing is broken and the reader can simply move on, `error` where something failed or was\nrefused, since an amber state on an error screen asks the reader to grade the failure. It is a\nshorthand over `tone` + `icon`, not a second style axis — both still win when passed, so a\nproduct with its own artwork keeps it — and it takes the artwork rung that goes with `size`, so\nthe page and the block stay one design without the caller restating anything. `withIconHalo`\ndefaults to false under a kind: a kind brings a drawing, not a glyph waiting for a chip.\n\nThe mapping is the library's because it is a design decision and it was being made five times\n(owner, 2026-12-15: it is being prepared in our library, so it belongs in our library). It was\nfirst left to the products as written guidance, which is how two products end up with two glyphs\nfor a 403.\n\n**The words are not.** The component ships **no copy at all**, and that is the point of the rung\nrather than a component with five named states: `title`, `description`, `retryLabel` and the\nlabels inside `actions` are the caller's, so a product with an i18n layer hands in the translated\nline (owner, 2026-12-15) — `kind=\"notFound\"` renders exactly as much text as it was passed.\nThere is no `statusCode` prop either — a code printed without a job is decoration, and the one\nplace it earns its line is inside the sentence that sends someone to support, which is a\nsentence. The two-sentence message, the 384px measure, no card and primary-last are all in\n`StatusView.md`.\n\n**From** the Insightis error stubs (its kit's `IK.ErrorPage`, read off the product's own\n`RootErrorPage` / `NotFoundPage` and reworked against Metabase, Hex, ThoughtSpot and Elastic\nEUI's error-message guidance). **Used in** — Insightis: the kit's copy is replaced by this rung\nonce the bundle lands; LinkAI: no call sites yet.\n\n## 230. `StatusView` — `GlyphIllustration`, a glyph made large enough to be the picture\n\n`src/components/StatusView/GlyphIllustration.tsx`\n\nThe third member of §51's pack, and the only general one. `EmptyStateIllustration` and\n`EmptySearchIllustration` each draw one state and say its name; this one draws whatever glyph it\nis given — two concentric `--tint-6` / `--tint-12` washes of one accent with the glyph in the\nmiddle — so a screen with no scene to depict still gets a drawing rather than a 24px icon in a\nchip. A product that gave each such screen its own artwork ends up with several illustration\nlanguages in one window; this is the one.\n\n- `tone` — `error` · `info` · `success`. `size` — `lg` 104px (the page rung, §229), `md` 64px\n  (the same artwork for a block inside a page that still works).\n- The glyph draws at about 1.86× its own box, so its stroke is pinned with\n  `vector-effect: non-scaling-stroke` and lands at the package's own 2 (§92 `glyphStroke`) rather\n  than at 3.7, which would read as a heavier weight than every other glyph on the screen.\n- It is **not** the halo of `withIconHalo`, which is a chip the size of the glyph's own line.\n  Pass it as `icon` with `withIconHalo={false}`, the way the pack travels.\n\n**From** the Insightis auth flow, where it was `IK.AuthIllustration` because auth needed it\nfirst; the error stubs then drew the same artwork with three glyphs added, and the name was\nnarrower than what it drew. **Used in** — Insightis: the auth screens and both error surfaces;\nLinkAI: no call sites yet.\n\n## 51. `StatusView` — the illustration is a pack, not a rule — **revised**\n\n`src/components/StatusView/index.tsx`\n\n`EmptyStateIllustration` came first — a 150×104 SVG, a crisp top card fading\ninto two ghosts, the shape of the very list that is missing — and read as\nthough the system had picked the artwork. It had not, and should not: `StatusView` takes whatever goes in its\n`icon` slot — a lucide glyph, one of these, or a product's own drawing — and\nthat was already true before it.\n\nWhat was actually missing is that **one picture cannot say two things**. \"There\nis nothing here yet\" and \"your search matched nothing\" are different states, and\na list that shows the same artwork for both is telling the user the query made\nno difference. So the pack is two:\n\n| | |\n|---|---|\n| `EmptyStateIllustration` | three list rows fading out — the shape of the list that is missing |\n| `EmptySearchIllustration` | a search field with a query in it, over two dashed empty rows |\n\nThe magnifier in the second one is **part of the depicted field**, not a symbol\nstanding in for \"not found\" — which is the objection to using a magnifier as the\nwhole picture, and it still stands.\n\nEvery colour is a token, so both re-theme with the page and neither needs a dark\nvariant. Use either as `icon={<EmptyStateIllustration />}` with\n`withIconHalo={false}`.\n\n## 104. `StatusView` — a wider message\n\n- **`StatusView`** — the description's cap is `max-w-[48ch]` inside the\n  default `md` block (`upstream`'s `contentWidth`: `sm` = `max-w-sm`, `md` =\n  `max-w-md`); under `sm` the block is the narrower limit and the cap is\n  dropped. The kit's `.empty-msg` is 32ch. `text-balance` unchanged.\n\nAt 32ch a message of two short sentences — what is empty, what to do — broke\ninto three or four lines of a few words each and read as fragments (the\nworkspaces prototype's empty Data model: \"The linked connections returned no /\ncatalogs, schemas or tables. Check / what their user can read, then refresh.\").\n48ch keeps it to two lines; balancing still keeps a last word off a line of its\nown. A departure from the kit's `.empty-msg`, on purpose.\n\n## 107. `EmptySearchIllustration` — visible on a white card\n\n- **`EmptySearchIllustration`** — the field's outline `stroke-stroke` →\n  `stroke-stroke-hover`; the magnifier `stroke-ink-inactive/60` →\n  `stroke-ink-inactive` (the field glyph's own grey, §106); the query bar\n  `fill-ink-inactive/35` → `/55`. The two dashed rows under it: outline\n  `stroke-stroke` → `stroke-stroke-hover`, opacity 0.4 / 0.2 → 1 / 0.5.\n\nEvery line of it was the lightest border grey, and the rows under the field were\nthat grey again at 40% and 20%, dashed, white on white: in the workspaces\nprototype's \"Find somebody\" window only the field showed, and barely. Still the\nsame drawing — a search over rows that came back empty, fading — at the\nstrength `EmptyStateIllustration` beside it already has.\n\n## 246. `StatusView` `actionsFill` — a pair of actions that stays in the block · **DRAFT**\n\n`src/components/StatusView/index.tsx` (`statusViewActionsVariants`, the prop `actionsFill`)\n\n**From** LinkAI (DBM-25473, 2026-12-02): an empty search offers Clear Search\nand Create …, side by side, `flex-row` with no wrap in a row capped at\n`max-w-xs`. At 320 the pair is ~295px in a row of ~240, so it ran out of\nthe block and past the table around it — 8 → 302px in a table of 13 → 297,\non the Connections list and the Workspaces list alike.\n\n- **`actionsFill`, a boolean, opted into** — default `false`, so every\n  `StatusView` is as it was until it asks; the same terms as `ModalFooter\n  fill` (§187). It acts only on `actionsOrientation=\"inline\"`.\n- **Below `sm` (640), with two actions** — stacked: each a line of its own at\n  the row's full width (`max-w-xs`), in the order given. The shape\n  `ModalFooter fill` takes when two labels do not fit their halves, so a\n  phone shows one answer to \"two actions, no room\". `Button` is `w-fit`, so\n  the width is set on the actions (`w-full`), not by stretching the row.\n- **Halves are not offered.** At 320 a half is ~115px; \"+ Create\n  Connection\" is 173px, so the pair would wrap anyway.\n- **One action keeps its own width** at every width — the rule reads\n  `:has(>*~*)`, so \"No workspaces yet\" and its one button do not change.\n- **`flex-wrap` from `sm` up** is the floor for a block narrower than the\n  pair on a wide screen (a popover, a side column): the second action drops\n  under, centred, instead of overflowing. Where the pair fits, nothing moves.\n- **Why `sm` and not the width where the pair stops fitting.** The pair of\n  the empty search fits from a 376px window, so between 376 and 640 it is\n  stacked though a row would fit. The threshold is the library's ladder, not\n  a number of this one pair: another pair's labels set another width, and\n  the block sits in a card whose width the window does not give. Measuring\n  the block itself (a container query, as LinkAI's list rows do) is the\n  exact answer and is left open below.\n- **Held by** four stories: `TwoActions` (the row, from `sm` up),\n  `TwoActionsOnAPhone` (`play` at 320: equal widths, one under the other,\n  both inside the block), `TwoActionsInANarrowBlock` (`play` in a 240px\n  block on a wide screen: the second action under the first, both inside)\n  and `OneActionOnAPhone` (`play` at 320: the one action keeps its own\n  width, centred).\n\n**Used in** — nowhere yet (2026-12-02). Planned in LinkAI (DBM-25473, its\nmerge request not opened yet): the kit's `EmptyState` passes it, so every\nempty state of the product with two actions takes it once the bundle\ncarries it — the pair overflowed in the empty search of the Connections\nlist, of the Workspaces list and of a workspace's Connections tab, and in\nthe catalog's \"No connector for …\". Insightis: not checked.\n\n**Open**\n1. The order in the column (the action to undo on top, the one that creates\n   at the bottom) is the order given, as in `fill`; whether the main action\n   goes on top is the same question as §187's, asked once for both.\n2. `sm` or the block's own width (a container query) as the threshold.\n\n---\n\n# `StepProgress`\n\n## 117. `StepProgress` — `size`, a state on each bar · **DRAFT**\n\n`src/components/StepProgress/`\n\n`StepProgress` is `upstream`'s 1.3.0 — the bars, read-only without\n`onStepSelect`, `label`, `labelPosition`, `showStepTitle`, the recipes and the\ndata-slots. On top of it:\n\n- **`size=\"sm\"`** — the label and the gaps one step down (`StepProgress.tsx`,\n  `StepProgressHeader.tsx`, `stepProgressLabelVariants`): the read-out in a\n  tour card (§122).\n- **`data-state`** — `done` / `current` / `upcoming` on each step\n  (`StepProgressBar.tsx`).\n- **No tooltip on a step with an empty `title`** (`StepProgressBar.tsx`).\n\nNot `StepperIndicator` (§36): that is a numbered rail to travel along; this is\na read-out that fits on a header line.\n\n---\n\n# `Stepper`\n\n## 36. New — `StepperIndicator` · **DRAFT**\n\n`src/components/Stepper/StepperIndicator.tsx`\n\n`Stepper` is headless. It owns the index and hands it to a render function, and\nships **no rail** — so every consumer draws its own numbered circles out of raw\nutilities. Three of them were doing it: the connections wizard, and the\npackage's own `Stepper.stories.tsx`, twice over (`StepIndicator` in the story\nfile was not exported and not reusable). The wizard's version was this:\n\n```jsx\n<span className=\"flex size-5 shrink-0 items-center justify-center rounded-full text-xs …\">\n```\n\n— a component the system does not have, invented on the page, which is the case\nthe whole review was about.\n\n```ts\ninterface StepperIndicatorProps {\n  steps: { id: string; label: ReactNode }[];\n  current: number;\n  orientation?: 'horizontal' | 'vertical';   // default horizontal\n  navigable?: 'completed' | 'all' | 'none';  // default completed\n  onStepSelect?: (index: number) => void;\n  size?: 'sm' | 'md';                        // 20px / 28px marker\n}\n```\n\nThree states on system tokens: active `bg-brand-primary` + `text-content-on-solid`,\ndone `bg-state-pressed` + `text-ink-body` and a check glyph, upcoming\n`bg-state-disabled` + `text-ink-inactive`.\n\n`navigable=\"completed\"` is the create-flow rule made a prop rather than a\nconvention every consumer re-derives: going back to correct a port is normal,\ngoing forward is not, because the reason a sequence exists is that the later\nsteps depend on the earlier ones.\n\nDeliberately **uncoupled from `Stepper`** — it takes `current` and reports a\nselection, so it also sits on top of a tab set, which is what the connections\nform drives it from.\n\n**Both products.** New surface area, no existing call site, nothing to break.\nInsightis gets a rail it does not have to build.\n\n**One defect found while writing it.** The page was passing\n`textColor=\"inactive\"` to `Typography`, and there is no such key — the ladder is\n`primary` / `secondary` / `light` / `body` / `accent` / … with `light` being\n`text-ink-inactive`. `cva` emits nothing for an unknown key, silently, so every\nupcoming step label had been inheriting its parent's colour rather than reading\nas not-yet-reached. TypeScript catches it in the library; it cannot in a `.jsx`\nprototype, which is an argument for the rail living in the library and not on\nthe page.\n\n---\n\n# `Table`\n\n## 6. `TableHead` — the sort glyph did not hover with its label\n\n`src/components/Table/TableHead.tsx`\n\n```diff\n- 'transition-colors hover:text-ink-body',\n+ 'group transition-colors hover:text-ink-icon-hover',\n```\n\nThe label moved to `--ink-body` on hover and the chevrons stayed at\n`--ink-inactive`, so a header read as two controls. `group` on the button and\n`group-hover:text-ink-icon-hover` on the glyph move them together.\n\nNo press state. A sort commits on click and the feedback is the table\nreordering; a press colour on a control with no box reads as a flicker.\n\n## 42. `TableCell` — a row that could not grow, under a comment saying it could\n\n`src/components/Table/TableCell.tsx`, `.design-sync/gen-classlist.mjs`\n\nAgainst the published catalog the cell is one clipped line —\n`h-9 whitespace-nowrap p-2 text-xs`. This branch had already replaced that with\na scoped truncation rule and a comment claiming it only bit under\n`layout=\"fixed\"`; both are quoted below, and the comment was wrong:\n\n```diff\n- // Truncate rather than wrap. In an auto-layout table the column just\n- // widens, so this only bites under `layout=\"fixed\"` — which is exactly\n- // where a long value must not blow its column open.\n- 'overflow-hidden text-ellipsis whitespace-nowrap',\n+ '[[data-layout=fixed]_&]:overflow-hidden',\n+ '[[data-layout=fixed]_&]:text-ellipsis',\n+ '[[data-layout=fixed]_&]:whitespace-nowrap',\n```\n\n`white-space: nowrap` stops text wrapping whatever `table-layout` is in effect.\nUnder `auto` the column widened instead and the table scrolled sideways; under\n`fixed` it ellipsised. **A two-line cell was unreachable in both modes** — so the\nrow height was always one line plus padding, never the content.\n\nTwelve lines further down the same file says the opposite:\n\n> Height comes from the padding, never from an `h-*` lock — a two-line cell has\n> to be free to grow.\n\nBoth comments were in the file at once. The class string won, and nothing\ncontradicted it, because a row that never wraps looks deliberate.\n\n### What the reference does\n\n```css\ntable.tbl td { padding: .625rem 1rem; border-bottom: 1px solid var(--stroke-border); color: var(--ink-body) }\n```\n\nNo `white-space`, no `overflow`, no `text-overflow`. The cell wraps and the row\ngrows. Truncation exists in the kit twice, and both are opt-ins next to the thing\nthey affect:\n\n- `.ds-conn-tbl .ds-conn-cell-desc` — the one description column in the\n  Connections table, with `max-width:0` to make the ellipsis land;\n- `.cp-tbl-scroll table.tbl th, td` — the horizontally scrolling variant, where\n  wrapping would defeat the scroll.\n\n### Where the clamp belongs\n\n`layout=\"fixed\"`, and only there. That mode takes its column widths from the\nfirst row and never re-measures, which is the case where a long value genuinely\nmust not blow its column open — it is also the reason the prop exists (see\n`table-composition.md`). The scope is a descendant selector on the `data-layout`\nattribute the `Table` root already stamps, so the cell needs no new prop and no\ncontext.\n\n### The enumeration is part of the fix, not an afterthought\n\n`[[data-layout=fixed]_&]:` is an arbitrary variant. Nothing in\n`gen-classlist.mjs` generates that prefix, so all three classes are listed by\nhand — §19's failure mode exactly: un-enumerated, they compile to nothing in the\n`ds-bundle` and a fixed-layout table silently stops truncating, with Storybook\nstill showing it working because Storybook compiles from source.\n\n### Breaking\n\nA table relying on single-line rows gets taller rows the moment a value wraps.\nTwo ways back, and the second is the better one: `layout=\"fixed\"` on the table,\nor `truncate` on the specific cells that should clamp — which is what the kit\ndoes, and it keeps the decision beside the column it applies to.\n\n## 50. `TableCell` — pressed belonged to whatever was pressed\n\n`src/components/Table/TableCell.tsx`\n\n```diff\n- 'group-data-[interactive]/row:group-active/row:bg-tbl-row-pressed',\n+ 'group-[[data-interactive]:active:not(:has(button:active)):not(:has(a:active)):not(:has([data-state=open]))]/row:bg-tbl-row-pressed',\n```\n\n`:active` fires while the pointer is held **anywhere inside** the row. So\npressing a toggle, a checkbox, a kebab or a disclosure inside a clickable row\npainted the entire row as though the row had been clicked, and an open menu kept\nit painted afterwards — the user cannot tell which of the four things they just\npressed, because all four look the same from the row's point of view.\n\nThe rule, stated as a product rule during the review: **in a table the click\ntarget is the object, not the row, and the row takes the pressed fill only when\nthe row itself is what went down.** This is the same guard `Card variant=\"row\"`\nalready carries (`:not(:has(button:active))`), applied where it was missing.\n\nHover is left alone: a clickable row answering the pointer is correct, and it is\nthe press that was lying about what had been pressed.\n\n**Both products.** Strictly narrows when the fill paints; no row loses a state\nit should have had.\n\n## 53. `TableHead` — a column width is a share, not a size\n\n`src/components/Table/TableHead.tsx`\n\n```ts\nwidth?: 'auto' | 'control' | 'actions' | 'sm' | 'md' | 'lg'   // default 'auto'\n```\n\n| | |\n|---|---|\n| `auto` | no width — takes whatever is left. The reading column. |\n| `control` | 48px. A checkbox or a single toggle. |\n| `actions` | 112px, the label right-aligned over the cluster. The row's trailing cluster, matching `TableActionsCell`. |\n| `sm` | 12% — a toggle with its label, a short flag. |\n| `md` | 16% — a connector mark and a word, a status badge, a timestamp. |\n| `lg` | 20% — a count with a disclosure, or text with a control beside it. |\n\n**From** — LinkAI, the connections table. **Used in** (2026-11-03) — LinkAI:\nthe Connections list, the Workspaces list, a workspace's Connections tab, the\nconnection form's workspaces table.\nInsightis: not used — its four Actions heads set their own width and\n`text-right`, as LinkAI's did before `actions` set it.\n\n**Updated (2026-11-18, review of LinkAI !3 / !4, DBM-25175):**\n- **The head cuts its label** under `layout=\"fixed\"`, with an ellipsis, as\n  `TableCell` cuts its text (the same `[data-layout=fixed]` hook). It ran on\n  over the next column — \"Contributors\" (106px) in a 96px column on a 708px\n  table printed over the Connections head. A sortable head cuts the label\n  inside its button and keeps the glyph.\n- **`WidthLadder`** — the story that shows every rung on one table; the rungs\n  were described in the code only.\n- **The examples take `width`.** `Table/FixedLayout`, `WithRowActions` and\n  the cheat sheet (`.design-sync/conventions.md`, which becomes a product's\n  `ds-bundle/README.md`) drew columns with raw `w-1/2` / `w-32` / `w-12` —\n  the two most-read examples taught the opposite of this section.\n- **Choosing a rung:** the lowest that holds the column's widest reading on\n  the narrowest table it is drawn on.\n\nThe connections table set five column widths by hand — `w-12`, `w-48`,\n`w-44`, `w-52`, `w-28` — because the component had nothing to say about\nwidth, so the page said it. Each of those is a **reservation**: Data source held\n192px for a connector mark and one word, Last check held 208px for a badge, and\nthe Name column — the only one where truncation costs the reader anything —\nlived on what was left over. None of them narrowed when the window did.\n\n`sm`/`md`/`lg` are **shares of the table, not sizes**, and that distinction\nis the whole reason this ladder is allowed to exist where a pixel ladder is\nnot: 16% narrows when the table narrows, `w-48` does not. `control` and\n`actions` stay in pixels because a checkbox and a row's action cluster each\nhave exactly one correct size and gain nothing from more.\n\n### The version of this that was wrong, and what it taught\n\nThis first shipped as `width: 'auto' | 'fit'`, where `fit` was `w-0` — \"ask\nfor nothing and the table's auto layout answers with your content width\". The\nargument was right; the mechanism was not. Measured on the page:\n\n- Tables that load, filter or paginate **must** be `layout=\"fixed\"` — it is\n  the standing rule in `Table.md`, and it exists because under `auto` the\n  columns visibly jump between the empty state, the loading `colSpan` row and\n  every page of data. The connections table filters, so it is `fixed`.\n- Under `fixed`, the specified widths **are** the algorithm. Content sizes\n  nothing, so `w-0` means zero: four columns collapsed to their 32px of\n  padding and the Name column took 975 of 1150px.\n- `min-width` on a `th` is **ignored outright** under `fixed` — verified at\n  three table widths, where columns with `width:5%; min-width:144px` rendered\n  46px. So \"a percentage with a pixel floor under it\" is a floor that never\n  holds, and the floor has to be the scroll container's own `min-width`\n  instead: one number, in one place, from which every percentage column\n  inherits a sensible minimum.\n\nA **share** is what the original argument was reaching for. A share is not a\nreservation; it shrinks. The percentages are set from measured content at the\nnarrowest the table is allowed to be — a 58rem container gives 12% ≈ 111px,\n16% ≈ 148px, 20% ≈ 186px, against columns whose widest content measured 102,\n142 and 157px.\n\nOne thing to know: a `th`'s width is overruled by a body cell that sets one of\nits own, so the page's `TableActionsCell className=\"w-28\"` had to go with the\nhand-set heads. Stated in `Table.md` rather than discovered twice.\n\n**Both products.** Additive; every existing column keeps `auto`, which is what\nit had.\n\n## 54. `TableRow` — nesting was a number one table owned\n\n`src/components/Table/TableRow.tsx`, `src/components/Table/TableCell.tsx`\n\n```ts\nnested?: boolean   // → data-nested on the <tr>\n```\n```diff\n  // TableCell\n+ 'group-data-[nested]/row:py-2',   // 8px, against a top-level row's 10px\n```\n\nA row that belongs to the row above it — a metric under its provider, a schema\nunder its connection, a child under its group — is 8px where a top-level row is\n10px. The number was not new. It existed **once**, as a local override on the\nInsightis metrics table (`.mx-metric-child td{padding:.5rem 1rem}`), which is\nexactly why it needed moving: a number that lives on one table is a fact about\nthat table, so every other place that nests rows either invents its own or does\nnot tighten at all. The contract had already drifted off it — `changes/Table.md`\ndocumented the same cell as `.4375rem` while the CSS said `.5rem`.\n\n**Why 8 and not 10.** A child row set at the same height as its parent reads as\nits *sibling*; the tighter rhythm is what says it is one level down. It is\ndeliberately the only difference — no tint, no smaller type, no separate border.\nThose make a child look like a different **kind** of object rather than the same\nobject nested.\n\n**What the prop does not do.** Horizontal padding is unchanged, and the first\ncell's indent stays with the consumer: how far in a child sits depends on what\nis in the parent's first cell — a chevron, a logo, both — which the table cannot\nknow. Locking an indent into the component would be the same mistake one level\nup.\n\n`data-nested` rather than a class because the padding lives on the **cells**,\nand they read it back off the row through the `group/row` hook the row already\ncarries for its fills.\n\n**Both products.** Additive; a row without the prop is the row it always was.\nShipped in parallel as `table.tbl tbody tr[data-nested] td` in the kit and\nrecorded in the prod migration report\n(`Insightis/legacy-html/reports/2026-09-19-prod-interaction-states-migration.md`) — zero\nvisual delta, since the only rows carrying it today already had the 8px.\n\n## 56. `Table` — `density` · **DRAFT**\n\n`src/components/Table/index.tsx`, `TableCell.tsx`, `TableHead.tsx`\n\n```ts\ndensity?: 'comfortable' | 'compact'   // default 'comfortable'\n```\n\n`compact` is 6px of vertical cell padding against the default 10, and the\nheader tightens with it (36px → 28). Stamped on the table as `data-density`\nand read by the cells, the same mechanism `layout` already uses — the row's air\nis a decision about the whole table, and a cell that took its own would let two\ncolumns disagree.\n\n**Why it exists now.** Row density had been sitting in Open questions as an\nobservation with no argument attached: ours is ~44px, which is web density. The\nargument arrived with the audience. LinkAI is for technical\nadministrators, who *scan* a list rather than read it, and four more rows on\nscreen is worth more to them than breathing room. Insightis' users are asking\nquestions of data and are better served by the comfortable default — which is\nwhy this is a prop and not a new number for everybody.\n\n**Draft**, for the same reason as §55: it exists for a screen that has not been\nchosen yet. Nothing changes for any existing table, since `comfortable` is\nwhat they all render today.\n\n## 76. A clickable row kept the text cursor\n\n`data-interactive` on `TableRow` is how a table says a row opens something, and\nit already carried three fills: hover, pressed and focus, all painted on the\ncells because a `<tr>` background renders under every `<td>`. It carried no\n**cursor**. So the one row state whose entire meaning is \"this is pressable\"\nanswered the pointer with a text caret: the fill said pressable and the cursor\nsaid selectable text, on the same pixel.\n\nIt went unnoticed because consumers documented it as though it were there — the\nconnections list has a comment promising \"`data-interactive` — the hover fill\nand the pointer cursor\" — and no rule emitted one.\n\n`data-[interactive]:cursor-pointer` on the row, and the class enumerated in\n`gen-classlist.mjs`: the `cursor-*` cross there carries `disabled:` and nothing\nelse, so a `data-[…]` variant of it is never compiled unless it is named (§19).\n\nOn the row rather than on the cells, unlike the fills: a cursor is not painted,\nso it inherits, and the row is the thing being described.\n\n---\n\n## 195. `TableActionsCell` — a refused action lights up under the pointer\n\n`src/components/Table/TableActionsCell.tsx`\n\nThe cell lifts an action’s hover one rung so it clears the fill the hovered row is already\npainting (§ the comment above the rule). The lift is written as two `group-hover/row` selectors on\nthe cell, and neither of them excludes a control that cannot be pressed — so a **disabled** Remove\nin a row takes the destructive press fill the moment the pointer crosses it:\n\n```diff\n- 'group-hover/row:[&>[data-variant=tertiary]:hover]:bg-state-pressed',\n- 'group-hover/row:[&>[data-variant=destructiveTertiary]:hover]:bg-destructiveTertiary-bg-press',\n+ 'group-hover/row:[&>[data-variant=tertiary]:not(:disabled):not([aria-disabled=true]):hover]:bg-state-pressed',\n+ 'group-hover/row:[&>[data-variant=destructiveTertiary]:not(:disabled):not([aria-disabled=true]):hover]:bg-destructiveTertiary-bg-press',\n```\n\nThe button’s own recipe already clears its hover when disabled (`disabled:hover:bg-transparent`,\nand the same for `aria-disabled`). This rule sits OUTSIDE that recipe, on the cell, so it paints\nover it — which is why the fault survives however carefully the button is written. Both forms of\nthe state are excluded, since a Button rendered `asChild` carries `aria-disabled` rather than the\nattribute.\n\nFound in LinkAI, on a list where Remove stays in the row and is refused for rows that cannot be\nremoved — the Internal authentication source, a built-in role. A greyed control that answers the\npointer with the press fill of a destructive act is the one hover in the system that says the\nopposite of what is true.\n\n**Both products.** Every table with row actions.\n\n**patch.**\n\n## 218. `Table` — the frame counts its own columns, so a row can span them\n\n`src/components/Table/index.tsx`, `TableContext.ts`, `TableCell.tsx`\n\n```tsx\n<TableCell spanAll>Nothing here yet</TableCell>   // was colSpan={4}\n```\n\n- **What** — every state that is not a row of data spans the table: the empty\n  body, the loading body, a message under the header. Each one carried a\n  hand-written `colSpan`, a number nobody compares against the header and one\n  that is wrong the moment a column is added. Measured on LinkAI (2026-12-04),\n  **two of fourteen were already wrong**, and the fault only shows in the state\n  nobody looks at (candidate 1).\n- **The count is measured, not declared.** `Table` holds a ref to its own\n  `<table>` and counts the cells of the header's first row, re-counting under a\n  `MutationObserver` because a column can be added, hidden or swapped long after\n  mount. It goes to the cells through `TableContext`.\n- **`columnCount` on `Table` overrides it**, for a table whose header is drawn\n  elsewhere or has none at all. That is the only case where a number is written\n  by hand, and then it is written once rather than on every spanning row.\n- **`colSpan` still wins** where a cell really does span two of five, and outside\n  a `Table` `spanAll` does nothing: the context is `null` there, so a loose\n  `TableCell` stays a cell.\n- **Nothing is set until there is a count.** `colSpan={0}` is \"all remaining\n  columns\" in the HTML 4 spec and 1 in every engine that ships, so the attribute\n  is left off entirely for the render before the header has been counted.\n\nThe package's own `Empty` and `Loading` stories carried the same hand-written\n`colSpan={4}`; both are `spanAll` now, which is the demonstration and the proof.\n\n**minor** (`.changeset/table-span-all.md`).\n\n---\n\n# `Tabs`\n\n## 8. `TabsContent` — the inactive panel came back as an empty box\n\n`src/components/Tabs/TabsContent.tsx`\n\n```diff\n+ 'data-[state=inactive]:!hidden',\n```\n\nRadix hides the inactive panel with the `hidden` attribute — a UA-stylesheet\n`display:none`, which any display class from the consumer (`flex`, `grid`)\nbeats. The panel came back as an empty block and pushed the active one down.\n\n---\n\n## 214. `Tabs` — `count` on a trigger, and the label that says what it means\n\n`src/components/Tabs/TabsTrigger.tsx`\n\n```ts\ncount?: number        // drawn as a Counter after the name; 0 is drawn, undefined is not\ncountLabel?: string   // spoken in place of the bare number\n```\n\n- **What** — a tab's count had no home, so each screen invented one. Two built the\n  chip into `label` as a node and two passed a prop nothing read, so a number was\n  computed and never drawn (LinkAI, 2026-12-04, candidate 7). It is now the\n  trigger's own prop, drawn as `Counter size=\"sm\"` after the children.\n- **A number, never a node.** That is the whole reason the prop exists: a node\n  lets a caller build its own chip, which is how the four screens diverged. The\n  type says the tab owns the number and the library owns its shape.\n- **`0` is drawn, `undefined` is not.** A tab with no count at all is a different\n  thing from a tab whose count is zero, and a tab that hides its zero teaches\n  that no number means \"many\" — the rule LinkAI's `CountBadge` already wrote\n  down.\n- **`sm` at both rungs of the tab list.** `Counter.md` is for 14px body text in a\n  list row; beside a tab's label, which is a navigation word as the sidebar's is,\n  it reads as a token dropped on the row rather than as that word's count.\n- **The spoken form.** With no `countLabel` the digits join the tab's name, so a\n  screen reader says \"Workspaces 3\" — which is what a sighted reader sees, so it\n  is the honest default. `countLabel` hides the number from assistive tech and is\n  spoken instead (\"3 still sending\"), the same pair `SidebarChatItem` already\n  carries. It is an `sr-only` span rather than that component's tooltip, so a\n  consumer of `Tabs` needs no `TooltipProvider` it did not have before.\n\nThis also closes the kit's own open marker, \"`Tabs` — tab with a counter /\nbadge\", which was agreed to be needed and never specified.\n\n**minor** (`.changeset/tabs-count.md`).\n\n---\n\n## 220. `TabsList overflow` — a strip that does not fit keeps to one line: a More tab, or a scroll · **DRAFT**\n\n`src/components/Tabs/TabsList.tsx` · `get-tabs-fit.ts` · `Tabs.tsx` · `TabsContext.ts` · `TabsTrigger.tsx`\n\n**From** LinkAI — the kit's `TabStrip` (katerynak/linkai!11, DBM-25472), agreed with the owner on\n2026-12-03 («це треба зробити не в рамках сторінки а в рамках компоненту табів»). **Used in**\n(2026-12-09): every horizontal `TabsList` in both products, since `scroll` is what a list does\nunasked. LinkAI still moves its kit off `TabStrip` in its own MR (ListPage's top strip, SidePanel,\nthe connection page's steps, Users' sections, Add to Permissions' Groups / Users), and that MR is\nwhere `more` is asked for where it is wanted. Insightis: not searched — no clone on this machine.\n\nTabs.md forbade a strip that scrolls and had no answer for the one that does not fit. In LinkAI on a\nphone a workspace's four sections needed 445px in a 286px column (Effective access past the\nwindow's edge) and the MCP panel's four clients cut ChatGPT in half.\n\n**Two answers, and `scroll` is the one taken unasked** (owner's call, 2026-12-09): both ship, and\nthey stand side by side for comparison (`Components/Tabs › More or scroll — side by side`). A list\nthat says nothing scrolls; `more` is asked for where the set is worth seeing whole; `none` leaves a\nstrip exactly as it was before the prop. So this is not an opt-in: every horizontal strip in both\nproducts answers for its width from now on, which is what the owner asked for («всюди»).\n\n- **`TabsList overflow`** — `'scroll'` (default) · `'more'` · `'none'`.\n  - **Not an opt-in**, unlike `StatusView actionsFill` and `ConfirmationDialog fill`: a list that\n    says nothing scrolls. What that changes for a strip that FITS is its line — the list is\n    `w-max min-w-full` inside the scroller, so the rule under the tabs runs the container's width\n    instead of ending at the last tab — and 4px of room above and below for the focus ring. A\n    strip that must be left exactly as it was says `overflow=\"none\"`.\n  - **With `more` the list takes its container's width** (`w-full`) — the room it is measured\n    against. A strip that fits keeps its triggers at their own widths; only its line now runs the\n    whole width.\n  - **WHEN is measured, not a breakpoint**: every trigger at its own size, in a copy of the strip\n    drawn out of sight inside the list (`invisible`, `inert`, `aria-hidden`, a Radix root of its\n    own), against the list's width. A fifth tab or a longer label needs no new number.\n  - **Where it does not fit: equal parts that touch** (`tabsPartVariants`: `flex-1 basis-0 px-0`,\n    the list `gap-0`): the part is the spacing, and flex counts padding into a part's base size, so\n    padded parts came out unequal.\n  - **All tabs, no More, where each label fits its part** — its words plus 8px of air\n    (`TABS_AIR`), not its 24px of free-standing padding. Four short clients at 286: 4 × 71.\n  - **Otherwise the first `k` tabs and a More tab**, `k` the largest whose widest label, More's\n    included, fits its part: 400 → three and More, 286 → two and More. The arithmetic is\n    `getTabsFit`, a module of its own.\n  - **The tabs on the strip keep their places** (owner: «друга завжди друга»): opening one from\n    the menu does not swap it onto the strip. More wears the active underline and the menu marks\n    the tab (`DropdownMenuRadioGroup`, the library's single choice).\n  - **Crossing the threshold moves the tabs, it does not remount them**: the same elements under\n    the same keys in both states, so the focus stays on the tab it was on.\n  - **Horizontal lists only.** A vertical list (`Tabs orientation=\"vertical\"`) is drawn as it is.\n  - **Reads its tabs from the children**, fragments opened, and applies only when every child is a\n    trigger; a list holding anything else is drawn as it is.\n- **`overflow=\"scroll\"`** — the strip keeps every trigger at its own width and scrolls sideways\n  (Material, Carbon), in a `ScrollShadow` (`horizontal`, 32px fade, `data-slot=\"tabs-scroller\"`).\n  - **No scrollbar** — the fade at an edge says there is more; on a phone a bar is not drawn anyway.\n  - **The list is `w-max min-w-full`**: as wide as its triggers, never narrower than the scroller, so\n    the line runs under the whole strip.\n  - **4px of room above and below** (`py-1`, `-mt-1 mb-3` — the strip's 16px down to the panel\n    kept): a scroller clips both axes, and the focus ring stands 4px off the trigger.\n  - **The open tab is brought into view**, 32px clear of the fade, by scrolling the strip alone (the\n    page does not move) — on opening, on choosing, and when the strip's width changes. A tab reached\n    with the arrows is focused, and the browser brings it into view itself.\n  - **Not a Tab stop of its own** (`focusable={false}`): the tabs are.\n  - Tabs.md's old rule («a strip never scrolls») is gone with it: the page now says that a strip\n    keeps to one line in one of two ways, what each costs, and which it takes unasked.\n- **More is a menu button drawn as a tab**, and it is the menu's trigger itself, so the menu hands\n  the focus back to it on close. Radix spends its `data-state` on open / closed, so it is lit by a\n  new axis of the trigger recipe, **`tabsTriggerVariants current`** (`true` — the active ink and\n  underline; `false` — the hover). Unset on a `TabsTrigger`, which reads `data-state` as before.\n  Out of the arrow-key roving: Tab reaches it after the open tab.\n- **`TabsList moreLabel`** — `string`, `'More'`.\n- **A tab's `count` (§214) goes with it into the menu**: the same `Counter size=\"sm\"` after the\n  name, and its `countLabel` spoken instead of the digits. On the strip the count is part of the\n  trigger, so the measuring copy counts it into the tab's width.\n- **`TabsTrigger disabledReason`** — why a disabled tab is off, wherever it lands: a tooltip on the\n  strip (`ControlTooltip`), a second line in the menu (`Typography body12 secondary`). Ignored\n  while enabled. The strip tooltip opened on hover alone until §234 made the tab soft-disabled.\n- **`Tabs` keeps the open tab itself when uncontrolled** and hands it, with the orientation, to the\n  list through `TabsContext`: Radix does not expose it, and the menu needs it. Controlled or not,\n  what is seen from outside is Radix's.\n- **New recipes**: `tabsListVariants` (`layout`: natural · fill · parts · measure),\n  `tabsPartVariants`, `tabsMeasureVariants`, `tabsMenuItemVariants`, `tabsMenuNameVariants`,\n  `tabsScrollVariants`\n  (`layout` gains `scroll`).\n\nMeasured in Storybook (`Components/Tabs › OverflowIntoMore`, `AllInEqualParts`,\n`OpenTabInTheMenu`, `DisabledWithReason`, `OverflowScrolls`, `More or scroll`, `DrawnAsItIs`): 560 → 85/100/103/132, gap 8, as\nbefore; 400 → 4 × 100 with More; 286 → 3 × 95 with More; the four clients 4 × 71. `OpenTabInTheMenu`\nplays it: More lit, Effective access chosen from the menu, Overview · Data model unmoved, Esc gives\nthe focus back to More. Scroll: 560 → no fade; 400 and 286 → the strip 445 wide scrolls, the right\nedge fades; opened on Permissions at 286 it starts scrolled 52, the tab 32 off the edge\n(`OverflowScrolls` plays it).\n\nA test holds the arithmetic (`getTabsFit`) and the component\n(`src/components/Tabs/__tests__/tabs-overflow.test.tsx`, widths stubbed): the strip that fits, all\nfour in equal parts, two and More, More lit for a tab in the menu, choosing from the menu, the\nreason line, a tab’s count and its label in the menu, the focus back to More after Esc, the focused tab kept mounted across the threshold\nboth ways, a vertical list left alone, and the default left alone; with `scroll`, every tab kept, no More,\nthe scroller not a Tab stop, a vertical list left alone.\n\n**major** (`.changeset/tabs-overflow-more.md`).\n\n\n## 234. The three the review of §220 left: a reason nobody could reach, a class with nothing to reach, a margin only `cn()` held down · **DRAFT**\n\n`src/components/Tabs/TabsTrigger.tsx` · `TabsList.tsx` · `Tabs.tsx` · `TabsContext.ts`\n\n**From** the review of !8 (2026-12-11), which merged §220 and held three findings back as bigger\nthan a nit. All three are the library’s, not a page’s: they are fixed here rather than worked\naround in LinkAI or Insightis. **Used in** (checked 2026-12-12) — the scrolling strip is the\ndefault, so every `TabsList` is on it: LinkAI `linkai-kit/SidePanel/SidePanel.jsx:44` and\n`_shared/workspaces.jsx:3955` (both `className=\"w-full\"`), `linkai-kit/ListPage/ListPage.jsx:378`\n(vertical, untouched); Insightis `insightis-kit/MxRedesign/MxRedesign.js:1120`\n(`className=\"mb-0 flex w-full\"`). No product uses `disabledReason` yet.\n\n### A reason only a mouse could read\n\nA tab off with a `disabledReason` was natively `disabled` — measured in Storybook:\n`disabled=true`, `aria-disabled=null`. A disabled button takes no focus, so \"Add a connection\nfirst\" opened on hover and was unreachable from the keyboard, which is the half of the audience\nthe reason was written for. The library already has one answer, `disabledProps`\n(`src/components/Tooltip/ControlTooltip.tsx`), and the other four refused controls take it —\n`Button`, `IconButton`, `LinkButton`, `Switch`. `TabsTrigger` took only the wrapper.\n\n- **A reason makes the tab soft-disabled**: `aria-disabled`, `data-disabled`, the click swallowed,\n  and the trigger left in the roving tabindex so an arrow reaches it and the tooltip opens on\n  keyboard focus. `disabledProps` is spread after the consumer’s props, as in the other four.\n- **A tab off with nothing to say stays natively disabled**, as it was: there is nothing to reach,\n  and Radix keeps it out of the arrows itself.\n- **The refusal lives on the root, not on the trigger.** Radix is never told the tab is off — that\n  is what keeps it focusable — so its own trigger still opens it on pointer down, on Enter or\n  Space, and on focus under automatic activation. All three end in the root’s `onValueChange`, so\n  `Tabs` holds the set of refused values (`TabsContext refuseTab`, registered by the trigger) and\n  returns early. The trigger cannot do it: cancelling the focus event stops Radix opening the tab\n  AND the tooltip, since both read that one event and both skip a handler whose default is already\n  prevented — which would put the reason back out of reach.\n- **The root is controlled on every path**, `value={value ?? ''}`. Given neither `value` nor\n  `defaultValue`, Radix keeps the open tab in state of its own and only tells the kit afterwards:\n  the refusal would have cancelled the kit’s copy of the value while the panel had already\n  switched, and the tab would open. Empty names no tab, which is what no open tab means.\n- **The dimming reads `data-disabled` rather than `:disabled`** (`data-[disabled]:opacity-disabled`,\n  `[&:not([data-disabled])]:…:hover:` for the hover, the `Switch` idiom): a soft-disabled control is\n  not `:disabled` at all, and the attribute is the one marker both forms carry.\n\n### `className` on a scrolling strip had nothing left to reach\n\nUnder `overflow=\"scroll\"` the outer element is the `ScrollShadow`; `className`, `style`, `...props`\nand `ref` all went to the inner `TabsPrimitive.List`. The strip’s own margin down to the panel moved\nto the scroller with §220, so a class that used to set it no longer could — and a width class there\nfights the `w-max min-w-full` that makes the strip scroll in the first place. Both halves are live\nin the products: Insightis writes `mb-0` to take the gap off and gets it back, and LinkAI’s two\n`w-full` strips lose `w-max`, so the line under the tabs stops at the container’s width instead of\nthe strip’s — 398.4 where the tabs run to 445, measured on master in the story’s 406 column — while\nthe tabs keep running past it.\n\n- **`className` lands on the strip’s outermost element** — the scroller where the strip scrolls,\n  the list everywhere else. That is the box the page lays the strip out as.\n- **`style` goes with it.** `mb-0` and `style={{ marginBottom: 0 }}` are one instruction written two\n  ways; landing them on two different boxes is worse than either choice.\n- **`ref` and the rest of the props stay on the `role=\"tablist\"` element.** They name the list: an\n  `aria-label` on the scroller would be said by nobody. Splitting the two is the price, and it is\n  the smaller one — the alternative, leaving `className` where it is and writing down where it\n  lands, documents a dead prop rather than fixing it: nothing a page can write reaches the\n  scroller, so the Insightis call site would have had to say `overflow=\"none\"` to get its margin\n  back, which is a layout decision made through a navigation prop, and the two LinkAI strips would\n  have kept their broken line.\n\n### And a margin that only `cn()` held down\n\nFound while measuring the above, and it moves nothing on screen. `tabsListVariants` put `mb-4` in\nits base and took it off again with `mb-0` in the `scroll` and `measure` variants — which worked\nonly because every branch wrapped the recipe in `cn()`, where twMerge dropped the base. `cva` does\nnot merge: both class names ship in one string, and Tailwind orders `.mb-0` before `.mb-4`, so the\nbase wins. Taking `className` off the scrolling list takes that `cn()` with it, and the strip would\nhave stood 16 under its line on top of the 16 the scroller had already taken.\n\n- **The gap belongs to the layouts that own it**: `mb-4` on `natural`, `fill` and `parts`, nothing\n  on `measure` and `scroll`. No class cancels another, and nothing rests on a merge that is no\n  longer there.\n\n### Measured (Storybook, 100% scaling, light)\n\n| | before §220 | master at `8107b7f` | here |\n|---|---|---|---|\n| a plain `<TabsList>`, gap under the line | 16 | 16 | 16 |\n| `more` and `none`, gap under the line | 16 | 16 | 16 |\n| `className=\"mb-0 …\"` on a scrolling list — Insightis `MxRedesign.js:1120` | 0 | 16 | 4 |\n| `className=\"w-full\"` on a scrolling list — LinkAI `SidePanel.jsx:44`, `workspaces.jsx:3955`: the line under tabs running to 445 | 444.5 | 398.4 | 444.5 |\n| a tab with a reason | — | `disabled`, `aria-disabled=null`, mouse only | `aria-disabled=true`, focusable, the reason on ArrowRight |\n\nThe 4 left at the Insightis call site is the scroller’s own `py-1`, the room the focus ring needs\non a container that clips both axes; a page that wants the strip flush writes `-mb-1`. Insightis is\nvendored from `dda5b45`, before §220, so it sees the 0 today and takes the 4 when it re-vendors.\nThe two LinkAI strips can drop their `w-full` once they take this: `min-w-full` already fills the\ncontainer, and on the scroller `w-full` pins the border box and gives back the 4 of ring room the\n`-mx-1` was keeping, so the strip ends 8 short on the right.\n\n`DisabledWithReason` plays it (hover → the reason; Tab, ArrowRight ×2 → the tab focused, the\nreason open, the open tab unmoved; Enter → still unmoved). Tests:\n`src/components/Tabs/__tests__/tabs-disabled.test.tsx` — soft and hard disabled side by side, no\nopen on pointer down, on Enter or Space or on focus, a strip with no tab open, the arrows reaching\nthe soft one and stopping at the hard one, the reason on keyboard focus; and in\n`tabs-overflow.test.tsx`, where `className` lands in each layout and the `aria-label` left on the\ntablist.\n\n**major** (`.changeset/tabs-review-findings.md`).\n\n---\n\n# `Toast`\n\n## 75. A stack of toasts, each a different width\n\nThree \"connection OK\" toasts from one bulk action stacked in the corner at\n317, 296 and 268px — measured — because each one had sized itself to its own\nmessage. Three ragged boxes down the edge of the screen read as three\nunrelated events; one column of one width reads as what it is, a log of the\nsame action repeated.\n\n`Toaster` already declares `--width: 356px`, and sonner applies it to toasts it\nstyles itself. `toast.custom` — which is how every toast in this system is\nbuilt, because the body is our own `ToastMessage` — is `data-styled=\"false\"`,\nso it fell through to fitting its content. `createToast` now passes\n`style: { width: var(--width) }`, so the Toaster keeps ownership of the number\nand an explicit `width` option still overrides it.\n\n**On a phone it ran off the screen** (LinkAI, DBM-25475, 2026-12-07; the owner\nasked for it as its own MR in the review of katerynak/linkai!5, 2026-12-04). An inline\nwidth outranks sonner's own rule below 600px — a toast is the window less\n`--mobile-offset-left` and `-right` (16px each). With a bare `var(--width)`\nevery toast stayed 356px: on a 320px screen it started at 16 and ended at 372,\n52px past the edge, its message cut mid-word.\n\n- `createToast`'s fallback is now `TOAST_FITTED_WIDTH` —\n  `min(var(--width), calc(100vw - var(--mobile-offset-left, 16px) - var(--mobile-offset-right, 16px)))`.\n  The Toaster still owns both numbers. 320 → 288px, 360 → 328px, 375 → 343px.\n  The 16px fallbacks are sonner's own default: without them a missing\n  variable would void the whole `min()` and undo the one width on desktop too.\n- From 600px up the window less 32px is at least 568, so the `min()` always\n  picks `--width`: desktop is 356px as before, to the pixel.\n- An explicit `width` still wins, unclamped — whoever sets it owns the narrow case.\n- **From** LinkAI DBM-25475 (katerynak/linkai!5).\n- **Used in** (2026-12-08): LinkAI mounts `Toaster` with no props in\n  `pages/users/page.jsx`, `pages/workspaces/page.jsx` and\n  `_shared/connections.jsx`; no caller passes `width` or `mobileOffset`.\n  Insightis mounts `Toaster` 13 times and calls `toast` 60 times, none passing\n  `width`; the cap reaches all of them on the next `ds-bundle` re-vendor.\n- **Held by** `toast.test.tsx` (the fitted width is the fallback) and the\n  `OnAPhone` story (a toast at 320 ends inside the window).\n\n**On a phone it rises from the bottom** (LinkAI DBM-25475, 2026-12-07; owner's\ncall in the review of katerynak/linkai!5, 2026-12-04: \"нижче `sm` він має йти\nвниз, це рішення за шириною, а не за продуктом\"):\n\n- **Below `sm` (640) the default position is `bottom-center`**\n  (`TOAST_NARROW_POSITION`), from `sm` up it stays `top-right`. At the top\n  of a phone the toast lay over the page's header and its Back arrow, and its\n  ✕ was where a thumb reaches last. Read when the toast is shown\n  (`getDefaultPosition`, `BREAKPOINTS.sm`), so a toast already on screen\n  stays where it rose; no `matchMedia` (server, tests) is the desktop. An\n  explicit `position` still wins.\n- **`--toast-clear-bottom`** — the height of whatever is pinned to the\n  window's bottom edge (a commit band, a tab bar), set on the document by\n  that part while it is there; default 0. `Toaster` adds it to sonner's own\n  bottom insets — `offset` 24px, `mobileOffset` 16px — so a toast at the\n  bottom never covers Save. A caller's `offset` / `mobileOffset` still wins.\n  Sonner switches to `mobileOffset` below its own 600px, not at `sm`: from\n  600 to 639 the toast is already at the bottom, 24px above the edge.\n- **From** LinkAI DBM-25475 (katerynak/linkai!5): the connection form's band\n  is pinned to the window's bottom on a phone, and its `SaveBar` sets\n  `--toast-clear-bottom` while it is pinned.\n- **Used in** (2026-12-08): LinkAI mounts `Toaster` in\n  `pages/users/page.jsx`, `pages/workspaces/page.jsx` and\n  `_shared/connections.jsx`, none with an explicit `position` — so every\n  LinkAI toast below `sm` moves to the bottom. Insightis mounts `Toaster` 13\n  times and calls `toast` 60 times, none passing `position` — so the new default\n  moves every one of them on the next `ds-bundle` re-vendor.\n- **Held by** `toast.test.tsx` (bottom-center below `sm`, the corner from\n  `sm` up, an explicit position over both) and `toaster.test.tsx` (the\n  bottom insets carry the clearance; a caller's own offsets win).\n\n---\n\n# `Tooltip`\n\n## 189. `Tooltip` — a long press where there is no hover · **DRAFT**\n\n`src/components/Tooltip/TooltipTrigger.tsx`, `TooltipRoot.tsx`, `context.ts`\n\nRadix's trigger ignores a `touch` pointer in its own `onPointerMove` by\ndesign, so every tooltip in this kit was silent on a phone — all fourteen\ncomponents that carry one. A LONG PRESS opens it; the tap is left alone.\n\n- **Why a press and not a tap.** The tap already belongs to the trigger: a\n  `Badge` that opens its log, a `Button` that runs its action, a row's ⋮ that\n  opens its menu. Opening on tap would race every one of them — which is why\n  a per-component fix could never reach the control tooltips on `Button`,\n  `IconButton` and `Switch`. A long press collides with nothing.\n- **The delays are MUI's** — 700ms to open (`enterTouchDelay`), 1500ms after\n  the finger lifts before it closes (`leaveTouchDelay`). Angular Material's\n  `matTooltip` settled on the same gesture (`touchGestures`,\n  `touchLongPressShowDelay`). We follow them rather than invent.\n- **`touchGestures`** — `auto` (default) or `off`, for a trigger whose own\n  long press means something: a text selection, a drag. Angular Material's\n  axis and its name.\n- **It lives in the primitive**, as it does in both of those systems, so a\n  consumer never writes a rule about the pointer. `Tooltip` keeps the open\n  state and shares it through `TooltipContext` (`null` under a bare Radix\n  root); a consumer's own `open` / `onOpenChange` still win.\n\nKnown limit, MUI's too: on iOS a long press over text can still start a\nselection. The native context menu is suppressed once our press has fired.\nDiscoverability is the trade — a press is quieter than a tap, and both of\nthose systems accept that.\n\n- **From** — the review of the Connections work on a phone (2026-11-19).\n- **Used in** — every tooltip in the kit: Badge, CodeBlock, DropdownMenu,\n  IconHint, ListSelectionBar, MetaRow, Modal, PinToggle, RowMenuButton,\n  SearchInput, Sidebar, StepProgress, StepSlider, TruncatedTitleTooltip.\n\n**minor** (`.changeset/tooltip.md`).\n\n\n---\n\n# `Tour`\n\n## 122. New — `Tour` · **DRAFT**\n\n`src/components/Tour/` (`index.tsx`, `TourCard.tsx`, `place.ts`)\n\nA guided walk over the real interface: per step a `Spotlight`, `upstream`'s\n`GuideCard` and, when the step has annotations, an `AnnotationGroup`. The caller\nholds the step (`step`, `onStepChange`); the tour reports how it ended\n(`onClose('finish' | 'skip' | 'escape')`).\n\n`steps` — `{ id, target, title, icon?, content, label?, side?, width?,\nannotations? }`. `progress` — `{ steps, offset }`, the longer flow the tour is\npart of, read out in the card as `StepProgress size=\"sm\" labelPosition=\"top\"`;\ndefault: the tour's own steps. `onBeforeFirst` — Back on the first step, for a\ntour that continues an onboarding. `labels` (Back · Next · Skip · Done),\n`boundary`, `padding`. Back is a plain tertiary button, like the question\ncard's.\n\n**The engine half of the card is the tour's.** `GuideCard` draws the card and\nits arrow; where it goes, the dialog role and focus belong to the tour that\nrenders it (their docs say so), so they live here (`TourCard.tsx`):\n\n- **Placement** (`place.ts`, exported as `placeGuideCard`): the first preferred\n  side where the card fits whole without covering the target, 14px off it and\n  8px inside the bounds; when none fits, the first with 75% of the card free,\n  else the roomiest, pinned to that edge. It re-places as the page moves and\n  hands `GuideCard` its `arrowOffset` — the target's centre.\n- **At 640px and below** the card is a bottom sheet with no arrow, and the\n  annotations become a list inside it.\n- **`role=\"dialog\"`**, non-modal, labelled by its title and described by its\n  body, `tabIndex={-1}`; focus moves to it on every step. `tourCardVariants` is\n  the placed card's styling.\n\nKeyboard: → next, ← back, Esc closes — ignored while typing in a field. A click\non the scrim nudges the card (`nudgeCount`). Closing never just vanishes:\n`open` → false keeps the tour mounted for 300ms while the scrim and the\nannotations fade, the card fades and drops 8px (`isLeaving`), and nothing takes\na click.\n\n**Both products.** New component, no call sites in the package.\n\n---\n\n# `Typography`\n\n## 250. `Badge` — the chip takes its own colours, and the attention label clears 4.5:1\n\n`globals.css` · `src/lib/constants.ts` · `src/components/Badge/index.tsx`\n\n```diff\n- attention: 'bg-fb-attention/15 text-fb-attention-text',\n- success:   'bg-fb-green/15 text-fb-green-text',\n- error:     'bg-fb-red/15 text-fb-red-text',\n+ attention: 'bg-badge-attention-bg text-badge-attention-text',\n+ success:   'bg-badge-success-bg text-badge-success-text',\n+ error:     'bg-badge-error-bg text-badge-error-text',\n```\n\n§247 closed the warning glyph and said in writing what it was leaving open: a\nchip's label is the one place in this library where a feedback colour has to be\n**text**, and `--fb-attention-text` is a mark's step. It carried the gap as an\n`it.fails` row. This is that row turning into an ordinary one.\n\n**The two thresholds cannot share a token, and that is the whole entry.** A mark\nanswers to 3:1 and a label to 4.5:1. Orange-500 is a warning's colour and has to\nstay loud; §247 put the mark's ink at Orange-600, correctly, for the glyphs. On\nAttention's own 15% wash that reads **3.93:1** as a label, and the step the label\nneeds — Orange-700, **5.50:1** — would have dimmed every glyph in the package to\nbuy one pill. So the chip stops reading the role and names its own step. Nothing\nabout `--fb-attention*` moved.\n\n**The second failure was already in the half that looked finished.** Measuring\nevery variant rather than only the one in the brief, `brand` read **4.34:1** in\nlight and **4.30:1** in dark — and it is one of the two chips §247 held up as the\nshape to copy. At a 22% fill no ink mix rescues it: raise the mix to the pure\nstep and it drops to 3.53, because the pull toward Ink/Primary was the only thing\ncarrying it. The ink steps down the ramp instead — Brand-700 in light, Brand-400\nin dark, which also puts it on the step `--badge-primary-text` already uses.\n\n| | before | after | | before | after |\n|---|---|---|---|---|---|\n| `attention` light | **2.41** | 5.50 | `attention` dark | 5.15 | 5.89 |\n| `brand` light | **4.34** | 5.76 | `brand` dark | **4.30** | 5.24 |\n| `success` light | 6.21 | 7.18 | `success` dark | 6.22 | 7.02 |\n| `error` light | 5.00 | 6.10 | `error` dark | 4.89 | 5.71 |\n| `green` light | 6.20 | 6.20 | `green` dark | 5.49 | 5.49 |\n| `primary` light | 5.78 | 5.78 | `primary` dark | 4.77 | 4.77 |\n| `secondary` light | 9.42 | 9.42 | `secondary` dark | 14.55 | 14.55 |\n\n**No fill moved.** Every `-bg` here is the colour that variant already painted,\nwritten with the step named instead of the role: `--badge-attention-bg` is the\nsame `color-mix(Orange-500 15%, transparent)` that `bg-fb-attention/15` compiled\nto, confirmed against computed styles in the browser rather than on paper. What\nchanged is the label, which is what was failing. `green` does not move at all —\nit was already shaped this way, and only its source stopped going through\n`--fb-green-text`.\n\n**One recipe over the set.** Each colour is a fill step and an ink step — the\nsplit §167 gave the feedback roles — and the ink is pulled 15% toward\nInk/Primary, which is the 85% `--badge-brand-text` and `--badge-green-text`\nalready used. That pull is not decoration: on dark it is what lifts the label off\nits own wash, and on light what settles it into one.\n\n**Why the colour-named set was not built.** The obvious reading of \"badges should\nhave their own colours\" is a `blue | green | orange | violet` axis. Measured, the\nset is already there under other names: brand is `primary` and `brand`, green is\n`success` and `green`, orange is `attention`, red is `error`, and neutral is\n`secondary` — the most contrasted chip in the component. The only hue genuinely\nabsent is blue, and `--fb-info` is declared, exposed in `THEME_COLORS` and read by\n**no component** in the package: `Alert`'s and `Toast`'s `info` are\n`--brand-tertiary`. Adding a blue chip would have made a badge the first call site\nof a colour the library does not otherwise speak. The owner's call, 2026-12-16:\nadd what is missing, not a parallel axis.\n\n**And why the two pairs stay.** `brand` beside `green` looks like one colour\nwritten twice until a palette pack is switched on: `--badge-brand-*` reads the\n`--brand-*` ramp, which a pack redeclares, and the green steps do not move. The\nowner, on the same day: *\"брендовий не завжди буде зеленим\"*. Folding them would\nbe correct in exactly one palette.\n\n**The gate.** `contrast.test.ts` now carries a row per variant per theme, read off\nthe two tokens the recipe names rather than re-derived from a role — fourteen\nrows where there were two. Reverted to the old values, `attention` and `brand`\nfail and the other five pass, which is the shape of the defect. §247's `it.fails`\nis gone; in its place one row holds the line the split is on — the chip's label\nmust stay darker than the mark's ink, or the set has quietly collapsed back onto\nthe feedback role.\n\n`Badge.stories.tsx` gained `ColourSet`, the seven chips in both themes side by\nside. Its JSDoc was on master with no story under it — a `DarkTheme` story had\nbeen lost at some point, leaving a comment documenting nothing. Looked at in\nStorybook, both themes: the labels carry the same weight either side of the line,\nand the burnt orange still reads as a warning rather than as brown.\n\n**Not touched, deliberately:** `--fb-attention-text` stays Orange-600 and\n`--fb-attention` Orange-500. That separation is the point. `--badge-primary-text`\nand `--badge-secondary-text` are also left alone — they read `--brand-secondary`\nand `--ink-body`, which are roles rather than feedback colours, so they were never\npart of the coupling; `Toggle` reads the primary pair too.\n\n**Still stale and still not refreshed here:** SPEC's token counts, for the reason\n§247 gave — the drift predates both changes and quietly rewriting one number\nwould hide it.\n\n**Used in** — Insightis and LinkAI: every status column.\n\n## 247. Attention gets its ink half, at the threshold a mark actually answers to\n\n`globals.css` · `src/lib/constants.ts` · ten components\n\n```diff\n+ --orange-600: 20.5 90.2% 48.2%;          /* #EA580C */\n+ --fb-attention-text: var(--orange-600);  /* :root   */\n+ --fb-attention-text: var(--orange-500);  /* .dark   */\n```\n\n§233 closed the illustration and left this open: red and green are each two\ntokens, a fill and an ink, and attention was one. So the warning glyph painted\nwith the step meant to sit *under* white — **2.67:1** on its own alert and toast\nwash in light, against a card 2.80:1.\n\n**The part worth writing down is the threshold, not the token.** The first pass\nmeasured attention at 4.5:1 and landed on Orange-800, a burnt orange that stopped\nreading as a warning at all. That was the wrong bar. Nothing in the package writes\na sentence in attention: `Alert`'s warning variant paints the **glyph** — its title\nand description come from `alertTextVariants` — and `StatusMark`, `Spinner` and\n`Toast` are a mark, a spinner and a bar. WCAG 1.4.11 asks **3:1** of those.\n`Typography`'s `warning` ink would be real text, and is used by nothing but its\nown story.\n\n| light | card | its own 5% wash | needs |\n|---|---|---|---|\n| Orange-500 (what it was) | 2.80 | 2.67 | 3 |\n| **Orange-600** | **3.56** | **3.36** | ✓ |\n| Orange-700 | 5.18 | 4.84 | overshoots |\n| Orange-800 | 7.31 | 6.76 | overshoots |\n\nOrange-600 is the step that clears the bar that applies and stays loud, which is\nwhat the palette entry already says a feedback colour is for: *\"red and attention\nstay loud, because that is their job.\"* Two steps darker buys contrast nobody\nasked for and spends the only thing the colour is carrying.\n\n**Dark gains no step.** Orange-500 is already 6.36:1 on the card and 5.77:1 on its\nown wash, past both thresholds, so a darker ink there would dim a mark that reads\ncorrectly. The token is therefore genuinely theme-aware — Orange-600 light,\nOrange-500 dark — and not another no-op override.\n\n**The sweep is §233's, judged per call site:** `Alert`, `Spinner`, `StatusMark`,\n`Typography` and `Toast`'s icon are ink; `ProgressBar`'s bar and `Toast`'s progress\nare bare graphics whose green and red neighbours already read the ink half; the\nfour warning tints in `globals.css` follow their own neighbours. `Badge` keeps\n`bg-fb-attention/15` on the fill half, which is also what keeps the fill half from\nbecoming a token with no call site.\n\n**One gap stays open, on purpose.** `Badge`'s attention label *is* real text, and\non its own 15% wash Orange-600 reads **3.05:1** — better than the 2.40:1 it was,\nshort of the 4.5:1 a label owes. Darkening `--fb-attention-text` to close it would\ndim every glyph above to buy one pill. `Badge` closes it instead by taking a colour\nof its own, the way `--badge-brand-*` and `--badge-green-*` already do — each with\nits own `-text` half rather than a feedback token. `contrast.test.ts` carries it as\na deliberately failing expectation, so when that lands the test reports it and the\nnote cannot outlive the gap.\n\n**Four contrast rows at 3:1** measure the marks on the surface each sits on;\nreverted to the single step all four fail in light and pass in dark.\n\n**From** §233's open finding. **Used in** — Insightis, LinkAI: every warning.\n\n## 233. `GlyphIllustration` · `Toast` — a drawing is ink, and it took the fill\n\n`src/components/StatusView/GlyphIllustration.tsx` · `src/components/Toast/ToastMessage/constants.ts`\n\n```diff\n- error: 'text-fb-red',      success: 'text-fb-green',\n+ error: 'text-fb-red-text', success: 'text-fb-green-text',\n```\n\nRed and green are each **two** tokens, and `globals.css` says which is which in its own\ncomment: *\"`--fb-green` is the fill — one step in both themes, white text on it, like\n`--fb-red` — and `--fb-green-text` is the ink and the tints, which move with the theme.\"*\nThe illustration is a line drawn on a surface, so it is ink; it took the fill. On the dark\npage that is **2.97:1** (error) and **3.50:1** (success) against `--surface-page`, and the\ndrawing read as a smudge. With the ink half: **5.68:1** and **7.57:1**.\n\n**The light theme is where to look before accepting this**, because the two halves are not\nsymmetrical. Red is Red-700 on both sides of the pair, so the error drawing does not move at\nall in light. Green is not: the fill is Green-700 and the ink is Green-800, chosen there\nprecisely because Green-700 on its own 15% wash was 4.4:1. So the success drawing goes one\nstep darker in light — and measured, that is **5.24:1 → 7.34:1**, a gain in both themes\nrather than a trade of one for the other. Looked at in Storybook: it now carries the same\nvisual weight as the error and info drawings beside it, which it did not before.\n\n**`Toast`'s `success` row went with it**, and not only for symmetry with its own `error`\nrow, which already read `--fb-red-text`. `--toast-bg-success` and `--toast-border-success`\nboth mix `--fb-green-text`, so the icon was the one part of that toast disagreeing with the\nsurface it sits on: **2.91:1** on the dark toast, under even the 3:1 a bare graphic needs.\nNow 6.30:1, and 5.07 → 7.11:1 in light. The progress bar moved with the icon.\n\n**`ActivityTray`'s stories** carried the same slip — `text-fb-green` on nineteen trailing\ncheck glyphs, beside an error glyph on `text-fb-red-text` in the same file. Demo code, but\nthe stories are this package's visual gate (decision 10), so a muddy check mark there is a\nmuddy check mark in review.\n\n**Why it survived.** The library is otherwise unanimous: nineteen files take the `-text`\nhalf for ink, `StatusView`'s own halo included. What was missing was a measurement —\n`src/__tests__/contrast.test.ts` checked these tokens on `--surface-card` and on washes,\nnever on `--surface-page`, and a full-window state is the one place a drawing is painted\nstraight onto the page. Three rows now measure the illustration tones there; reverted to the\nfill half, the red and green rows fail in dark and pass in light, which is exactly the shape\nof the defect.\n\n**Not fixed here, and needing a decision:** the `warning` toast icon is `--fb-attention` on\nits own 5% wash — **2.67:1 in light**, below the 3:1 a graphic needs. There is no\n`--fb-attention-text` to move it to, so closing it means adding a token, which is the\nowner's call and not a thing to invent inside a component.\n\n**From** the Insightis error page in dark. **Used in** — Insightis: the error pages;\nLinkAI: no call sites yet.\n\n## 231. `Typography` — `textStyle=\"display\"` did not survive its own component\n\n`src/lib/utils.ts`\n\n```diff\n- 'font-size': [{ text: ['xxs', 'compact'] }],\n- tracking: [{ tracking: ['caps'] }],\n+ 'font-size': [{ text: ['xxs', 'compact', 'display'] }],\n+ tracking: [{ tracking: ['caps', 'display'] }],\n```\n\ntailwind-merge knows Tailwind's own scales, not this package's additions to them, and every custom\nkey in the preset's `fontSize` and `letterSpacing` has to be named in `cn()` or the class lands\nin the wrong group. `text-display` landed in `text-color`, so `Typography`'s own `textColor` —\nwhich it applies even when the caller asks for none — removed it, and the element kept the default\nvariant's `text-sm`. Measured in the browser 2026-12-14: a numeral asking for\n`clamp(5.5rem, 8vw, 8.25rem)` rendered at **14px**.\n\nNothing failed anywhere. The recipe snapshot could not see it either, because `cva` concatenates\nand the merge runs inside the component; and the rung had no story. Both products worked around it\nin their own CSS — Insightis's `NotFoundPage` hard-codes `text-[clamp(…)]`, the prototype kit\nrestated the rung's two tokens — which is why it survived as long as it did.\n\n`text-display` has exactly one call site in the package, `Typography`'s `display` rung, so no\nother component's output moves. The rung now has a `play` story that asserts the computed size in\na browser, since jsdom has no layout; `typography.test.tsx` asserts the class list.\n\n## 100. `Typography` — an 18px rung, as prod sets it\n\n- **`Typography`** — new `textStyle` values `heading18` (500) and `title18`\n  (600): `text-lg` with a 24px leading (`leading-6`). No `body18`.\n\nThe type-scale audit (Insightis, 2026-09-04) took 18 out of the set and moved\nit to 20. Prod still sets it, measured on insightis-app.devart.info: the\nprofile dialog's **Manage plan** panel — \"Choose a plan\" at 18 / 500, the plan\nnames at 18 / 600 — and its **Balance** panel — the credit amounts at 18 / 600,\n\"left\" at 18 / 400. The approved `user_profile-modal.ds.html` hand-rolls the\nsame credit amount (`.pack-credits`: `--font-size-lg`, semibold), because the\nscale had no style for it. No other page in the app renders 18.\n\nAll four prod elements declare `leading-6`. On the plan panel they render 28px\nanyway: `md:text-lg` comes later in the stylesheet and brings Tailwind's paired\n28px with it. The style takes the 24px that was asked for.\n\n## 113. `Typography` — `lineThrough` ran along the tops of the lowercase\n\n`src/components/Typography/index.tsx`\n\n```diff\n- lineThrough: { true: 'line-through' }\n+ lineThrough: { true: 'bg-[linear-gradient(currentColor,currentColor)]\n+   bg-[length:100%_max(1px,0.075em)] bg-[position:0_calc(50%+0.107em)] bg-no-repeat' }\n```\n\n`line-through` draws where the font says: DM Sans's strikeout position sits at\nthe top of its x-height. Measured at 200px: the stroke at 70px from the top of\nthe line, the x-height from 62 to 120 — on the tops of the lowercase, not\nthrough them. At 14px, in a struck-through tree row, it read as off-centre.\n\nCSS cannot move a `line-through` (`text-underline-offset` is for underlines\nonly), so the stroke is a background band now. From the font's own metrics\n(ascent 1.0em, descent 0.29em, x-height 0.5em): the middle of the x-height is\n0.107em below the middle of the line box, at any line height, since leading is\nadded evenly above and below. Thickness `max(1px, 0.075em)` — 1px at 14, 2px\nat 30, about what the browser drew.\n\nTied to DM Sans: another face would need its own offset.\n## 193. `Typography` — `h3` has no size below `md`\n\n`src/components/Typography/index.tsx`\n\nA typo in `upstream`, found by the audit of 2026-11-20 and already fixed here:\n\n```diff\n- h3: 'texl-xl scroll-m-20 font-medium md:text-2xl',\n+ h3: 'scroll-m-20 font-medium text-xl md:text-2xl',\n```\n\n`texl-xl` compiles to nothing, so below `md` an `h3` falls back to the inherited size — on their\nStorybook it renders at the body's 14px while `h2` and `h4` step correctly. It is the failure\n`pnpm lint:tokens` is blind to, since the class names no token family.\n\nOne character, and the smallest thing we have to hand over.\n\n**patch.**\n\n\n---\n\n# Tokens and colour\n\n## 2. Dark destructive border — hover made the control *less* visible\n\n`globals.css`, `.dark`\n\n`upstream`'s dark theme keeps the light pair: Red-700 at rest, Red-800 on hover.\nOn the near-black Card `#17171E` that inverts — **hover drops contrast 2.76 →\n2.15**, the only control that gets fainter under the pointer; everything else\ngoes lighter on dark (`--btn-secondary-border`: Grey-600 → Grey-500, 2.30 →\n3.69). The frame also sits darker than its own label, Red-400 on dark.\n\n```diff\n- --btn-outline-destructive-border: var(--red-700);         /* #B91C1C */\n- --btn-outline-destructive-border-hover: var(--red-800);   /* #991B1B */\n+ --btn-outline-destructive-border: var(--red-500);         /* #EF4444 — CR 4.74 */\n+ --btn-outline-destructive-border-hover: var(--red-400);   /* #F25555 — CR 5.27 */\n```\n\nLight's rule — **border = label colour, hover one step more prominent** — with\nthe step mirrored because the ground is dark. Red-500 → Red-400 keeps light's\nproportion, ×1.22; Red-400 → Red-300 was tried first and jumped ×1.79.\n\n## 5. No token for a standalone icon — new `--ink-icon` / `--ink-icon-hover`\n\n`globals.css` (Layer 2), `src/lib/constants.ts`\n\nThe system had no colour token for a glyph. The ink ladder is primary / body /\nsecondary / inactive / highlight, and icons simply inherited their container's\ntext colour.\n\nThat is fine for an `IconButton`: it has a box, and hover fills the box. It is\nnot fine for an icon **without** a box — an ⓘ beside a name, a sort arrow in a\nheader. There is nothing to fill, so colour is the only thing that can answer the\npointer, and nothing in the system said which colour.\n\n```css\n--ink-icon: var(--ink-secondary);        /* #5A6A80 */\n--ink-icon-hover: var(--ink-primary);    /* #0F172A */\n```\n\nBoth alias Layer-2 roles, so neither needs a `.dark` twin. Exposed as\n`text-ink-icon` / `text-ink-icon-hover`.\n\nRule: **a standalone interactive icon changes colour only.** If it also needs a\nfill, it is an `IconButton` and should be one.\n\n## 6a. Table rows as washes that stack\n\n`globals.css`, `src/lib/constants.ts`, `src/components/Table/TableCell.tsx`\n\n`upstream` makes the control states washes — `--state-overlay`, `--state-hover`\nand `--state-pressed` at `--tint-8` / `--tint-12`, bare `var()`. Its table rows\nstay solid: `--tbl-row-hover` / `--tbl-row-pressed` are Slate-50 / Slate-100\n(Grey-800 on dark), with a third, `--tbl-row-selected-hover`.\n\nHere the rows are washes over the same `--state-overlay`, lighter than the\ncontrols — a row is wide and sits in a stack, where a heavy wash turns a list\ninto stripes. Inside a row the two composite, so a control on a hovered row is\nalways the deeper of the pair. Composited over the card, measured from\n`globals.css`:\n\n| | strength | light | Δ | dark | Δ |\n|---|---|---|---|---|---|\n| row hover | `--tint-4` | `#F8FBFC` | 7 | `#1C1D24` | 5 |\n| row pressed / selected | `--tint-8` | `#F0F8F9` | 15 | `#21222A` | 10 |\n| control hover | `--tint-8` | `#F0F8F9` | 15 | `#21222A` | 10 |\n| control pressed | `--tint-12` | `#E9F4F7` | 22 | `#262830` | 15 |\n\n`--tbl-row-pressed` and `--state-hover` are the same declaration on purpose: a\ncontrol hovering on a selected row lands at 8% over 8% ≈ 15% and reads a clear\nstep deeper. A check asserting the four raw values are distinct tests the wrong\nthing.\n\n- **`--tbl-row-selected-hover` removed**, with the two `TableCell` utilities\n  that named it. A selected row keeps its surface and controls composite on top;\n  the token made a row read as *less* selected the moment you touched it.\n- **`--brand-300`** is `#46A6B9` (190°, 45%), where `upstream` has `#5DA0A8`.\n  The old step had the right hue at 29% saturation, and a desaturated wash reads\n  dirty rather than soft.\n\n## 87. New — colour packs (`palettes.css`) · **DRAFT**\n\n`palettes.css`, `scripts/gen-palettes.mjs`\n\nThe system could be recoloured all along; nothing shipped that did it. The AI\nconnectivity prototype had worked this out and carried it locally, which meant\nthe one piece of the token system with no consumer-facing lever lived outside\nthe package. Ported, not redesigned.\n\n**A pack redeclares Layer 1 and nothing else** — the `--brand-*` and\n`--tertiary-*` ramps. Everything above re-resolves by itself, including every\n`color-mix()`: hover fills, card borders, toast tints, banner gradients, the\npale fill behind a selected row. This is decision 3 paying for itself — no\ncomponent can name a ramp step, so no component is touched to change the colour\nof the system.\n\n```html\n<html data-palette=\"blue\">\n```\n\nOne pack — `blue` — and no attribute leaves teal, which the file does not\ndeclare. Azure, indigo and iris were generated and then dropped: four of them\nmade the palette read as a preference rather than as a product. `:root[data-palette]` (0,2,0) beats `:root` and\n`.dark` (0,1,0); `:root[data-palette].dark` (0,3,0) beats the dark branch. So a\npack needs no `!important` and no load order beyond coming second.\n\nEach pack takes the L and C profile of the default teal (C ≈ 0.09 in OKLCH) and\nrotates the hue only, so none is louder than teal, and the key steps are solved\nagainst contrast thresholds taken from the teal original. Feedback colours are\nnot packed: red and attention stay loud, which is their job.\n\nMeasured in Storybook: with `blue`, `--brand-600` and `--brand-primary` both\nmove to the pack's #3870B8; with no attribute they are back to\n`179 89.6% 26.5%` and `rgb(7, 128, 126)`.\n\nThe catalogue carries a **Palette** toolbar switch, and that is the point of it\nrather than a convenience: it is the only way to see a component that pinned\nitself to a ramp step, because that one stays teal while the page around it\nmoves.\n\n## 124. The chat-landing backgrounds were one product's, not the system's — removed\n\n`globals.css` (`:root` and `.dark`), `src/tailwind-preset.ts`\n\n`--chat-shell-bg` (a radial brand-tertiary tint at the top, 2% light / 4% dark)\nand `--chat-glow-fill` (the soft pool behind the composer, `--tint-8` / `--tint-20`)\ncame over from the Insightis kit's `.cl-shell` together with two utilities,\n`bg-chat-shell` and `bg-chat-glow`. No component here reads them: they paint one\nscreen of one product. Owner's call (2026-10-16) — the background is an Insightis\nelement, so its tokens live in the Insightis kit (`devart-ui/insightis-kit/core/ik-core.css`),\nnot in the system every product inherits.\n\n```diff\n- --chat-shell-bg: radial-gradient(at 50% 0%, color-mix(… --brand-tertiary 2%|4% …), … 55%);\n- --chat-glow-fill: color-mix(in srgb, hsl(var(--brand-tertiary)) var(--tint-8|20), transparent);\n- 'chat-shell': 'var(--chat-shell-bg)',\n- 'chat-glow': 'radial-gradient(ellipse 55vw 45vh at 50% 50%, var(--chat-glow-fill), transparent 65%)',\n```\n\nA removed public token and utility: **major** (`.changeset/chat-backgrounds-to-insightis.md`).\nThe built `dist/` and `ds-bundle/` still carry them until the next `pnpm bundle`.\n\n## 125. Dark scrim — on the page's grey, not on a navy\n\n`globals.css`, `.dark`\n\nEvery dark surface is the Grey ramp (`--surface-page` Grey-950 `#0F0E14`, cards\nGrey-900/800), but the scrim behind a Modal, a Sheet and the Spotlight tour was\n**Slate-950** — `hsl(229 84% 5%)`, a saturated navy. At 60% over the grey page\neverything outside the dialog or the lit target went visibly blue, sidebar\nincluded (found in Insightis, step 4 of the onboarding tour). The scrim now\ndarkens with the page's own grey.\n\n```diff\n- --overlay-scrim: hsl(var(--slate-950) / 60%); /* #020617 @60% */\n+ --overlay-scrim: hsl(var(--grey-950) / 60%);  /* #0F0E14 @60% */\n```\n\nLight keeps Slate-950 — over white it reads as a neutral dim, not as a colour.\nEvery reader of the token follows (`ModalOverlay`, `Sheet`, `Spotlight`,\n`constants.ts` `scrim`). A token value change in `globals.css`: **minor**\n(`.changeset/dark-scrim-neutral.md`).\n\n## 167. Green, split the way red is\n\n`globals.css`, `src/lib/constants.ts`, `Alert`, `Badge`, `IconHint`, `Spinner`, `StatusView`, `Timeline`, `Typography`, `src/__tests__/contrast.test.ts`\n\nRed already had two tokens: `--fb-red`, the fill, one step in both themes with\nwhite on it (the destructive button, a chosen Deny), and `--fb-red-text`, the\nink and the washes, which moves with the theme. Green had one token doing both\njobs and moving with the theme — Green-600 on light, Green-500 on dark — so the\nfill lightened on dark and white on it fell to 2.54:1 (3.77:1 on light), and as\ntext on the card it was 3.77:1 on light.\n\n- `--fb-green` — Green-700 in both themes. White on it 5.48:1.\n- `--fb-green-text` — new: Green-800 on light, Green-500 on dark. New primitive\n  `--green-800` (#065F46). Green-700 is not enough on light: on its own 15% wash\n  it is 4.4:1; Green-800 is 6.0:1.\n- Every success text reads `--fb-green-text`, and so does every green wash —\n  `--alert-*-success`, `--toast-*-success`, `--badge-green-*` — exactly as the\n  red ones read `--fb-red-text`. On dark nothing moves (Green-500 before and\n  after); on light the washes are mixed from Green-800, a shade deeper.\n- `src/__tests__/contrast.test.ts` reads `globals.css` and checks, in both\n  themes, white on both fills, both inks on the card, a Badge wash under its ink,\n  and the SegmentedControl pairs (§73). Run against the old values it fails five\n  of eighteen.\n\n`apps/web/src/index.css` carries its own copy of the tokens and needs the same\nedit.\n\n## 174. Dark `--ink-inactive` is grey, like the rest of the dark ink ladder\n\n`globals.css`\n\n**From** Insightis (Data Sources, designer 2026-11-05: a disabled tab and the\nsearch placeholder under it are two different greys). **Used in** every\nplaceholder and every `disabled:text-ink-inactive` in both products.\n\nOn light the ink ladder is one family — Slate-900, 700, 550, 450. On dark it\nwas Grey-50, Grey-100, Grey-300 and then **Slate-400** (`#94A3B8`): the last\nstep changed family and read blue. §165 met it on the disabled `secondary` and\nanswered with a fade — disabled is `opacity-disabled` over the control's own\nink, not a colour swap — so every faded control (`Tabs`, `Button`,\n`Checkbox`, `Switch`) became neutral grey, and the placeholder beside it stayed\nblue. On Data Sources a switched-off \"My Connections\" tab (`--ink-secondary`\nat 0.65, about `#909399` on the card) sat over a \"Search data sources…\"\nplaceholder in `#94A3B8`.\n\nNow `--ink-inactive` on dark is **Grey-400** (`#9CA3AF`) — the same 65%\nlightness, so no contrast moves, only the hue. Placeholders, the field's search\nglyph (§106) and the text of a switched-off `DropdownMenuItem`, `Input`,\n`Select`, `TextArea`, `Toggle` or `LinkButton` move with it. Light is\nunchanged.\n\n`apps/web/src/index.css` carries its own copy of the tokens and needs the same\nedit.\n\n---\n\n# Sizes and glyphs\n\n## 92. Glyph stroke — one weight, set in CSS\n\n- **`glyphStroke`** (`src/lib/utils.ts`) — `[&_svg]:stroke-2`, on `Button`,\n  `IconButton`, `InputGroupAddon`, `DropdownMenuItem` and `Alert` at both sizes.\n- **`gen-classlist.mjs`** — the enumerated form, so the bundle carries the same\n  rule as Storybook (§19).\n\n`upstream` sets no stroke on `Button`, `IconButton`, `InputGroupAddon` or\n`Alert`, and draws `DropdownMenuItem` at 1.75 (`[&_svg]:stroke-[1.75]`). A CSS\n`stroke-width` beats the attribute on the `<svg>`, so here a glyph passed in\nwith its own `strokeWidth`, or from a set that does not default to 2, comes out\nat the weight of the glyph beside it. 2 is what prod draws: every UI glyph on\nthe live app is Lucide's default, `stroke-width=\"2\"` in a 24 viewBox — 20\nglyphs, 13 in a 16px box and 7 in a 14px one. The kit tried 1.75 and reverted\nit; the same mark came out 12% lighter than production.\n\nThe `StatusView` illustrations draw at 1.5 in a 150-unit\nviewBox; they are artwork, not UI glyphs.\n\n---\n\n# Across components\n\n## 99. Disabled controls — the not-allowed cursor\n\n- **`SegmentedControlTrigger`**, **`TabsTrigger`**, **`Toggle`**,\n  **`DropdownMenuItem`**,\n  **`DropdownMenuCheckboxItem`**, **`DropdownMenuRadioItem`** — no\n  `disabled:pointer-events-none` (`data-[disabled]:` on the menu items), which\n  `upstream` still carries beside `cursor-not-allowed`. With no pointer events\n  the cursor is never asked for, so a switched-off control showed the arrow,\n  and a tooltip could not open on it. Hover recipes are behind `enabled:`, so\n  nothing lights up.\n- **`AccordionTrigger`** — `disabled:cursor-not-allowed`.\n\n`RadioButton`, `Button` and `IconButton` already work this way in `upstream`,\nand `Switch` does since MR !26 — its track and its `tertiary` row both key on\n`data-disabled` there (`e88067c`).\nRaised by the workspaces prototype: a Permissions row out of the data model\nscope, whose Allow / Deny is switched off.\n## 155. `pressed:` — an open disclosure is not a held press\n\n`src/tailwind-preset.ts` · `Tree`, `SidebarMenuButton`\n\nThe `pressed:` variant matched `:active` and every `aria-expanded=\"true\"`. The second half is for\na trigger held open while the popup it opens is open — a menu, a popover, a dialog, a select — and\nthere it is right: the button that opened the menu stays down until the menu goes. But a\ndisclosure carries `aria-expanded` too — an open section, a tree branch, \"Show less\" — and every\none built on `Button` / `IconButton` sat pressed for as long as it was open: a column of pressed\n−'s down an opened tree; `AlertStack`'s \"Show less\"; an expandable `ChoiceCard` once chosen, whose\npressed fill out-ranked the chosen wash. `SidebarMenuButton` had already stepped round it with\n`active:` for the same reason.\n\nWhat trees and disclosures do (WAI-ARIA APG *Tree View* and *Disclosure*, Carbon *Tree view*):\nthe glyph says the state — +/−, a caret turned right or down; pressed is only the moment of the\npress. So the variant now holds a button pressed only while it is a popup trigger:\n\n| | matches |\n|---|---|\n| the press | `&:active` |\n| a menu, popover or dialog trigger, open | `&[aria-expanded=\"true\"][aria-haspopup]:not([aria-haspopup=\"false\"])` (+ `:hover`) |\n| a select, open | `&[aria-expanded=\"true\"][role=\"combobox\"]` (+ `:hover`) |\n\nRadix stamps `aria-haspopup` on `DropdownMenu`, `Popover` and `Dialog` triggers and\n`role=\"combobox\"` on `Select`'s, so every trigger that showed pressed while open still does.\n\n- `Tree` — the toggle keeps `aria-expanded` (it is a disclosure), and no longer looks pressed.\n- `SidebarMenuButton` — keeps `active:`; its note no longer blames the variant.\n\n**patch** (`.changeset/pressed-popup-only.md`).\n## 186. A field's label — one owner, so the three fields step together\n\n`src/components/InputGroup/FieldLabel.tsx` **new**, `src/components/InputGroup/index.tsx`,\n`src/components/TextArea/index.tsx`, `src/components/Autocomplete/index.tsx`\n\n- **`FieldLabel`** (internal) — the label above a field: the size rung, the asterisk and the\n  `<label>` itself, in one place. `InputGroup`, `TextArea` and `Autocomplete` render it.\n- **`RequiredMark`** — the asterisk itself is the developers' own component (2026-11-16, their\n  `design/text-area`), taken here and rendered by `FieldLabel`: one red ` *`, `aria-hidden`,\n  at the label's own size. They wrote it because `InputGroup` and `TextArea` spelled the span\n  out twice; here the one owner of the label is the one caller.\n- **`Autocomplete`** — new `required`, as `InputGroup`'s: the asterisk on the label and\n  `aria-required` on the input, off unless a form asks for it.\n\n**Three components drew this label and each drew it differently.** `InputGroup`'s stepped with\nthe field — 12 at `xs` and `sm`, 14 from `md` — while `TextArea` and `Autocomplete` hardcoded\n14 and both accept the same five sizes. So an `Autocomplete` beside an `Input` at `sm` carried a\nlabel two pixels larger than its neighbour's, in the same form, on the same row. The ladder was\nnever the question: `label12` and `label14` are both on the type scale. The question was that the\nlabel was written three times, and only one copy knew about the ladder.\n\nThe rung is unchanged — it is the package's own (`f69ebc9`), and it stops at 14 while the field's\ntext goes on to 16 at `lg` and `xl` (2026-11-17: leave it there). `required` was missing from\n`Autocomplete` outright: §175 added the asterisk to `InputGroup` and `TextArea` has it, so the\none field that cannot be marked was the one a form reaches for when the value comes from a list.\n`InputGroupInput` already reads `required` off the context, so `Autocomplete` passing it to the\n`InputGroup` it wraps is the whole of the `aria-required` half.\n\n**No visual change where the products stand**: every `TextArea` in LinkAI and Insightis is `md`,\nthe one `Autocomplete` (Insightis, the metric dialog) is `lg`, and both rungs are 14 either way.\n`xs` and `sm` are where the labels now agree, and nothing uses them today.\n\n**Still different, not changed here**: `TextArea` puts native `required` on its `<textarea>`,\nwhich `InputGroup` deliberately does not (§175 — the browser's own validation bubble stays out of\na form that validates itself). Behaviour, not type; left for its own decision.\n\n**minor** (`.changeset/field-label-one-owner.md`).\n\n\n---\n\n# `FilterMenu`\n\n## 148. `FilterMenu` — a hierarchy of sources and their connections · **DRAFT**\n\n`src/components/FilterMenu/FilterMenuOptions.tsx`\n\n**The pill itself is in `upstream`** (AIINS-2178, 2026-11-17), ported from here: the plain list of\nchoices, the counts, the check on the chosen one, the ✕ that puts the filter back. What is left\nhere is the part they took out again, in a commit of its own — \"прибрати дерево з FilterMenu\".\n\n```ts\nicon?: ReactNode            // a group's mark, in a fixed 20px slot\nchildren?: FilterMenuOption[]   // one level of options under a group\n```\n\nOne level of hierarchy: a group — a data source, with its connector mark — and its connections\nunder it. A child's label starts exactly under its group's, the group reads at 500 and the child\nat 400, groups are separated by a rule, and a hierarchy gets a fixed 288px menu so nested labels\nline up from one menu to the next.\n\n**Why they dropped it, read off their code.** The hierarchy was a flag that swapped the whole\nrender — `isTree` decided the menu's width, whether a 20px mark slot was drawn on every row, and\nwhich of two ink levels a label took. That is the shape their own rule names: *one component, one\njob; a prop that swaps the whole render is a separate exported component* — the same call they\nmade on `SearchInput results` → `SearchInputWithResults`. The rows also had to be built by hand\n(`role=\"menuitemradio\"`), and their review took those back to `DropdownMenuRadioItem`, which a\nnested list cannot be expressed through.\n\n**So it is not offered again as a flag.** It goes over as its own exported component over their\n`FilterMenu`, or not at all. Until then the library keeps the one component with the hierarchy in\nit, because Insightis's Provider filter is that hierarchy: `IK.mxSourceTree(rows)` builds\n`{ value: 'g:<prov>', label, connector, count, children: [{ value: 'c:<id>', label, count }] }` and\n`WsMetrics` renders it through `D.FilterMenu`. Taking their shape without a replacement blanks\nthat filter.\n\n**Also theirs, and ours to follow:** `defaultValue` was renamed `resetValue` — React's names keep\nReact's meaning, and this one is the value the ✕ returns to, not an initial value.\n\n**minor** (`.changeset/filter-menu-alert-stack.md`).\n\n## 224. `FilterMenu` — `searchable`, a field over a long list · **DRAFT**\n\n`src/components/FilterMenu/FilterMenuOptions.tsx`, `filter-options.ts`\n\n```ts\nsearchable?: boolean        // default false\nsearchPlaceholder?: string  // default 'Search…'\n```\n\nA filter can hold more choices than a menu shows at once: Insightis's Category filter on the\nmetrics Library holds every category a workspace has. `searchable` puts `SearchInput` `sm` at the\ntop of the menu, with the caret in it when the menu opens.\n\n- Typing narrows the options by label, case-insensitive. A group stays while it or one of its\n  children matches — whole when the group matches, with only the matching children otherwise.\n- The \"no filter\" option (`defaultValue`, else the first) stays whatever is typed. When nothing else\n  matches, a quiet `No matches` line says so.\n- ↓ / ↑ from the field step into the list; ↑ on the first row goes back to the field. A character\n  typed while a row has the focus goes on into the field, because a hover moves the focus onto the\n  rows. Escape closes the menu.\n- What is typed lives inside the menu's content, so it goes when the menu closes — after its exit\n  animation, not during it.\n- The field sticks at the top while the list scrolls under it. It sits 8px from the menu's inner\n  edges, over a 1px `stroke-border` rule that spans the menu; the first row starts 4px below the\n  rule (measured in Storybook, light and dark). A flat\n  searchable menu is 256px wide, a hierarchy keeps its 288px.\n\nWithout `searchable` the menu renders as before. The component moved from `index.tsx` into\n`FilterMenu.tsx` + `FilterMenuOptions.tsx`, with `index.tsx` re-exporting; the public names are\nthe same.\n\n**From** Insightis (metrics Library, Category filter, designer 2026-12-09). **Used in**\n(2026-12-09) — not yet: Insightis bridges it in its own kit until its bundle is rebuilt.\n\n**minor** (`.changeset/filter-menu-searchable.md`).\n\n## 225. `FilterMenu` — `multiple`, several choices at once · **DRAFT**\n\n`src/components/FilterMenu/FilterMenu.tsx`, `FilterMenuOptions.tsx`, `selection.ts`\n\n```ts\nmultiple?: boolean                        // default false\nvalues?: string[]\nonValuesChange?: (values: string[]) => void\n```\n\nThe two modes are a union in `FilterMenuProps`: a single filter needs `value` and `onValueChange`,\na multiple one `values` and `onValuesChange` (`filter-menu-props.test.ts`). In multiple mode\n`value` and `onValueChange` are not read.\n\n- Each row is a `menuitemcheckbox` and leads with the checkbox `Checkbox` draws (18px, its own\n  checked fill), as a mark: the row is the control. The trailing check of single mode is not drawn.\n- Choosing a row toggles it, and the menu stays open.\n- The \"no filter\" option (`defaultValue`, else the first) is not listed: nothing chosen is all.\n  A checked \"All\" above unchecked choices said the opposite of what the rows said (designer\n  2026-12-09: «алл не може бути з усіма»).\n- Once something is chosen, a rule and a foot close the list: `N selected` on the left in\n  secondary ink (`role=\"status\"`), and a `Button` `primaryTertiary` `xs` with ✕ and `Clear` on the\n  right (designer 2026-12-09: «можна показувати скільки вибрано і кнопку клеар»). The foot is not\n  a menu row and has no hover; only the button acts («не мав бути весь футер клікабельним, тут\n  тільки clear – це кнопка»). It empties the set and the menu stays open. ↓ on the last row reaches\n  the button, ↑ goes back. With a search the foot sits below the rows and below `No matches`.\n- In a hierarchy a group toggles its own value, as in single mode; nothing cascades to its children.\n- The pill names the \"no filter\" option while nothing is chosen, the choice when there is one, and\n  the first choice and how many more otherwise: `Category: Finance +2`. ✕ clears the set.\n- With `searchable` a search hides rows, never what is chosen.\n\nWithout `multiple` nothing changes.\n\n**From** Insightis (metrics Library filters, designer 2026-12-09: «зроби мультиселектами фільтри»).\n**Used in** (2026-12-09) — not yet: Insightis bridges it in its own kit until its bundle is rebuilt.\n\n**minor** (`.changeset/filter-menu-multiple.md`, `.changeset/filter-menu-multiple-clear.md`).\n\n# `Autocomplete`\n\n## 235. `isMultipleSelect` — the row leads with a checkbox, not a trailing tick · **DRAFT**\n\n`src/components/Autocomplete/OptionItem.tsx`, `index.tsx`\n\nA multiple select drew its chosen rows the way a single one does: a ✓ at the\ntrailing edge. Several answers at once is a checkbox question, and the tick\nsays so in the wrong grammar — it reports a state at the far end of the row\ninstead of offering a control at its start, and nothing on the row looks\npressable. Found in LinkAI's Create internal user, where the roles are a\nmultiselect (owner, 2026-12-14: «в тих мультиселектах мали би бути чекбокси, а\nне галочки. Якщо це така сама фігня в дизайн-системі в нашій, то виправ це»).\n\n- With `isMultipleSelect`, every row LEADS with the box `Checkbox` draws —\n  `checkboxVariants()` with the glyph forced to 10px, its checked fill its own\n  — and the trailing `Check` is not drawn.\n- The box keeps its room whether or not the row is chosen, so nothing shifts\n  as rows are ticked.\n- It is `aria-hidden`: the row is already `aria-selected`, and a second\n  announcement of the same state is noise.\n- Without `isMultipleSelect` nothing changes.\n\nThis is §225's answer, written the same way and from the same parts, so the\ntwo menus of this library do not read differently: `FilterMenu multiple` made\neach row a `menuitemcheckbox` leading with the box and dropped single mode's\ntrailing check. One of them doing it and the other not is the drift this file\nexists to catch.\n\n**From** LinkAI (Create internal user / Create internal group, 2026-12-14).\n**Used in** — not yet: LinkAI waits for the rebuilt bundle; there is no bridge\nfor this one, because a CSS rule cannot put a control where there is none.\n\n**minor** (`.changeset/autocomplete-multiple-checkbox.md`).\n\n# `Tree`\n\n## 150. New — `Tree` · **DRAFT**\n\n`src/components/Tree/index.tsx`\n\nA hierarchy read row by row — a data source's catalogs, schemas, tables and columns. The AI\nconnectivity prototype drew the same row in six places (the Data model, the setup page and window,\nPermissions, Effective access) from code of its own; owner's call (2026-10-23): the tree belongs in\nthe library.\n\n- `Tree` — the container; `inset` is the edge of what holds it, at both ends of every row (24 in a\n  card under its title, 16 in a pane).\n- `TreeItem` — one row, 40px at every level, a rule under it, the last one ending on its holder's\n  border. The whole row opens; `actions` at the right edge never fold it.\n  - **The last rule is transparent, not removed** (`last:border-b-transparent`, `TreeLoadingRow`\n    too) — a row keeps its box wherever it stands. With `last:border-b-0` a branch that became the\n    last row on folding lost the rule's height and its toggle, icon and name dropped by half of it,\n    0.4px — a whole device pixel at 125% — and rose again on opening (2026-10-29).\n  - **Hover is a row's wash** — `tbl-row-hover` (`--tint-4`, §6a, as Table's rows), not the\n    control's `state-hover`: over the card that one is exactly `surface-card2` on dark, the head's\n    tone, and a hovered node ran into the head above it (2026-10-27). Card → hover → head:\n    `#FFFFFF` → `#F8FBFC` → `#F1F5F9` light, `#17171E` → `#1C1D24` → `#21212C` dark.\n  - **One step a level** — the toggle and its gap, 20 + 8 = 28px (`TREE_INDENT`): a level's\n    toggle starts under the icon above it. **Below `sm`, 12px** (the `--tree-indent` custom\n    property `treeVariants` sets on `Tree`; a row outside a `Tree` keeps 28). At 28 a table four\n    levels down started 140px into a 320px screen and its name had less than half the row\n    (DBM-25471, 2026-12-03). 12 is Fluent 2's small tree and Primer's touch step.\n  - **An icon on every level** (`icon`, 14px, secondary ink), and **every row keeps the toggle's\n    slot** — empty on a row that cannot open — so each level's icon stands one full step in from its\n    parent's. A column without the slot put its icon under its table's and read as a sibling.\n  - The toggle is `IconButton` `3xs` `secondary` (§101), +/−, named \"Expand / Collapse {name}\",\n    `aria-expanded` — a disclosure. The +/− says the state, as a tree's caret does: **an open branch\n    is not a pressed button** (§155). **The same at every width**: a borderless chevron below `sm`\n    was drawn (Primer and Fluent 2 draw one) and taken back (owner's call, 2026-12-07) — the\n    product keeps the control it already has rather than a second glyph for one width.\n  - **A long name** (`treeItemNameVariants`) — truncated on one line on the desktop. **Below `sm` it\n    wraps, whole**: a touch screen has no hover for a tooltip, so a cut name could not be read\n    there at all. `text-wrap: pretty` keeps a short tail (\"01\") off a line of its own;\n    `HighlightText breakAfterSeparators` breaks an identifier after `_` and `.` before\n    `overflow-wrap: anywhere` breaks it inside a word. The row stands on its first line\n    (`max-sm:items-start`, 10px above and 8 below the 20px line, plus the rule, the toggle, the icon and `actions` in a 20px box): a\n    one-line row is still 40px, and the controls sit beside the first line of a wrapped name, not\n    in the middle of the block. Middle truncation was tried and dropped: four levels down it left\n    \"c…chive_2023\".\n  - `label` — the kind before the name in secondary ink (`Catalog · sakila`).\n  - `query` — what a search matched, marked (`HighlightText`, §109).\n  - `struck` — gone from the source: the name struck through (§113), secondary ink.\n  - `loading` — the name under a `Skeleton` of its own size, so nothing on the row moves.\n  - `after` — right after the name (a warning mark); `variant=\"head\"` — a branch head the caller\n    groups by (a connection over its catalogs): `surface-card2`, no hover, `title14`. Not the\n    page's grey: on dark the page is darker than the card, and the head read as a hole in it;\n    card2 is a step lighter than the card on dark and a tinted band on light (2026-10-27).\n- `TreeLoadingRow` — what an opened branch shows while its children are read: the spinner in the\n  coming rows' icon slot, the words where their names start.\n\nThe tree holds no data: which rows exist, which are open, what loads and what a search keeps is the\ncaller's.\n\n**minor** (`.changeset/tree.md`).\n\n---\n\n# `IconButton`, `Button`, `Switch` tooltip\n\n# `IconHint`\n## 152. New — `IconHint` · **DRAFT**\n\n`src/components/IconHint/index.tsx`\n\nA glyph beside a name that says one thing on hover: a note (ⓘ — a\ndescription, what a field is for) or a state.\n\n- `variant` — `neutral` (ⓘ, the icon ink, a step up on hover and focus — no\n  fill) · `info` · `warning` (the triangle) · `error` (the cross in a circle) ·\n  `success` (the tick). The tones are `Alert`'s glyph tones, so a state reads\n  the same in a banner and beside a name.\n- `size` — `sm` 14px beside a 14px name, `md` 16px beside a 16px title.\n- `tooltip` + `label` — **both required** (2026-11-19). The glyph with nothing\n  to explain is `StatusMark` (§188).\n- **It is a glyph, not a control** (2026-11-19). On a desktop pressing it does\n  nothing, so it is not marked or painted as one — no `button`, no pointer\n  cursor. Touch is not its business either: the long press belongs to\n  `Tooltip` (§189), so this component holds no rule of its own about the\n  pointer.\n\nReplaces the prototype's `InfoHint` (the description ⓘ) and `ProblemMark` (the\nwarning beside a tree row or a member) — two hand-built spans with a tooltip.\nMerging them into one component is what put two jobs behind one prop; §188\nseparates them again.\n\n**minor** (`.changeset/hint-and-clamp.md`) — one entry for the component, the\nsplit into `StatusMark` and `IconHint` included: nothing released has ever carried\nthe old `IconHint`, so there is nothing to break.\n\nThe error to avoid here is taking half of each: a control that is clickable on\na desktop where hover has already shown the words gives the pointer cursor a\npromise nothing keeps.\n\n---\n\n# `ClampedText`\n\n## 153. New — `ClampedText` · **DRAFT**\n\n`src/components/ClampedText/index.tsx`\n\nA text cut to a number of lines, with See more when there is more — and only\nthen.\n\n- `lines` 1–6 (default 3).\n- **Measured, not guessed** — whether the text is cut is read off its box on\n  every resize: in a popover the first layout happens before the panel has its\n  width, and one measurement there found nothing cut.\n- In place, See more opens the text and See less folds it. With `onMore` it\n  hands the whole text to the caller instead — a dialog from a hover panel,\n  which must stay a glance.\n- A press on See more stops there: it sits in rows and panels whose own press\n  opens something else.\n- **A word longer than the line breaks** — `overflow-wrap: anywhere` on the\n  text (2026-11-17, DBM-25468). Unbroken, a URL or an id typed without spaces\n  was one line to the clamp: See more never appeared and the text ran out of\n  its box sideways (575px in a 343px card, LinkAI's Add workspaces at 375).\n  `break-words` does not fix it — the text sits at `items-start`, its own\n  width, and `break-word` keeps a long word's minimum width; `anywhere` lets\n  the box shrink to the line. Story `LongWord`; test\n  `__tests__/clamped-text.test.tsx`. **patch**,\n  in the component's own entry (`.changeset/hint-and-clamp.md`).\n  - **From** — LinkAI, a workspace's description in Add workspaces (DBM-25468).\n  - **Used in** (2026-11-17) — LinkAI: `ChoiceCard` descriptions in Add\n    workspaces and the connection form's workspace step (`_shared/form.jsx`),\n    Add connections and Add to Permissions (`_shared/workspaces.jsx`), the\n    row hint's description (`RowMark`). Measured at 375 before and after:\n    ordinary descriptions keep their width and height, only the unbroken one\n    changes (575px → the card's 263px). Insightis: not checked — no clone on\n    this machine.\n\nWas the prototype's `DescriptionClamp` (a row's description in its hint panel\nand in the pickers).\n\n**minor** (`.changeset/hint-and-clamp.md`).\n\n---\n\n# Promoted from the LinkAI kit (2026-12-06)\n\nFour parts LinkAI had built for itself and marked `ds-candidate`, moved up because Insightis\nneeds them too — the Data Sources and datasets redesign (owner's list, 2026-12-06: \"у DevartUI —\nлише те, що є в LinkAI і потрібне Insightis\"). Each is LinkAI's part with the product taken out\nof its API; LinkAI's kit keeps only what was LinkAI's own, as a thin composition over it.\nLinkAI's `LastCheck` / `CheckResultPill` was on the list and came off it (owner, 2026-12-06: \"ласт чек не\nвиглядає як компонент який мав бути прям унфікованим — лиши кожному свій\"): each kit keeps its own.\n\n## 209. New — `StatusLine` · **DRAFT**\n\n`src/components/StatusLine/index.tsx`\n\nA state said as a sentence: `StatusMark` and the words at body size, in a row of their own — an\n`Alert` without its box, for where a box would be one frame too many.\n\n- `variant` — `StatusMark`'s three tones, `neutral` · `warning` · `error`. **A name outside\n  them falls back to the note**: a guessed `info` made `StatusMark`'s glyph lookup return\n  `undefined` and blanked a whole LinkAI page (2026-11-20).\n- The words stay `body14` in the primary ink whatever the tone — the glyph carries the colour.\n- The glyph's slot is one line tall (`h-5`) and the row aligns to the start, so the glyph stays\n  on the first line however far the sentence wraps.\n\n**From** LinkAI (its kit, marked `ds-candidate`). **Used in** — LinkAI: the kit's copy is replaced by this one; Insightis: datasets' status notes (concept).\n\n- **`ruled`** (default `true`) — the rule on top, under a card's head; `false` where the pane is the first thing in its card, whose own edge is the line (a second one doubled it — Insightis, 2026-12-08).\n\n## 210. New — `CountDisclosure` · **DRAFT**\n\n`src/components/CountDisclosure/index.tsx`\n\nA count that opens what it counts — \"2 workspaces ⌄\", \"3 metrics ⌄\"; the trigger of the menu that\nlists them.\n\n- `Button` `tertiary` `xs`, `align=\"left\"`, a 14px chevron after the label — text on the\n  cell's baseline, not a pill.\n- **`-ms-2`** — the start pulled back by the button's padding, so the label stands on the column\n  header's text edge. The start only: a trailing pull too made the box 16px narrower than the\n  button, and in a card row the next reading began under it (2026-11-19).\n- **Left-aligned** — centred, a count wider than its column slid out of its padding and every row\n  started somewhere else (measured 610.1 / 602.9 against 610.9, 2026-11-25).\n- **Truncates only inside a table cell** (`[td_&]:max-w-[calc(100%+0.5rem)]`): in a row sized by\n  its own content a percentage collapsed counts that had room (\"1 worksp…\").\n- `spoken` — the accessible name; the click does not reach the row.\n\n**From** LinkAI (its kit, marked `ds-candidate`). **Used in** — LinkAI: the kit's copy is replaced by this one; Insightis: the count of metrics on a dataset's row (concept).\n\n## 211. New — `SplitPane` · **DRAFT**\n\n`src/components/SplitPane/index.tsx`\n\nA list beside what is picked in it. Not `ResizableMainSideLayout` — that is a main pane whose\nside panel collapses on demand; here both panes are always there and the list is the primary one.\n\n- `list` at `listWidth` (default 20rem — at 16 a name, its chip and a remove left the name a\n  third of the row) · `children`, the content, takes the rest.\n- **The list scrolls on its own, pinned**: `stickyTop` / `stickyBottom` / `viewHeight` are CSS\n  lengths the caller knows (its sticky header, its save band); only the rows scroll, in\n  `ScrollShadow`. `head` and `foot` stay put.\n- `pin` (`'list'` default · `'content'`) — which pane pins and scrolls on its own. `'content'` is for a\n  list that is a form beside a preview: the form scrolls with the page (one scroll for the screen),\n  the content pins between the same offsets (Insightis, the dataset form in a page, 2026-12-08:\n  two scrollbars side by side for one task).\n- Below `stackBelow` (default `BREAKPOINTS.md`) the list stacks over the content.\n- Recipes `splitPaneVariants`, `splitPaneListVariants` (`stacked`).\n\n**From** LinkAI (its kit, marked `ds-candidate`). **Used in** — LinkAI: the kit's copy is replaced by this one; Insightis: the Tree variant of the dataset builder (concept).\n\n## 212. `Tree` — `pruneTree`, `filterTree`, `useTreeState` · **DRAFT**\n\n`src/components/Tree/tree-data.ts`\n\nThe caller's half of a tree (§150: \"the tree holds no data\"), the same in every tree with a search,\na filter or branches read on demand. Nodes are `{ key, name, children }` (`TreeNode`); kept nodes\nare copies.\n\n- `pruneTree(node, query)` — a branch stays when it matches or holds a match; a match keeps its\n  subtree whole and still opens for a match inside it (\"invo\": the table `invoices` and its column\n  `invoice_id`). Case-insensitive; an empty query returns the node.\n- `filterTree(node, keep)` — keeps what `keep` says and what holds it, only what is kept under\n  it. A level never tested itself returns `false`.\n- Both mark a branch kept for what is inside it `forced` — opened by the search, not by hand.\n- `useTreeState(initialOpen, { load, needsLoad, loaded })` → `open`, `closed`, `loading`,\n  `isOpen(node)`, `toggle(node)`, `refresh(node)`, `reopen()`. A `forced` branch is open until\n  folded by hand (`closed`), and a new search opens it again (`reopen`); any other branch is read\n  by `load` the first time it opens. `loaded` shares what was read between trees of one source.\n  LinkAI's own timer-driven \"loading\" stays in its kit, as the `load` it passes.\n\n**From** LinkAI (its kit, marked `ds-candidate`). **Used in** — LinkAI: the kit's copy is replaced by this one; Insightis: the Tree variant of the dataset builder (concept).\n\n**minor** (`.changeset/linkai-promote.md`).\n\n---\n\n## 242. `SortableList`, `SortHandle`, `useSortable`, `TableSortCell` — rows reordered by hand · draft\n\n`src/components/SortableList/` · `src/components/Table/TableSortCell.tsx` · `src/components/Table/TableRow.tsx`\n\n- `useSortable({ onReorder, canMove })` → `containerRef`, `getRowProps(index, key)`, `getHandleProps(index)`, `drag`. The one core under the list and the table.\n  - **Pointer** — press the handle and drag; mouse, pen and touch in one path. The landing place moves on a neighbour's MIDLINE, so it does not flicker on a boundary. `Esc` and a cancelled pointer report nothing.\n  - **Keyboard** — `Alt+↑` / `Alt+↓` on the focused row, one place at a time; the focus follows the row. Alt, because plain arrows walk rows in a product's own list and in NVDA and JAWS. W3C APG's rearrangeable listbox and an editor's Move Line use the same pair.\n  - **`canMove(index)`** — a frozen row is not dragged and nothing is dropped across it. The movable rows are one contiguous run.\n  - It reports ONE move, `onReorder(from, to)`, and reorders nothing itself.\n  - It writes `data-dragging` on the row picked up and `data-drop` (`before` · `after`) on the row it would land beside; the look is the consumer's.\n  - It does not announce: what a move means is the product's sentence.\n- `SortHandle` — the six-dot grip, a `tertiary` IconButton at `2xs`. Not a Tab stop (`tabIndex={-1}` from `getHandleProps`): the row is, and a second stop that does nothing on Enter would be a stop that lies. `touch-none`, so a finger drags the row and does not scroll the page.\n- `SortableList` — `items`, `getKey`, `renderItem(item, index, handle)`, `onReorder`, `canMove`, `as`. The row picked up is LIFTED (card surface, `shadow-lift-hover`) and leaves a dashed, brand-tinted gap. A frozen row is handed `null` for a handle.\n- `TableSortCell` — the leading cell that holds the handle: 40px, the cell's 16 of leading padding and the 24px button, nothing after it. A press in it never opens a clickable row.\n- `TableRow` — reads the two attributes: the row being dragged stays where it is at 50%, and a 2px brand line (an inset shadow on the cells, so nothing moves) marks the edge it lands on. A table row cannot leave the table's layout, so it is not lifted — React Aria and Atlassian's Pragmatic both dim the original.\n- **Always offer the move as a named action too** — a menu item, a pair of buttons. A screen reader in browse mode keeps Alt+arrows, and Atlassian, Primer and Cloudscape all ask for a way to reorder without dragging. That part is the product's.\n\n**From** the Insightis kit (`insightis-kit/SortableList`: the handle, the lift and the gap, Alt+arrows, `onReorder(from, to)`). New here: `canMove`, `Esc`, the table form. **Used in** — Insightis: the message queue, still on the kit's copy; LinkAI: the Authentication list's sign-in priority, on a bridge (`gone-when: table-sort-cell`) until a bundle carries this.\n\n**minor** (`.changeset/sortable-rows.md`).\n\n---\n\n## 251. New — `TableRowName` · **DRAFT**\n\n`src/components/TableRowName/index.tsx`\n\nThe name cell of a list row — one shape everywhere a table names the thing its row is about.\n\n- `name` — `label14` in the primary ink, truncated in its column, the whole of it on hover\n  (`TruncatedTitleTooltip`). Never bold, never the body ink: products drew it three ways.\n- `href` — a real anchor stretched over the cell (`after:absolute after:inset-0`): Tab reaches\n  it, ⌘-click opens a tab. The row must be `relative`.\n- `second` — the line under the name that tells two rows with one name apart; `body12`\n  secondary, truncated the same way.\n- `children` — what stands beside the name (a mark, a tag): `shrink-0`, above the stretched\n  anchor (`relative z-10`) so its tooltip can open.\n\n**From** LinkAI (its kit `RowName`, marked `ds-candidate`). **Used in** — LinkAI: every list's\nfirst column (kit copy to switch); Insightis: connections, datasets, metrics (concept, via ds-bridge).\n\n## 252. `Button` — `flush` · **DRAFT**\n\n`src/components/Button/index.tsx`\n\nA borderless button in a column of words (\"+ Add Metric\" over \"12 metrics\") stood a padding to the\nright of them: its box lined up, its ink did not.\n\n- `flush` pulls the start padding back (`-ms-*` = the size's `px-*`: xs 2, sm/md 3, lg 4, xl 5).\n- With a leading glyph, 3px more: a 14–16px lucide glyph has its ink ~2–3px inside its box (Plus 2.9,\n  Settings 1.8), so the MARK lands on the edge.\n- Left-aligned (`align` left), so a label that outgrows the cell does not re-centre and spend the pull.\n- Borderless variants only (tertiary, primaryTertiary, destructiveTertiary): a bordered button's box is\n  what lines up.\n\n**From** LinkAI (`CellAction` and `.lk-cell-action`, 2026-11-25). **Used in** — Insightis: Add Metric in the\nConnections and Datasets tables (via the ds-bridge until the bundle ships it); LinkAI: CellAction can\ndrop its own pull.\n\n---\n\n# Promoted from the Insightis kit (2026-12-08)\n\nWhat the Metrics and Datasets redesign had to build by hand because the library could not draw it —\nthree new parts with the product taken out of their API, and four capabilities of existing parts\nthat the kit was faking around. The kit's copies become same-API shims until the bundle ships.\n\n## 253. New — `Sparkline` · **DRAFT**\n\n`src/components/Sparkline/Sparkline.tsx` · `sparkline-path.ts`\n\nA value's recent points as a line beside the number it qualifies — a list row, a tile. No axes, no\ntooltip: decoration (`aria-hidden`) unless given a `label`.\n\n- `points` (oldest first; fewer than two draw nothing) · `width` 84 · `height` 26 — the size it was\n  drawn at beside a 14px value; twelve points at that width are 7px apart.\n- `variant` — `brand` (the line in the brand ink) · `current` (the line in the inactive ink, the\n  latest point a brand dot: \"now, against the history\") · `muted` (a value that is not current: no\n  accent and no dot). The kit's `tone` + `current` flags were one axis in two props.\n- `area` — the space under the line at 10% of its ink.\n- 2px line, round joins; the dot r 3 with a 2px ring of the card. Padding 5 above, 3 below, 2 at the\n  sides — 5 when the dot is drawn, so the box does not cut it.\n- `sparklinePath(points, width, height, padding)` → `{ line, area, xy }` — the geometry alone: a\n  cardinal spline (tension ½) whose control points are clamped to the two values they join, so the\n  curve never bulges past a value the data does not have. `LineChart` draws with it.\n- Recipes `sparklineVariants`, `sparklineAreaVariants`, `sparklineLineVariants`,\n  `sparklineDotVariants`.\n\n**From** Insightis (its kit `Sparkline`, `IK.sparkPath`). **Used in** (2026-12-08) — Insightis: the\nmetrics list rows and the metric tiles (concept, via shim); LinkAI: none.\n\n## 254. New — `DeltaBadge` · **DRAFT**\n\n`src/components/DeltaBadge/DeltaBadge.tsx` · `delta.ts`\n\nHow much a value moved since the period before — \"+4.2% vs Nov\". A `Badge` with an arrow, coloured by\nwhether the move is GOOD for this value, not by its direction: drawn by hand, a rising refund rate\ncame out green.\n\n- `value` — the signed change. `goodWhen` — `up` (default) or `down`: the verdict. Good →\n  `success`, bad → `error`, zero → `secondary` with a dash.\n- **Never colour alone**: the arrow (lucide `ArrowUp` / `ArrowDown` / `Minus`) and the sign say the\n  direction; the colour only says the verdict. The minus is U+2212, as wide as the plus.\n- `format` formats the MAGNITUDE (default one decimal and `%`); the sign is the badge's.\n- `muted` — a value that is not current: `secondary` whatever the direction; the arrow stays.\n- `children` follow the number in the same label (\"vs Nov\"). Badge `sm` / `full` by default; every\n  other Badge prop passes through (`size`, `rounded`, `tooltip`, `flat`).\n- `deltaDirection(value)` → `up` | `down` | `flat`; `percentChange(previous, current)` → the change\n  in percent, `null` without a base.\n- `data-direction` and `data-verdict` on the root, for a test or a selector.\n\n**From** Insightis (its kit `MxDeltaBadge` + `mxrDelta`; the metric ids that are \"better down\" stay\nin the product). **Used in** (2026-12-08) — Insightis: the value headline of Metric details\n(concept, via shim); LinkAI: none.\n\n## 255. New — `LineChart` · **DRAFT**\n\n`src/components/LineChart/LineChart.tsx` · `default-ticks.ts`\n\nOne value over time, read point by point: a 2px line on a 10% wash, one hairline baseline, a few\nlabels under it, the latest point marked. One series only — two need a legend and a comparing\ntooltip, which is another part.\n\n- `data` — `{ label, value, tick? }[]`, oldest first (`label` \"Mar 2026\" in the tooltip, `tick`\n  \"Mar\" on the axis). `label` — what the line is; it starts the plot's accessible name, which reads\n  the range (\"Revenue, Jan 2026 to Dec 2026: from $0.92M to $1.24M…\"). `format` — a value for\n  display. `ticks` — the indices to label (default: the ends and up to three between — five fit\n  under 280px). `variant` `brand` | `muted`. `height` 132.\n- **Pointer**: a crosshair snaps to the nearest point, the tooltip says its label and value, and\n  turns to the left past 60% of the width. **Keyboard**: one Tab stop; ← → one point, Home / End\n  the ends, Esc lets go; the reading goes to a polite live region beside the plot (the plot is\n  `role=\"img\"`, whose inside is never read). Pointer moves are not announced.\n- The drawing is 480 units stretched to the box (`preserveAspectRatio=\"none\"`), the strokes\n  `non-scaling-stroke`; the dot is a span over it, since a circle in a stretched drawing is an\n  ellipse.\n- **The tooltip is not `Tooltip` / `Popover`.** Both are Radix parts anchored to an element and\n  portalled out; this one follows a point that moves with every pixel and every arrow key inside one\n  focusable plot, with no element per point to anchor to. It is a box in the chart's coordinates on\n  the floating-surface tokens (`bg-surface-card`, `border-stroke`, `shadow-overlay-soft`,\n  `rounded-md`), never interactive.\n- Recipes `lineChartVariants`, `lineChartPlotVariants`, `lineChartSvgVariants`,\n  `lineChartMarkVariants` (`part`: baseline · area · line · crosshair · dot),\n  `lineChartTooltipVariants` (`side`), `lineChartAxisVariants`, `lineChartTickVariants` (`edge`).\n\n**From** Insightis (its kit `MxValueChart`; the month names and the value scaling stay in the\nproduct, which passes them as `data` and `format`). **Used in** (2026-12-08) — Insightis: Metric\ndetails and the metric editor's preview (concept, via shim); LinkAI: none.\n\n## 256. `Table` — a group head row, and a column that folds away on a phone\n\n`src/components/Table/TableRow.tsx` · `hide-below.ts`\n\nTwo things Insightis's datasets table painted in its own CSS: `tr.ik-dsd-group > td { background }`\nand `nth-child` rules with `visibility: collapse` under 640px.\n\n- **`TableRow variant=\"group\"`** — the head of a group of rows (a connection over its datasets) on\n  `bg-surface-card2`, as `Tree`'s group heads. **On the row, not the cells**: the cells' hover,\n  pressed and selected fills are translucent washes, so over the row's surface they composite and a\n  hovered head reads a step deeper. Painted on the cells, as the kit did, the hover replaced the\n  surface with a wash over the white card — lighter under the pointer than at rest. Stamps\n  `data-variant=\"group\"`. Recipe `tableRowVariants`.\n- **`hideBelow`** — `sm` | `md` | `lg` | `xl` on `TableHead` and on each `TableCell` of the column:\n  `max-<bp>:hidden`, so below that breakpoint the column is gone and the others share its width.\n  On the cells rather than a `<col>`: a `<col>` can only take `visibility: collapse`, which engines\n  still disagree on, and the `nth-child` rules it drove pick a column by position — they hide the\n  wrong one the day a column is added before it. Recipe `tableHideBelowVariants`, type\n  `TableHideBelow`.\n\nTests (`table-row.test.tsx`): the group surface is on the row and not on the cell; the head and the\ncell carry the same `max-md:hidden`.\n\n**From** Insightis (`DsDatasets`, the Metrics source rows). **Used in** (2026-12-08) — Insightis:\ndatasets and metrics group rows (concept, via shim); LinkAI: none yet.\n\n**minor** (`.changeset/table-group-row-hide-below.md`).\n\n## 257. `Table` — `TableGroupTitle`, the head of a group of rows\n\nBoth products drew a group head by hand, cell by cell — a bold span or a link, a count as a Badge in one place and a Counter in another, the actions pushed right by a spacer — and one screen came to carry two kinds of count (Insightis, 2026-12-08).\n\n- **`TableGroupTitle`** — goes in the one cell of a `TableRow variant=\"group\"` (§256). Nothing in it is new: the slots are `TreeItem`'s.\n  - `toggle`, `icon`, then `name` in `title14`, primary ink — `TreeItem variant=\"head\"`.\n  - `href` / `onNameClick` — the name is the entity link, `LinkButton variant=\"inherit\"`; its click stops at the link, so a head that folds on click does not fold when its name is followed.\n  - `count` / `countLabel` — `TabsTrigger`'s two props: the same `Counter`, the digit `aria-hidden` when the label says it in words. `md` beside 14px row text, as Counter's size rule says (`sm` is the tab's).\n  - `actions` — at the end of the line; on a narrow card they wrap under the name instead of pushing past the frame.\n- Story: `Table › GroupRows`. Test: `table-group-title.test.tsx`.\n\n## 258. `PageHeader` — `titleBadge`, the title's chip at one size\n\nEach product drew the chip beside a page title by hand: LinkAI a secondary `lg` pill (`InactiveTag size=\"lg\"`, `SourceBadge`), Insightis a `sm` square-cornered badge on one page and an `lg` pill on the next (2026-12-08: «звірся з лінк аі і винеси на рівень деварт юа»).\n\n- **`titleBadge`** — the chip's content; the header draws it as `Badge variant=\"secondary\" size=\"lg\" rounded=\"full\"` — LinkAI's size, the height of the condensed title's line. Where `titleRight` stands (12px after the title), after it when both are given, 8px apart.\n- **`titleBadgeIcon`** — a mark at its start (the source's logo), the Badge's `leftSlot`.\n- **A long name ellipsizes** — the chip stops at 16rem (`max-w-64`), its text truncating, the whole of a string in its `title` tooltip: a connection the person named can run long (Insightis, 2026-12-08: «connection може мати довгу назву, і що він буде в бейджі?»).\n- `titleRight` stays for anything that is not that chip (an info control, a mark).\n- Story: `PageHeader › WithTitleBadge`. Test: `page-header.test.tsx`.\n\n## 259. `Alert` — `bleed`, a strip edge to edge\n\nA notice about a whole surface sits across it, not as a box inside it: Insightis drew two such strips by hand (a file preview's \"Preview truncated\"), and the Datasets group card wanted a third (2026-12-08: «чому не зробити так, як на сторінці прев'ю документа, коли впритик від краю до краю»).\n\n- **`bleed`** — no radius, no border of its own — the surface's dividers above and below are its lines (its own doubled them, 2026-12-08) — and one centre line for the glyph, the copy and the actions (`rounded-none border-0 items-center`). Place it where the surface has no inset of its own (a table cell without padding, a card's band).\n- Without a `title` the description reads as the message, on one line with the actions at its end.\n\n**minor** (`.changeset/alert-bleed.md`).\n\n## 260. `ListPageLayout` — `pinnedHeader`, a header that stays at every width\n\nA form page (Insightis \"New dataset\") keeps its title, Back and the item's context in view while the form scrolls. The header was sticky only below `lg` (`lg:static`), so the product pinned it with a class of its own — and it never condensed there, the full `heading30` title riding over the form (Insightis, 2026-12-08: «заголовка взагалі то є колапснутий стан … винести на рівень DevartUI»).\n\n- **`pinnedHeader`** — the header stays sticky at every width (no `lg:static`); `useListHeaderHeight` publishes its height and reports it sticky there too, so `condenseAfter` condenses it on desktop as below `lg` (`PageHeader condensed`, the 6px inset).\n- Off by default: list pages let the header scroll away from `lg`.\n\n**minor** (`.changeset/list-page-pinned-header.md`).\n\n## 261. `Typography` — the strike was as long as the box, not as long as the text\n\n`src/components/Typography/index.tsx`\n\n§113 moved `lineThrough` off `text-decoration` and onto a background band,\nbecause DM Sans puts its strikeout at the top of the x-height. A background\ncovers the element's BOX, and that is the text only while the element\nshrink-wraps. Stretch the element and the band stretches with it.\n\nWhich is what a tree row does below `sm`: the name is a flex item that grows\n(`max-sm:flex-1`, §150), so a long name can wrap while the row's controls stay\non the first line. Measured in LinkAI on a workspace's Data model, three items\nmissing from the source, 2026-12-18:\n\n| window | `rating_old` | `legacy_payments` | `reports` |\n|---|---|---|---|\n| 639 | +319.6px | +282.0px | +362.8px |\n| 360 | +40.5px | +2.8px | +83.6px |\n| 640 and up | 0 | 0 | 0 |\n\npast the last letter — a rule running from the name to the row's warning and\nits bin, which read as a line pushing them aside. Nothing showed on the\ndesktop, where the name hugs its text.\n\n```diff\n- <Component className={cn(typographyVariants({ …, lineThrough, … }))} {...props} />\n+ <Component className={cn(typographyVariants({ …, … }))} {...rest}>\n+   {lineThrough ? (\n+     <span data-slot=\"line-through\" className={lineThroughBand}>{children}</span>\n+   ) : children}\n+ </Component>\n```\n\nThe band is drawn on an inline wrapper around the text, never on the element\nthat carries the layout, so it hugs the text at any width and a run that wraps\nis struck line by line — each band as long as that line's own text, which is\nwhat `box-decoration-break: slice` gives an inline box. The recipe keeps its\n`lineThrough` variant, now pointing at the same constant, so a consumer of\n`typographyVariants` is unaffected.\n\nThe wrapper carries `data-slot=\"line-through\"`, which is how a product can see\nwhether the bundle it holds has this fix.\n\n**patch.**\n\n# Build and tooling\n\n## 19. A variant that is not enumerated is never compiled\n\n`.design-sync/gen-classlist.mjs`\n\n`ds-bundle` — the CSS the products load — is compiled from an enumerated list\nof classes, not scraped from the components. A variant missing from that list\nproduces no rule and no error.\n\n`empty:` was missing, so `empty:pb-0` (§11) worked in Storybook and did nothing\nin the products. `empty:pb-0`, `empty:pt-0` and `empty:hidden` are now\nenumerated.\n\n## 20. `pnpm bundle` and `pnpm check-bundle-css`\n\n**`pnpm bundle`** runs the six-command chain that used to be typed by hand. The\norder is load-bearing — `package-build` reads `dist`, so an edit made after\n`pnpm build` never reached the bundle — and a skipped step does not fail:\nskipping the Storybook build once dropped `FilterChips` from a bundle that\nreported no diagnostics, because the roster comes from the Storybook index.\n\nIt decides the Storybook step itself, by diffing the component directories\nagainst what the last bundle holds. `--storybook` / `--no-storybook` override\nit; skipping warns if the roster did change.\n\n**`pnpm check-bundle-css`** catches the two ways a component looks right in\nStorybook and wrong on a page:\n\n1. Storybook compiles Tailwind from the sources; the bundle compiles from an\n   enumerated class list, so a missing class produces no CSS and no error (§19).\n2. `tailwind-export.css` overrides preflight with `svg { display: inline-block }`,\n   which Storybook does not have. That is what made a tooltip trigger 20px in a\n   bundle and 14px under preflight (§13).\n\nIt compiles a second stylesheet with the built components as Tailwind's content\nand diffs the class selectors, letting Tailwind's own extractor decide what is a\nclass — a regex first attempt produced 163 false positives from import\nspecifiers and `data-slot` values. One-directional: the vocabulary is\ndeliberately wider than what components use.\n\nA class assembled at runtime from a variable is in no compiled text, so this\nnarrows the gap rather than closing it. The pixel comparison in\n`.ds-sync/storybook/compare.mjs` is what would close it.\n\n## 37. Build — `bg-surface-card/85` is a class that compiles to nothing\n\n`.design-sync/gen-classlist.mjs`\n\n`--surface-card` is an HSL triplet exposed with `<alpha-value>`, so\n`bg-surface-card/85` is valid Tailwind. The enumerated class list does not carry\nit, the bundle therefore has no rule for it, and the element renders with **no\nbackground at all** — no error, no warning, nothing in `check-bundle-css`,\nbecause the class was never asked for.\n\nThis is the §19 failure mode on a different axis: §19 was a *variant* that was\nnot enumerated, this is a *modifier*. `_shared/card-scrim` writes the mix by\nhand for that reason.\n\nNot fixed here, because enumerating an opacity ladder for every colour is a\ndecision about bundle size rather than a defect: the useful shape is probably a\nshort list of steps the system actually uses. Recorded so the next person who\nfinds a silently unpainted element has somewhere to look.\n\n## 84. The class list — a list with markers, and the last band of a stack\n\n`.design-sync/gen-classlist.mjs`\n\nSix utilities added, because a consumer had no way to write two ordinary things\nand the compiled sheet turned both into silent no-ops:\n\n```\nlist-disc  list-decimal  list-none\nlast:border-b-0  last:border-0  first:border-t-0\n```\n\n**The list.** The preflight strips markers from every `ul`, which is right —\nnavigation and menus are lists too — but it leaves prose with no way back. The\ncase that raised it is a troubleshooting panel whose *Potential causes* and\n*Suggested actions* are bulleted lists; they were written as `list-disc` and\nhave been rendering without markers since, because the class was never\nenumerated.\n\n**The stack.** `border-b` on every band and `last:border-b-0` on the stack is\nthe standard way to rule between bands without a trailing rule against the\ncontainer's own edge. Without the `last:` half a consumer either builds the\ndivider out of a separate element, or reaches for `not-last:` — a Tailwind v4\nvariant this v3 bundle compiles to nothing. The settings panel in the\nconnections prototype has been missing its dividers for exactly that reason.\n\n**Why enumeration and not a safelist**: the file's own note at the top. A class\nthat is not in the list does not exist in the sheet, and nothing warns — which\nis what both of these were.\n\n---\n\n# Synced from upstream\n\n## 97. The developers' 1.1.0 parts — what stays different\n\n`upstream` 1.1.0 (81596ad) and their AIINS-1948 `ActivityTray`, ported by hand:\ntheir names, exports, props and variant keys. What differs on top:\n\n- **`./cn` helpers.** `upstream`'s `src/lib/utils.ts` exports only `cn`.\n  `focusRing`, `glyphStroke` (§92), `pageFloor` (§93) and `liftOnHover` (§59)\n  are this package's.\n- **The kit's values over theirs.** `FilterChips` — 6px between chips, 8px\n  inside one, the selected count at 70%, scrolling below `md` (`.chip-row`,\n  `.chip`, `.chip-n`). `Sidebar` — 120ms transitions where they have\n  `duration-100` (`.sbx-nav-item`, `.sbx-brand-id`), the external arrow at\n  14px, the burger glyph at 18px (`.cl-burger`). `ActivityTray` — §79.\n- **`IconCard`** — the kit's tile: `h-32`, `p-4`, a 400 caption, the 1px lift\n  (§59), the focus ring, `bg-ds-card-scrim`. Its floor is on the grid, where\n  the kit puts it — `repeat(auto-fill, minmax(max(7rem, (100% - 7 * .75rem)/8), 1fr))`,\n  never under 7rem, at most 8 a row, where `upstream`'s story uses\n  `minmax(7.5rem, 1fr)`. A `min-w-fit` on the tile does not hold: `IconCard`\n  is `content-visibility: auto`, and a skipped tile keeps its remembered width.\n- **`File`** — the chip draws the ring through `:has()`, and takes the pressed\n  fill only when the content area is pressed, not when dismiss is.\n- **`scripts/lint-tokens.mjs`** — string literals read through the TypeScript\n  parser and hex-escaped commas decoded; `upstream`'s regexes read prose in\n  comments as classes.\n- **Not brought back:** `Button ghost`, `Badge xs` (§86), and the tokens\n  `--bg` (`surface-bg`), `--border-hover` (`stroke-border-hover`) and\n  `--tbl-row-selected-hover` (§6a). `upstream` still has all five; this package\n  removed them as duplicates, and that stands.\n\n---\n\n## 146. The developers' 1.2.0 parts — what stays different\n\n`upstream` 1.2.0 (8d69821), ported by hand on the rule the designer set:\n**their names and their base, this package's changes as extensions on top, and\nnothing this package removed comes back** (`Button ghost`, `Badge xs`,\n`--chat-*`, `--bg`, `--border-hover`, `--tbl-row-selected-hover` stay gone).\nThe extensions:\n\n- **`SearchInput`** — the results list and the pass-throughs (§145).\n- **`PageHeader`** — the back control, `condensed`, the truncating title, and\n  `titleLeft` at the start of the row (§15).\n- **`StepProgress`** — `size`, a state per bar (§117); the rest is theirs\n  since 1.3.0 (§154).\n- **`Alert`** — the message ink of a title-less Alert (§95), the\n  `illustration` slot, `glyphStroke` (§92).\n- **`TextArea`** — `hintText` (§41) and its type (§70); `required` — the asterisk\n  and a required field, as `InputGroup`'s (2026-11-10). `wrapperClassName` was\n  dropped on 2026-11-10: nothing used it.\n- **`IconCard`** — the kit's tile (§97).\n- **`InputGroupAction`** — the docked-icon inks (§45) and the `xs` box (§102).\n- **`Popover`** — `portalContainer`, the trigger's focus ring, the kit's\n  surface `bg-surface-card shadow-overlay-soft` where `upstream` has\n  `bg-surface-page shadow-md` (§88), `fill-mode-forwards` (§34).\n- **`PromoCard`** — the hover on the root (§116).\n- **`ConfirmationDialog`** — on this package's `Modal` (§71): `size=\"sm\"` is its\n  360px, and `ModalFooter`'s own divider replaces theirs.\n- **Storybook** — `Proposed changes` and `Foundations` are this package's\n  sections, above `upstream`'s `Components` and `Compositions`.\n\n## 154. The developers' 1.3.0 and 1.4.0 parts — what stays different\n\n`upstream` 1.4.0 (f69ebc9) and 1.3.0 (c456805), ported by hand on the same\nrule: their names and their base, this package's changes as extensions on top,\nnothing removed comes back.\n\n**Replaced by theirs.** `Coachmark` (§120) is their `GuideCard`; what it did\nthat a card does not — placement, the phone sheet, the dialog role, focus — is\nthe engine's and moved into `Tour` (§122). `StepProgress`'s `counter` is their\n`label`, and `fill` their `labelPosition=\"top\"`.\n\n| Was | Now |\n|---|---|\n| `Coachmark` | `GuideCard` — `nudge` → `nudgeCount`, `leaving` → `isLeaving`; `target`, `rect`, `bounds`, `boundary`, `onPlace`, `portalContainer`, the side list and the dialog role → `Tour` |\n| `coachmark*` data-slots, `coachmark*Variants`, `animate-coachmark-*` | `guide-card*`, `guideCard*Variants`, `animate-guide-card-*` |\n| `CoachmarkSide` · `CoachmarkPosition` · `CoachmarkPlacement` | `GuideCardSide` · `GuideCardPosition` · `TourCardPlacement` |\n| `StepProgress` `counter` (default \"Step N of M\") | `label` — passed by the caller; no `label`, no read-out |\n| `StepProgress` `fill` | `labelPosition=\"top\"` (root) · `stretched` (the parts) |\n| `step-progress-head` | `step-progress-header`, which now also wraps a label beside the bars |\n| `ChoiceGroup` `columns={2}` | `className=\"sm:grid-cols-2 sm:gap-3\"` — the same classes, the developers' layout |\n| Storybook `Compositions/ChoiceCard` | `Components/ChoiceCard` |\n\n**Extensions on their base:**\n\n- **`StepProgress`** — `size=\"sm\"`, a `data-state` per bar, no tooltip without a\n  title (§117).\n- **`StatusView`** — the illustration pack (§51, §107) and the kit's halo sizes,\n  spacing and type. Their `iconSize`, `titleSize`, `contentWidth` and the `base`\n  step are taken at their values; the 48ch cap (§104) holds inside the default\n  `md` block only.\n- **`ScrollShadow`** — their `focusable` (a Tab stop only while it overflows\n  with nothing focusable inside) with the system `focusRing` while it is one, and\n  its direct children watched for size, so a container already at its cap\n  notices content that grows without the child list changing.\n- **`Tour`** — the engine half of the card (§122).\n\n# Documentation that was missing or wrong\n\nThese are not code changes, and `upstream` ships no component docs, so every\n`.md` here is this package's. Each is a place where every page was inventing its\nown answer, which is how two products drift apart without either being \"wrong\".\n\n- **`Card.md` — `ghost`.** ~~Documented as a drop target.~~ **Withdrawn.** The\n  doc and the implementation did disagree, but the correction went the wrong\n  way: `ghost` is the dashed *\"browse more\" tile* — `Card.stories.tsx` has\n  always called it that, and `CardIcon variant=\"ghost\"` is its centred dashed\n  icon well, which is not the anatomy of a drop target. A dashed edge in this\n  system means *nothing here yet*; sometimes that empty thing accepts a drop and\n  sometimes you click it. `Card.md` now says so.\n- **`Table.md` — the empty state.** The doc asked for \"a single row with\n  `colSpan` and `h-24 text-center`\" and stopped, so every page improvised. Now\n  specified: `StatusView` with `surface=\"embedded\" tone=\"transparent\"` in that\n  row, `py-12` on the cell, and three things spelled out — the empty state lives\n  *inside* the table so the header and toolbar stay put; a first run and a\n  filtered miss are two different texts; both carry an action, because an empty\n  state is never a dead end.\n- **`Switch.md` — which size where.** Both sizes existed (`default` 36×20, `sm`\n  28×16); what was missing was the choice. In a table row the default toggle sits\n  a step louder than everything around it and pulls the eye off the name it\n  belongs to — you end up reading a column of switches instead of a list of\n  connections. **`sm` in a table or dense list row, `default` in forms and\n  settings.** The doc also covers when a toggle should confirm: only when\n  switching **off** has a consequence invisible from where the user stands, and\n  then in that direction only — switching back on is its own undo, and a dialog\n  in both directions teaches people to dismiss it.\n\n---\n\n# Open against the kit\n\n## Raised by the kit ↔ Storybook audit\n\nThree are contradictions **inside the kit**, and the package cannot implement\neither side until the design answers:\n\n| | |\n|---|---|\n| **`--tbl-row-pressed`** | Prose says neutral, `--tint-6` of `--ink-primary`. CSS says `color-mix(in srgb, #07807E 4%, transparent)` — brand teal, off the tint scale. |\n| **Sidebar active ink** | The row table says active is *\"`Text/Body` (no brand colour)\"*; the Collapsed row two lines down says *\"(active = teal icon)\"*. The package follows the first. |\n\nEight more are the kit's own ⚠ markers — agreed to be *needed*, never specified,\nso there is nothing to implement yet. Listing them so they are not rediscovered\nas bugs:\n\n| Component | What the kit leaves open |\n|---|---|\n| `Card` | focus (for focusable cards) and disabled; self-hover on `secondary` |\n| `DropdownMenu` | item keyboard focus; item selected / checked |\n| `Toast` | pause countdown on hover; focus-visible |\n| `File` | disabled; pressed (marked optional) |\n| `MetaRow` | §245 **new** — `MetaRowAction`, a selection action whose words go to the tooltip below `md` · draft |\n| `Separator` | a `muted` variant between `border` and `primary` |\n| `Sheet` | surface harmonization — the `Popover` half was retracted (archive), still open in the kit’s own text |\n| `Resizable` | the kit draws a 6px handle, the package a 1px line plus a grip; neither clears 24px, and the kit has no `:active` rule to compare against |\n\nOne is a behaviour difference that may be intentional and is recorded rather\nthan \"fixed\": the kit's `Accordion` is *\"an instant show/hide (no CSS\ntransition)\"*, while the package animates with `accordion-up` / `accordion-down`.\nThe kit is describing production; the animation is an improvement, but it is a\ndivergence from the agreed reference and should be ratified, not assumed.\n\n## What this round did **not** change, and why\n\n- **`ScrollShadow` and `scrollbar-gutter`.** The prototype reserves the\n  scrollbar gutter on its own scroll container. That is page layout, not a\n  component override — and `ScrollShadow` also paints edge shadows the container\n  does not want. Left on the page.\n- **`DropdownMenuContent` / `TooltipContent` / `SheetContent` exit animations.**\n  Same missing fill mode as §34, no reported symptom. Changing three more\n  floating surfaces on the strength of one measurement is how a fix becomes a\n  regression.\n- **`Badge size=\"sm\"` radius.** Archived — the request against `Badge` was the hairline, and this was never part of it.\n  Out of scope for a round that was about where components come from.\n\n## Open here, and the same in `upstream`\n\nFound while building on the package and not fixed. `upstream` has the same, so\nnone of it is a difference; kept with their numbers so the review pages still\nfind them.\n\n- **`Alert` under a scoped `.dark`.** `--alert-border-*` has no `.dark` copy,\n  so under a `.dark` on a wrapper the borders keep their light colours.\n\n### 22. Five controls still fade at `opacity-50`\n\nThe audit produced one unified disabled recipe — `opacity: var(--opacity-disabled)`\n(0.65) plus `pointer-events: none` — and the kit repeats it under Checkbox,\nSwitch, SegmentedControl, Tabs, Button and IconButton: *\"same recipe as Switch /\nCheckbox / Button\"*. Five call sites never took it:\n\n| File | Line |\n|---|---|\n| `src/components/Sidebar/SidebarMenuButton.tsx` | `disabled:opacity-50`, `aria-disabled:opacity-50` |\n| `src/components/Autocomplete/OptionItem.tsx` | `aria-disabled:opacity-50` |\n| `src/components/Datepicker/Calendar.tsx` | `aria-disabled:opacity-50` ×2, `text-ink-secondary opacity-50` |\n\n0.50 against 0.65 is a visible step, and it lands on exactly the controls a\nkeyboard user tabs through fastest. The Sidebar row misses the other half of the\nkit's rule as well: *\"text `Text/Inactive`, `aria-disabled=\"true\"`\"* — the\npackage only dims.\n\nThe Datepicker's third case is different and should not simply be swapped: it is\nthe outside-month day, which the kit specifies as `text content-secondary` with\nno opacity at all.\n\n### 24. `Sheet` — the default side is the one without a border\n\n`src/components/Sheet/index.tsx`, `sheetVariants`\n\n```\ntop    → 'inset-x-0 top-0',    'border-b'\nbottom → 'inset-x-0 bottom-0', 'border-t'\nleft   → 'inset-y-0 left-0',   'border-r'\nright  → 'inset-y-0 right-0'            ← nothing\n```\n\nThe kit lists all four: *\"Right · right (default) · `border-l` · slide-from-right\"*.\n`right` is the default side, so the drawer most consumers get is the only one\nwith no edge against the scrim. It is a one-token omission that reads as a\nrendering bug on a light theme, where panel and page are both near-white.\n\n### 26. `Tabs` — no flush tabset, so two rules stack\n\n`src/components/Tabs/TabsList.tsx`\n\n`TabsList` always carries `border-b`. The kit adds `.tabset.var-flush`, which\ndrops it:\n\n```css\n.tabset.var-flush { border-bottom-style: none; }\n```\n\nIts reason is the common layout, not an exotic one — tabs on the left, controls\non the right, inside a row that already draws its own hairline. *\"Without it the\ntwo rules stack into a 2px edge.\"* The DS Connections tab row is the shipped\ncase. A `bordered` boolean variant on `TabsList` covers it.\n\n### 29. `Datepicker` — one bespoke focus ring, not three missing states\n\n**Mostly retracted.** Filed as \"no hover, no today, no disabled\" after reading\n`CalendarDayButton.tsx` alone. The per-day classes do not live there — they live\nin `Calendar.tsx`'s `classNames` map, and all three are present:\n\n```\nday:      [&:not([data-selected=true])]:hover:bg-state-hover   ← the kit's State/Hover\ntoday:    bg-state-hover text-ink-primary\noutside:  text-ink-secondary                                    ← matches the kit exactly\ndisabled: text-ink-secondary opacity-50\n```\n\nSo the kit's three ⚠ *needed* rows are answered. Two real items survive:\n\n**The focus ring is the only one in the package that is not the shared recipe.**\nThe kit specifies *\"Focus (keyboard) → `--shadow-focus` 2px + 2px gap\"* — the ring\nButton, IconButton, Switch, SegmentedControl and StepSlider all use, and which\n`focusRing` / `formFocusRing` in `src/lib/utils.ts` now exist to enforce. The day\nbutton rolls its own:\n\n```\ngroup-data-[focused=true]/day:ring-[3px]\ngroup-data-[focused=true]/day:ring-focus-ring-brand/50\n```\n\n3px at 50% alpha with no offset gap. A calendar is precisely where a keyboard\nuser lives, and it is the one grid where \"which cell am I on\" is the entire\ninteraction.\n\n**`disabled` fades at `opacity-50`** — §22, along with the two month-nav chevrons.\n\n`dark:hover:text-ink-primary` on `CalendarDayButton` is also one of the two\n`dark:`-class holdouts SPEC lists under *Creating a New Theme*. Now that the light\nhover is a token (`bg-state-hover`), that line is the last piece of the day cell\nthat a third theme would not reach.\n\n### 31. The toast close button is off the 24px ladder\n\n`src/components/Toast/ToastMessage/index.tsx`\n\nThe kit's `IconButton` section enumerates what lives on the `2xs` rung: *\"the row\nkebab `[data-kbp]` (chats, files, metrics, connections, sidebar), `.toast-x`,\n`.sht-x`\"*. `Sheet` already took it — `variant=\"tertiary\" size=\"2xs\"`, with a\ncomment saying so. `Toast` did not:\n\n```\n<IconButton variant=\"transparent\" size=\"sm\" className=\"mt-0.5 shrink-0 text-ink-body\">\n```\n\n`transparent` has no box, so it has no hover pill and no press state; `size=\"sm\"`\nis 32px, off the rung; `mt-0.5` and `text-ink-body` are the bespoke corrections\nthat having neither forces. Matching `Sheet` deletes all three.\n\n### 32. `ghost` — one of the three \"unrelated\" ones is not\n\n`Button`'s `ghost` was removed in favour of `tertiary`, and the changeset says\n`Card`, `CardIcon` and `Toggle` keep their own **unrelated** `ghost`. Two of\nthose are unrelated. `Toggle`'s is the removed variant under another name:\n\n| | |\n|---|---|\n| `Button` `tertiary` | `border-transparent bg-transparent text-ink-body` · `hover:bg-state-hover` · `pressed:bg-state-pressed` |\n| `Toggle` `ghost` | `border-transparent bg-transparent text-ink-body` · `hover:bg-state-hover` · `active:bg-state-pressed` |\n\nClass for class the same, except `active:` where `Button` uses `pressed:`.\n`Toggle` sits on the same variant scale, so a consumer reads in `Button.md` that\nthe name does not exist and finds it on the sibling meaning what it used to.\n\n**To do:** rename to `tertiary`, switch `active:` → `pressed:`.\n\n`Card.ghost` stays: it is the dashed \"browse more\" tile — an empty slot that\nadds the thing the grid is full of — and `CardIcon.ghost` is its icon well.\n`Card.md` describes it as a drop target, which is a different component\n(`DropZone`); that line is what needs fixing, not the variant.\n\n### 38. `StepSlider` — four measurements against a spec that argues for each one\n\n*Kit ↔ Storybook audit, finished after round 4 landed; numbered here to avoid\ncolliding with it.*\n\n`src/components/StepSlider/index.tsx`\n\nThe kit's StepSlider entry is the most closely argued in the whole document: it\nbuilds the control as a member of the Switch family and gives a reason for every\nnumber. Four of them do not match.\n\n| | Kit | Package |\n|---|---|---|\n| Track fill | `--surface-card2` | `bg-surface-chips` |\n| Dot, at rest | 6px, `--ink-inactive` (4px at `sm`) | `size-1` = **4px**, `bg-ink-secondary` |\n| Dot, on hover | lifts to `--ink-secondary` | — no hover rule |\n| Width, default | **68px** (`2 + 3×1rem + 2×.5rem + 2`) | `w-20` = **80px** |\n| Hit area | 24×24 via `::before {inset:-4px}` on a 1rem slot | `before:-inset-2` on a 4px dot = **20×20** |\n\nThe thumb is right — `size-4` / `size-3` matching Switch's 16/12px, with\n`shadow-thumb`, which is the part the kit cares most about (\"the mark grows to\nfill its slot and becomes exactly the paired Switch's thumb\"). So the family\nresemblance holds; the rail it sits on does not.\n\n**The dot colour is the one to fix first, because it collapses two states into\none.** The kit picks `--ink-inactive` deliberately and shows its work: the\nobvious family choice, Switch's `--switch-off-bg`, gives *\"1.34:1 on the\n`--surface-card2` rail (1.10:1 dark)\"*, and since the dots **are** the other\nsteps — the only cue that the control has three positions — WCAG 1.4.11's 3:1\napplies to them. Hover then *\"lifts one step along the ink ramp → `--ink-secondary`\"*.\n\nThe package starts at `--ink-secondary`, which is where the kit's hover ends. So\nthe rest state is one step too loud and the hover step does not exist: pointing\nat a dot changes nothing.\n\n**The hit area misses the floor the kit claims it clears.** `before:-inset-2`\nexpands 8px around a 4px dot — 20×20, under WCAG 2.5.8's 24×24. The kit reaches\n24 by insetting 4px around a **16px slot**, not around the mark: *\"the slot plus\nan invisible `::before` ring clears 24×24 on both axes without changing layout.\"*\nSame trick as `.swt::before`, which the package did implement correctly (§28 of\nthe kit's Switch entry, `-inset-x-1 -inset-y-3`). The gap is that the dot here is\nthe mark, not the slot — the constant-slot layer the kit describes was not built,\nwhich is also why the width came out at 80px instead of 68px.\n\n**The track token matters for one reason the kit names.** `--surface-card2` is\n*\"one notch recessed from the popover's Surface/Card\"*; `--surface-chips` is a\nstep further still. On the composer popover — the shipped consumer — the control\nsits on Surface/Card, so the package's track reads as a deeper well than the\ndesign intends, and the 4px dots on it are what has to carry the contrast.\n\nNone of these are visible in the published Storybook, which predates the\ncomponent's current form; all four were read off the kit's rendered CSS and the\npackage source side by side.\n\n---\n\n---\n\n---\n\n---\n\n---\n\n---\n\n---\n\n---\n\n---\n\n---\nA caller cannot reach that span, so the slot carries the line itself:\n`h-5 self-start`, and its own `items-center` lands the checkbox on the title\nwhatever the caller aligns the card to. The bridge LinkAI held meanwhile\n(`_shared/pages.css`, `.lk-card`) goes with this bundle.\n\nWhich line the checkbox belongs to is the caller’s to say, though: not\nevery multi-line row reads as a title over a description, and one that\nreads as a single block wants its checkbox in the middle. `checkboxAlign`\ncarries the two — `first-line`, the default and the measurement above, and\n`center`.\n\n- **The `menu` slot still centres against the whole card** (`-my-0.5\n  ms-auto`), so a multi-line row that wants its ⋮ level with the title still\n  has to draw its own — LinkAI does, which is a component being worked\n  around rather than used. Not fixed here; it is the same defect one slot\n  along.\n- **The 18px checkbox** is itself off the 4px step, and it is what makes\n  \"align to the top\" land 1px out even where the card is one line.\n\n## 191. `File` — the chip is a surface, and an interactive one says so\n\n`src/components/File/index.tsx`\n\n`upstream` has the component; these are the differences the audit of 2026-11-20 found, none of\nwhich had a number before.\n\n| | `upstream` | here |\n|---|---|---|\n| `default` fill | border only | `border-stroke bg-surface-card` — the kit's 1px `--border` on a `--card` surface |\n| inset | `px-2.5 py-1` | `px-2 py-1` — the kit's 4px / 8px |\n| a chip with `onClick` | no hover, no press | `hover:bg-state-hover`, and `State/Pressed` while held; skipped on error so the red tint is not overpainted |\n| focus | ring on the content area | ring on the whole chip, read through `:has([data-slot=file-action]:focus-visible)` — focus still lands on the content area |\n| the name | `weight=\"normal\"` | `weight=\"medium\"` |\n\nThe press follows the content area, which is the row's action: a press on retry or dismiss is not\na press on the row. The content area is a sibling of those controls rather than their parent — a\nbutton that contains buttons is unreachable for assistive technology — which is what `data-slot`\nis for here.\n\n`duration-fast` on the `tertiary` variant is held with the rest of the motion decision.\n\n**Taken from them (2026-11-20):** `dismissLabel` (AIINS-2282), the accessible name of the ✕,\ndefaulting to `Dismiss`.\n\n**Both products.** Additive; a chip with no `onClick` is unchanged.\n\n**patch.**\n\n## 192. `Badge` — a status that can explain itself, and the opt-out from the hairline\n\n`src/components/Badge/index.tsx`\n\nThe hairline itself is in `upstream` since AIINS-2282, identical to ours (§33, retired). Two parts\nof that entry did not go with it.\n\n```ts\ntooltip?: ReactNode\ntooltipSide?: 'top' | 'right' | 'bottom' | 'left'   // default 'top'\nflat?: boolean                                      // default false\n```\n\n- **`tooltip`.** A badge is a status, never a control: it carries no action, and a tooltip is the\n  only behaviour it is allowed to have. Without the prop every page that wanted one wrapped the\n  badge in a `<button>` — which gives it `role=\"button\"`, a press state and a promise of an action\n  it does not keep. Insightis's `DsLastCheck` is that wrapper. Here the trigger stays the badge,\n  made reachable with `tabIndex` and nothing else.\n- **`flat`** puts `border-transparent` back for a chip on a surface it already contrasts with —\n  the opt-out the kit's own `.badge-flat` has.\n\n**Both products.** Additive; every call site keeps the look it has.\n\n**minor.**\n\n## 193. `Typography` — `h3` has no size below `md`\n\n`src/components/Typography/index.tsx`\n\nA typo in `upstream`, found by the audit of 2026-11-20 and already fixed here:\n\n```diff\n- h3: 'texl-xl scroll-m-20 font-medium md:text-2xl',\n+ h3: 'scroll-m-20 font-medium text-xl md:text-2xl',\n```\n\n`texl-xl` compiles to nothing, so below `md` an `h3` falls back to the inherited size — on their\nStorybook it renders at the body's 14px while `h2` and `h4` step correctly. It is the failure\n`pnpm lint:tokens` is blind to, since the class names no token family.\n\nOne character, and the smallest thing we have to hand over.\n\n**patch.**\n\n## 194. New — `Foundations`, the token system as pages · **DRAFT**\n\n`src/components/Foundations/` — `index.tsx`, `tokens.ts`, five `*.stories.tsx`, four `*.md`\n\n`upstream` has no documentation of its own token system: a developer reaching for a colour reads\n`globals.css`. These are the pages that answer it — Primitives, Colors, Radius, Shadows, Spacing,\nMotion — and they are generated rather than written: `tokens.ts` reads the live custom properties\noff the document (`declarationsFor(':root')` / `'.dark'`), resolves aliases, groups the ramps and\nconverts triplets to hex, so a page cannot fall behind the tokens it documents.\n\nIt is reachable as `@devart/ui-react/Foundations` through the package's `./*` wildcard and ships in\n`dist`, so it is public surface, not a local scratch area — `SPEC.md` calling it \"docs-only\" says\nwhat it draws, not where it lives.\n\nIt goes over **after** the token sections it illustrates (§2, §5, §87, §40, §44, §48, §124, §125,\n§167, §174), and not before it is split: `index.tsx` holds thirteen components in one file, which\nis the first thing their review asks about. The split follows the pages it already has —\n`Colors.tsx`, `Radius.tsx`, `Shadows.tsx`, `Spacing.tsx`, `Motion.tsx`, `Primitives.tsx` over a\nshared `Grid` / `Group`, with `index.tsx` re-exporting.\n\n**Both products.** Documentation; nothing imports it.\n\n**minor.**\n\n## 195. `TableActionsCell` — a refused action lights up under the pointer\n\n`src/components/Table/TableActionsCell.tsx`\n\nThe cell lifts an action’s hover one rung so it clears the fill the hovered row is already\npainting (§ the comment above the rule). The lift is written as two `group-hover/row` selectors on\nthe cell, and neither of them excludes a control that cannot be pressed — so a **disabled** Remove\nin a row takes the destructive press fill the moment the pointer crosses it:\n\n```diff\n- 'group-hover/row:[&>[data-variant=tertiary]:hover]:bg-state-pressed',\n- 'group-hover/row:[&>[data-variant=destructiveTertiary]:hover]:bg-destructiveTertiary-bg-press',\n+ 'group-hover/row:[&>[data-variant=tertiary]:not(:disabled):not([aria-disabled=true]):hover]:bg-state-pressed',\n+ 'group-hover/row:[&>[data-variant=destructiveTertiary]:not(:disabled):not([aria-disabled=true]):hover]:bg-destructiveTertiary-bg-press',\n```\n\nThe button’s own recipe already clears its hover when disabled (`disabled:hover:bg-transparent`,\nand the same for `aria-disabled`). This rule sits OUTSIDE that recipe, on the cell, so it paints\nover it — which is why the fault survives however carefully the button is written. Both forms of\nthe state are excluded, since a Button rendered `asChild` carries `aria-disabled` rather than the\nattribute.\n\nFound in LinkAI, on a list where Remove stays in the row and is refused for rows that cannot be\nremoved — the Internal authentication source, a built-in role. A greyed control that answers the\npointer with the press fill of a destructive act is the one hover in the system that says the\nopposite of what is true.\n\n**Both products.** Every table with row actions.\n\n**patch.**\n\n## 196. `InputGroup` — the field with no line under it, and the prop that said nothing\n\n`src/components/InputGroup/index.tsx`, `InputGroupContext.ts`, `InputGroupInput.tsx`,\n`FieldMessage.tsx` (new), `get-field-message.ts` (new), `src/components/TextArea/TextAreaFooter.tsx`\n\n`TextArea` takes `hintText` — \"guidance under the field, beside the counter; an error takes its\nplace\". `InputGroup` took `isInvalid` + `errorText` and had no hint slot at all, so the two field\ncomponents of the same library disagreed about whether a field may explain itself. Every form built\non `InputGroup` — which is `Select`, `PasswordInput` and `SearchInput` too — had to write the line\nitself, which is what the component doc told it to do: *\"pair it with a message in `body12` at\n`textColor=\"secondary\"`\"*.\n\n**Where the sibling's slot comes from, for whoever ports this:** `TextArea`'s `hintText` is ours as\nwell (§41, typed in §70) and is not in `upstream` either — on `upstream/master` (796efa7, 2026-11-10)\nneither field has a hint. So this is not \"bring `InputGroup` up to `TextArea`\" in their tree; it is\nboth halves at once, and `FieldLabel` and `get-field-message.ts` do not exist there yet.\n\n```diff\n  isInvalid?: boolean;\n  errorText?: string;\n+ /** Guidance under the field; an error takes its place. */\n+ hintText?: ReactNode;\n  label?: ReactNode;\n```\n\n**The failure is that nothing failed.** LinkAI's forms wrote `hint=\"…\"` and `error={…}` on dozens of\n`InputGroup`s and got neither line. `InputGroupProps extends ComponentProps<'div'>` and the\ncomponent spreads the rest onto its box, so an unknown prop is not a type error and not a runtime\nwarning — it lands on the `<div>` as an attribute nobody reads. The words were simply absent, and\nthat was found by a person reading a finished form and asking where they had gone. A field\ncomponent inherits the DOM's whole prop surface; it therefore cannot reject a wrong name, so the\nonly protection is that the right name exists.\n\nThree parts:\n\n- **The line itself.** `getFieldMessage` resolves hint-or-error — the error wins while `isInvalid` —\n  and `FieldMessage` draws it: feedback red at medium weight for an error, secondary ink at normal\n  weight for a hint. Both are new files in `InputGroup/`, beside `FieldLabel`, which is where this\n  package already keeps the field chrome three components share. `TextArea` was drawing the same\n  decision and the same `Typography` from its own copy (`get-footer-message.ts`, now deleted); its\n  footer keeps the counter and the `min-w-0 flex-1` that lets the hint share the row, and takes the\n  line from `FieldMessage`. Pixel-identical on both sides — `textColor=\"destructive\"` *is*\n  `text-fb-red-text` — and the two fields can no longer drift apart.\n- **It is announced.** The line carries `${fieldId}-hint` / `${fieldId}-error` and\n  `InputGroupInput` puts that id in `aria-describedby`, merged after any the caller passed. The\n  error text used to be rendered with no id and no relation to the input at all, so a screen reader\n  announced the field as invalid and never said why; that is fixed by the same wiring. `fieldId`\n  falls back to `useId()` when there is no `inputId`.\n- **Nothing else moved.** `isInvalid` + `errorText` behave exactly as before, down to the markup;\n  the hint is rendered only when there is no error to show.\n\n**Should `InputGroup` also accept `error` as an alias for `isInvalid` + `errorText`? It does not,\nand that is a decision to take rather than a thing left undone.** For: callers demonstrably write\nit — that is the second half of what LinkAI's `Field` wrapper maps, and the argument that a name\nshould exist because people reach for it is exactly the argument that won for `hintText`. Against:\n`error` would have to carry both the flag and the words, so `error=\"…\"` with `isInvalid={false}`\nhas no honest answer, and a second spelling of one state is a question every reader of the props\nhas to resolve. And it cannot be an `InputGroup` decision: `TextArea`, `Autocomplete` and `Select`\nall spell it `isInvalid` + `errorText`, so adding `error` to one of them trades a missing prop for\na library that names the same state two ways. It is a rename across the field components or\nnothing, and that is the owner's call, not this entry's. Until it is taken, the wrapper's remaining\njob is one rename — `error` → `errorText` + `isInvalid` — with no behaviour behind it.\n\n**Both products.** Additive; every call site keeps the look it has. The LinkAI wrapper's hint half\ngoes.\n\n**minor.**\n\n\n## 197. `InputGroup` — the asterisk on the wrong side of the info mark\n\n`src/components/InputGroup/index.tsx`, `FieldLabel.tsx`, `LabelHint.tsx` (new)\n\nLinkAI's connection form puts an `IconHint` beside a field's label — its own rule for a form where\nhalf the fields need a word of explanation. The library gave it no way to say so, so the product\nsaid it in markup: a flex row passed as `label`. `FieldLabel` draws the required asterisk *after*\nwhatever the label is, so the row came out\n\n```\nHost ⓘ *        ← and with a block flex as the label, the * on a line of its own\n```\n\ninstead of `Host * ⓘ`. The asterisk is the component's, the mark is the caller's, and the only\nthing deciding their order was which of them the component happened to append last.\n\n```diff\n  label?: ReactNode;\n+ /**\n+  * The ⓘ after the label and its asterisk. A string becomes the library's own\n+  * mark with that string as its tooltip; a node is drawn as given.\n+  */\n+ labelHint?: ReactNode;\n```\n\nThe owner's call of 2026-11-23: *«знак інфо має бути доданий в бібліотеці»* — the field owns the\nmark, not the product.\n\n- **A string is the common case.** `labelHint=\"The server that accepts the connection.\"` renders the\n  library's `IconHint` with that string as its tooltip and `About <label>` as its accessible name,\n  so the label stays a plain string. That is the whole point: every hinted field in the product had\n  markup in `label` only to get a glyph next to it, and markup in `label` is what broke the order.\n  A node is still accepted and drawn as given, at the same place in the row.\n- **The mark sits outside the `<label>`.** `FieldLabel` gained `hint`, and with one it wraps the\n  label and the mark in a row (`flex items-center gap-2`, the spacing `IconHint` already uses beside\n  a name) rather than putting the mark inside the label element. It has to: `IconHint` is a\n  `role=\"img\"` with an `aria-label`, and inside a `<label>` that name is folded into the field's own\n  — the input would answer to \"Host About Host\". Outside it, the input is named `Host`, the asterisk\n  stays `aria-hidden` and the mark is a separate stop. Without a hint `FieldLabel` renders exactly\n  what it rendered before, no wrapper, so `TextArea`, `Autocomplete` and every existing field are\n  untouched down to the DOM.\n- **It composes with §196.** The mark beside the label and the line under the field are independent\n  slots: either, both or neither, and an error still replaces the line. `Guidance` and `LabelHint`\n  are the two stories.\n- **One consequence to carry.** A string `labelHint` renders a `Tooltip`, so the field now needs a\n  `TooltipProvider` above it — both products have one at the root, and the story carries a decorator\n  because Storybook does not.\n\n`FieldLabel` is shared, so `TextArea` and `Autocomplete` are one prop away from the same mark. Not\nadded here: nobody has asked for it, and the three fields should gain it together with a name agreed\nonce.\n\n**Both products.** Additive. Insightis gets a slot it does not use yet; LinkAI's hinted fields drop\nthe markup they were passing as `label`, and the asterisk lands where it belongs.\n\n**minor.**\n\n## 198. `ModalBody` and `ScrollShadow` — a body that scrolls cut its last field in mid-air\n\n`src/components/Modal/ModalBody.tsx`, `src/hooks/use-trailing-gap/index.ts` (new),\n`src/hooks/use-scroll-shadow/index.ts`, `get-mask-image.ts`\n\nInsightis's \"Create metric\" is 588px tall; the cap is 80dvh (§71), so on any window under ~735px\nits body scrolls — 12px at 720. Scrolling was never the problem. What it looked like was: the last\nfield, the Data Source picker, ended with no bottom border, dissolving into an empty band, and the\nfooter's divider ran 16px below that band. The dialog read as cut off, not as a body that scrolls.\nTwo things did it:\n\n- **The body ended a gap above the divider.** `ModalFooter`'s `mt-4` is a margin *outside* the\n  scrolling body, so the scroll edge — where content is cut — sat 16px above the footer's line, in\n  mid-air, with nothing there to pass under.\n- **The fade was 40px whatever was hidden.** `useScrollShadow` knew only *whether* there was more\n  to scroll, so 12px out of sight got the same 40px fade as 400 — over a field that was almost\n  entirely in view.\n\nThe owner's call of 2026-11-24: *«Воно може скролитись. Питання в тому, щоб воно не обрізалося, і\nтінь не обрізала попап.»*\n\n**`ModalBody` takes the footer's gap inside.** `useTrailingGap` measures the next element's top\nmargin (the footer's `mt-4`), adds it to the body's bottom padding and pulls the body's margin back\nby as much. At rest nothing moves — the content, the divider and the dialog's height are where they\nwere, in every dialog. But the scroll edge is the divider now: what scrolls passes under the\nfooter's line. And a body that overflows by less than the gap shows all of its content — at 720\nthe picker sits whole, 4px above the line, only part of the padding out of sight.\n\nMeasured rather than a class (`-mb-4 pb-4`), because callers change both sides:\n`ConfirmationDialog`'s footer is `mt-0` (nothing to move, so nothing set), its body `pb-5`; Insightis's\naccount modal gives its body `p-5` and no footer. The move adds to whatever the body's own padding\nis; with no gap, or nothing after the body, no style is set. A caller's own inline bottom padding\nor margin turns it off. The header's `mb-3` stays outside: it has no divider to pass under.\n\n**The fade is what is hidden.** Per end: the scroll left that way less the area's own padding on\nthat end — padding under the fold is empty space and earns no fade — capped at `size`. So the fade\ngrows in from nothing as content passes under the edge instead of popping in at full length after\none pixel, and it never dims content that is in view. `getMaskImage` takes a length per end\nalongside the old `true`/`false`. The area's own `style` and `class` are watched as well: a padding\nchange need not resize the content box (the move above leaves it as it was), so the\n`ResizeObserver` would not have seen it.\n\n`onVisibilityChange` still fires only when an end starts or stops fading, not on every length.\n\n**Both products.** Every `ModalBody` followed by a `ModalFooter` now scrolls under its divider;\nevery `ScrollShadow` (`ActivityTray`, `FilterChips`, lists) fades by what is hidden — the same at\nrest and at full length, gentler at the ends. No API removed.\n\n**patch.**\n\n## 199. `LinkButton` — an inline link's rule was a quarter of its ink\n\nAn inline link (`inline` — the one inside a sentence, where the rule is always drawn) underlined\nitself in `--link-underline`: `color-mix()` at 25% of the ink. The reasoning was in the code —\na full-strength rule cuts the line of text in half — and on screen it did the opposite of what it\npromised. Under dark body text a pale grey line does not read as restraint, it reads as a\nrendering fault: the link looks like text with something wrong under it, and only hovering\n(`hover:decoration-current`) made the rule agree with the word above it.\n\nSo the rest state was the exception and the hover state was the honest one. Now there is one:\n\n- **`inline: true` is `underline decoration-current`.** The rule takes the link's own colour, at\n  rest and on hover alike, and follows `variant` for free — `secondary`'s `hover:text-ink-highlight`\n  carries the rule with it.\n- **Nothing else changes.** The rule is still one pixel (`decoration-1`) and still sits a quarter\n  of a line below the text (`underline-offset-[25%]`) — that is what keeps it out of the way, and\n  it is a geometry argument rather than a colour one.\n- **`--link-underline` is no longer read by a component.** It survives in `src/lib/constants.ts`,\n  where the token map names it for the Foundations page; it can go when that map stops naming it.\n\nFound in LinkAI, on a name in the User management section (owner's call, 2026-11-25: «підкреслення\nв колір тексту»).\n\n**patch.**\n\n## 200. `CodeBlock` — Copy stood on the code it was copying\n\n`src/components/CodeBlock/index.tsx`\n\nFound in the LinkAI prototype, in the expanded row of a query log: a one-line SQL statement in a\nblock 554px wide, no header. Measured there:\n\n- `pre[data-slot=\"code-block-body\"]` — width 554, `overflow: auto`, `padding: 16px`,\n  `scrollWidth` 1531. The line scrolls.\n- The Copy button is `position: absolute`, its box 705→729 while the `pre`'s right edge is 737. It\n  stands 32px **inside** the scrollport.\n- The only thing that tried to clear it was `[&>code]:pe-8` on the code element. That padding is at\n  the end of the code — after 1531px — so it clears the button at exactly one scroll position, the\n  last one. Everywhere else the 24px strip under the button hid whatever was there, and the reader\n  could not get it out from under: scrolling moves the text, not the control.\n\nSo it was never a padding bug, and no padding could fix it: padding belongs to the content, and the\ncontent is what moves. A control over the viewport of a scroller has to leave the viewport.\n\n**The body holds a lane open at its end.** `border-inline-end: 2.5rem` on the `<pre>`, transparent,\nwith `padding-inline-end: 0`. A border is outside the scrollport at every scroll position, so no\ncharacter can be brought under the button; and a background paints to the border edge, so the\n`error` tint still reaches the block's own edge and the lane is not a pale strip. 40px is the\nbutton's 24px, the 8px it sits from the end, and 8px of air before it.\n\nMeasured after, same component at 554px, one statement of `scrollWidth` 1255 in a 512px port:\nthe scrollport's end is at 529.2 and the button's start at 537.2 — **8.0px clear at scrollLeft 0,\n372 and 741.6 (the end)**, and at the end the last glyph's right edge is 529.8, 7.4px before the\nbutton. One number answers for every scroll position, which is the point of the shape.\n\nEvery way the component is used, measured in Storybook, light and dark:\n\n| Case | Lane | Clearance |\n|---|---|---|\n| `code`, no header, one long line (`sm` and `md`) | 40px | 8.0px at the start, the middle and the end |\n| `children` + `lineNumbers`, no header (the `<pre>` is `flex`) | 40px | 8.0px at all three |\n| `wrap`, no header | 40px | 7.1px — the widest wrapped line ends at 488.1, the button at 495.2 |\n| `maxHeight`, no header | 40px | the vertical scrollbar is 9px wide ending at 487.2, 8px before the button; it used to run under it |\n| `variant=\"error\"`, no header | 40px | the tinted box still reaches 527.2 of the block's 528 — `elementFromPoint` in the lane returns `code-block-body` |\n| `header` | none | Copy is the bar's last item; nothing is beneath it |\n| `copyable={false}` | none | `border-inline-end: 0`, padding as before — nothing reserved for a control that is not there |\n\n**Copy in a bar of its own was the other shape, and it was rejected on height.** It is the cleaner\nstructure — the control would not be positioned over anything at all — but the bar is `min-h-9` at\n`sm`, and the inline rung is a one-line command inside a card or a step: the `Inline` block is\n40.6px tall, so a bar would take it to 76.6px, +89%, to carry one 24px button. The library would be\nfixing a scrolling block by making every non-scrolling one twice as tall. A fade over the trailing\nedge was not considered a candidate: it makes the hidden text prettier, not readable.\n\n**Both products.** Any `CodeBlock` without a header loses 40px of code width and gains a Copy that\ncan be read past. No API changed, nothing moved: the button is where it was, 8px from the top and\nthe end.\n\n**patch**, in `CodeBlock`'s own entry (`.changeset/code-block-header.md`).\n\n## 201. `LinkButton` — the quiet link had a colour of its own\n\n`src/components/LinkButton/index.tsx`\n\n`variant=\"secondary\"` is the link for a name that is read far more often than it is followed — a\nrow's name, a source in a cell, a crumb, a group under a role. It was written as two inks:\n`text-ink-body hover:text-ink-highlight`. So it painted twice, and neither paint was the text\naround it.\n\n- **`secondary` is `text-inherit`.** The link takes the colour of the line it stands in — body,\n  secondary, a heading's ink, the ink of a status — and says that it is a link with the rule\n  alone: nothing at rest, the underline on hover (`no-underline hover:underline`), or always,\n  in its own ink, with `inline` (§199).\n- **One link type now serves a highlighted line and an ordinary one.** Naming an ink cannot: a\n  link put in a line of `--ink-secondary` was `--ink-body`, a link put in a heading was\n  `--ink-body` too. That is the reason for the change, and it is a capability rather than a\n  repaint (owner's call, 2026-11-30: «ідея в тому, щоб цей тип лінка можна було використати і\n  там, де текст хайлайтний, і там, де він будь-який інший»).\n- **The disabled treatment is untouched.** `aria-disabled:text-ink-inactive` is a variant utility\n  and still outranks the inherited colour, so a refused link is grey as in every other variant.\n- **`primary`, `white` and `inline` are untouched.** `primary` is the brand ink by design — the\n  link inside prose that has to be found; `white` sits on a solid fill and has nowhere to inherit\n  from.\n\n**Why the hover colour was the louder half of the fault.** `--ink-highlight` is the brand hue in\nevery palette (`#3870B8` in LinkAI's Blue), so the hover did not emphasise the link, it\nreclassified it: a column of plain-looking names turned blue one by one as the pointer crossed\nthem, and the same name read as two different things a second apart. The underline already says\neverything a hover has to say here.\n\n**Measured** (LinkAI, Blue palette, the privilege matrix of the User management section, the\n`Source` column — a cell of group names inside a sentence set in `--ink-secondary`):\n\n| | Surrounding text | Link at rest | Link on hover |\n|---|---|---|---|\n| Before | `rgb(90, 106, 128)` | `rgb(51, 65, 85)` | `rgb(56, 112, 184)` + underline |\n| After | `rgb(90, 106, 128)` | `rgb(90, 106, 128)` | `rgb(90, 106, 128)` + underline |\n\nOne line, three colours, became one line, one colour. The rule is 1px at a 25% offset in both\nstates, as before.\n\n**Where it shows.** Every `ObjectLink` and `UsersLink` in LinkAI — the first column of each list,\nthe `Source` and `Through` cells, the breadcrumb trail, the lines of a role window — and anything\nin Insightis on the same variant. A caller that wants a fixed ink passes one: `className` wins\nover the variant through `cn`.\n\n**A story for it.** `Inherit` puts the same link in four surroundings and shows it as\nfour colours, with `primary` beside it as one colour in all four.\n\n**patch.**\n\n## 202. `ChoiceCard` — the card handed its click to its own description\n\n`src/components/ChoiceCard/ChoiceCardLabel.tsx`\n\nA checkbox card is a `<label>`, and a label hands a click on itself to its **first labelable\ndescendant**. The body was first and the checkbox after it, so on a card whose description ends\nin a `ClampedText` — whose \"See more\" is a `<button>` — the press went to See more. The card\nfolded its own description and chose nothing.\n\nMeasured in LinkAI, the Add workspaces dialog, on the one row whose description runs past three\nlines. One press on the card's TITLE raised two clicks, both `isTrusted`, both `detail: 1`, both\nat the same point: the first at `choice-card-title`, the second at `link-button`. The second is\nthe label's, and it is why nothing could tell the two apart by the event alone — only by the\npoint, which lies outside the box of the control it was handed to.\n\n- **The `Checkbox` is first in the DOM and last on screen.** `order-1` is already on the\n  indicator (`choiceCardIndicatorVariants`), so the trailing edge is unchanged and no card moves\n  by a pixel. What changes is which control the label activates.\n- **Nothing else in the component changes.** The radio shape is a `<button>` (`ChoiceCardButton`)\n  and never had this; a card with no control in its description already reached its checkbox.\n- **A test holds it**: the label's first `button, input, select, textarea` is the one with\n  `role=\"checkbox\"`. That is the invariant, and it is cheaper to assert than the forwarding.\n\n**How it was found, and what it cost.** It had been reported more than once as \"the card does not\ntick\" and patched at the call sites — one of them with an `onClickCapture` that stopped any click\non a control. React dispatches capture BEFORE the target, so that killed the press as well: there\nthe card did nothing and See more did nothing. Two products, five call sites, two different wrong\nguards, and the fault was one line of DOM order (owner, 2026-11-30: \"кожен раз говоримо про те,\nщо клік на картку має її вибирати… в кількох місцях ти постійно це ламаєш\").\n\n**patch.**\n";

  // HANDOFF.md?raw
  var HANDOFF_default = "# Handoff to the developers' GitLab\n\nWhat goes from this package to `devart/components/devart.ui.react` (`upstream`), in which merge\nrequest, in what state. Kept by the `ds-handoff` skill (`Design system/.claude/skills/ds-handoff`).\nA § leaves `DESIGN-SYSTEM-CHANGES.md` only when the developers have **released** it.\n\n## Header\n\n| | |\n|---|---|\n| design base | `upstream` **1.4.0 — `f69ebc9`** (since 2026-10-28, the 1.3/1.4 sync §154). Packages are cut from it; `git diff f69ebc9 master -- <files>` is what is still ahead |\n| developers now | `a6417a2` — **released 2.0.0 on 2026-12-10**, the first major, and it is almost entirely hers: the single *Major Changes* entry is her `Button` + `IconButton` MR (`ghost` removed, `aria-label` required), and most of *Minor* is hers too. Since `8d202d7`: her !48 (`7025e74`, `84fdba6`) with Andrii’s refactor on top (`0aa2e88`), Oleksii’s `SearchInput` `onBlur` / `onSubmit` (`6200e41`, `180e757`), and **two components they built themselves** — `Tree` and `HighlightText` (`661c366`, `cff804f`, AIINS-2237, for LinkAI’s Data model), which also gave `IconButton` its `3xs`. All of it carried into the library 2026-12-14 except `Tree` and `HighlightText`, which stay ours (see *Found while preparing*). Before that: `8d202d7` (2026-12-03), `279caee` (2026-11-24). Earlier readings follow in this file’s history |\n| open MRs (MCP, 2026-12-14) | **none — all seventeen of hers are merged**: !22 !25 !26 !29 !30 !31 !37 !38 !39 !40 !41 !42 !44 !45 !46 !47 !48, the last on 2026-12-07. The chain is finished and every `design/*` branch is deleted on their side, so the next package is cut from `upstream/master` again, not from an open branch. `oleksiip`’s !49 went in with !48 |\n| stacked on her branches | `oleksiip` cut his own MRs on top of the chain: !27 StatTile → `design/switch`, !32 FilterMenu → `design/autocomplete`, !33 AlertStack → !32, !43 Badge hairline → `design/digits-only` (2026-11-10: the library's `--badge-border` and base `border-badge-border`, identical — the rest of `Badge` is still ahead). Those bases are merged now, and his work with them, so only `design/digits-only` and the links above it still carry anyone else's MR: **no force-push from `design/search-input` up** — changes go forward as new links of the chain |\n| differences left | **191** placements in the `DESIGN-SYSTEM-CHANGES` index over **175** §s — 10 §s sit under more than one component — **64** of them draft, index and sections agreeing both ways; `corepack pnpm sync-audit` asserts it. 190 → **191 on 2026-12-21**: §261 `Typography` `lineThrough` (the strike as long as the text, not the box) landed on `master`, with the `FilterMenu` sticky foot, which sits inside the `FilterMenu` drafts and adds no § of its own. 178 → **190 later on 2026-12-16**, the parked LinkAI and Insightis kit promotion finished and landed: §251 `TableRowName`, §252 `Button flush`, §253 `Sparkline`, §254 `DeltaBadge`, §255 `LineChart`, §256 `Table` group rows and `hideBelow`, §257 `TableGroupTitle`, §258 `PageHeader titleBadge`, §259 `Alert bleed`, §260 `ListPageLayout pinnedHeader` — two of its twelve parts were dropped, because master already answered them (`ChoiceCard iconVariant=\"bare\"` for the proposed `media`, `LinkButton secondary` already `text-inherit` for the proposed `inherit` rename). 139 → **178 on 2026-12-16**, nine branches landed on `master` in one pass (§245 `MetaRowAction`, §246 `StatusView actionsFill`, §247 the attention ink half, §248 §249 `Counter`, and the error pages, `FilterMenu` multi-clear, `SortableList`, `ConnectorLogo 2xs`, `SegmentedControl sm`, `DropdownMenuRadioItem indicator`), and §250 `Badge`’s own colour set on top; the count rose because the library moved, not because they did. The order they go over in is [`HANDOFF-QUEUE.md`](HANDOFF-QUEUE.md). 143 → **139 on 2026-12-14**: §159 §176 §185 merged with !48, and §101 (`IconButton` `3xs`) arrived by their own hand. Two of the 139 will never be handed over — §109 `HighlightText`, §150 / §212 `Tree`: they built their own. Earlier: 127 counted on a narrower basis 2026-12-04, 138 on 2026-11-30, 141 on 2026-11-20. Goal: 0 |\n| route | **A** — branch `design/<KEY>-<slug>` pushed to their project, MR inside it, their CI runs (2026-10-28) |\n| her role in their project | **Developer** (access level 30) — confirmed by the MCP, 2026-10-28. Can push a branch; merging stays theirs |\n| `katerynak/design-system` a GitLab fork of theirs | not needed for route A |\n| AIINS task per MR | **none** — her decision, 2026-10-28; the § number is the reference |\n| grouping | **one MR per component** if it is not big (≈300 lines, ≈5 §s, or any 🔴 → split by §); one commit per § |\n| GitLab MCP | `Design system/.mcp.json` → built-in server, GitLab 19.5.1, **connected** 2026-10-28 as `katerynak`; all write tools denied — also those of the GitLab plugin (`mcp__plugin_gitlab_gitlab__*`) |\n| worktree | `Design system/_handoff` (own `core.autocrlf=input`) |\n| audit | `node scripts/sync-audit.mjs` — what moved in `upstream` since the last run, our own house-rule debt (theirs subtracted), comment weight, and whether the index and the sections still agree. State in `.sync-audit.json`; `--where` prints each violating line, `--full` rescans, `--write` stores the new baseline |\n\nStatus: `prepared` (local commit, gates green) → `published` (Draft MR) → `in review` → `merged` →\n`released vX.Y.Z` → § retired.\n\n## Packages\n\n| id | § | component | local branch | bump | gates | MR | status |\n|---|---|---|---|---|---|---|---|\n| H-001 | §99 §163 §164 (§57 dropped) | `Checkbox` | MR !22 | patch | CI ✓ | [!22](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/22) | **merged** 2026-11-03 as `1f6a577` (squash); Andrii put the marks back to Lucide 10px `stroke-[3.6]` — the library follows |\n| H-002 | radio — size, border, hover, disabled, error, focus offset, label | `RadioButton` | `handoff/radiobutton` @ `214a664` → `design/radiobutton` (from master `1f6a577`) | patch | all 6 ✓ · CI ✓ | [!25](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/25) | **merged** 2026-11-06 as `773d5d8`; closes no § — `RadioButton` already worked this way in `upstream` for §99 |\n| H-003 | switch — description, tooltip, disabled state, label | `Switch` (+ `Tooltip/ControlTooltip`) | `handoff/switch` @ `74d59bc` → `design/switch` (on `design/radiobutton`) | minor | all 6 ✓ · CI ✓ | [!26](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/26) → `design/radiobutton` | **merged** 2026-11-06 as `6dc3101` + `e88067c`; closes §160 and §151's and §99's `Switch`. Andrii then split the component — `f7463ae`, in the library 2026-11-18 |\n| H-004 | field padding 8/12/12/12/12, icon 14/16/16/20/20, gaps, text sm 14 · lg/xl 16, unit 12, label body, error 12, disabled cursor, xs ✕ 14, block addons, Autocomplete text and chips on the field's text line | `Input` + `InputGroup` (+ `Autocomplete` insets, `SearchInput` test) | `handoff/input` @ `41034d9` → `design/input` (on `design/switch` `74d59bc`) | minor | all 6 ✓ · CI ✓ | [!29](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/29) → `design/switch` | **merged** 2026-11-16 as `ee7bdb5`; closes §102 §169 §173 and §9's `InputGroup`. Still ahead: §7's `[&>svg]` and §45's docked-control inks |\n| H-005 | thin scrollbar as a base rule in the preset (+ `scrollbar-thin`, `scrollbar-none`) | preset | `handoff/scroll` @ `39b1b54` → `design/scroll` (on `design/input`) | minor | all 6 ✓ · CI ✓ | [!30](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/30) → `design/input` | **merged** 2026-11-16 as `27214a4`; closes §98 — the preset's base rule gives `Table` and `ModalBody` the thin bar without the class. 🔴 apps/web must drop its own global scrollbar rule |\n| H-006 | Autocomplete: real ✕/chevron buttons + labels, chips on the 4px scale, list (padding, check, hover clears, 7.5 rows, one-row empty), multi stays open, endAddon, label; addon icon grey; placeholder ellipsis | `Autocomplete` (+ hook, `InputGroupAddon`, `InputGroupInput`) | `handoff/autocomplete` @ `8b107e9` → `design/autocomplete` (on `design/scroll`) | minor | all 6 ✓ · CI ✓ | [!31](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/31) → `design/scroll` | **merged** 2026-11-16 as `69e3dd8`; closes §3 §62 and §106. Not now: chip hairline border (Badge MR) |\n| H-007 | menu focus: back to the trigger as before, the ring only after the keyboard; no ring on rows | `DropdownMenu` (+ `lib/focus-modality`, `trigger-ref`) | `handoff/dropdown-menu` @ `4e84f67` → `design/dropdown-menu` (on `design/autocomplete` `ecdce0e`) | patch | all 6 ✓ | [!37](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/37) → `design/autocomplete` | **merged** 2026-11-16 as `32f88e9`; closes §74's menu half — the tooltip half waits on !47. Andrii then moved the trigger ref into `context.ts` and added `restoreFocus` (`e2c1511`), in the library 2026-11-18 |\n| H-008 | new Select on Radix Select (+ `@radix-ui/react-select` ^2.3.7, shares the menu's internals); `InputGroup` `required` — asterisk + `aria-required`, off by default; disabled guard for any control; the menu list surface as a recipe | `Select` (+ `InputGroup`, `DropdownMenuContent`) | `handoff/select` @ `1117392` → `design/select` (on `design/dropdown-menu`) | minor | all 6 ✓ | [!38](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/38) → `design/dropdown-menu` | **merged** 2026-11-16 as `0d7843d`; closes §175. Andrii then split the component and kept the error border while the list is open (`85bfe0f`, `b6c5b36`), in the library 2026-11-18; her copy differs by `usePortalContainer` and the empty option id (!45) |\n| H-009 | the eye follows the field size (14/16/16/20/20, `passwordToggleVariants` — not the `IconButton` ladder) and shows the action, as the Insightis sign-in does | `PasswordInput` | `handoff/password-input` @ `d9ac00b` → `design/password-input` (on `design/select`) | minor (recipe exported) | all 6 ✓ | [!39](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/39) → `design/select` | **merged** 2026-11-16 as `4d72640`; closes no § — the eye has none of its own. Their play test was already carried back |\n| H-010 | §145: the matches under the field while typing (`results`, `onSelect`, `getResultLabel`, `renderResult`, `emptyText`; 7.5 rows, the cap fixed to apply once the portal mounts); passes on `variant`, `aria-label`, `autoFocus`. Dropped 2026-11-10 as unused: `disabled`, `id`, `style`, `onKeyDown`, `maxVisibleResults`, `enterKeyHint`; browser suggestions off only with the list | `SearchInput` | `handoff/search-input` @ `4269b8c` → `design/search-input` (on `design/password-input`) | minor | all 6 ✓ | [!40](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/40) → `design/password-input` | **merged 2026-11-24**; carried back into the library 2026-11-30, their split and all. Published 2026-11-10; behaviour checked by the With Results story scenario — her unit tests stay in the library (they need `setup.ts` stubs the package has not got). Andrii refactored on the branch (`f096000`, `8a8490a`) and it is **not** in the library — see *Found while preparing* |\n| H-011 | padding / text / label / error as `Input`; `required` (asterisk + native required, off by default) as `InputGroup`'s; `hintText` (§41/§70) beside the counter, the error replaces it; disabled keeps pointer events, no hover border; counter row 16px. `wrapperClassName` dropped 2026-11-10 as unused | `TextArea` | `handoff/text-area` @ `281bf84` → `design/text-area` (on `design/search-input`) | minor | all 6 ✓ | [!41](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/41) → `design/search-input` | **merged 2026-11-24**; carried back 2026-11-30 — the library keeps the shared `FieldLabel` / `FieldMessage` (§196), same pixels. Published 2026-11-10 with push options (MCP needed re-auth — squash left at the project default); the hint and counter use the package's `Typography` API (`variant=\"span\"` + `weight=\"normal\"` + `text-xs`), the library keeps `textStyle=\"body12\"` until `Typography` is handed over — same pixels |\n| H-012 | §172 `digitsOnly` on `Input` / `InputGroupInput` (typed, pasted, dropped letters never land; Ctrl+Z kept through `execCommand`; numeric keypad); `InputGroupInput` takes `InputProps` | `Input` (+ `InputGroupInput`) | `handoff/digits-only` @ `846b06a` → `design/digits-only` (on `design/text-area`) | minor | all 6 ✓ | [!42](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/42) → `design/text-area` | **merged 2026-12-01** as `b7a8dbe`; closes §172. Andrii renamed the prop on the way (`5e1814c`): `allow=\"digits\"`, the filter in `use-allowed-chars.ts` — carried back 2026-12-04, and LinkAI's connection form with it. Published 2026-11-10; the hidden browser ✕ on `Input` kept out on purpose (see *Found while preparing*) |\n| H-013 | `focusRing` (`lib/utils`, from `./cn`) shared by the three controls; `Switch` takes the package's `withDescription` only beside the label (the `sm` track no longer drops 2px with the label above / below); her stories carried over. The preset's `size-control` was dropped by Andrii (`261513b`) — see *Found while preparing* | `Checkbox`, `RadioButton`, `Switch` | `handoff/controls` @ `9c29927` → `design/controls` (on `design/digits-only`) | minor | all 6 ✓ | [!44](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/44) → `design/digits-only` | **merged 2026-12-01** as `b1b85d0`; closes no § of its own. **Approved** by Andrii 2026-11-18, CI ✓ on `261513b`; `duration-fast` held back on her word (see *Found while preparing*) — the only difference left in these three files. His re-application put her `Switch` change on his split, with a `besideLabel` prop; the library is byte-identical to `2ff5f0f` + `261513b` apart from `duration-fast` |\n| H-014 | an option with an empty `id` (a default such as \"Automatic\") shows and can be picked: Radix keeps `''` for \"nothing picked\", so the option goes by `__empty__` inside; with `name`, a hidden input submits the option's own `id` | `Select` | `handoff/select-empty-id` @ `93796a3` → `design/select-empty-id` (on `design/controls`) | patch | all 6 ✓ | [!45](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/45) → `design/controls` | **merged 2026-12-02** as `972a957`; Andrii then renamed the helpers and disabled the hidden input with the field (`7db42e6`), carried back 2026-12-04. Published 2026-11-10, squash off; found through LinkAI (PostgreSQL → Protocol stayed empty); the library keeps the Empty Id Option story |\n| H-015 | §40 §44 size ladder; §66 no hover when disabled; §80 §165 §181 one disabled look (`secondaryDisabled`, `ghostDisabled`); §151 `tooltip`; §179 `primaryTertiary` label tokens; §180 one wash a family (red 8/12 light, 12/15 dark); §182 xs radius; §183 icon beside the label; `asChild` (threw on every render), no empty label box; `ghost` removed; `IconButton` `aria-label` required, ladder 14/14/16/16/20/20 | `Button` + `IconButton` (+ `lib/utils`, tokens, `ModalContent` / `SidebarMobileTrigger` label types, `ghost` call sites in Sidebar) | `handoff/button` @ `0fd93ce` → `design/button` (on `design/select-empty-id`) | **major** | all 6 ✓ (unit 390, storybook 362) · CI ✓ | [!46](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/46) → `design/select-empty-id` | **merged 2026-12-02** as `68b0c13`; closes §40 §44 §66 §80 §165 §179 §180 §181 §182 §183 and §151's `Button` / `IconButton`. Andrii refactored it on 2026-12-03 (`952e10c`) — `borderedDisabled` / `borderlessDisabled`, the label-box condition rewritten to the same logic, `hasLabel` refusing `true` as well, one more test case — carried back 2026-12-04. Published 2026-11-12 (ready, squash off). Held in the library: `duration-fast`, `glyphStroke` (§92), `data-variant` (read by the library's `TableActionsCell` — goes with Table; the 2026-11-10 sheet wrongly said nobody reads it). 4b done: Button, IconButton, utils, ControlTooltip and focusRing comments are the package's |\n| H-016 | §13 the gap (tip 4, bubble 8, arrow 8×4); §63 delay 300 by default (Modal's 200 and Sidebar's 500 dropped); §177 above a dialog (`z-[110]`, the close button's per-call one dropped); focus opens it only after the keyboard (from H-007); `focusRing` on a bare trigger; §184 a long tip wraps at 288px | `Tooltip` (+ `ModalContent`, `SidebarProvider`) | `handoff/tooltip` @ `c8ad5c5` → `design/tooltip` (on `design/button`) | minor | all 6 ✓ (unit 392, storybook 363) | [!47](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/47) → `design/button` | **merged 2026-12-03** as `6030995`; closes §13 §63 §177 §184 and §74's tooltip half. Andrii then cut `TooltipContent` to `max-w-72` alone (`8d202d7`), carried back 2026-12-04 with the story text that named the dropped class. Published 2026-11-13 (ready, squash off). Held: `portalContainer` (needs `PortalContainer`, not in the package). The test stubs jsdom's missing `ResizeObserver` and top layer in its own file, as their tests do; the library keeps both in its setup too |\n| H-017 | §176 `ModalBody` — the scrollbar in the dialog’s own padding, the content inset alike on both sides (`useGutterInset`); §185 a long title clears the ✕ and wraps rather than truncating, the close-button reserve a recipe axis on `ModalHeader`; §159 new `ModalDescription`; the divider above the footer; the overlay on `--overlay-scrim` in both themes | `Modal` (+ `ModalHeader`, `ModalDescription`, `ModalOverlay`, `ConfirmationDialog`, `use-gutter-inset`) | `handoff/modal` → `design/modal` (on `design/tooltip`, retargeted to `master` by Andrii 2026-12-03) | minor | all 6 ✓ · CI ✓ | [!48](https://git.devart.com/devart/components/devart.ui.react/-/merge_requests/48) → `master` | **merged 2026-12-07** as `7025e74` + `84fdba6`; closes §159 §176 §185. Approved by Andrii the same day, auto-merge, no review comment of substance. He refactored on the way (`0aa2e88`): `useGutterInset` split into `getScrollbarWidth` / `getEndPadding`, reading `paddingInlineStart` and returning a number, `ModalBody` composing refs with `composeRefs`, `modalFooterVariants` exported, and the scrim comments trimmed — carried back 2026-12-14. Held in the library: §71’s `size` ladder, §198’s `useTrailingGap`, §157’s `description` as a `ReactNode`. Oleksii’s !49 (`SearchInput` `onBlur` / `onSubmit`) was folded into this branch and merged with it |\n\n## Waves — how the rest breaks down (2026-10-27)\n\nIndex of `DESIGN-SYSTEM-CHANGES.md`: 127 entries — 85 signed off, 41 draft, 1 open.\n\n0. **Take theirs back first** — done, §154 (committed 2026-10-28). Where they had moved: 1.3.0–1.4.0 added `ChoiceGroup` /\n   `ChoiceCard` (AIINS-2125, AIINS-2143), `GuideCard` (AIINS-2127), `StatusView` sizes (AIINS-2143),\n   `ScrollShadow` tab stop (AIINS-2137). Our §118 (ChoiceCard, draft), §120 (Coachmark — vs their\n   GuideCard), §51 §104 §107 (StatusView) are to be compared with theirs before anything is sent.\n1. **Foundations** — one MR each, each 🔴 (tokens are a two-repository change: `apps/web/src/index.css`):\n   tokens and colour §2 §5 §6, §48's `--code-*` · sizes and glyphs §40 §44 §92 · across components §98 §99 · plus\n   the shared pieces the component diffs reach for (`focusRing`, `duration-fast`, …).\n2. **Standalone fixes** on components they have, needing nothing from wave 1 — like §57. Quick, patch.\n3. **Fixes that need wave 1** — after it is merged.\n4. **New components** (17 not in theirs, all draft today) — after sign-off, and after wave 1.\n5. **Not for them**: §19 §20 §84 (build and tooling), §97 §146 (sync records), `ds-bundle/`,\n   `changes/`, palettes, `.design-sync/`. Waiting on a component they do not have: CodeBlock §48,\n   ConnectorLogo §16, MetaRow §52.\n\n## Found while preparing — decide before the wave that touches it\n\n- **`size-control` is gone, on Andrii's call (2026-11-18, `261513b` on !44).** He took the token\n  out of the preset and wrote `size-[18px]` into `Checkbox` and `RadioButton`, and trimmed the\n  changeset line that named it. Carried into the library 2026-11-19: their code wins, and it is a\n  visual no-op — both controls still measure 18px. What is lost is the name: the token existed\n  because the two disagreed (18 vs 20) and one of them was an arbitrary value, so the 18 is an\n  arbitrary value again, now written twice. He approved !44 straight after, so this is the shape\n  that merges. Hers to re-open if she wants the name back — a token MR of its own, not a fix over\n  his commit.\n- **`besideLabel` is public in their `Switch` (2026-11-18, `2ff5f0f`).** `SwitchBaseProps` omits\n  only `descriptionId` and `tooltip`, so the internal prop reaches `SwitchProps`, and `Switch`\n  spreads `{...controlProps}` **after** it — a consumer passing `besideLabel` overrides the\n  computed value and defeats the fix. One word (`'besideLabel' |` in the `Omit`) closes it. Not\n  changed here: the library matches his file byte for byte, and this is worth a word to him\n  rather than a silent divergence.\n\n- **`SearchInput` — their split landed, and one LinkAI call site did not follow (2026-12-14).**\n  !40 merged on 2026-11-24 with Andrii’s split: `SearchInput` takes no `results` at all, and the\n  list under the field is a public `SearchInputWithResults`. The library took that shape on\n  2026-11-30 and **dropped the delegation it had kept**, so a `SearchInput` given `results` now\n  renders a plain field and silently ignores `results`, `getResultLabel`, `renderResult`,\n  `onSelect` and `emptyText`. 🔴 **`LinkAI/_shared/workspaces.jsx` (Effective access,\n  line ~4250) still calls `SearchInput` with `results`.** It works today only because the bundle\n  copied into LinkAI predates the change and still delegates — the next `pnpm bundle` takes the\n  list away. The fix is LinkAI’s, not the library’s: switch that call and its two built copies\n  (`linkai/public/design/_shared/workspaces.js`, `public/_shared/workspaces.js`) to\n  `SearchInputWithResults`. Nothing else in LinkAI or Insightis passes `results`.\n  Oleksii’s AIINS-2343 then added `onBlur` and `onSubmit` to both, in the library since\n  2026-12-14.\n\n- **`Tree` and `HighlightText` — they built their own, and ours stay (2026-12-14, her word:\n  «якщо вони вибирають якийсь інший підхід … це окей»).** AIINS-2237 (`661c366`, `cff804f`) put a `Tree` and a\n  `HighlightText` in `upstream` for LinkAI’s Data model. Theirs is a tree described by data\n  (`items` + `getId` / `getLabel` / `getChildren`, render props per part, three row variants,\n  `loadingIds` / `disabledIds` / `query`); ours is composed of `TreeItem` rows with `pruneTree`,\n  `filterTree` and `useTreeState` beside them. Their `HighlightText` reads as ours rewritten in\n  their comment style, with one real difference: the mark takes `text-inherit` where ours forces\n  `text-ink-primary`. Ours stay, because LinkAI (`AccessTree`, `workspaces`, `principals`) and\n  Insightis (`DatasetBuilder`) call ours. 🔴 **Neither component is ever refreshed from\n  `upstream`** — a sync that overwrote them takes those pages down. §109, §150 and §212 keep\n  their numbers but are not debt to hand over. Same standing as §148 and §192.\n\n- **`IconButton` `3xs` is no longer held (2026-12-14).** Andrii added it himself in `661c366`,\n  `size-5 [&_svg]:size-3` with the 4px radius and the `xs` spinner — the same as ours, so §101\n  is retired without an MR. The library now carries his comment wording. What is still held on\n  `Button` / `IconButton`: `duration-fast`, §92’s `glyphStroke`, and `data-variant` (with\n  `Table`).\n\n- **Their `StatTile` carries two classes the `Card` MR has to remove (2026-11-20).** It sets\n  `bg-surface-card hover:border-stroke` on the tile, which is them neutralising, by hand and in one\n  component, the two things §4 and §60 change about `Card outline` — their outline card has no fill\n  and tints its border on hover, ours is filled and does not. The library took their file verbatim,\n  so the two classes are a no-op here and the components stay byte-identical. When §4 goes over,\n  those two classes come out of `StatTile` in the same MR, or they stay as dead weight that\n  contradicts the card under them.\n\n- **`scrollbar-thin` on `Table` and `ModalBody` is now spare (2026-11-18).** !30 put the thin bar\n  in the preset as a base rule on `*`, so both surfaces draw it in `upstream` without the class —\n  which is why §98 is retired. The library still writes the class on `TableContainer` and\n  `ModalBody`; it is the same declarations, one layer higher, so nothing changes either way. Drop\n  it with the next MR that touches those two files, or leave it as insurance against an app that\n  overrides the base rule — her call.\n\n- **`Toggle` / `ToggleGroup` → a batch MR of small fixes, later (2026-11-12, her word).** The variant names stay theirs (`outline`, `stroke`, `ghost`, `badge`) — a toggle is not a button, so no renaming to the button scale. What differs is small: a disabled toggle lights up under the pointer in theirs (`enabled:` hover guards here, as §66 for buttons), and theirs `disabled:pointer-events-none` hides the not-allowed cursor and any tooltip; `ToggleGroupItem` takes `focusRing` here (check it moves nothing); `duration-fast` is held as for the controls; `/6` vs `/[0.06]` is syntax — keep theirs.\n- **Glyph stroke §92 is not handed over (2026-11-12, her word: \"товщини лінії іконок давай не рухати\").** The library keeps `glyphStroke` (`[&_svg]:stroke-2`); the package keeps the glyphs' own weight. Not offered as an MR again unless she brings it back.\n- **Controls' motion (2026-11-10, her word: \"duration поки не треба\").** The library animates `Checkbox`, `RadioButton` and `Switch` at `duration-fast` (`--motion-fast`, 120ms); the package keeps `duration-150` (Checkbox, RadioButton) and `duration-100` (Switch). Held out of !44; hand over when she decides on motion as a whole.\n- **`Input` hides the browser's own ✕ in `type=\"search\"` (2026-11-10).** In the library since 2026-09-20 (`[&::-webkit-search-cancel-button]:hidden` on the base `Input`); the package hides it only inside `SearchInput`. Not dead code: Insightis builds two search fields by hand — `InputGroupInput type=\"search\"` with its own clear button (ChatLibrary, DsCatalog) — and without the rule Chrome draws a second ✕ there. Kept out of the digitsOnly MR on purpose (unrelated, it only shares the file); hand over with the next `Input` / `SearchInput` change.\n\n- **`--ink-inactive` reads blue (2026-11-05, her call: recolour later, from an existing token).** It is `--slate-450` #7C8CA2 — the lightest step of the slate text ladder, so the hue shows most (placeholders, disabled text, decorative icons: 216 uses in 39 files). Candidates already in the ramps: `--grey-500` #6B7280 (neutral, 4.8:1 on white, close to `--ink-secondary` in weight), `--grey-400` #9CA3AF (neutral, 2.5:1 — too faint for text). Decide on a side-by-side of the form story (`Review/Form fields`), both themes; a token change, so the developers' `apps/web/src/index.css` too.\n- **`Checkbox` exports.** Ours exports `Checkbox, checkboxVariants`; theirs also\n  `checkboxContainerVariants, checkboxIndicatorVariants`. Copying our file would remove two exports\n  — a major for them. Keep theirs.\n\n---\n\n## H-001 — `Checkbox`: §57 §99 §163 §164\n\nCut from `upstream/master` `f69ebc9`, one commit `4698ac9`, 5 files (+128 −25). Not pushed.\n\n- **Gates:** format-and-lint ✓ · lint:tokens ✓ · check-types ✓ · test:unit ✓ 363 (snapshot: Checkbox\n  lines only) · test:storybook ✓ 343 · check-changeset ✓ patch.\n- **Checked live:** the tooltip opens over the disabled box itself; no hover fill; cursor not-allowed.\n- **§57 reworked on her review (2026-10-28):** marks looked off-centre and the bar long → redrawn in a 10px grid,\n  bar 8px; approved in the design library first («на локал виглядає ок»), then ported.\n- **Her answers (2026-10-28):** rows 1–5 of the change sheet approved; rows 6–8 wait for foundations;\n  exports and `Checkbox.md` stay out.\n\n**MR title:** `[UI-Kit]: Checkbox — позначки по центру й однієї товщини, вимкнений стан і підпис, як у дизайні`\n\n**MR description:**\n\n> ## Що змінилось\n>\n> | § | Зміна | Було → стало |\n> |---|---|---|\n> | §57 | Галочка й риска однієї товщини, по центру | Lucide 14px → власна сітка 10px, stroke 1.5; 4px з боків — цілий піксель при 100–200%; риска 8px, по 5px до країв |\n> | §99 | Вимкнений не підсвічується під курсором | `hover:` → `enabled:hover:`; прибрано `disabled:pointer-events-none` — видно курсор not-allowed |\n> | §99 | На вимкнений можна повісити підказку | нова сторі `DisabledWithTooltip` (підказка на обгортці: `TooltipTrigger asChild` перетер би `data-state`) |\n> | §163 | Позначка вимкненого блідне разом із квадратиком | була `text-ink-inactive` — майже не видно → `content-on-solid` + `opacity-disabled` |\n> | §164 | Підпис | `text-ink-body`; підписи `CheckboxGroup` — `font-medium text-sm`, як в одиночного |\n>\n> Пропи, експорти й `data-*` без змін. Bump: **patch**.\n>\n> **Дизайн:** https://katerynakl404.github.io/devart.ui/?path=/story/components-checkbox--states\n>\n> **Перевірки (локально, на `master` f69ebc9):** format-and-lint ✓ · lint:tokens ✓ · check-types ✓ ·\n> test:unit ✓ (знімок — лише рядки Checkbox) · test:storybook ✓ · check-changeset ✓\n>\n> 🔴 До застосунку дійде після релізу пакета й оновлення версії в `apps/web`.\n>\n> **Не входить** (окремими MR пізніше): анімація через токен `duration-fast`, розмір через `size-control`,\n> фокус через спільний `focusRing` — чекають спільних основ.\n";

  // changes/journal.ts
  var import_meta = {};
  function parseEntry(raw) {
    const match = /^§(\d+[a-z]?)\s+(.*)$/.exec(raw.trim());
    if (!match) return null;
    const [, n = "", rest = ""] = match;
    const isNew = /\*\*new\*\*/.test(rest);
    const isDraft = /·\s*draft\s*$/.test(rest);
    const isOpen = /·\s*open\s*$/.test(rest);
    const text = rest.replace(/\*\*new\*\*\s*—\s*/, "").replace(/\s*·\s*(draft|open)\s*$/, "").replace(/\*\*/g, "");
    return { n, text, isNew, ofNewComponent: false, isDraft, isOpen };
  }
  function parseJournal(source) {
    const newSections = new Set(
      [...source.matchAll(/^## (\d+[a-z]?)\. New — /gm)].map((m) => m[1])
    );
    const lines = source.split(/\r?\n/);
    const start = lines.findIndex((line) => line.startsWith("## What changed"));
    if (start < 0) return [];
    const groups = [];
    for (const line of lines.slice(start + 1)) {
      if (line.startsWith("## ") || line.startsWith("---")) break;
      const row = /^\|\s*(.+?)\s*\|\s*(.+?)\s*\|$/.exec(line);
      if (!row) continue;
      const [, name = "", changes = ""] = row;
      if (name === "Component" || /^-+$/.test(name)) continue;
      const entries = changes.split("<br>").map(parseEntry).filter((entry) => entry !== null);
      for (const entry of entries) {
        if (newSections.has(entry.n)) entry.isNew = true;
      }
      const first = entries.reduce(
        (low, e) => low && Number.parseInt(low.n, 10) < Number.parseInt(e.n, 10) ? low : e,
        void 0
      );
      if (first?.isNew) {
        for (const entry of entries) entry.ofNewComponent = !entry.isNew;
      }
      groups.push({ name: name.replace(/`/g, ""), entries });
    }
    return groups;
  }
  function parseHandoff(source) {
    const byNumber = /* @__PURE__ */ new Map();
    const lines = source.split(/\r?\n/);
    const start = lines.findIndex((line) => line.startsWith("## Packages"));
    if (start < 0) return byNumber;
    for (const line of lines.slice(start + 1)) {
      if (line.startsWith("## ")) break;
      const cells = line.split("|").map((cell) => cell.trim());
      const [, id = "", numbers = ""] = cells;
      if (!/^H-\d+$/.test(id)) continue;
      const pkg = { id, status: cells.at(-2) ?? "" };
      for (const [, n = ""] of numbers.matchAll(/§(\d+[a-z]?)/g)) {
        byNumber.set(n, pkg);
      }
    }
    return byNumber;
  }
  function sanitize(part) {
    return part.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function parsePages(sources) {
    const pages = [];
    for (const source of Object.values(sources)) {
      const title = /title: '([^']+)'/.exec(source)?.[1];
      if (!title) continue;
      const numbers = [
        ...source.matchAll(/\bn=\{(\d+)\}/g),
        ...source.matchAll(/\bn="(\d+[a-z]?)\b/g)
      ].map((m) => m[1] ?? "");
      const noPanel = [
        ...source.matchAll(
          /<NoPanel\b[\s\S]*?section=(?:\{(\d+)\}|"(\d+[a-z]?)")/g
        )
      ].map((m) => m[1] ?? m[2] ?? "");
      pages.push({
        title,
        group: /group="([^"]+)"/.exec(source)?.[1],
        numbers,
        noPanel,
        storyId: `${sanitize(title)}--page`
      });
    }
    return pages;
  }
  var JOURNAL = parseJournal(DESIGN_SYSTEM_CHANGES_default);
  var HANDOFF = parseHandoff(HANDOFF_default);
  var PAGES = parsePages(
    import_meta.glob("./**/*.stories.tsx", {
      query: "?raw",
      import: "default",
      eager: true
    })
  );
  var DRAWN = new Map(
    PAGES.flatMap((page) => page.numbers.map((n) => [n, page]))
  );
  var NO_PANEL = new Map(
    PAGES.flatMap((page) => page.noPanel.map((n) => [n, page]))
  );

  // changes/Harness.tsx
  var import_jsx_runtime8 = __toESM(require_react_shim());
  var STATE_LABEL = {
    "docs-only": "Documentation only",
    proposed: "Proposed — not made yet",
    "not-a-library-change": "Not a library change",
    draft: "Draft"
  };
  var STATE_CLASS = {
    "docs-only": "border-stroke bg-surface-chips text-ink-secondary",
    proposed: "border-brand-primary/40 bg-brand-primary/10 text-ink-body",
    "not-a-library-change": "border-fb-red/40 bg-fb-red/10 text-ink-body",
    /* Attention, not brand: a draft is something to come back to, and the
       attention tokens are what this system already uses for "needs a decision"
       (the Workspaces warning, the unconfigured badge). */
    draft: "border-fb-attention/40 bg-fb-attention/10 text-ink-body"
  };
  function Eyebrow({
    children,
    className
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "span",
      {
        className: cn(
          "font-medium text-xxs uppercase leading-4 tracking-caps",
          className
        ),
        children
      }
    );
  }
  function Code({ children }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("code", { className: "rounded bg-surface-chips px-1 py-0.5 font-mono text-ink-body text-xxs", children });
  }
  function JournalText({ text }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_jsx_runtime8.Fragment, { children: text.split("`").map(
      (part, i) => i % 2 ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Code, { children: part }, part + String(i)) : part
    ) });
  }
  function HandoffChip({ n }) {
    const pkg = HANDOFF.get(n);
    if (!pkg) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
      "span",
      {
        className: "rounded-full border border-brand-primary/40 bg-brand-primary/10 px-2 py-0.5 text-ink-body text-xxs",
        title: `Handed to the developers in ${pkg.id}: ${pkg.status}`,
        children: pkg.id
      }
    );
  }
  function Panel({
    side,
    note,
    children
  }) {
    const isBefore = side === "before";
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
      "div",
      {
        className: cn(
          "flex min-w-0 flex-col overflow-hidden rounded-lg border",
          isBefore ? "border-fb-red/35" : "border-fb-green/35"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)(
            "div",
            {
              className: cn(
                "flex items-center gap-2 border-b px-3 py-1.5",
                isBefore ? "border-fb-red/25 bg-fb-red/10" : "border-fb-green/25 bg-fb-green/10"
              ),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Eyebrow, { className: isBefore ? "text-fb-red" : "text-fb-green", children: isBefore ? "Before" : "After" }),
                note ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "min-w-0 truncate text-ink-secondary text-xxs", children: note }) : null
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "flex flex-1 items-start bg-surface-card p-4", children })
        ]
      }
    );
  }
  function ChangeCase({
    n,
    title,
    files,
    state,
    why,
    beforeSource,
    before,
    after,
    beforeNote,
    afterNote,
    footnote
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "flex flex-col gap-3 border-stroke border-b pb-8 last:border-b-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("header", { className: "flex flex-col gap-1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-semibold text-ink-inactive text-sm tabular-nums", children: typeof n === "number" || /^\d/.test(String(n)) ? `§${n}` : n }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "font-semibold text-base text-ink-primary", children: title }),
          /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(HandoffChip, { n: String(n) }),
          state ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
            "span",
            {
              className: cn(
                "rounded-full border px-2 py-0.5 text-xxs",
                STATE_CLASS[state]
              ),
              children: STATE_LABEL[state]
            }
          ) : null
        ] }),
        files?.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "flex flex-wrap gap-x-3 gap-y-1", children: files.map((file) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Code, { children: file }, file)) }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "max-w-[72ch] text-ink-body text-sm leading-5", children: why })
      ] }),
      before ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "grid gap-4 md:grid-cols-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Panel, { note: beforeNote, side: "before", children: before }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Panel, { note: afterNote, side: "after", children: after })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Panel, { note: afterNote, side: "after", children: after }),
      beforeSource ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("p", { className: "max-w-[72ch] text-ink-secondary text-xs leading-5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "font-medium text-ink-body", children: "Before is: " }),
        beforeSource
      ] }) : null,
      footnote ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "max-w-[72ch] text-ink-secondary text-xs leading-5", children: footnote }) : null
    ] });
  }
  function EntryLine({ entry }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("li", { className: "flex gap-2 text-ink-body text-sm leading-5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "w-10 shrink-0 text-ink-inactive tabular-nums", children: [
        "§",
        entry.n
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "min-w-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(JournalText, { text: entry.text }),
        entry.isDraft ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-ink-secondary", children: " · draft" }) : null,
        entry.isOpen ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "text-ink-secondary", children: " · open" }) : null
      ] })
    ] });
  }
  function GroupGaps({ group }) {
    const entries = JOURNAL.find((g10) => g10.name === group)?.entries ?? [];
    const missing = entries.filter(
      (e) => !(e.isNew || e.ofNewComponent || DRAWN.has(e.n) || NO_PANEL.has(e.n))
    );
    const isNew = entries.filter((e) => e.isNew || e.ofNewComponent);
    if (!(missing.length || isNew.length)) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "flex flex-col gap-4 rounded-lg border border-stroke border-dashed p-4", children: [
      missing.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Eyebrow, { className: "text-ink-secondary", children: "No panel yet" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "flex flex-col gap-1", children: missing.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(EntryLine, { entry }, entry.n)) })
      ] }) : null,
      isNew.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Eyebrow, { className: "text-ink-secondary", children: "New here, not in the developers' library — reviewed in its own story under Components" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("ul", { className: "flex flex-col gap-1", children: isNew.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(EntryLine, { entry }, entry.n)) })
      ] }) : null
    ] });
  }
  function GroupCount({ group }) {
    const entries = JOURNAL.find((g10) => g10.name === group)?.entries;
    if (!entries) return null;
    const changes = entries.filter(
      (e) => !(e.isNew || e.ofNewComponent || NO_PANEL.has(e.n))
    );
    const drawn = changes.filter((e) => DRAWN.has(e.n));
    const noBefore = entries.filter((e) => NO_PANEL.has(e.n)).length;
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "text-ink-secondary text-sm tabular-nums", children: [
      drawn.length,
      " of ",
      changes.length,
      " ",
      changes.length === 1 ? "change" : "changes",
      " drawn",
      noBefore ? ` · ${noBefore} with no Before to draw` : ""
    ] });
  }
  function NoPanel({
    section,
    title,
    why
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "flex flex-col gap-1.5 rounded-lg border border-stroke border-dashed p-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("span", { className: "font-semibold text-ink-inactive text-sm tabular-nums", children: [
          "§",
          section
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "font-semibold text-base text-ink-primary", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "rounded-full border border-stroke bg-surface-chips px-2 py-0.5 text-ink-secondary text-xxs", children: "No Before to draw" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "max-w-[72ch] text-ink-body text-sm leading-5", children: why })
    ] });
  }
  function ChangePage({
    title,
    group,
    intro,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex max-w-[1100px] flex-col gap-8 p-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("header", { className: "flex flex-col gap-2", children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Eyebrow, { className: "text-ink-inactive", children: "Proposed changes" }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "font-semibold text-ink-primary text-xl", children: title }),
        group ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(GroupCount, { group }) : null,
        intro ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("p", { className: "max-w-[72ch] text-ink-body text-sm leading-5", children: intro }) : null
      ] }),
      children,
      group ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(GroupGaps, { group }) : null
    ] });
  }
  function TryIt({
    children,
    action
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "flex flex-col gap-2", children: [
      children,
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Eyebrow, { className: "text-ink-inactive", children: action })
    ] });
  }

  // changes/components/Sidebar.stories.tsx
  var import_jsx_runtime9 = __toESM(require_react_shim());
  var meta = {
    title: "Proposed changes/Components/Sidebar",
    parameters: {
      layout: "padded",
      controls: { disable: true }
    }
  };
  var Sidebar_stories_default = meta;
  var navigation = [
    { id: "home", title: "Home", icon: House, url: "/" },
    { id: "search", title: "Search", icon: Search, url: "/search" },
    { id: "files", title: "Files", icon: Files, url: "/files" }
  ];
  var sevenRows = [
    ...navigation,
    { id: "sources", title: "Data sources", icon: Database, url: "/sources" },
    { id: "metrics", title: "Metrics", icon: ChartPie, url: "/metrics" },
    { id: "people", title: "People", icon: Users, url: "/people" },
    { id: "settings", title: "Settings", icon: Settings, url: "/settings" }
  ];
  var LIVE = { Provider: ds_Sidebar_exports.SidebarProvider, Sidebar: ds_Sidebar_exports.Sidebar };
  var UPSTREAM = {
    Provider: ds_Sidebar_exports.SidebarProvider,
    Sidebar: ds_Sidebar_exports.Sidebar
  };
  var PHONE = 1e5;
  var DESKTOP = 1;
  var upstreamMenuButton = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMobileTrigger, { className: "[&_svg]:size-[18px]" });
  function PhoneShell({
    kit,
    menuButton,
    panelTrigger,
    widen = false
  }) {
    const [phone, setPhone] = (0, import_react4.useState)(true);
    const { Provider: Provider2, Sidebar: Panel2 } = kit;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "h-64 w-full overflow-hidden rounded-lg border border-stroke", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "relative h-full transform-gpu overflow-hidden", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      Provider2,
      {
        className: "h-full min-h-0",
        sheetBreakpoint: phone ? PHONE : DESKTOP,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Panel2, { collapsible: "icon", children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}),
              panelTrigger
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("nav", { className: "flex flex-col gap-0.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavItem, { href: "/", icon: House, label: "Home" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavItem, { href: "/search", icon: Search, label: "Search" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavItem, { href: "/files", icon: Files, label: "Files" })
            ] }) }),
            widen ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              ds_Button_exports.Button,
              {
                onClick: () => setPhone(!phone),
                size: "sm",
                variant: "secondary",
                children: phone ? "Widen the window" : "Narrow the window"
              }
            ) }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarInset, { className: "min-h-0", children: phone ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex h-12 shrink-0 items-center gap-2 border-stroke border-b px-2", children: [
            menuButton,
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Typography_exports.Typography, { variant: "h5", children: "Connections" })
          ] }) : null })
        ]
      }
    ) }) });
  }
  var windowBar = /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "flex h-10 shrink-0 items-center border-stroke border-b bg-surface-card px-4 text-ink-secondary text-xs", children: "Window bar" });
  function BrandRow({ className }) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: cn("flex h-8 items-center gap-2", className), children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(LayoutDashboard, { className: "size-5 shrink-0 text-brand-primary" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Typography_exports.Typography, { variant: "h5", children: "Connections" })
    ] });
  }
  function Option({
    caption,
    children
  }) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-col gap-1.5", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "font-medium text-ink-secondary text-xxs uppercase leading-4 tracking-caps", children: caption }),
      children
    ] });
  }
  function Shell({
    accountClassName,
    children,
    footer = true,
    footerRow = "product",
    guides,
    navInset,
    onOpenChange,
    open = true,
    sidebarClassName,
    windowBar: windowBar2
  }) {
    return (
      // `transform-gpu` is load-bearing, not decoration: `Sidebar` is
      // `fixed inset-y-0`, and a fixed element resolves against the viewport
      // unless an ancestor is transformed. Without it a panel escapes its box and
      // covers the page — which is what Components/Sidebar/ShellShapes does
      // today, and why two shells cannot be compared side by side there.
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        "div",
        {
          className: cn(
            "flex h-80 w-full flex-col overflow-hidden rounded-lg border border-stroke",
            // `content` rather than `group`, because that is the slot production
            // carries the inset on — measured on the live rail: `px-2 pb-4`.
            navInset && "[&_[data-sidebar=content]]:px-2 [&_[data-sidebar=content]]:pb-4"
          ),
          children: [
            windowBar2,
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative min-h-0 flex-1 transform-gpu overflow-hidden", children: [
              guides ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "span",
                  {
                    "aria-hidden": true,
                    className: "pointer-events-none absolute inset-y-0 left-2 z-30 w-px bg-fb-attention/70"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  "span",
                  {
                    "aria-hidden": true,
                    className: "pointer-events-none absolute inset-y-0 left-4 z-30 w-px bg-brand-primary/70"
                  }
                )
              ] }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                ds_Sidebar_exports.SidebarProvider,
                {
                  defaultOpen: onOpenChange ? void 0 : open,
                  onOpenChange,
                  open: onOpenChange ? open : void 0,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(ds_Sidebar_exports.Sidebar, { className: sidebarClassName, collapsible: "icon", children: [
                      children,
                      footer ? (
                        // Production's `px-2.5 pt-2 pb-2.5` — 10 at the sides and the
                        // bottom, 8 on top — is an expanded-state number. In the 48px
                        // collapsed rail it leaves 28px for a row the component forces to
                        // 32, and the avatar is cut; collapsed, the footer falls back to
                        // the component's own `p-2`: 8 + 32 + 8 = 48.
                        /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarFooter, { className: "px-2.5 pt-2 pb-2.5 group-data-[collapsible=icon]:px-2", children: footerRow === "menu-button" ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AccountMenuRow, { labelClassName: accountClassName }) : /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AccountRow, {}) })
                      ) : null
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarInset, {})
                  ]
                }
              )
            ] })
          ]
        }
      )
    );
  }
  function AccountRow() {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      ds_Button_exports.Button,
      {
        className: "w-full justify-start gap-1.5 p-1 group-data-[collapsible=icon]:justify-center",
        size: "md",
        variant: "tertiary",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-primary font-semibold text-[10px] text-content-on-solid", children: "OF" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "min-w-0 flex-1 truncate text-left font-semibold text-ink-body text-xs group-data-[collapsible=icon]:hidden", children: "Oleh Fesenko" }),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ChevronsUpDown, { className: "size-4 shrink-0 text-ink-secondary group-data-[collapsible=icon]:hidden" })
        ]
      }
    );
  }
  function AccountMenuRow({ labelClassName }) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMenu, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(ds_Sidebar_exports.SidebarMenuButton, { className: labelClassName, size: "lg", children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "size-7 shrink-0 rounded-full bg-brand-primary/25" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "truncate group-data-[collapsible=icon]:hidden", children: "katerynak" }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ChevronsUpDown, { className: "ms-auto size-4 shrink-0 group-data-[collapsible=icon]:hidden" })
    ] }) }) });
  }
  var Page = {
    name: "Sidebar",
    render: () => /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
      ChangePage,
      {
        intro: "The web sidebar: the product mark and the collapse control live in the rail, because a browser tab is no place for them.",
        group: "Sidebar",
        title: "Sidebar",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { guides: true, navInset: true, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
              ] }),
              afterNote: "ps-4 pe-2 — the mark moves to 16",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { guides: true, navInset: true, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { className: "ps-0 pe-0", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
              ] }),
              beforeNote: "no horizontal padding — the mark sits at 0",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the live header with its inset removed through",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "className" }),
                ", which is what the component carried. The two hairlines are x = 8 (amber) and x = 16 (teal)."
              ] }),
              files: [
                "src/components/Sidebar/SidebarHeader.tsx",
                "SidebarPanelHeader.tsx"
              ],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "Why this is a library defect and not a page defect: the component became unsafe by default. Nothing errors — a consumer who has not read the docstring gets a broken rail. The hairlines are x = 8 (amber) and x = 16 (teal); 16 is the line production aligns to.",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "font-medium text-ink-body", children: "Two things still to settle:" }),
                " ",
                "the navigation itself sits on 8 until §21 lands, and the inset must live in exactly one slot — production's brand row owns",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "pl-4" }),
                " with the header on ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "p-0" }),
                ", so a consumer composed that way inherits 32 from this change rather than 16."
              ] }),
              n: 10,
              title: "SidebarHeader lost its horizontal inset",
              why: "The inset was removed on the theory that rows inside would carry their own. Pages lay that row out by hand, so the inset simply stopped existing."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Hover a rail icon", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { navInset: true, open: false, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, {}),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMenu, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(ds_Sidebar_exports.SidebarMenuButton, { tooltip: { children: "Files" }, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Files, {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Files" })
                ] }) }) }) })
              ] }) }),
              afterNote: "the package's own Tooltip",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Hover the rail icon", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { navInset: true, open: false, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, {}),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMenu, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Provider, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Root3, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Trigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(ds_Sidebar_exports.SidebarMenuButton, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Files, {}),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: "Files" })
                  ] }) }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Portal3, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Content2, { side: "right", sideOffset: 8, children: "Files" }) })
                ] }) }) }) }) })
              ] }) }),
              beforeNote: "raw @radix-ui/react-tooltip",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the raw Radix primitives the component used to import. Radix ships behaviour, not appearance: measured, the tooltip carried",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: 'className: ""' }),
                " and",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "background-color: rgba(0, 0, 0, 0)" }),
                " — loose text floating over the page."
              ] }),
              files: ["src/components/Sidebar/SidebarMenuButton.tsx"],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "Appearance is the visible half. The other half is that",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "TooltipContent" }),
                " is what honours",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "PortalContainerProvider" }),
                ", so a sidebar tooltip was also ignoring the scoped theming and portal retargeting every other tooltip respects."
              ] }),
              n: 11,
              title: "SidebarMenuButton rendered tooltips with no styling at all",
              why: "The component imported Tooltip from @radix-ui/react-tooltip — the raw primitives — instead of from the package's own Tooltip."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { footerRow: "menu-button", navInset: true, open: false, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, {}),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
              ] }),
              afterNote: "!px-0 + justify-center — nothing is clipped any more",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                Shell,
                {
                  accountClassName: "group-data-[collapsible=icon]:!px-2 group-data-[collapsible=icon]:justify-start group-data-[collapsible=icon]:[&>span:last-child]:!inline",
                  footerRow: "menu-button",
                  navInset: true,
                  open: false,
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, {}),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
                  ]
                }
              ),
              beforeNote: "px-2 inside a 32px box — the avatar is clipped",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the live footer row with the collapsed padding and the label put back. The 28px avatar loses its right edge to the component's own",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "overflow-hidden" }),
                " — a 16px navigation icon fits the remaining 16px exactly, which is why this surfaced on the avatar and nowhere else."
              ] }),
              files: ["src/components/Sidebar/SidebarMenuButton.tsx"],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "Adding ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "justify-center" }),
                " alone did nothing: the label span was still in the row, so ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "icon + text" }),
                " overflowed the 32px box and centring was meaningless. The label is hidden through",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "> span:last-child" }),
                " — the selector chosen for what it does not match, so an avatar-led footer row is left alone rather than blanked. Every mark centres at 24 — 8 of column inset plus half of the 32px box — which holds only with §21's inset and the 48px collapsed rail; at the old 57px width the same button sat 8 from the left and 16 from the right."
              ] }),
              n: 12,
              title: "SidebarMenuButton — a 32px box its own padding did not fit",
              why: "Collapsed, the button is forced to 32×32 while the consumer keeps px-2, leaving 16px of usable width."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Collapse it — the rail on the right edge brings it back", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { navInset: true, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex h-8 items-center justify-between gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    ds_Typography_exports.Typography,
                    {
                      className: "group-data-[collapsible=icon]:hidden",
                      variant: "h5",
                      children: "Connections"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarTrigger, { className: "group-data-[collapsible=icon]:hidden" })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarRail, {})
              ] }) }),
              afterNote: "SidebarRail in the shell example",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Collapse it — now find a way back", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { navInset: true, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex h-8 items-center justify-between gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    ds_Typography_exports.Typography,
                    {
                      className: "group-data-[collapsible=icon]:hidden",
                      variant: "h5",
                      children: "Connections"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarTrigger, { className: "group-data-[collapsible=icon]:hidden" })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
              ] }) }),
              beforeNote: "the doc's shell example — trigger only",
              beforeSource: "the shell exactly as Sidebar.md described it, reproduced live. Collapsing hides the only control that can expand it again; there is no expand-on-hover in this package.",
              files: ["src/components/Sidebar/Sidebar.md"],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "New rule in the doc, plus ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarRail" }),
                " in the example: a",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarTrigger" }),
                " may not be the only way back if it hides when collapsed. Either render the rail, keep the trigger visible, or move it outside the sidebar entirely — a page header — where collapsing cannot take it away."
              ] }),
              n: 14,
              state: "docs-only",
              title: "Collapsing could remove the only way to expand",
              why: "An app that copied the documented shell inherited a dead end: with collapsible=icon and the trigger hidden when collapsed, nothing on screen can expand the sidebar again."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { windowBar, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
              ] }),
              afterNote: "inset-y-0 alone — the box's height, the footer on its edge",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { sidebarClassName: "h-svh", windowBar, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
              ] }),
              beforeNote: "h-svh — the window's height, the footer below the edge",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the live panel with ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "h-svh" }),
                " put back through",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "className" }),
                ", which lands on the same fixed element the class was removed from. The box is transformed, as the shell that found this was (",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "translateZ(0)" }),
                "), so the panel's containing block is the box under the bar, not the window."
              ] }),
              files: ["src/components/Sidebar/index.tsx"],
              footnote: "Where the shell is the whole window — Insightis — the containing block is the viewport and the two heights agree, so nothing changes there.",
              n: 35,
              title: "The fixed panel was pinned to the viewport",
              why: "inset-y-0 already sized the panel to its containing block, and h-svh overrode it with the window's height. Under a bar the two differ, and the account row slid off the bottom edge."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { footer: false, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: sevenRows }) })
              ] }),
              afterNote: "gap-0.5 — 2px between rows",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { footer: false, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { className: "[&_[data-sidebar=menu]]:gap-1", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: sevenRows }) })
              ] }),
              beforeNote: "gap-1 — 4px between rows",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the live rail with the old ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "gap-1" }),
                " put back on",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarMenu" }),
                " from its container —",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarNavigationItems" }),
                " renders the menu itself, so the class reaches it through ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarContent" }),
                "'s",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "className" }),
                "."
              ] }),
              files: ["src/components/Sidebar/SidebarMenu.tsx"],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "The kit states both halves: ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Code, { children: [
                  ".sbx-nav ",
                  "{ gap: 2px }"
                ] }),
                " ",
                "over 32px rows, and 2px as the spacing scale's fine sub-step — so 2 is on the scale, not an exception to it."
              ] }),
              n: 39,
              title: "Nav rows 4px apart where the kit says 2",
              why: "4px between 32px rows reads as a list of separate buttons; at 2px the rows read as one navigation block, which is what they are."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-col gap-6", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Option, { caption: "px-2 on the nav container — icons on 16, fill inset 8", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { guides: true, navInset: true, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Option, { caption: "Collapsed — the mark lands on 24, the number §12 claims", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { navInset: true, open: false, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
                ] }) })
              ] }),
              afterNote: "matches production: 16 / 16, gutter 8",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex flex-col gap-6", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Option, { caption: "Today — expanded", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { guides: true, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
                ] }) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Option, { caption: "Today — collapsed, the mark sits on 16", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { open: false, children: [
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, {}),
                  /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
                ] }) })
              ] }),
              beforeNote: "mark on 16, nav on 8 — 8px apart",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the library as it stands. Measured: ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarContent" }),
                ",",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarGroup" }),
                " and ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarMenu" }),
                " all carry",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "padding-left: 0" }),
                " — the only 8px comes from the row button's own ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "px-2" }),
                ", so the navigation sits on the amber line while §10's header sits on the teal one. The After half applies",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "[&_[data-sidebar=content]]:px-2" }),
                " from outside — nothing in the component is edited to preview it."
              ] }),
              files: [
                "src/components/Sidebar/SidebarContent.tsx",
                "src/components/Sidebar/SidebarHeader.tsx"
              ],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "font-medium text-ink-body", children: "Measured on the live Insightis rail, not inferred:" }),
                " ",
                "every nav row is inset 8 from both edges, its icon starts at 16, the row is 32 high with a 6px radius, and the brand mark starts at 16 too. The product carries the inset on the scrolling nav container (",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "px-2" }),
                ", dropped to ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "px-0" }),
                " with",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "items-center" }),
                " when collapsed) and puts",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "pl-4 pr-2" }),
                " on the brand row itself, while",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarHeader" }),
                " keeps ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "p-0 pt-3 pb-2" }),
                ". So 16 is the line, and the gutter is real — the package is missing both.",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "font-medium text-ink-body", children: "A consequence for §10:" }),
                " ",
                "production zeroes the header's horizontal padding precisely because its brand row owns ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "pl-4" }),
                ". A consumer composed that way that picks up §10's ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "ps-4" }),
                " lands at 32, not 16 — the insets add. Whichever slot ends up owning the inset, only one of them may. ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: ".design-sync/sb-reference" }),
                " shows 8 for both and no gutter; measured against production, that snapshot is stale.",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "font-medium text-ink-body", children: "Also to fix — the catalog hides this:" }),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "Components/Sidebar → RowStates" }),
                " renders its rows inside a hand-built box with ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "p-2" }),
                ", and each row adds",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "px-2" }),
                " of its own, so the fill measures 8 from the edge and the icon 16 — production's geometry supplied by the story rather than by the library. That story should drop its own padding, or it will keep certifying a rail that is wrong in a real shell."
              ] }),
              n: 64,
              title: "The navigation column had no gutter",
              why: "Nothing between the sidebar edge and the row button supplies a gutter, so the navigation sits on 8 while §10 moved the brand mark to 16 — and the live product puts both on 16 with an 8px gutter."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Hover any icon in the rail", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { navInset: true, open: false, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: navigation }) })
              ] }) }),
              afterNote: "every row names itself, and the header centres on the nav axis",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Hover any icon in the rail — nothing names it", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(Shell, { navInset: true, open: false, children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarHeader, { className: "group-data-[collapsible=icon]:ps-4 group-data-[collapsible=icon]:pe-2", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(BrandRow, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMenu, { children: navigation.map((item) => {
                  const Icon2 = "icon" in item ? item.icon : void 0;
                  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMenuItem, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(ds_Sidebar_exports.SidebarMenuButton, { className: "gap-2 px-2", children: [
                    Icon2 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Icon2, {}) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "font-medium", children: item.title })
                  ] }) }, item.id);
                }) }) })
              ] }) }),
              beforeNote: "no tooltip anywhere, and the header leans 4px right",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the rows rebuilt with no ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "tooltip" }),
                " prop — which is what",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarNavigationItems" }),
                " emitted — and the header's asymmetric inset put back through ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "className" }),
                "."
              ] }),
              files: [
                "src/components/Sidebar/SidebarNavigationItems.tsx",
                "src/components/Sidebar/SidebarProvider.tsx",
                "src/components/Sidebar/SidebarHeader.tsx"
              ],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "Three things, one cause: the rail had been given its width and nothing else. ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "The tooltip existed and was never passed" }),
                " —",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarMenuButton" }),
                " takes a ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "tooltip" }),
                " prop and hides it unless the sidebar is collapsed, and",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarNavigationItems" }),
                " supplied it on none of the three rows it can render collapsed, so the one state where a row has no label was the state with nothing to supply one.",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "The delay was overridden to 500ms" }),
                " in",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarProvider" }),
                ", with no note saying why; the package's own value is 300, the kit's, and a collapsed rail has the strongest claim on it — the tooltip there is not extra information about the row, it is the name of it. ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("b", { children: "And the header leaned" }),
                ":",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "ps-4 pe-2" }),
                " is correct expanded, but in a 48px rail an asymmetric inset stops being an inset — it put the surviving control's centre on 28 while every nav glyph below centres on 24. Measured after: both on 24.",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("br", {}),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("strong", { className: "font-medium text-ink-body", children: "The catalog is why none of this showed:" }),
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "Components/Sidebar" }),
                " built its header row as a plain",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "div" }),
                " with its own ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "px-2" }),
                " instead of",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarPanelHeader" }),
                " (then ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarBrand" }),
                "), so it stacked an inset on the header's own and had nothing to hide its label with — the product name ran straight across the rail and over the page behind it. A story that does not use the part cannot demonstrate the part."
              ] }),
              n: 72,
              title: "The collapsed rail was never finished",
              why: "Collapsed, an icon is the whole row — and nothing told you what it was. The prop for it had shipped; no row passed it."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Open ☰, press Widen, then Narrow — the sheet stays shut", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                PhoneShell,
                {
                  kit: LIVE,
                  menuButton: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMobileTrigger, {}),
                  widen: true
                }
              ) }),
              afterNote: "the sheet closes when the phone layout ends",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Open ☰, press Widen, then Narrow — the sheet opens itself", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(PhoneShell, { kit: UPSTREAM, menuButton: upstreamMenuButton, widen: true }) }),
              beforeNote: "openMobile stays true behind the rail",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the developers' ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarProvider" }),
                ", ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "Sidebar" }),
                " ",
                "and ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarMobileTrigger" }),
                " (on their own",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "IconButton" }),
                "), vendored unchanged from their 1.4.0 into",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "changes/upstream/Sidebar/" }),
                " — their state, not a replica. The ☰ is given the 18px glyph this package draws, so the glyph is not a second difference."
              ] }),
              files: ["src/components/Sidebar/SidebarProvider.tsx"],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "The window is not resized: Widen and Narrow move",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "sheetBreakpoint" }),
                " to the other side of the window's width, which flips ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "isMobile" }),
                " the way a resize across 1024px does."
              ] }),
              n: 140,
              title: "The sheet outlived the phone layout",
              why: "Widening past the breakpoint left the sheet open, unseen behind the rail, and it sprang back over the page the next time the window narrowed — a drawer nobody opened."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex w-60 flex-col gap-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  ds_Sidebar_exports.SidebarNavItem,
                  {
                    activatable: false,
                    asChild: true,
                    icon: CirclePlus,
                    label: "New chat",
                    children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button" })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  ds_Sidebar_exports.SidebarNavItem,
                  {
                    badge: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Counter_exports.Counter, { size: "sm", children: "3" }),
                    href: "/sources",
                    icon: Database,
                    label: "Data sources"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarNavItem, { href: "/files", icon: Folder, label: "Files" })
              ] }),
              afterNote: "text-start on any element, and a badge at the row's end",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex w-60 flex-col gap-0.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  ds_Sidebar_exports.SidebarNavItem,
                  {
                    activatable: false,
                    asChild: true,
                    className: "text-sm",
                    icon: CirclePlus,
                    label: "New chat",
                    children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("button", { type: "button" })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  ds_Sidebar_exports.SidebarNavItem,
                  {
                    className: "text-sm",
                    href: "/sources",
                    icon: Database,
                    label: "Data sources"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                  ds_Sidebar_exports.SidebarNavItem,
                  {
                    className: "text-sm",
                    href: "/files",
                    icon: Folder,
                    label: "Files"
                  }
                )
              ] }),
              beforeNote: "the button centres its label; no place for a count",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the developers' ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarNavItem" }),
                ", vendored unchanged from their 1.4.0 into ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "changes/upstream/Sidebar/" }),
                ". Their row sets its label at 13px; ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "text-sm" }),
                " is passed through",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "className" }),
                " so the type is not a second difference."
              ] }),
              files: ["src/components/Sidebar/SidebarNavItem.tsx"],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "The badge is the row's description (",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "aria-describedby" }),
                "), so the rail, which has no room to draw it, still says it. An element as ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "icon" }),
                " is not drawn: a component wrapping the same mark sets the same pixels on their row — what changed is what a page has to write."
              ] }),
              n: 142,
              title: "SidebarNavItem — badge, and the label at its icon on a button",
              why: "Their row had nowhere after the label for a count, and on a <button> — a row that acts rather than links — the label sat mid-row, because a button centres its text."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            ChangeCase,
            {
              after: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Hover ☰ — it names itself. Open it — the sheet stays quiet", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                PhoneShell,
                {
                  kit: LIVE,
                  menuButton: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarMobileTrigger, { tooltip: true }),
                  panelTrigger: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ds_Sidebar_exports.SidebarTrigger, { tooltip: true })
                }
              ) }),
              afterNote: "no panel tooltip while isMobile; the ☰ takes tooltip",
              before: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(TryIt, { action: "Hover ☰ — nothing names it. Open it — a tooltip pops over the sheet", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                PhoneShell,
                {
                  kit: UPSTREAM,
                  menuButton: upstreamMenuButton,
                  panelTrigger: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                    ds_Sidebar_exports.SidebarTrigger,
                    {
                      className: "p-0",
                      tooltip: true,
                      variant: "tertiary"
                    }
                  )
                }
              ) }),
              beforeNote: "the panel trigger's tooltip fires on the sheet's focus",
              beforeSource: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "the developers' ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarProvider" }),
                ", ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "Sidebar" }),
                " ",
                "and both triggers — the ☰ on their own ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "IconButton" }),
                " — vendored unchanged from their 1.4.0 into",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "changes/upstream/Sidebar/" }),
                ". Two of their defaults are set to this package's through props, so neither is a second difference: the ☰ glyph at 18px, and the panel trigger",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "tertiary" }),
                " with no padding rather than a filled",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "primary" }),
                "."
              ] }),
              files: [
                "src/components/Sidebar/SidebarTrigger.tsx",
                "src/components/Sidebar/SidebarMobileTrigger.tsx"
              ],
              footnote: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                "Both halves are the phone layout at any window width:",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "sheetBreakpoint" }),
                " is set above it."
              ] }),
              n: 143,
              title: "SidebarTrigger, SidebarMobileTrigger — their tooltips",
              why: "Opening the sheet hands its first control focus, so the panel trigger's tooltip popped up over the sheet with no pointer near it — while the ☰ that opened it had no visible name at all."
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            NoPanel,
            {
              section: 94,
              title: "The product sidebar — Pinned / Recent, the chat row, the promo slot, the compact footer",
              why: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarSection" }),
                ", ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarChatItem" }),
                ",",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarPromo" }),
                ", ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarStat" }),
                " and",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarUser" }),
                " are not in the developers' library at 1.4.0. The section is new parts; they are reviewed in their own stories under Components/Sidebar."
              ] })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            NoPanel,
            {
              section: 139,
              title: "SidebarUser — the rail kept the avatar and lost the name",
              why: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarUser" }),
                " is not in the developers' library at 1.4.0, and the fix — ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "hidden" }),
                " to ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "sr-only" }),
                " — moves no pixel: the name is now there for a screen reader."
              ] })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            NoPanel,
            {
              section: 141,
              title: "SidebarChatItem — the ⋮ where there is no hover, and countLabel",
              why: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarChatItem" }),
                " is not in the developers' library at 1.4.0."
              ] })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
            NoPanel,
            {
              section: 144,
              title: "SidebarStat — asChild",
              why: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "SidebarStat" }),
                " is not in the developers' library at 1.4.0, and ",
                /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Code, { children: "asChild" }),
                " changes the element, not the pixels."
              ] })
            }
          )
        ]
      }
    )
  };

  // src/components/Sidebar/Sidebar.stories.tsx
  var Sidebar_stories_exports2 = {};
  __export(Sidebar_stories_exports2, {
    AppShell: () => AppShell,
    ChatItemStates: () => ChatItemStates,
    ChatItemsOnAPhone: () => ChatItemsOnAPhone,
    CollapsedIcon: () => CollapsedIcon,
    Expanded: () => Expanded,
    FloatingVariant: () => FloatingVariant,
    FooterRows: () => FooterRows,
    InsetVariant: () => InsetVariant,
    LeavingThePhoneLayout: () => LeavingThePhoneLayout,
    MobileOverlay: () => MobileOverlay,
    NestedGroup: () => NestedGroup,
    RowStates: () => RowStates,
    WithPromo: () => WithPromo,
    default: () => Sidebar_stories_default2
  });
  init_define_import_meta_env();
  var import_react5 = __toESM(require_react_shim());
  var import_test = __toESM(require_test());

  // ds-shim:ds:Avatar
  var ds_Avatar_exports = {};
  __export(ds_Avatar_exports, {
    default: () => ds_Avatar_default
  });
  init_define_import_meta_env();
  __reExport(ds_Avatar_exports, __toESM(require_ds_raw()));
  var g5 = window.DevartUI;
  var ds_Avatar_default = g5["Avatar"] !== void 0 ? g5["Avatar"] : g5;

  // ds-shim:ds:DropdownMenu
  var ds_DropdownMenu_exports = {};
  __export(ds_DropdownMenu_exports, {
    default: () => ds_DropdownMenu_default
  });
  init_define_import_meta_env();
  __reExport(ds_DropdownMenu_exports, __toESM(require_ds_raw()));
  var g6 = window.DevartUI;
  var ds_DropdownMenu_default = g6["DropdownMenu"] !== void 0 ? g6["DropdownMenu"] : g6;

  // ds-shim:ds:LinkButton
  var ds_LinkButton_exports = {};
  __export(ds_LinkButton_exports, {
    default: () => ds_LinkButton_default
  });
  init_define_import_meta_env();
  __reExport(ds_LinkButton_exports, __toESM(require_ds_raw()));
  var g7 = window.DevartUI;
  var ds_LinkButton_default = g7["LinkButton"] !== void 0 ? g7["LinkButton"] : g7;

  // ds-shim:ds:PromoCard
  var ds_PromoCard_exports = {};
  __export(ds_PromoCard_exports, {
    default: () => ds_PromoCard_default
  });
  init_define_import_meta_env();
  __reExport(ds_PromoCard_exports, __toESM(require_ds_raw()));
  var g8 = window.DevartUI;
  var ds_PromoCard_default = g8["PromoCard"] !== void 0 ? g8["PromoCard"] : g8;

  // ds-shim:ds:Table
  var ds_Table_exports = {};
  __export(ds_Table_exports, {
    default: () => ds_Table_default
  });
  init_define_import_meta_env();
  __reExport(ds_Table_exports, __toESM(require_ds_raw()));
  var g9 = window.DevartUI;
  var ds_Table_default = g9["Table"] !== void 0 ? g9["Table"] : g9;

  // src/components/Sidebar/Sidebar.stories.tsx
  var import_jsx_runtime10 = __toESM(require_react_shim());
  var StateAwareTrigger = () => {
    const { open } = (0, ds_Sidebar_exports.useSidebar)();
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ds_Sidebar_exports.SidebarTrigger,
      {
        className: "shrink-0",
        label: open ? "Collapse sidebar" : "Expand sidebar",
        size: "xs",
        tooltip: true
      }
    );
  };
  var SidebarStoryHeader = () => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    ds_Sidebar_exports.SidebarPanelHeader,
    {
      logoIcon: (
        // biome-ignore lint/a11y/useValidAnchor: story-only placeholder link
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("a", { "aria-label": "Home", href: "#", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "flex min-w-0 items-center gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Layers, { className: "size-5 shrink-0 text-brand-primary" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
            ds_Typography_exports.Typography,
            {
              className: "truncate group-data-[collapsible=icon]:hidden",
              element: "span",
              textStyle: "title16",
              children: "Insightis"
            }
          )
        ] }) })
      ),
      sidebarTrigger: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StateAwareTrigger, {})
    }
  );
  var NAV_ROWS = [
    { href: "#new", icon: CirclePlus, label: "New Chat", activatable: false },
    { href: "#sources", icon: Database, label: "Data Sources" },
    { href: "#metrics", icon: ChartPie, label: "Metrics" },
    { href: "#files", icon: Folder, label: "Files" }
  ];
  var ProductNav = () => {
    const { state, isMobile } = (0, ds_Sidebar_exports.useSidebar)();
    const isRail = state === "collapsed" && !isMobile;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("nav", { className: "flex shrink-0 flex-col gap-0.5 group-data-[collapsible=icon]:items-center", children: NAV_ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarNavItem, { withTooltip: isRail, ...row }, row.href)) });
  };
  var PINNED = [
    { id: "p1", title: "Message queue", count: 3, countActive: true },
    { id: "p2", title: "Salesforce · Q1 revenue commentary" },
    { id: "p3", title: "HubSpot · onboarding cohort" },
    { id: "p4", title: "churn.csv · deep-dive" }
  ];
  var RECENT = [
    { id: "r1", title: "Jira · first 5 AIINS issues", status: "new" },
    { id: "r2", title: "Generate two charts using random data" },
    { id: "r3", title: "Q3 report.xlsx", status: "loading" }
  ];
  var ChatMenu = ({ pinned }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_DropdownMenu_exports.DropdownMenuItem, { children: pinned ? "Unpin" : "Pin" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_DropdownMenu_exports.DropdownMenuItem, { children: "Rename" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_DropdownMenu_exports.DropdownMenuItem, { variant: "danger", children: "Delete" })
  ] });
  var ChatRows = ({ chats, pinned }) => chats.map((chat) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
    ds_Sidebar_exports.SidebarChatItem,
    {
      "aria-current": chat.id === "p2" ? "page" : void 0,
      count: chat.count,
      countActive: chat.countActive,
      href: `#${chat.id}`,
      isActive: chat.id === "p2",
      menu: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatMenu, { pinned }),
      status: chat.status,
      children: chat.title
    },
    chat.id
  ));
  var SeeAll = () => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_LinkButton_exports.LinkButton, { href: "#chats", children: "See all" });
  var StoryPromo = () => {
    const [visible, setVisible] = (0, import_react5.useState)(true);
    if (!visible) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarPromo, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ds_PromoCard_exports.PromoCard,
      {
        description: "Unlimited sources and 15,000 credits a month",
        href: "#plan",
        icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Sparkles, {}),
        onDismiss: () => setVisible(false),
        title: "Upgrade to Pro"
      }
    ) });
  };
  var ProductSidebar = ({
    showPromo = false,
    ...args
  }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.Sidebar, { ...args, children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(SidebarStoryHeader, {}) }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarContent, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ProductNav, {}),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarSection, { action: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(SeeAll, {}), label: "Pinned", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatRows, { chats: PINNED, pinned: true }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarSection, { action: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(SeeAll, {}), label: "Recent", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatRows, { chats: RECENT, pinned: false }) })
    ] }),
    showPromo ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StoryPromo, {}) : null,
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarFooter, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarStat, { icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Wallet, {}), label: "Balance", value: "9,480 left" }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
        ds_Sidebar_exports.SidebarUser,
        {
          avatar: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Avatar_exports.Avatar, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Avatar_exports.AvatarFallback, { children: "K" }) }),
          meta: showPromo ? "Admin · Free" : "Admin · Pro",
          name: "Kateryna K."
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarRail, {})
  ] });
  var meta2 = {
    title: "Compositions/Sidebar",
    component: ds_Sidebar_exports.Sidebar,
    tags: ["autodocs"],
    parameters: { layout: "fullscreen" },
    args: {
      side: "left",
      variant: "sidebar",
      collapsible: "icon",
      showPromo: false
    },
    argTypes: {
      side: { control: "select", options: ["left", "right"] },
      variant: {
        control: "select",
        options: ["sidebar", "floating", "inset"]
      },
      collapsible: {
        control: "select",
        options: ["offcanvas", "icon", "none"]
      },
      showPromo: {
        name: "Promo card",
        control: "boolean",
        description: "Adds `SidebarPromo` with a `PromoCard` above the footer. The product shows it on a free plan until dismissed; the account row then says `Free`.",
        table: { category: "Story" }
      },
      sheetClassname: { control: false },
      className: { control: false },
      children: { control: false },
      ref: { control: false, table: { disable: true } }
    },
    // Desktop sidebar only renders at >=lg. Give the canvas a fixed height so the
    // fixed-position panel and inset content lay out correctly.
    decorators: [
      (Story) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "h-svh min-h-[32rem] w-full", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Story, {}) })
    ]
  };
  var Sidebar_stories_default2 = meta2;
  var StoryInset = ({
    title = "New chat",
    collapsible = "icon"
  }) => {
    const { isMobile, state } = (0, ds_Sidebar_exports.useSidebar)();
    const hidden = isMobile || collapsible === "offcanvas" && state === "collapsed";
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarInset, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex items-center gap-2 p-4", children: [
      hidden ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarTrigger, { variant: "tertiary" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Typography_exports.Typography, { variant: "h4", children: title })
    ] }) });
  };
  var Expanded = {
    /**
     * The open state lives in the provider and is published as `data-state`, so
     * consumers can style against it. The trigger is the only thing that moves
     * it, and it must move it both ways.
     */
    play: async ({ canvasElement, userEvent }) => {
      const panel = canvasElement.querySelector("[data-state]");
      await (0, import_test.expect)(panel).toHaveAttribute("data-state", "expanded");
      const trigger = canvasElement.querySelector(
        '[data-sidebar="trigger"]'
      );
      await userEvent.click(trigger);
      await (0, import_test.waitFor)(
        () => (0, import_test.expect)(panel).toHaveAttribute("data-state", "collapsed")
      );
      await userEvent.click(trigger);
      await (0, import_test.waitFor)(
        () => (0, import_test.expect)(panel).toHaveAttribute("data-state", "expanded")
      );
    },
    render: (args) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarProvider, { defaultOpen: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ProductSidebar, { ...args }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StoryInset, { collapsible: args.collapsible })
    ] })
  };
  var WithPromo = {
    args: { showPromo: true },
    render: Expanded.render
  };
  var CollapsedIcon = {
    args: { showPromo: true },
    /**
     * `data-collapsible` only carries a value while the panel is actually
     * collapsed — that is what lets a consumer target the icon rail without also
     * matching the expanded panel.
     */
    play: async ({ canvasElement }) => {
      const panel = canvasElement.querySelector("[data-state]");
      await (0, import_test.expect)(panel).toHaveAttribute("data-state", "collapsed");
      await (0, import_test.expect)(panel).toHaveAttribute("data-collapsible", "icon");
      await (0, import_test.expect)(
        (0, import_test.within)(canvasElement).getByRole("button", { name: /^Kateryna K\./ })
      ).toBeInTheDocument();
    },
    render: (args) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarProvider, { defaultOpen: false, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ProductSidebar, { ...args }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StoryInset, { collapsible: args.collapsible })
    ] })
  };
  var FloatingVariant = {
    args: { variant: "floating" },
    render: Expanded.render
  };
  var InsetVariant = {
    args: { variant: "inset" },
    render: (args) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarProvider, { defaultOpen: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ProductSidebar, { ...args }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StoryInset, { collapsible: args.collapsible, title: "Inset content" })
    ] })
  };
  var nestedNavigation = [
    { id: "home", title: "Home", icon: House, url: "/" },
    { id: "search", title: "Search", icon: Search, url: "/search" },
    {
      id: "chats",
      title: "Chats",
      icon: MessageSquare,
      defaultOpen: true,
      items: [
        { id: "c1", title: "Onboarding questions", url: "/chats/1" },
        { id: "c2", title: "Quarterly metrics review", url: "/chats/2" }
      ],
      viewAll: { id: "chats-all", title: "View all", url: "/chats" }
    },
    {
      id: "agents",
      title: "Agents",
      icon: Bot,
      emptyMessage: "No agents yet",
      items: []
    },
    { id: "files", title: "Files", icon: Files, url: "/files" }
  ];
  var NestedGroup = {
    // `showPromo` is a story arg, not a `Sidebar` prop — spread, it lands on the DOM.
    render: ({ showPromo: _showPromo, ...args }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarProvider, { defaultOpen: true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.Sidebar, { ...args, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(SidebarStoryHeader, {}) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarContent, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarNavigationItems, { items: nestedNavigation }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarFooter, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarMenuRow, { icon: Settings, label: "Settings" }) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StoryInset, { collapsible: args.collapsible, title: "Dashboard" })
    ] })
  };
  var AppShell = {
    render: (args) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarProvider, { defaultOpen: true, className: "h-svh min-h-0 overflow-hidden", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ProductSidebar, { ...args }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarInset, { className: "min-h-0", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("header", { className: "flex shrink-0 items-center gap-3 border-stroke border-b px-6 py-4", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarTrigger, { variant: "tertiary" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Typography_exports.Typography, { element: "h1", textStyle: "title20", children: "Connections" }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Button_exports.Button, { className: "ms-auto", size: "sm", variant: "primary", children: "New connection" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-6", children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Typography_exports.Typography, { element: "p", textColor: "secondary", textStyle: "body14", children: "Only this region scrolls. The header stays put and the shell never grows past the viewport." }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ShellTable, {})
        ] })
      ] })
    ] })
  };
  var MobileOverlay = {
    play: async () => {
      const trigger = await (0, import_test.waitFor)(() => {
        const node = document.querySelector(
          '[data-mobile="true"] [data-sidebar="trigger"]'
        );
        (0, import_test.expect)(node).not.toBeNull();
        return node;
      });
      await (0, import_test.expect)(trigger).not.toHaveAttribute("data-state");
    },
    render: (args) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      ds_Sidebar_exports.SidebarProvider,
      {
        className: "h-svh min-h-0 overflow-hidden",
        sheetBreakpoint: ALWAYS_SHEET,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(OpenSheetOnMount, {}),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ProductSidebar, { ...args }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarInset, { className: "min-h-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("header", { className: "flex shrink-0 items-center gap-3 border-stroke border-b px-6 py-4", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarMobileTrigger, { label: "Toggle Sidebar" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Typography_exports.Typography, { element: "h1", textStyle: "title20", children: "Connections" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Button_exports.Button, { className: "ms-auto", size: "sm", variant: "primary", children: "New connection" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-6", children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Typography_exports.Typography, { element: "p", textColor: "secondary", textStyle: "body14", children: "The content keeps the full width under the scrim — nothing reflows when the panel opens, so closing it puts every row back where it was." }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ShellTable, {})
            ] })
          ] })
        ]
      }
    )
  };
  var ALWAYS_SHEET = 99999;
  function OpenSheetOnMount() {
    const { setOpenMobile } = (0, ds_Sidebar_exports.useSidebar)();
    (0, import_react5.useEffect)(() => {
      setOpenMobile(true);
    }, [setOpenMobile]);
    return null;
  }
  var SHELL_ROWS = [
    { name: "Postgres analytics", status: "Connected", rows: "1.2M" },
    { name: "Salesforce", status: "Syncing", rows: "480K" },
    { name: "S3 raw events", status: "Connected", rows: "8.4M" },
    { name: "HubSpot", status: "Error", rows: "—" }
  ];
  function ShellTable() {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Table_exports.Table, { layout: "fixed", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Table_exports.TableHeader, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Table_exports.TableRow, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Table_exports.TableHead, { className: "w-1/2", children: "Source" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Table_exports.TableHead, { className: "w-32", children: "Status" }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Table_exports.TableHead, { className: "w-32 text-right", children: "Rows" })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Table_exports.TableBody, { children: SHELL_ROWS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Table_exports.TableRow, { "data-interactive": true, children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Table_exports.TableCell, { className: "font-medium", children: row.name }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Table_exports.TableCell, { children: row.status }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Table_exports.TableCell, { className: "text-right", children: row.rows })
      ] }, row.name)) })
    ] });
  }
  var NAV_ROW_STATES = [
    { state: "default", className: "", isActive: false },
    { state: "hover", className: "bg-state-hover", isActive: false },
    { state: "pressed", className: "bg-state-pressed", isActive: false },
    { state: "active", className: "", isActive: true }
  ];
  var CHAT_ROW_STATES = NAV_ROW_STATES;
  var StateLabel = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "w-20 shrink-0 self-center font-semibold text-ink-inactive text-xxs uppercase", children });
  var RowStates = {
    parameters: { layout: "padded" },
    decorators: [],
    render: () => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "w-96 rounded-md border border-stroke bg-surface-card p-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarMenu, { children: NAV_ROW_STATES.map(({ state, className, isActive }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarMenuItem, { className: "flex gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
          ds_Sidebar_exports.SidebarMenuButton,
          {
            className: cn("gap-2 px-2", className),
            isActive,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(LayoutDashboard, {}),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "Metrics" })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StateLabel, { children: state })
      ] }, state)) }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarMenuSub, { className: "ms-0 border-0 px-0 ps-0", children: CHAT_ROW_STATES.map(({ state, className, isActive }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(ds_Sidebar_exports.SidebarMenuSubItem, { className: "flex gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          ds_Sidebar_exports.SidebarMenuSubButton,
          {
            className: cn("flex-1", className),
            isActive,
            children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: "Q3 KPI deep-dive" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StateLabel, { children: state })
      ] }, state)) })
    ] }) })
  };
  var queued = (count2, active) => `${count2} messages queued — ${active ? "still sending" : "paused, waiting for you"}`;
  var ChatRowSet = () => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarProvider, { className: "min-h-0", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex w-64 flex-col gap-px rounded-md border border-stroke bg-surface-card p-2", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarChatItem, { href: "#c1", menu: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatMenu, { pinned: false }), children: "Generate two charts using random data" }),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ds_Sidebar_exports.SidebarChatItem,
      {
        href: "#c2",
        menu: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatMenu, { pinned: false }),
        status: "new",
        children: "Jira · first 5 AIINS issues"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ds_Sidebar_exports.SidebarChatItem,
      {
        href: "#c3",
        menu: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatMenu, { pinned: false }),
        status: "loading",
        children: "Q3 report.xlsx"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ds_Sidebar_exports.SidebarChatItem,
      {
        count: 3,
        countActive: true,
        countLabel: queued(3, true),
        href: "#c4",
        menu: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatMenu, { pinned: true }),
        children: "Message queue"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ds_Sidebar_exports.SidebarChatItem,
      {
        count: 2,
        countLabel: queued(2, false),
        href: "#c5",
        menu: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatMenu, { pinned: true }),
        children: "Churn deep-dive, waiting on you"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      ds_Sidebar_exports.SidebarChatItem,
      {
        "aria-current": "page",
        href: "#c6",
        isActive: true,
        menu: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatMenu, { pinned: true }),
        children: "Salesforce · Q1 revenue commentary"
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarChatItem, { count: 4, countLabel: queued(4, false), href: "#c7", children: "A row with no menu" })
  ] }) });
  var ChatItemStates = {
    parameters: { layout: "padded" },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatRowSet, {})
  };
  var ChatItemsOnAPhone = {
    parameters: { layout: "padded" },
    globals: { viewport: { value: "mobile1", isRotated: false } },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ChatRowSet, {})
  };
  var FooterRows = {
    parameters: { layout: "padded" },
    render: () => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarProvider, { className: "min-h-0", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex w-96 flex-col gap-1 rounded-md border border-stroke bg-surface-card p-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "w-56", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarStat, { icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Wallet, {}), label: "Balance", value: "9,480 left" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StateLabel, { children: "button" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "w-56", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          ds_Sidebar_exports.SidebarStat,
          {
            asChild: true,
            icon: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Wallet, {}),
            label: "Balance",
            value: "9,480 left",
            children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {})
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StateLabel, { children: "asChild div" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "w-56", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
          ds_Sidebar_exports.SidebarUser,
          {
            avatar: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Avatar_exports.Avatar, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Avatar_exports.AvatarFallback, { children: "K" }) }),
            meta: "Admin · Free",
            name: "Kateryna K."
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(StateLabel, { children: "user" })
      ] })
    ] }) })
  };
  var NEVER_SHEET = 0;
  var LeavingThePhoneLayout = {
    args: { phoneLayout: true },
    argTypes: {
      phoneLayout: {
        name: "Phone layout",
        control: "boolean",
        description: "Moves `sheetBreakpoint` past the canvas (sheet) or under it (rail) — the window crossing `lg`.",
        table: { category: "Story" }
      }
    },
    render: ({ phoneLayout, ...args }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      ds_Sidebar_exports.SidebarProvider,
      {
        className: "h-svh min-h-0 overflow-hidden",
        sheetBreakpoint: phoneLayout ? ALWAYS_SHEET : NEVER_SHEET,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ProductSidebar, { ...args }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarInset, { className: "min-h-0", children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("header", { className: "flex shrink-0 items-center gap-3 border-stroke border-b px-6 py-4", children: [
            phoneLayout ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Sidebar_exports.SidebarMobileTrigger, { label: "Open sidebar", tooltip: true }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ds_Typography_exports.Typography, { element: "h1", textStyle: "title20", children: "Connections" })
          ] }) })
        ]
      }
    )
  };

  // .design-sync/.cache/previews/Sidebar.tsx
  function compose(S, key) {
    const meta3 = S.default ?? {};
    const st = S[key];
    const args = { ...meta3.args ?? {}, ...st && st.args ? st.args : {} };
    const at = { ...meta3.argTypes ?? {}, ...st && st.argTypes ? st.argTypes : {} };
    for (const k of Object.keys(args)) {
      const m = at[k] && at[k].mapping;
      if (m && typeof m === "object" && args[k] in m) args[k] = m[args[k]];
    }
    const title = typeof meta3.title === "string" ? meta3.title : "";
    const ctx = {
      args,
      name: key,
      title,
      kind: title,
      id: "",
      componentId: "",
      globals: {},
      viewMode: "story",
      parameters: (st && st.parameters) ?? meta3.parameters ?? {}
    };
    let render = null;
    if (st && typeof st.render === "function") render = () => st.render(args, ctx);
    else if (typeof st === "function") render = () => st(args, ctx);
    else if (typeof meta3.render === "function") render = () => meta3.render(args, ctx);
    else {
      const C = st && st.component || meta3.component;
      if (C) render = () => React18.createElement(C, args);
    }
    if (!render) return () => null;
    const decorators = [].concat((st && st.decorators) ?? []).concat(meta3.decorators ?? []);
    return decorators.reduce((inner, dec) => () => {
      const out = dec(inner, ctx);
      return out === void 0 ? inner() : out;
    }, render);
  }
  var Page2 = (
    /* Sidebar */
    compose(Sidebar_stories_exports, "Page")
  );
  var Expanded2 = (
    /* Expanded */
    compose(Sidebar_stories_exports2, "Expanded")
  );
  var WithPromo2 = (
    /* With Promo */
    compose(Sidebar_stories_exports2, "WithPromo")
  );
  var CollapsedIcon2 = (
    /* Collapsed Icon */
    compose(Sidebar_stories_exports2, "CollapsedIcon")
  );
  var FloatingVariant2 = (
    /* Floating Variant */
    compose(Sidebar_stories_exports2, "FloatingVariant")
  );
  var InsetVariant2 = (
    /* Inset Variant */
    compose(Sidebar_stories_exports2, "InsetVariant")
  );
  var NestedGroup2 = (
    /* Nested Group */
    compose(Sidebar_stories_exports2, "NestedGroup")
  );
  var AppShell2 = (
    /* App Shell */
    compose(Sidebar_stories_exports2, "AppShell")
  );
  var MobileOverlay2 = (
    /* Mobile Overlay */
    compose(Sidebar_stories_exports2, "MobileOverlay")
  );
  var RowStates2 = (
    /* Row States */
    compose(Sidebar_stories_exports2, "RowStates")
  );
  var ChatItemStates2 = (
    /* Chat Item States */
    compose(Sidebar_stories_exports2, "ChatItemStates")
  );
  var ChatItemsOnAPhone2 = (
    /* Chat Items On A Phone */
    compose(Sidebar_stories_exports2, "ChatItemsOnAPhone")
  );
  var FooterRows2 = (
    /* Footer Rows */
    compose(Sidebar_stories_exports2, "FooterRows")
  );
  var LeavingThePhoneLayout2 = (
    /* Leaving The Phone Layout */
    compose(Sidebar_stories_exports2, "LeavingThePhoneLayout")
  );
  return __toCommonJS(Sidebar_exports);
})();
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/bot.js:
lucide-react/dist/esm/icons/chart-pie.js:
lucide-react/dist/esm/icons/chevrons-up-down.js:
lucide-react/dist/esm/icons/circle-plus.js:
lucide-react/dist/esm/icons/database.js:
lucide-react/dist/esm/icons/files.js:
lucide-react/dist/esm/icons/folder.js:
lucide-react/dist/esm/icons/house.js:
lucide-react/dist/esm/icons/layers.js:
lucide-react/dist/esm/icons/layout-dashboard.js:
lucide-react/dist/esm/icons/message-square.js:
lucide-react/dist/esm/icons/search.js:
lucide-react/dist/esm/icons/settings.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/users.js:
lucide-react/dist/esm/icons/wallet.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.562.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
