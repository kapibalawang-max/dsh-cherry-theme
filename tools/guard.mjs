#!/usr/bin/env node
// 右栏修复看门程序：多个会话同时改这个皮肤时，client.js 会被别人整文件覆盖，
// 覆盖后「页签 × 不被标题压住」「全屏页签不被顶栏盖住」这两条修复会一起消失。
// 本脚本只做一件事：发现这两条规则不在文件里，就按最小改动补回去，别的不碰。
//
// 运行：node tools/guard.mjs            常驻（2 秒一轮）
//      node tools/guard.mjs --once     只检查/修补一次
// 日志：.guard/guard.log（同目录下，已加入 .gitignore）
import { readFileSync, writeFileSync, existsSync, mkdirSync, appendFileSync, copyFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const TARGET = join(root, "client.js");
const LOG_DIR = join(root, ".guard");
const SNAP_DIR = join(LOG_DIR, "snapshots");
const LOG = join(LOG_DIR, "guard.log");

const MARK_TABQUIET = '[data-dockkit-tab-quiet] [class*="tabTitle"]';
const MARK_FULLSCREEN = /\[data-sidebar-right-panel="fullscreen"\]\s*\{[^}]*top:\s*var\(--cherry-tab-h\)/;

const BLOCK_TABQUIET = `/* 右侧栏页签标题：可关闭页签（打开文件 / 图片后的「标题 + ×」）保留宿主自带的右侧渐隐，
   否则长标题会一直画到页签右边缘、压住 × 关闭按钮；只有不可关闭的引导页签（「开始」）才去掉遮罩 */
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-tab-quiet] [class*="tabTitle"] {
  -webkit-mask-image: none !important;
  mask-image: none !important;
}`;

// 旧的全局去遮罩规则（就是会让 × 被标题压住的那条）
const OLD_TABTITLE =
  /\/\* 右侧栏页签标题：[^*]*\*\/\s*body\[data-cherry-skin\] \[data-rightbar-col\] \[class\*="tabTitle"\] \{\s*-webkit-mask-image:\s*none !important;\s*mask-image:\s*none !important;\s*\}/;
const OLD_TABTITLE_BARE =
  /body\[data-cherry-skin\] \[data-rightbar-col\] \[class\*="tabTitle"\] \{\s*-webkit-mask-image:\s*none !important;\s*mask-image:\s*none !important;\s*\}/;

const FULLSCREEN_RULE =
  /(\[data-sidebar-right-panel="fullscreen"\]\s*\{\n)(\s*)(background:)/;

function log(line) {
  try {
    if (!existsSync(LOG_DIR)) mkdirSync(LOG_DIR, { recursive: true });
    appendFileSync(LOG, `${new Date().toISOString()} ${line}\n`);
  } catch {
    /* 日志写不了也不能影响修补 */
  }
}

function snapshot(text, tag) {
  try {
    if (!existsSync(SNAP_DIR)) mkdirSync(SNAP_DIR, { recursive: true });
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    copyFileSync(TARGET, join(SNAP_DIR, `${stamp}-${tag}.js`));
  } catch {
    /* 快照失败不阻断 */
  }
}

// 把补丁插到 CSS 模板字符串的结尾之前
function appendToCss(text, block) {
  const start = text.indexOf("const CSS = `");
  if (start < 0) return null;
  const end = text.indexOf("\n`;", start);
  if (end < 0) return null;
  return `${text.slice(0, end)}\n${block}${text.slice(end)}`;
}

function patch(text) {
  let out = text;
  const notes = [];

  // 1) 页签标题遮罩：旧的全量规则 → 只对不可关闭页签生效
  const hasQuiet = out.includes(MARK_TABQUIET);
  if (OLD_TABTITLE.test(out)) {
    out = out.replace(OLD_TABTITLE, BLOCK_TABQUIET);
    notes.push("旧的全量去遮罩规则替换为「只对引导页签去遮罩」");
  } else if (OLD_TABTITLE_BARE.test(out)) {
    out = out.replace(OLD_TABTITLE_BARE, BLOCK_TABQUIET);
    notes.push("旧的全量去遮罩规则（无注释版）替换为限定版");
  } else if (!hasQuiet) {
    const next = appendToCss(out, BLOCK_TABQUIET);
    if (next) {
      out = next;
      notes.push("补回页签标题遮罩规则（限定引导页签）");
    }
  }

  // 2) 全屏面板从顶栏下方起算
  if (!MARK_FULLSCREEN.test(out)) {
    if (FULLSCREEN_RULE.test(out)) {
      out = out.replace(FULLSCREEN_RULE, (m, head, indent, tail) => `${head}${indent}top: var(--cherry-tab-h) !important;\n${indent}${tail}`);
      notes.push("全屏面板补 top: var(--cherry-tab-h)");
    } else {
      const next = appendToCss(
        out,
        'body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] {\n  top: var(--cherry-tab-h) !important;\n}'
      );
      if (next) {
        out = next;
        notes.push("补回全屏面板整条规则");
      }
    }
  }

  if (out === text) return { text, notes };
  return { text: out, notes };
}

function check() {
  if (!existsSync(TARGET)) return log("client.js 不存在，跳过");
  const before = readFileSync(TARGET, "utf8");
  const { text, notes } = patch(before);
  if (notes.length === 0) return;

  // 守护只补两条规则；如果文件已经被改成完全不同的结构，宁可不写
  if (!before.includes("const CSS = `")) return log("client.js 结构不符预期，未修改，请人工检查");

  snapshot(before, "before-patch");
  writeFileSync(TARGET, text, "utf8");
  try {
    execFileSync(process.execPath, ["--check", TARGET], { stdio: "pipe" });
  } catch (error) {
    snapshot(before, "broken");
    writeFileSync(TARGET, before, "utf8");
    return log(`修补后语法检查失败，已回滚：${String(error.message).slice(0, 200)}`);
  }
  log(`已修补：${notes.join("；")}`);
}

if (process.argv.includes("--once")) {
  check();
} else {
  log("看门程序启动");
  let last = 0;
  const loop = () => {
    try {
      const stamp = existsSync(TARGET) ? readFileSync(TARGET, "utf8").length : 0;
      if (stamp !== last) last = stamp;
      check();
    } catch (error) {
      log(`检查出错：${String(error.message).slice(0, 200)}`);
    }
    setTimeout(loop, 2000);
  };
  loop();
}
