/* @ds-bundle: {"namespace":"ChessSite","components":[{"name":"EvalBar","sourcePath":"components/general/EvalBar/EvalBar.jsx"},{"name":"GameHeader","sourcePath":"components/general/GameHeader/GameHeader.jsx"},{"name":"MoveList","sourcePath":"components/general/MoveList/MoveList.jsx"},{"name":"TimerBar","sourcePath":"components/general/TimerBar/TimerBar.jsx"}],"sourceHashes":{"components/general/EvalBar/EvalBar.jsx":"31a63f20660a","components/general/EvalBar/EvalBar.d.ts":"28743c570d2d","components/general/EvalBar/EvalBar.prompt.md":"f016ea0530ee","components/general/GameHeader/GameHeader.jsx":"e2a64628f722","components/general/GameHeader/GameHeader.d.ts":"968f90459274","components/general/GameHeader/GameHeader.prompt.md":"61b1dd614d6a","components/general/MoveList/MoveList.jsx":"159f95270539","components/general/MoveList/MoveList.d.ts":"2b14389ba296","components/general/MoveList/MoveList.prompt.md":"b415f26e8f43","components/general/TimerBar/TimerBar.jsx":"e7121f644111","components/general/TimerBar/TimerBar.d.ts":"b5a24b3b71d7","components/general/TimerBar/TimerBar.prompt.md":"c9f1c3249cfe"},"inlinedExternals":["clsx","lucide-react"],"builtBy":"cc-design-sync"} */
"use strict";
var ChessSite = (() => {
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
      function jsx(t, p, k) {
        return R.createElement(t, k === void 0 ? p : Object.assign({ key: k }, p));
      }
      module.exports = R;
      module.exports.jsx = jsx;
      module.exports.jsxs = jsx;
      module.exports.jsxDEV = jsx;
      module.exports.Fragment = R.Fragment;
    }
  });

  // ds-lib/components/ds-index.js
  var ds_index_exports = {};
  __export(ds_index_exports, {
    EvalBar: () => EvalBar,
    GameHeader: () => GameHeader,
    MoveList: () => MoveList,
    TimerBar: () => TimerBar
  });
  init_define_import_meta_env();

  // ds-lib/components/EvalBar.js
  init_define_import_meta_env();
  var import_jsx_runtime = __toESM(require_react_shim());

  // ../node_modules/clsx/dist/clsx.mjs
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
  var clsx_default = clsx;

  // ds-lib/components/EvalBar.js
  function parseScore(value) {
    if (!value)
      return 0;
    const text = value.trim();
    if (!text)
      return 0;
    if (text.includes("M")) {
      const sign = text.startsWith("-") ? -1 : 1;
      return sign * 10;
    }
    const numeric = Number(text);
    if (!Number.isFinite(numeric))
      return 0;
    return Math.max(-10, Math.min(10, numeric));
  }
  function EvalBar({ score, perspective = "white", className }) {
    const whiteAdvantage = parseScore(score);
    const whitePercent = (whiteAdvantage + 10) / 20 * 100;
    const displayPercent = perspective === "white" ? whitePercent : 100 - whitePercent;
    const safePercent = Math.max(0, Math.min(100, displayPercent));
    const displayScore = score || "0.00";
    return (0, import_jsx_runtime.jsxs)("div", { className: clsx_default("flex h-full min-h-[360px] flex-col items-center gap-2", className), children: [(0, import_jsx_runtime.jsx)("div", { className: "rounded-md border border-white/15 bg-white/10 px-2 py-1 text-xs font-semibold text-slate-100", children: displayScore }), (0, import_jsx_runtime.jsxs)("div", { className: "relative w-6 flex-1 overflow-hidden rounded-full border border-white/20 bg-slate-900/80 shadow-inner", children: [(0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-0 left-0 right-0 bg-white transition-all duration-300", style: { height: `${safePercent}%` } }), (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/25" })] }), (0, import_jsx_runtime.jsx)("div", { className: "text-[10px] uppercase tracking-wide text-slate-400", children: "Eval" })] });
  }

  // ds-lib/components/GameHeader.js
  init_define_import_meta_env();
  var import_jsx_runtime2 = __toESM(require_react_shim());

  // ../node_modules/lucide-react/dist/esm/lucide-react.js
  init_define_import_meta_env();

  // ../node_modules/lucide-react/dist/esm/createLucideIcon.js
  init_define_import_meta_env();
  var import_react2 = __toESM(require_react_shim());

  // ../node_modules/lucide-react/dist/esm/shared/src/utils.js
  init_define_import_meta_env();
  var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
  var mergeClasses = (...classes) => classes.filter((className, index, array) => {
    return Boolean(className) && array.indexOf(className) === index;
  }).join(" ");

  // ../node_modules/lucide-react/dist/esm/Icon.js
  init_define_import_meta_env();
  var import_react = __toESM(require_react_shim());

  // ../node_modules/lucide-react/dist/esm/defaultAttributes.js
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

  // ../node_modules/lucide-react/dist/esm/Icon.js
  var Icon = (0, import_react.forwardRef)(
    ({
      color = "currentColor",
      size = 24,
      strokeWidth = 2,
      absoluteStrokeWidth,
      className = "",
      children,
      iconNode,
      ...rest
    }, ref) => {
      return (0, import_react.createElement)(
        "svg",
        {
          ref,
          ...defaultAttributes,
          width: size,
          height: size,
          stroke: color,
          strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
          className: mergeClasses("lucide", className),
          ...rest
        },
        [
          ...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)),
          ...Array.isArray(children) ? children : [children]
        ]
      );
    }
  );

  // ../node_modules/lucide-react/dist/esm/createLucideIcon.js
  var createLucideIcon = (iconName, iconNode) => {
    const Component = (0, import_react2.forwardRef)(
      ({ className, ...props }, ref) => (0, import_react2.createElement)(Icon, {
        ref,
        iconNode,
        className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
        ...props
      })
    );
    Component.displayName = `${iconName}`;
    return Component;
  };

  // ../node_modules/lucide-react/dist/esm/icons/eye.js
  init_define_import_meta_env();
  var Eye = createLucideIcon("Eye", [
    ["path", { d: "M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z", key: "rwhkz3" }],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
  ]);

  // ../node_modules/lucide-react/dist/esm/icons/trophy.js
  init_define_import_meta_env();
  var Trophy = createLucideIcon("Trophy", [
    ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
    ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
    ["path", { d: "M4 22h16", key: "57wxv0" }],
    ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
    ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
    ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
  ]);

  // ds-lib/components/GameHeader.js
  function GameHeader({ game }) {
    return (0, import_jsx_runtime2.jsxs)("div", { className: "mb-4 flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-100", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-3", children: [(0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col", children: [(0, import_jsx_runtime2.jsx)("span", { className: "font-semibold", children: game.players.white.username }), (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs text-slate-400", children: ["White \u2022 ", game.players.white.rating] })] }), (0, import_jsx_runtime2.jsx)("div", { className: "text-xs uppercase tracking-wide text-slate-500", children: "vs" }), (0, import_jsx_runtime2.jsxs)("div", { className: "flex flex-col text-right", children: [(0, import_jsx_runtime2.jsx)("span", { className: "font-semibold", children: game.players.black.username }), (0, import_jsx_runtime2.jsxs)("span", { className: "text-xs text-slate-400", children: ["Black \u2022 ", game.players.black.rating] })] })] }), (0, import_jsx_runtime2.jsxs)("div", { className: "flex items-center gap-3 text-xs text-slate-300", children: [(0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex items-center gap-1 rounded-full bg-primary/20 px-3 py-1 text-primary", children: [(0, import_jsx_runtime2.jsx)(Trophy, { size: 14 }), " ", game.timeControl.label || game.timeControl.code] }), (0, import_jsx_runtime2.jsxs)("span", { className: "inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1", children: [(0, import_jsx_runtime2.jsx)(Eye, { size: 14 }), " Training mode"] })] })] });
  }

  // ds-lib/components/MoveList.js
  init_define_import_meta_env();
  var import_jsx_runtime3 = __toESM(require_react_shim());
  function MoveList({ moves }) {
    const pairs = [];
    for (let i = 0; i < moves.length; i += 2) {
      pairs.push(moves.slice(i, i + 2));
    }
    return (0, import_jsx_runtime3.jsxs)("div", { className: "h-64 overflow-y-auto rounded-2xl border border-white/5 bg-white/5 p-3 text-sm text-slate-100", children: [pairs.map((pair, idx) => (0, import_jsx_runtime3.jsxs)("div", { className: "flex gap-3 py-1", children: [(0, import_jsx_runtime3.jsxs)("div", { className: "w-8 text-slate-400", children: [idx + 1, "."] }), (0, import_jsx_runtime3.jsx)("div", { className: "flex-1 text-white", children: pair[0]?.san }), (0, import_jsx_runtime3.jsx)("div", { className: "flex-1 text-white", children: pair[1]?.san })] }, idx)), moves.length === 0 && (0, import_jsx_runtime3.jsx)("div", { className: "text-center text-slate-400", children: "No moves yet" })] });
  }

  // ds-lib/components/TimerBar.js
  init_define_import_meta_env();
  var import_jsx_runtime4 = __toESM(require_react_shim());
  var import_react3 = __toESM(require_react_shim());
  function format(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1e3));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60).toString().padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return hours > 0 ? `${hours}:${minutes}:${seconds}` : `${minutes}:${seconds}`;
  }
  function TimerBar({ value, active, lastMoveAt, label }) {
    const [display, setDisplay] = import_react3.default.useState(value);
    import_react3.default.useEffect(() => {
      setDisplay(value);
      if (!active)
        return;
      const baseline = value;
      const startedAt = lastMoveAt || Date.now();
      let raf = 0;
      const tick = () => {
        const elapsed = Date.now() - startedAt;
        setDisplay(Math.max(0, baseline - elapsed));
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }, [active, lastMoveAt, value]);
    return (0, import_jsx_runtime4.jsxs)("div", { className: clsx_default("flex items-center justify-between rounded-2xl border px-4 py-3", active ? "border-emerald-400/50 bg-emerald-500/15 text-white shadow-glow" : "border-white/10 bg-white/5 text-slate-100"), children: [(0, import_jsx_runtime4.jsx)("span", { className: "text-sm font-semibold uppercase tracking-wide text-slate-300", children: label || (active ? "Your clock" : "Opponent") }), (0, import_jsx_runtime4.jsx)("span", { className: "tabular-nums text-3xl font-black leading-none", children: format(display) })] });
  }
  return __toCommonJS(ds_index_exports);
})();
/*! Bundled license information:

lucide-react/dist/esm/shared/src/utils.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/eye.js:
lucide-react/dist/esm/icons/trophy.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.384.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
window.ChessSite=ChessSite.__dsMainNs?Object.assign({},ChessSite,ChessSite.__dsMainNs,{__dsMainNs:undefined}):ChessSite;
