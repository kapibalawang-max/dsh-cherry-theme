#!/usr/bin/env node
// 液态玻璃「胶囊」工作区目录图标：一个真源，生成三样东西
//   1) client.js 里的图标样式段（--write）
//   2) 设计预览页 design/folder-icons-liquid.html（--preview，静态内联 SVG）
//   3) base64 体积报告（无参数）
//
// 图形是圆角胶囊，不再是文件夹：收起是一块无色玻璃，展开叠一层强调色（跟主题换色）。
// 颜色层必须能跟着 CSS 变量走，所以玻璃图只画高光与轮廓（无色），
// 强调色由 client.js 里的一层 mask 底填充 var(--cherry-accent) 叠上去。
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

/* ---------------- 形状：24 网格里的圆角胶囊 ---------------- */
const CAPSULE =
  "M8.4 6.4h7.2a5.6 5.6 0 0 1 0 11.2H8.4a5.6 5.6 0 0 1 0-11.2Z";
const CAPSULE_MASK =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="' + CAPSULE + '" fill="#000"/></svg>';

/* 顶边亮线 / 底部厚度 / 斜向反光 */
const TOP_LINE = "M6.7 6.9h10.6";
const LIP_LINE = "M6.7 17.1h10.6";
const STREAK = "M2.8 6.4 9.6 6.4 18.4 17.6 11.6 17.6Z";
const STREAK_2 = "M7 6.4 8.1 6.4 15.9 17.6 14.8 17.6Z";

/* ---------------- 配方（无色玻璃） ---------------- */
const P = {
  light: {
    g: [["#ffffff", ".66"], ["#ffffff", ".34"], ["#ffffff", ".18"], ["#ffffff", ".26"]],
    rim: [["#ffffff", "1"], ["#ffffff", ".26"], ["#4b5464", ".80"]],
    streak: [["#ffffff", ".42"], ["#ffffff", ".05"], ["#ffffff", "0"]],
    shade: [["#4f5768", "0"], ["#4f5768", ".36"]],
    halo: [["#ffffff", "0"], ["#ffffff", "0"], ["#ffffff", ".52"]],
    top: [["#ffffff", ".62"], ["#ffffff", ".12"], ["#ffffff", "0"]],
    edge: "1",
    lip: "rgba(255,255,255,.95)",
    lipW: "1.5",
    rimW: "1.0",
    bright: ".24"
  },
  dark: {
    g: [["#ffffff", ".18"], ["#ffffff", ".08"], ["#ffffff", ".03"], ["#ffffff", ".09"]],
    rim: [["#ffffff", ".80"], ["#ffffff", ".16"], ["#ffffff", ".18"]],
    streak: [["#ffffff", ".10"], ["#ffffff", ".02"], ["#ffffff", "0"]],
    shade: [["#000000", "0"], ["#000000", ".42"]],
    halo: [["#ffffff", "0"], ["#ffffff", ".01"], ["#ffffff", ".22"]],
    top: [["#ffffff", ".16"], ["#ffffff", ".02"], ["#ffffff", "0"]],
    edge: ".58",
    lip: "rgba(255,255,255,.24)",
    lipW: "1.1",
    rimW: ".9",
    bright: ".08"
  }
};

function stops(list) {
  const o =
    list.length === 4
      ? [0, 0.45, 0.75, 1]
      : list.map((_, i) => +(i / (list.length - 1)).toFixed(3));
  return list
    .map((s, i) => `<stop offset="${o[i]}" stop-color="${s[0]}" stop-opacity="${s[1]}"/>`)
    .join("");
}

