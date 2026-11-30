// 置顶区「读系统数据」的单元测试：验证置顶名单来自宿主 store（workspaces.pinnedSessionIds
// + sessions.byId），而不是扫已渲染的 DOM。运行：node test/pins.test.mjs
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const file = join(here, "..", "client.js");
const src = readFileSync(file, "utf8");

// 1) 用假的 ModuleLoader 捕获工厂，抽出可测函数
let factory = null;
globalThis.window = { __ModuleLoader__: { load: (opts) => { factory = opts.factory; } } };
// 最小 document 兜底（storePinnedRows 不碰 DOM，但模块顶层/其他分支可能需要）
globalThis.document = {
  querySelectorAll: () => [],
  querySelector: () => null,
  getElementById: () => null,
  createElement: () => ({ style: {}, setAttribute() {}, appendChild() {}, addEventListener() {} }),
  body: { setAttribute() {}, removeAttribute() {}, getAttribute: () => null, hasAttribute: () => false },
  head: { appendChild() {} },
};
globalThis.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };

// eslint-disable-next-line no-eval
eval(src.replace(/^\s*window\.__ModuleLoader__\.load\(/m, "window.__ModuleLoader__.load("));
const fakeRequire = (name) => (name === "react" ? {} : {});
const mod = factory(fakeRequire);
const T = mod.__test__;

let pass = 0, fail = 0;
function eq(a, b, msg) {
  const ok = JSON.stringify(a) === JSON.stringify(b);
  if (ok) { pass++; console.log("  ✓ " + msg); }
  else { fail++; console.error("  ✗ " + msg + "\n     期望 " + JSON.stringify(b) + "\n     实际 " + JSON.stringify(a)); }
}

// 构造假 ctx：只提供 get(name)
function makeCtx(services) { return { get: (n) => services[n], ...services }; }

// --- 用例1：基础——按置顶顺序给出「session:<id> / 标题」
T.setPinsCtx(makeCtx({
  workspaces: { pinnedSessionIds: ["b", "a"], archivedSessionIds: [] },
  sessions: { byId: { a: { title: "甲" }, b: { title: "乙" } } },
}));
eq(T.storePinnedRows(), [
  { key: "session:b", title: "乙" },
  { key: "session:a", title: "甲" },
], "按置顶顺序返回（最近置顶在前），标题取自 sessions.byId");

// --- 用例2：过滤——subagent / blank / 已归档 / 无 summary / 空标题 都跳过
T.setPinsCtx(makeCtx({
  workspaces: { pinnedSessionIds: ["keep", "sub", "blanked", "arch", "gone", "notitle"], archivedSessionIds: ["arch"] },
  sessions: { byId: {
    keep: { title: "保留" },
    sub: { title: "子代理", origin: "subagent" },
    blanked: { title: "空白", blank: true },
    arch: { title: "已归档" },
    notitle: { title: "   " },
  } },
}));
eq(T.storePinnedRows(), [{ key: "session:keep", title: "保留" }], "subagent/blank/已归档/无summary/空标题 全部过滤");

// --- 用例3：会话尚未加载（byId 为空）→ 返回 null，交给 DOM 兜底
T.setPinsCtx(makeCtx({
  workspaces: { pinnedSessionIds: ["a"], archivedSessionIds: [] },
  sessions: { byId: {} },
}));
eq(T.storePinnedRows(), null, "byId 为空时返回 null（触发 DOM 兜底）");

// --- 用例4：没有 workspaces 服务 → null
T.setPinsCtx(makeCtx({ sessions: { byId: { a: { title: "甲" } } } }));
eq(T.storePinnedRows(), null, "缺 workspaces 服务时返回 null");

// --- 用例5：pinnedSessionIds 改用 list 快照回退
T.setPinsCtx(makeCtx({
  workspaces: { list: { getSnapshot: () => ({ pinnedSessionIds: ["z"], archivedSessionIds: [] }) } },
  sessions: { byId: { z: { title: "Z" } } },
}));
eq(T.storePinnedRows(), [{ key: "session:z", title: "Z" }], "pinnedSessionIds 可从 list 快照回退读取");

// --- 用例6：rowId 解析
eq(T.rowId("session:abc"), "abc", "rowId 去掉 session: 前缀");
eq(T.rowId("abc"), "abc", "rowId 对非前缀原样返回");

// --- 用例7：运行状态 isSessionRunning（来自 uiSession.sessionStatus 快照 Map<id,{running}>）
T.setPinsCtx(makeCtx({
  uiSession: { sessionStatus: { getSnapshot: () => new Map([["r1", { running: true }], ["r2", { running: false }]]) } },
}));
eq(T.isSessionRunning("r1"), true, "isSessionRunning：running=true 返回 true");
eq(T.isSessionRunning("r2"), false, "isSessionRunning：running=false 返回 false");
eq(T.isSessionRunning("nope"), false, "isSessionRunning：未知 id 返回 false");

// --- 用例8：置顶区自定义顺序（orderPinnedRows / movePinOrder，纯函数）
const rows = [
  { key: "session:a", title: "甲" },
  { key: "session:b", title: "乙" },
  { key: "session:c", title: "丙" },
];
eq(T.orderPinnedRows(rows, []).map((r) => r.key), ["session:a", "session:b", "session:c"], "没有自定义顺序时按宿主顺序");
eq(T.orderPinnedRows(rows, ["c", "a", "b"]).map((r) => r.key), ["session:c", "session:a", "session:b"], "按存下来的 id 顺序重排");
eq(T.orderPinnedRows(rows, ["c"]).map((r) => r.key), ["session:c", "session:a", "session:b"], "顺序里没出现的保持宿主顺序接在后面");
eq(T.orderPinnedRows(rows, ["x", "b", "a", "c"]).map((r) => r.key), ["session:b", "session:a", "session:c"], "已不存在的 id 被忽略");
eq(T.orderPinnedRows([], ["a"]), [], "空名单返回空");
eq(T.orderPinnedRows(null, ["a"]), [], "null 名单返回空");

eq(T.movePinOrder(["a", "b", "c"], "b", { mode: "top" }), ["b", "a", "c"], "移到最上");
eq(T.movePinOrder(["a", "b", "c"], "b", { mode: "bottom" }), ["a", "c", "b"], "移到最下");
eq(T.movePinOrder(["a", "b", "c"], "b", { mode: "up" }), ["b", "a", "c"], "上移一位");
eq(T.movePinOrder(["a", "b", "c"], "b", { mode: "down" }), ["a", "c", "b"], "下移一位");
eq(T.movePinOrder(["a", "b", "c"], "a", { mode: "up" }), ["a", "b", "c"], "已在最上时上移不变");
eq(T.movePinOrder(["a", "b", "c"], "c", { mode: "down" }), ["a", "b", "c"], "已在最下时下移不变");
eq(T.movePinOrder(["a", "b", "c"], "c", { before: "a" }), ["c", "a", "b"], "拖到某行之前（before）");
eq(T.movePinOrder(["a", "b", "c"], "a", { before: "c" }), ["b", "a", "c"], "拖到某行之前插在它前面");
eq(T.movePinOrder(["a", "b", "c"], "a", { after: "c" }), ["b", "c", "a"], "拖到某行之后（after）");
eq(T.movePinOrder(["a", "b", "c"], "c", { after: "a" }), ["a", "c", "b"], "拖到某行之后插在它后面");
eq(T.movePinOrder(["a", "b", "c"], "a", { after: "a" }), ["a", "b", "c"], "after 指向自己时顺序不变");
eq(T.movePinOrder(["a", "b", "c"], "b", { before: "b" }), ["a", "b", "c"], "before 指向自己时顺序不变");
eq(T.movePinOrder(["a", "b", "c"], "zzz", { mode: "top" }), ["a", "b", "c"], "未知 id 不改顺序");
eq(T.movePinOrder(null, "a", { mode: "top" }), [], "null 输入返回空数组");

// 存/读顺序：localStorage stub 不存值，这里换成能存的假实现验证往返
const store = {};
const realLS = globalThis.localStorage;
globalThis.localStorage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } };
T.writePinOrder(["b", "a"]);
eq(T.readPinOrder(), ["b", "a"], "顺序写入后能读回（键 cherryPinsOrder）");
eq(Object.keys(store), ["cherryPinsOrder"], "顺序存在 cherryPinsOrder 键下");
globalThis.localStorage = realLS;

T.setPinsCtx(null);

console.log(`\n置顶区单元测试：${pass} 通过 / ${fail} 失败`);
if (fail) process.exit(1);
