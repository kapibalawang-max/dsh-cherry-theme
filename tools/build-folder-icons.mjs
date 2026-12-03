#!/usr/bin/env node
// 【留档】当前皮肤已交还宿主的文件夹图标，client.js 里没有这段覆盖了，
// --write 会报「没找到要替换的图标样式段」并退出，这是预期行为。
// 想再用自绘图标时，先把上面那行「目录图标交还宿主」的注释换回这段样式再跑。
//
// 扁平「窗口」工作区目录图标：一个真源，生成三样东西
//   1) client.js 里的图标样式段（--write）
//   2) 设计预览页 design/folder-icons-window.html（--preview，静态内联 SVG）
//   3) base64 体积报告（无参数）
//
// 图形是一个带标题栏的窗口，扁平画法：一根圆角描边 + 一条实心标题栏。
// 收起是中性灰，展开整只变强调色；颜色层跟着 CSS 变量走，
// 所以灰图只画形状，强调色由 client.js 里一层同形状的 mask 填 var(--cherry-accent) 叠上去。
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

/* ---------------- 形状：24 网格里的窗口 ---------------- */
const WIN =
  "M6.3 4.4h11.4a3.3 3.3 0 0 1 3.3 3.3v8.8a3.3 3.3 0 0 1-3.3 3.3H6.3a3.3 3.3 0 0 1-3.3-3.3V7.7a3.3 3.3 0 0 1 3.3-3.3Z";
/* 标题栏：上沿跟外框圆角走，下沿平齐 */
const BAND = "M3 7.7a3.3 3.3 0 0 1 3.3-3.3h11.4a3.3 3.3 0 0 1 3.3 3.3v2.4H3Z";

const FRAME_W = 1.5;

/* 扁平：一根描边 + 一块实心，没有渐变、高光、投影 */
const F = {
  light: { ink: "rgba(20,20,25,.52)" },
  dark: { ink: "rgba(255,255,255,.56)" }
};

const mark = (color, hex) =>
  `<path d="${WIN}" fill="none" stroke="${color}" stroke-width="${FRAME_W}" stroke-linejoin="round"/>`
  + `<path d="${BAND}" fill="${color}"/>`;

export function icon(scheme, ns = "f", size) {
  const f = F[scheme];
  const attrs = size ? ` width="${size}" height="${size}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"${attrs}>${mark(f.ink)}</svg>`;
}

const b64 = (svg) => Buffer.from(svg, "utf8").toString("base64");

