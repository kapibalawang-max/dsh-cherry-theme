// 设置与清理的行为测试（不是字符串匹配）：直接跑真实函数，验证
// ① 出厂值全量回滚 ② 存储失败能被调用方看见 ③ 卸载清理真的清干净。
// 运行：node test/settings.test.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const src = readFileSync(join(here, "..", "client.js"), "utf8");

let factory = null;
globalThis.window = { __ModuleLoader__: { load: (opts) => { factory = opts.factory; } } };

// 可注入失败的 localStorage，用来验证「存不下」会被如实返回
let storeQuota = Infinity;
const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => {
    if (String(v).length > storeQuota) { const e = new Error("QuotaExceededError"); e.name = "QuotaExceededError"; throw e; }
    mem.set(k, String(v));
  },
  removeItem: (k) => mem.delete(k),
};

// 假 body：记录属性与自定义变量，供 clearPaint 验证
const attrs = new Map([["data-cherry-skin", ""], ["data-cherry-actions", "on"], ["class", "x"]]);
const styleProps = new Map([["--cherry-sidebar-w", "266px"], ["--cherry-radius", "12px"]]);
const fakeBody = {
  get attributes() { return [...attrs.entries()].map(([name, value]) => ({ name, value })); },
  get style() {
    const arr = [...styleProps.keys()];
    arr.removeProperty = (n) => styleProps.delete(n);
    return arr;
  },
  getAttribute: (n) => (attrs.has(n) ? attrs.get(n) : null),
  setAttribute: (n, v) => attrs.set(n, String(v)),
  removeAttribute: (n) => attrs.delete(n),
  hasAttribute: (n) => attrs.has(n),
};
globalThis.document = {
  body: fakeBody,
  documentElement: { getAttribute: () => "zh-CN" },
  querySelectorAll: () => [],
  querySelector: () => null,
  getElementById: () => null,
  createElement: () => ({ style: { setProperty() {} }, setAttribute() {}, appendChild() {}, addEventListener() {} }),
  head: { appendChild() {} },
};
try { Object.defineProperty(globalThis, "navigator", { value: { language: "zh-CN" }, configurable: true }); } catch (e) { /* node 已内置 navigator */ }
globalThis.Image = class { set src(_v) {} };

// eslint-disable-next-line no-eval
eval(src.replace(/^\s*window\.__ModuleLoader__\.load\(/m, "window.__ModuleLoader__.load("));
const mod = factory((name) => (name === "react" ? {} : {}));
const T = mod.__test__;

let pass = 0, fail = 0;
function ok(cond, msg, extra) {
  if (cond) { pass++; console.log("  ✓ " + msg); }
  else { fail++; console.error("  ✗ " + msg + (extra ? "\n     " + extra : "")); }
}

// 1) 出厂值包含全部可改字段（新增字段忘了加进默认值会在这里红）
const D = T.CHERRY_DEFAULTS;
const required = ["radius", "accent", "tabs", "actions", "tick", "meAvatar", "pins", "convWidth",
  "runIcon", "brandName", "brandLogo", "roleName"];
for (const k of required) ok(Object.prototype.hasOwnProperty.call(D, k), "出厂值含字段 " + k);
ok(Object.isFrozen(D), "出厂值不可被就地改动");

// 2) 恢复默认：把每个字段都改一遍，再全量回滚，必须逐字段回到出厂值
const dirty = { ...D, radius: "lg", accent: "indigo", tabs: false, actions: false, tick: false,
  meAvatar: false, pins: false, convWidth: "full", runIcon: "🍒",
  brandName: "自定义", brandLogo: "data:image/png;base64,AAA", roleName: "小樱" };
T.saveCherrySettings(dirty);
const backToDefault = { ...T.CHERRY_DEFAULTS };
T.saveCherrySettings(backToDefault);
const loaded = T.loadCherrySettings();
for (const k of required) ok(JSON.stringify(loaded[k]) === JSON.stringify(D[k]), "恢复默认后 " + k + " 回到出厂值", JSON.stringify(loaded[k]));

// 3) 存储失败要能被看见（以前异常被吞，大图静默存不进去）
storeQuota = 100;
const bigSave = T.saveCherrySettings({ ...D, brandLogo: "data:image/png;base64," + "A".repeat(500) });
ok(bigSave === false, "超出配额时 saveCherrySettings 返回 false");
storeQuota = Infinity;
const smallSave = T.saveCherrySettings({ ...D });
ok(smallSave === true, "正常保存时返回 true");

// 4) 卸载清理：data-cherry-* 与 --cherry-* 全部清掉，非皮肤的 class 保留
// 侧栏拉手是挂在 body 上的固定层，卸载必须摘掉（否则变成能调宿主折叠的透明按钮）
let pullRemoved = false;
const fakePull = { parentNode: { removeChild: () => { pullRemoved = true; } } };
const origGetById = document.getElementById;
document.getElementById = (id) => (id === "cherrySidebarPull" ? fakePull : null);
T.clearPaint();
document.getElementById = origGetById;
ok(pullRemoved, "卸载时把侧栏拉手从文档里摘掉");
ok(attrs.has("class"), "非皮肤属性（class）保留");
ok(![...attrs.keys()].some((k) => k.startsWith("data-cherry-")), "data-cherry-* 全部清除", [...attrs.keys()].join(","));
ok(styleProps.size === 0, "--cherry-* 变量全部清除", [...styleProps.keys()].join(","));

// 5) 文案：中英两套都覆盖到新增的 aria 文案
ok(T.tx("resizeSidebar").length > 0 && T.tx("resizeSidebar") !== "resizeSidebar", "调整侧栏宽度有中文文案");
ok(T.tx("saveFailed").length > 0 && T.tx("saveFailed") !== "saveFailed", "保存失败有可见文案");
ok(T.tx("restoreIcons", { n: 3 }).indexOf("3") >= 0, "恢复图标文案带上数量");

console.log("\n设置与清理测试：" + pass + " 通过 / " + fail + " 失败");
process.exit(fail ? 1 : 0);