export function icon(scheme, ns = "f", size) {
  const p = P[scheme];
  const defs = `<defs>`
    + `<linearGradient id="${ns}g" x1="3" y1="6" x2="20" y2="18" gradientUnits="userSpaceOnUse">${stops(p.g)}</linearGradient>`
    + `<linearGradient id="${ns}r" x1="12" y1="6.4" x2="12" y2="17.6" gradientUnits="userSpaceOnUse">${stops(p.rim)}</linearGradient>`
    + `<linearGradient id="${ns}s" x1="9" y1="7" x2="9" y2="17.6" gradientUnits="userSpaceOnUse">${stops(p.streak)}</linearGradient>`
    + `<linearGradient id="${ns}d" x1="12" y1="7" x2="12" y2="17.8" gradientUnits="userSpaceOnUse">${stops(p.shade)}</linearGradient>`
    + `<radialGradient id="${ns}h" cx="12" cy="12" r="9.2" gradientUnits="userSpaceOnUse">${stops(p.halo)}</radialGradient>`
    + `<linearGradient id="${ns}p" x1="12" y1="6.4" x2="12" y2="14" gradientUnits="userSpaceOnUse">${stops(p.top)}</linearGradient>`
    + `<clipPath id="${ns}c"><path d="${CAPSULE}"/></clipPath>`
    + `</defs>`;

  const body = `<g>`
    + `<path d="${CAPSULE}" fill="url(#${ns}g)"/>`
    + `<g clip-path="url(#${ns}c)">`
    + `<path d="${CAPSULE}" fill="url(#${ns}h)"/>`
    + `<path d="${CAPSULE}" fill="url(#${ns}p)"/>`
    + `<path d="${CAPSULE}" fill="none" stroke="url(#${ns}d)" stroke-width="2.2"/>`
    + `<path d="${STREAK}" fill="url(#${ns}s)"/>`
    + `<path d="${STREAK_2}" fill="#ffffff" fill-opacity="${p.bright}"/>`
    + `<path d="${LIP_LINE}" fill="none" stroke="${p.lip}" stroke-width="${p.lipW}" stroke-linecap="round"/>`
    + `</g>`
    + `<path d="${CAPSULE}" fill="none" stroke="url(#${ns}r)" stroke-width="${p.rimW}"/>`
    + `<path d="${TOP_LINE}" fill="none" stroke="#ffffff" stroke-opacity="${p.edge}" stroke-width=".75" stroke-linecap="round"/>`
    + `</g>`;

  const attrs = size ? ` width="${size}" height="${size}"` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"${attrs}>${defs}${body}</svg>`;
}

const b64 = (svg) => Buffer.from(svg, "utf8").toString("base64");

export const ICONS = {
  light: b64(icon("light")),
  dark: b64(icon("dark")),
  mask: b64(CAPSULE_MASK)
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
  return `/* 目录图标：液态玻璃胶囊。图形不再是文件夹，是一颗圆角胶囊玻璃：
   半透明主体 + 顶部反光 + 底部一截厚度 + 斜向反光，收起时无色。
   展开时叠一层强调色（跟主题换色），颜色层用 mask 裁成胶囊，压在玻璃上面，
   这样高光与轮廓仍从强调色下面透出来，像一块染色玻璃。 */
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
/* 玻璃本体 */
${SEL} [class*="folder"]::before {
  background-image: url("data:image/svg+xml;base64,${ICONS.light}") !important;
  z-index: 1;
}
${DARK} [class*="folder"]::before {
  background-image: url("data:image/svg+xml;base64,${ICONS.dark}") !important;
}
/* 强调色层：收起时透明，展开时染进玻璃 */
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
  z-index: 0;
}
${OPEN.map((s) => `${s}::after`).join(",\n")} {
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
<title>目录图标 液态玻璃胶囊</title>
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
    <h1>工作区目录图标 液态玻璃胶囊</h1>
    <p>一颗圆角胶囊玻璃：半透明主体、顶部反光、底部厚度、斜向反光。收起无色，展开叠强调色。</p>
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
    const out = join(root, "design", "folder-icons-liquid.html");
    writeFileSync(out, page());
    console.log("已生成 " + out);
  }
  if (write) {
    const target = join(root, "client.js");
    const src = readFileSync(target, "utf8");
    const end = 'body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] [class*="rowActions"] {';
    const b = src.indexOf(end);
    const starts = ["/* 目录图标：液态玻璃", "/* 目录图标：粗边圆角一套"];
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