export const ICONS = {
  light: b64(icon("light")),
  dark: b64(icon("dark")),
  mask: b64(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${mark("#000")}</svg>`)
};

const SEL = 'body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"]';
const DARK = 'body[data-cherry-skin][data-ds-dark-theme] [class*="sidebarCol"] [class*="projectRow"]';
const OPEN = [
  `${SEL} [class*="folder"]:has(svg[data-icon*="open"])`,
  `${SEL}[aria-expanded="true"] [class*="folder"]`,
  `body[data-cherry-skin] [class*="sidebarCol"] [role="treeitem"][aria-expanded="true"] [class*="folder"]`,
  `body[data-cherry-skin] [class*="sidebarCol"] [class*="folderActive"]`
];

export function cssBlock() {
  return `/* 目录图标：扁平窗口。图形不再是文件夹，是一个带标题栏的小窗口：
   一根 1.5 的圆角描边 + 一条实心标题栏，纯色，没有渐变、高光和投影。
   收起是中性灰，展开时同形状的强调色层压上去，整只变红。 */
${SEL} [class*="folder"] {
  position: relative !important;
}
${SEL} [class*="folder"] > svg {
  display: none !important;
}
${SEL} [class*="folder"]::before,
${SEL} [class*="folder"]::after {
  content: "" !important;
  position: absolute !important;
  left: 50% !important;
  top: 50% !important;
  width: 18px !important;
  height: 18px !important;
  margin: -9px 0 0 -9px !important;
  background-repeat: no-repeat !important;
  background-position: center !important;
  background-size: 18px 18px !important;
  transition: opacity var(--cherry-dur-fast) var(--cherry-ease-out);
}
${SEL} [class*="folder"]::before {
  background-image: url("data:image/svg+xml;base64,${ICONS.light}") !important;
  z-index: 1;
}
${DARK} [class*="folder"]::before {
  background-image: url("data:image/svg+xml;base64,${ICONS.dark}") !important;
}
${SEL} [class*="folder"]::after {
  background-color: var(--cherry-accent) !important;
  -webkit-mask-image: url("data:image/svg+xml;base64,${ICONS.mask}") !important;
  mask-image: url("data:image/svg+xml;base64,${ICONS.mask}") !important;
  -webkit-mask-size: 18px 18px !important;
  mask-size: 18px 18px !important;
  -webkit-mask-position: center !important;
  mask-position: center !important;
  -webkit-mask-repeat: no-repeat !important;
  mask-repeat: no-repeat !important;
  opacity: 0;
  z-index: 2;
}
${OPEN.map((s) => `${s}::after`).join(',\n')} {
  opacity: 1;
}
@media (prefers-reduced-motion: reduce) {
  ${SEL} [class*="folder"]::before,
  ${SEL} [class*="folder"]::after { transition: none; }
}
`;
}

/* ---------------- 预览页 ---------------- */
let n = 0;
const ic = (scheme, size) => icon(scheme, "p" + ++n, size || 18);

function page() {
  const G = { light: `url("data:image/svg+xml;base64,${ICONS.light}")`, dark: `url("data:image/svg+xml;base64,${ICONS.dark}")` };
  const MASK = `url("data:image/svg+xml;base64,${ICONS.mask}")`;

  const icon_ = (dark, open, size) =>
    `<span class="ic${dark ? " ic--dark" : ""}${open ? " is-open" : ""}" style="--sz:${size || 18}px"></span>`;

  const row = (opts) =>
    `<div class="row${opts.hover ? " is-hover" : ""}">`
    + icon_(opts.dark, opts.open)
    + `<span class="name">${opts.name}</span>`
    + (opts.dot ? `<span class="dot"></span>` : "")
    + `</div>`;

  const view = (dark) =>
    `<div class="view${dark ? " view--dark" : ""}">`
    + `<div class="sect">工作区</div>`
    + row({ name: "原生皮肤", dark })
    + row({ name: "樱桃皮肤", open: true, dot: true, dark })
    + `<div class="row is-sub"><span class="name">左边栏图标改版</span></div>`
    + `<div class="row is-sub"><span class="name">皮肤细节调整</span></div>`
    + row({ name: "补贴看板", hover: true, dark })
    + `</div>`;

  const states = (dark) =>
    `<div class="states${dark ? " is-dark" : ""}">`
    + `<div class="st">${icon_(dark, false)}<span>收起</span></div>`
    + `<div class="st">${icon_(dark, true)}<span>展开</span></div>`
    + `</div>`;

  const zoom = [[false, false, "浅 收起"], [false, true, "浅 展开"], [true, false, "深 收起"], [true, true, "深 展开"]]
    .map(([dark, open, label]) =>
      `<div class="zoom__cell${dark ? " is-dark" : ""}">${icon_(dark, open, 96)}<span class="px">${label}</span></div>`)
    .join("");

  const sizeRow = (dark) =>
    [12, 14, 16, 18, 20, 24, 32]
      .map((px) => `<div class="s">${icon_(dark, false, px)}<span>${px}</span></div>`)
      .join("");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>目录图标 扁平窗口</title>
<style>
  :root{
    --page:#f4f4f5; --card:#ffffff; --line:rgba(20,20,25,.10);
    --ink:#17171a; --ink-2:#5f5f68; --ink-3:#8a8a93;
    --accent:#ee5a4d; --accent-d:#ff5a4d;
    --chrome:#f1f1f1; --row-hover:rgba(15,17,21,.06);
    --chrome-d:#17171a; --row-hover-d:rgba(255,255,255,.07);
  }
  *{box-sizing:border-box}
  html,body{margin:0}
  body{background:var(--page); color:var(--ink);
    font:400 13px/1.5 -apple-system,"PingFang SC","Helvetica Neue",Arial,sans-serif;
    -webkit-font-smoothing:antialiased; padding:34px 36px 44px;}
  .head{display:flex; align-items:flex-end; justify-content:space-between; margin-bottom:22px}
  .head h1{margin:0; font-size:19px; font-weight:600}
  .head p{margin:6px 0 0; font-size:12.5px; color:var(--ink-3)}
  .head .hint{font-size:12px; color:var(--ink-3); padding-bottom:3px}
  .grid{display:grid; grid-template-columns:1.15fr 1.15fr 1fr; gap:14px; align-items:start}
  .card{background:var(--card); border:.5px solid var(--line); border-radius:12px; padding:14px; display:flex; flex-direction:column; gap:12px}
  .card__top{display:flex; align-items:baseline; gap:8px}
  .card__no{font-size:11px; font-weight:600; color:var(--accent); letter-spacing:.6px}
  .card__name{font-size:14px; font-weight:600}
  .card__desc{margin:-6px 0 0; font-size:11.5px; color:var(--ink-3)}

  /* 图标：与皮肤里同一套做法，玻璃层 + 强调色层 */
  .ic{position:relative; display:inline-block; flex:none; width:var(--sz,18px); height:var(--sz,18px)}
  .ic::before{content:""; position:absolute; inset:0; background:${G.light} center/var(--sz,18px) var(--sz,18px) no-repeat; z-index:1}
  .ic--dark::before{background-image:${G.dark}}
  .ic::after{content:""; position:absolute; inset:0; background:var(--accent); z-index:0; opacity:0;
    -webkit-mask:${MASK} center/var(--sz,18px) var(--sz,18px) no-repeat;
            mask:${MASK} center/var(--sz,18px) var(--sz,18px) no-repeat;}
  .ic.is-open::after{opacity:1}
  .view--dark .ic::after{background:var(--accent-d)}

  .view{background:var(--chrome); border-radius:10px; padding:10px 8px; display:flex; flex-direction:column; gap:1px}
  .view--dark{background:var(--chrome-d)}
  .sect{font-size:11px; font-weight:600; color:var(--ink-3); padding:2px 6px 6px; letter-spacing:.3px}
  .view--dark .sect{color:#7d7d86}
  .row{display:flex; align-items:center; gap:7px; height:28px; padding:0 6px; border-radius:7px; font-size:13px; color:var(--ink)}
  .view--dark .row{color:#e6e6ea}
  .row.is-hover{background:var(--row-hover)}
  .view--dark .row.is-hover{background:var(--row-hover-d)}
  .row.is-sub{height:26px; font-size:12.5px; color:var(--ink-2); padding-left:30px}
  .view--dark .row.is-sub{color:#9d9da5}
  .row .dot{width:6px; height:6px; border-radius:99px; background:var(--accent); flex:none; opacity:.9}
  .row .name{overflow:hidden; text-overflow:ellipsis; white-space:nowrap}
  .states{display:grid; grid-template-columns:1fr 1fr; gap:9px 8px}
  .states.is-dark{background:var(--chrome-d); border-radius:9px; padding:8px}
  .states.is-dark .st{color:#9d9da5}
  .st{display:flex; align-items:center; gap:8px; font-size:11.5px; color:var(--ink-2)}
  .zoom{display:grid; grid-template-columns:repeat(4,1fr); gap:8px}
  .zoom__cell{background:var(--chrome); border-radius:9px; padding:8px 6px 6px; display:flex; flex-direction:column; align-items:center; gap:6px}
  .zoom__cell.is-dark{background:var(--chrome-d)}
  .zoom__cell .px{font-size:11px; color:var(--ink-3)}
  .zoom__cell.is-dark .px{color:#77777f}
  .sizes{display:flex; align-items:center; gap:14px; padding:12px 6px; background:var(--chrome); border-radius:10px; justify-content:center}
  .sizes.is-dark{background:var(--chrome-d)}
  .sizes .s{display:flex; flex-direction:column; align-items:center; gap:6px; font-size:11px; color:var(--ink-3)}
  .sizes.is-dark .s{color:#77777f}
</style>
</head>
<body>
<div class="head">
  <div>
    <h1>工作区目录图标 扁平窗口</h1>
    <p>一根 1.5 的圆角描边加一条实心标题栏，纯色不渐变。收起中性灰，展开整只变强调色。</p>
  </div>
  <div class="hint">18px 实装尺寸，右侧附放大与尺寸阶梯</div>
</div>
<div class="grid">
  <div class="card">
    <div class="card__top"><span class="card__no">01</span><span class="card__name">浅色</span></div>
    <p class="card__desc">底是 #f1f1f1 的侧栏</p>
    ${view(false)}
    ${states(false)}
  </div>
  <div class="card">
    <div class="card__top"><span class="card__no">02</span><span class="card__name">深色</span></div>
    <p class="card__desc">底是 #17171a 的侧栏</p>
    ${view(true)}
    ${states(true)}
  </div>
  <div class="card">
    <div class="card__top"><span class="card__no">03</span><span class="card__name">放大与尺寸</span></div>
    <p class="card__desc">看玻璃厚度与小尺寸是否还认得出</p>
    <div class="zoom">${zoom}</div>
    <div class="sizes">${sizeRow(false)}</div>
    <div class="sizes is-dark">${sizeRow(true)}</div>
  </div>
</div>
</body>
</html>
`;
}


/* ---------------- CLI ---------------- */
if (process.argv[1] && process.argv[1].endsWith("build-folder-icons.mjs")) {
  const write = process.argv.includes("--write");
  const preview = process.argv.includes("--preview");
  const css = cssBlock();
  if (preview) {
    const out = join(root, "design", "folder-icons-window.html");
    writeFileSync(out, page());
    console.log("已生成 " + out);
  }
  if (write) {
    const target = join(root, "client.js");
    const src = readFileSync(target, "utf8");
    const end = 'body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] [class*="rowActions"] {';
    const b = src.indexOf(end);
    const starts = [
      "/* 目录图标：扁平窗口",
      "/* 目录图标：液态玻璃窗口",
      "/* 目录图标：液态玻璃",
      "/* 目录图标：粗边圆角一套"
    ];
    const a = starts.map((m) => src.indexOf(m)).find((i) => i >= 0) ?? -1;
    if (a < 0 || b < 0 || b < a) {
      console.error("没找到要替换的图标样式段，client.js 结构可能变了");
      process.exit(1);
    }
    copyFileSync(target, join(root, ".guard", "snapshots", `folder-icons-before-${Date.now()}.js`));
    writeFileSync(target, src.slice(0, a) + css + "\n" + src.slice(b));
    console.log("已写回 client.js，图标样式段 " + (b - a) + " → " + css.length + " 字符");
  }
  if (!write && !preview) {
    console.log("玻璃 " + ICONS.light.length + " / " + ICONS.dark.length + " / mask " + ICONS.mask.length + " 字节(base64)");
  }
}