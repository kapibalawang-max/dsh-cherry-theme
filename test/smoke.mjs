// 静态冒烟检查：确认关键修复都在，防止后续改动把它们悄悄丢掉。
// 运行：node test/smoke.mjs
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const file = join(here, "..", "client.js");

const checks = [];
function must(cond, msg) {
  checks.push({ ok: !!cond, msg });
}

if (!existsSync(file)) {
  console.error("FAIL: 找不到 client.js");
  process.exit(1);
}

const src = readFileSync(file, "utf8");

// 1. 侧栏收放以宿主状态为唯一权威（data-sidebar-collapsed / 抽屉），首列归 0，消除残宽
must(src.includes("data-cherry-sb-closed"), "含 data-cherry-sb-closed（跟随宿主状态的收起态）");
must(/function\s+syncSidebar\s*\(/.test(src), "含 syncSidebar()");
must(src.includes('data-sidebar-collapsed') && src.includes('data-sidebar-drawer'), "读取宿主 data-sidebar-collapsed / data-sidebar-drawer");
must(!src.includes("data-cherry-auto-collapsed"), "无旧 auto-collapsed 残留");
must(!src.includes("data-cherry-forced-open"), "无旧 forced-open 残留");
must(!src.includes("data-cherry-compact"), "无旧 compact 残留");
// 左栏开合要有像右栏那样的过渡：首列必须是纯像素长度（min()/max() 表达式无法插值 → 硬跳）
must(src.includes("grid-template-columns: var(--cherry-sidebar-w, 280px) minmax(0px, 1fr) 0px"), "左栏首列用纯像素长度（可被过渡插值）");
must(/transition:\s*grid-template-columns\s*var\(--cherry-dur-slow\)/.test(src) && src.includes("--cherry-dur-slow: 260ms;"), "左栏开合走慢档过渡（260ms 令牌）");
// 窄窗（<768）宿主把右侧面板切成 fullscreen 形态；皮肤不能对全屏形态强行 display:flex，否则收起时白板盖住内容
must(src.includes('[data-sidebar-right-panel]:not([data-sidebar-right-panel="fullscreen"]) { display: flex !important; }'), "只对非全屏右侧面板强制 flex");
must(src.includes('[data-sidebar-right-panel="fullscreen"][aria-hidden="true"] { display: none !important; }'), "全屏右侧面板收起态交回宿主隐藏（防窄窗白屏）");

// 1b. 左栏字号口径：会话标题与置顶条目统一 14px；置顶当前打开那条加粗
must(/\[class\*="sessionRow"\] \[class\*="title"\] \{\s*font-size:\s*var\(--cherry-fs-body\)/.test(src), "会话标题走正文档令牌");
must(/\[class\*="projectRow"\] \[class\*="title"\] \{\s*font-size:\s*var\(--cherry-fs-body\)/.test(src), "目录名走正文档令牌");
must(/\.cherry-pin__label \{[^}]*font-size:\s*var\(--cherry-fs-body\)/.test(src), "置顶条目走正文档令牌");
must(!/\.cherry-pin\.is-(active|unread|failed)[^{]*\{[^}]*font-weight/.test(src) && !/\.cherry-pin\[aria-current[^{]*\{[^}]*font-weight/.test(src), "置顶条目不因选中/未读/失败加粗（只靠底色区分）");
must(!/aria-selected="true"\] \[class\*="title"\] \{\s*font-weight:\s*600/.test(src), "当前会话标题不再加粗（只靠底色）");

// 2. 主输入框聚焦环：不能裸删 outline，必须给聚焦可见样式
must(src.includes('[data-composer-seat] textarea:focus-visible'), "主输入框有 focus-visible 聚焦环");

// 2b. 输入卡片不画边框、聚焦也不加任何效果：靠填充色分区
must(/\[data-composer-card\] \{\s*background: var\(--cherry-glass\)[^}]*border: 0 !important[^}]*box-shadow: var\(--cherry-glass-sheen\)/.test(src), "输入卡片用液态玻璃、不画边框、带玻璃内高光");
must(/\[data-composer-card\]:focus-within \{\s*border: 0 !important;\s*box-shadow: var\(--cherry-glass-sheen\)[^}]*\}/.test(src) && !/\[data-composer-card\]:focus-within \{[^}]*cherry-accent\) 42%/.test(src), "输入卡片聚焦不加边框或光晕（外观不变）");
must(!src.includes("--cherry-composer-ring") && !src.includes("--cherry-composer-halo"), "输入卡片没有残留的聚焦光晕令牌");
must(!src.includes("border: 1px solid color-mix(in srgb, var(--cherry-icon)"), "输入卡片不再用冷灰描边");

// 3. 插件更新改为提示而非强制刷新（避免丢草稿）
must(/function\s+showUpdateBanner\s*\(/.test(src), "含 showUpdateBanner()");
must(src.includes("cherry-update-toast"), "含 cherry-update-toast（更新提示样式/元素）");

// 4. 定时器收敛到单一调度器：全局只剩 ensureTick 里一处 setInterval
const setIntervalCount = (src.match(/setInterval\s*\(/g) || []).length;
must(setIntervalCount === 1, `setInterval 仅剩 1 处（实际 ${setIntervalCount}）`);
must(/function\s+addTick\s*\(/.test(src), "含 addTick() 调度器");
must(/function\s+ensureTick\s*\(/.test(src), "含 ensureTick()");

// 5. 取消自动开合右侧栏的死代码
must(!src.includes("autoRbLastW"), "无 autoRbLastW 残留");
must(!src.includes("AUTO_RB_EXPAND"), "无 AUTO_RB_EXPAND 残留");

// 6. 强制整页刷新只在更新提示按钮里出现一次
const reloadCount = (src.match(/location\.reload\s*\(/g) || []).length;
must(reloadCount === 1, `location.reload 仅剩 1 处（更新提示按钮，实际 ${reloadCount}）`);

// 7. 视图标签键盘可达
must(src.includes('viewWrap.addEventListener("keydown"'), "视图标签有键盘方向键导航");

// 8. 会话区「我的头像」：正圆 + 上下居中 + 可开关
must(/\[class\*="userStack"\]::after\s*\{[^}]*top:\s*50%/.test(src), "用户头像 top:50% 上下居中");
must(/\[class\*="userStack"\]::after\s*\{[^}]*transform:\s*translateY\(-50%\)/.test(src), "用户头像 translateY(-50%) 垂直居中");
must(src.includes('data-cherry-me="off"'), "我的头像有开关样式（data-cherry-me）");
must(/\[class\*="userStack"\]::after\s*\{[^}]*background:\s*var\(--cherry-accent\)/.test(src), "用户头像用强调色背景");
must(/\[class\*="userStack"\]::after\s*\{[^}]*border-radius:\s*var\(--cherry-radius-round/.test(src), "用户头像正圆（走正圆令牌）");
must(/\[data-chat-flow-kind="user"\]\s*\{\s*padding-right:\s*48px/.test(src), "消息行右侧留足头像位（padding-right:48px）");

// 8b. 侧栏「工作区」小标题：文案走语言变量、12 号 600、工作区列表按文件树排版
must(src.includes('content: var(--cherry-ws-label, "Workspaces")'), "侧栏标题文案走语言变量（不写死中文）");
must(src.includes('--cherry-ws-label", JSON.stringify(tx("workspaces"))'), "工作区标题跟随宿主语言");
must(/\[class\*="sectionLabel"\]::before\s*\{[^}]*font-size:\s*var\(--cherry-fs-caption\)[^}]*font-weight:\s*600/.test(src), "侧栏标题走次要档令牌 + 600");
must(/\[class\*="sidebarCol"\] \[class\*="projectRow"\]\s*\{[^}]*height:\s*34px/.test(src), "目录名行与会话行同高（34px）");
must(/\[class\*="sidebarCol"\] \[class\*="sessionRow"\]\s*\{[^}]*padding:\s*0 var\(--cherry-space-4\) 0 21px/.test(src), "会话行缩进挂在工作区下（与目录标题左对齐）");
must(/\[class\*="projectRow"\] \[class\*="chevron"\]\s*\{\s*display:\s*none/.test(src), "工作区行不画展开三角");
must(/\[class\*="projectRow"\]:hover \[class\*="folder"\][\s\S]*?display:\s*flex/.test(src), "悬停工作区行时文件夹图标不消失");
must(!/\[class\*="projectRow"\] \[class\*="folder"\] > svg\s*\{\s*display:\s*none/.test(src), "文件夹图标交还宿主，不藏宿主的 svg");
must(!src.includes("background-size: 18px 18px"), "不再自绘目录图标（没有 18px 背景图）");
must(!/\[class\*="folder"\]::before/.test(src) && !/\[class\*="folder"\]::after/.test(src), "不再给文件夹图标加伪元素");
must(!src.includes("svg+xml;base64"), "样式里不再内联图标图（交还宿主后没有自绘图）");
must(src.includes('body[data-cherry-skin] [class*="folderActive"]') && src.includes('aria-expanded="true"] [class*="folder"] { color: var(--cherry-accent)'), "展开态仍跟宿主的展开标记一起染成强调色");
must(src.includes('body[data-cherry-skin][data-cherry-sb-closed]:not([data-cherry-bot]):not([data-cherry-sb-drawer]) [class*="sidebarCol"]'), "收起态侧栏不再画边框（抽屉浮层与 DS Bot 模式除外）");
must(src.includes('body[data-cherry-skin][data-cherry-sb-closed]:not([data-cherry-bot]) div:has(> [data-rightbar-col])'), "收起态栅格首列收为 0（DS Bot 模式除外）");
// 右侧栏页签：可关闭页签（打开文件/图片后的「标题 + ×」）必须保留宿主渐隐，否则长标题压住 × 关闭按钮
must(!/\[data-rightbar-col\] \[class\*="tabTitle"\]\s*\{\s*-webkit-mask-image:\s*none/.test(src), "右侧栏页签标题不再全局去掉遮罩（否则长标题压住 × 按钮）");
must(src.includes('[data-dockkit-tab-quiet] [class*="tabTitle"]'), "只有不可关闭的引导页签才去掉标题遮罩");
// 右侧栏全屏态：宿主面板 top:0，会被自建顶栏压住页签行（× 关闭按钮点不到），必须从顶栏下起算
must(/\[data-sidebar-right-panel="fullscreen"\]\s*\{[^}]*top:\s*var\(--cherry-tab-h\)/.test(src), "全屏右侧面板从顶栏下方开始（页签与关闭按钮不被顶栏盖住）");
must(src.includes("buildRailUtil") === false, "图标栏不再放新建工作区/搜索会话");
must(/\[class\*="searchSlot"\]:not\(\[class\*="Expanded"\]\)\s*\{\s*display:\s*none/.test(src), "工作区搜索图标收起态隐藏");
must(/\.cherry-pins__title::before/.test(src) === false, "置顶区标题不再画圆点");
must(src.includes('function syncSidebar()') && src.includes('data-cherry-sb-closed'), "侧栏收放跟随宿主状态");
must(src.includes("if (was !== closed && !sbFirstSync)") && src.includes("let sbFirstSync = true"), "窗口收窄自动折叠时也走过渡动画（首次加载不闪）");
// DS Bot 共存：它接管左栏与会话区时，皮肤必须让位而不是两边抢同一块位置
must(/function\s+syncBotMode\s*\(/.test(src), "含 syncBotMode()（DS Bot 接管判定）");
must(src.includes('document.querySelector(".bt-leftcol")'), "按 DS Bot 自己的左栏节点判定接管");
must(src.includes('mode === "hidden"'), "DS Bot 左栏隐藏（普通 DSH 会话）时不算接管");
must(src.includes('body[data-cherry-skin][data-cherry-bot] .bt-leftcol'), "DS Bot 团队栏套上皮肤圆角与底色");
must(src.includes('body[data-cherry-skin][data-cherry-bot] .bt-pane'), "DS Bot 对话面板套上皮肤圆角与底色");
must(src.includes('body[data-cherry-skin][data-cherry-bot] header[data-window-drag]:has([class*="titleCluster"])'), "DS Bot 模式下标题行高度交回宿主");
must(src.includes("--bt-accent: var(--cherry-accent)"), "DS Bot 强调色接到皮肤色板");
must(src.includes('body[data-cherry-skin][data-cherry-bot] .bt-send'), "DS Bot 发送键换成皮肤强调色");
must(src.includes('body[data-cherry-skin][data-cherry-bot] .bt-bubble'), "DS Bot 气泡换成皮肤气泡色");
must(src.includes("grid-template-columns: revert !important"), "DS Bot 模式下栅格交回它自己算");
must(!src.includes("cherry-rail__util"), "窄窗图标栏没有多余按钮");
must(src.includes('--cherry-add-ws", JSON.stringify(tx("addWorkspace"))'), "窄窗两个按钮的文案跟随语言");
must(/\[class\*="sidebarCol"\] \[data-marquee\]\s*\{[^}]*text-overflow:\s*ellipsis/.test(src), "标题过长用省略号，不向左滚");
must(src.includes('[data-marquee] > [class*="travel"]'), "关闭宿主标题跑马灯的位移动画");
must(/\[class\*="sessionRow"\] \[class\*="rowActions"\][\s\S]{0,400}?visibility:\s*hidden/.test(src), "会话行不显示右侧三颗按钮（隐形保留盒子，给右键菜单当锚点）");
must(/\[class\*="sessionRow"\] \[class\*="rowActions"\][\s\S]{0,400}?right:\s*6px/.test(src), "三颗按钮的隐形盒子停在行右缘，右键菜单才不会跑到左上角");
must(/\[class\*="sessionRow"\]:hover \[class\*="rowResting"\]/.test(src), "悬停会话行时相对时间保留");
must(src.includes("mountRowMenu") === false, "不拦截宿主右键菜单（无自建 contextmenu 处理）");
must(/\[class\*="sessionRow"\]\s*\{[^}]*linear-gradient[^}]*cherry-tree-line/.test(src), "会话行左侧折线（背景渐变画，不占伪元素）");
must(src.includes("--cherry-tree-line"), "折线用令牌，深浅各一套");
must(/\[class\*="sessionRow"\]:has\(\[data-state="ongoing"\][^{]*\{[^}]*left:\s*14px/.test(src), "会话状态点挂在竖线上（行 ::after 定位到树线）");
must(/\[class\*="sessionRow"\]:has\(\[data-state="ongoing"\], \[data-state="done"\], \[data-state="warning"\], \[data-state="error"\]\)::after[^}]*background:\s*var\(--cherry-accent\)/.test(src), "运行状态点用强调色");
must(!/\[class\*="sessionRow"\] :has\(\[data-state/.test(src), "状态点选择器不能有 sessionRow 后的多余空格（会变成后代选择器，动画失效）");
must(/\[class\*="sessionRow"\]:has\(\[data-state="ongoing"\]\)::after[^}]*animation:\s*cherry-run-slide/.test(src), "运行中状态点滑动动画生效");
{
  const visIdx = src.indexOf('> [class*="slot"] > [data-session-schedule-mark] {');
  const hideIdx = src.indexOf(':has([data-state="ongoing"], [data-state="done"], [data-state="warning"], [data-state="error"]) [class*="slot"] [data-session-schedule-mark]');
  must(visIdx !== -1 && hideIdx !== -1 && hideIdx > visIdx, "状态点优先：隐藏时钟的规则排在时钟可见规则之后");
}
must(/\[class\*="slot"\] \[data-state\]\s*\{[^}]*display:\s*none/.test(src), "隐藏宿主原状态点，保留定时标记");
must(/\[data-session-schedule-mark\][^}]*visibility:\s*visible/.test(src), "定时任务时钟图标保持可见");
must(/\.cherry-tabbar__fold/.test(src), "顶栏自带折叠键");
must(/\[data-cherry-rb-open\] \.cherry-tabbar__fold\s*\{\s*display:\s*inline-flex/.test(src), "折叠键只在右侧栏展开时出现");
must(/\[data-sidebar-right-panel\]:not\(\[data-sidebar-right-panel="fullscreen"\]\) \[data-sidebar-right-toggle\]/.test(src), "面板内折叠键收起（全屏态保留）");
must(/@keyframes cherry-run-slide[\s\S]{0,200}translateY/.test(src), "运行点沿竖线上下滑动");
must(/\[data-state="ongoing"\]\)::after[^}]*animation:\s*cherry-run-slide/.test(src), "运行中状态点滑动");
must(/\[data-state="done"\]\)::after[^}]*state-success-primary[^}]*animation:\s*none/.test(src), "运行结束未查看：绿色静止点");
must(/\[class\*="sessionRow"\]:has\(\[data-state="ongoing"\], \[data-state="done"\], \[data-state="warning"\], \[data-state="error"\]\)::after/.test(src), "空闲会话（idle）不画点，只有白名单状态画");
must(/\.cherry-pins__list\s*\{[^}]*padding:\s*1px 0 0/.test(src), "置顶行与工作区行左右起点一致");
must(/\.cherry-pin\s*\{[^}]*padding:\s*0 var\(--cherry-space-4\) 0 30px/.test(src), "置顶行文字与工作区会话名对齐");
must(/\.cherry-pin::before\s*\{[^}]*left:\s*17px/.test(src), "置顶行并入同一条竖线");
must(/\.cherry-pin__dot\s*\{[^}]*left:\s*14px/.test(src), "置顶红点落在竖线上");
must(!/\.cherry-pins__head\s*\{[^}]*background:/.test(src), "「会话置顶」标题头不再加背景");
must(/\.cherry-pin\.is-active,\s*\n\.cherry-pin\[aria-current="true"\] \{ background: var\(--cherry-glass-strong\); /.test(src), "置顶当前会话用玻璃底高亮（与普通悬停区分）");
must(/--cherry-glass-strong:\s*color-mix\(in srgb, #ffffff/.test(src), "浅色玻璃令牌（置顶高亮与浮岛共用）");
must(/--cherry-glass-strong:\s*color-mix\(in srgb, #1b1b1f/.test(src), "深色玻璃令牌（置顶高亮与浮岛共用）");
must(src.includes('setAttribute("aria-current"'), "置顶行当前项带 aria-current");
must(src.includes('[data-conversation-session]'), "当前会话识别有会话区兜底锚点（侧栏行未渲染时仍能高亮）");
must(src.includes("setTimeout(schedulePinsRender, 80)"), "点开置顶会话后立即补渲染高亮");
must(src.includes("currentSessionKey") === false, "已移除 currentSessionKey() 当前会话识别");
must(src.includes("__pinsDocClick") === false, "已移除置顶区当前会话点击监听");
// 侧栏收起后不做贴边拉手：展开统一走图标栏的折叠键，最左边不留多余的线
must(!src.includes("cherrySidebarPull"), "已去掉侧栏左缘拉手（#cherrySidebarPull）");
must(!/function\s+removeSidebarPull\(\)/.test(src), "已无 removeSidebarPull 残留");

// 9. 侧栏置顶区：收集置顶会话 + 开关
must(/function\s+mountPins\s*\(/.test(src), "含 mountPins() 置顶区挂载");
must(src.includes('id = "cherry-pins"'), "含 #cherry-pins 容器");
must(src.includes('data-cherry-hide-inline'), "置顶区展开时隐藏重复的组内置顶行");
must(src.includes('"data-cherry-pins"'), "置顶区有开关属性（data-cherry-pins）");
// 11b. 已去掉置顶折叠；标题改「会话置顶」；会话行行高 24px
must(!src.includes("cherry-pins__caret"), "已去掉置顶折叠箭头");
must(!src.includes("is-collapsed"), "已去掉折叠状态逻辑");
must(src.includes('titleSpan.textContent = tx("pinned")'), "置顶区标题走 i18n（tx(\"pinned\")）");
must(/\.cherry-pins__title\s*\{[^}]*font-size:\s*var\(--cherry-fs-caption\)[^}]*font-weight:\s*600/.test(src), "置顶区标题走次要档令牌 + 600");
must(/\.cherry-pin\s*\{[^}]*height:\s*34px/.test(src) && /\.cherry-pin\s*\{[^}]*margin:\s*0/.test(src), "置顶行 34 高、无上下外边距");
must(/\[class\*="sessionRow"\] \{\s*height:\s*34px[^}]*margin:\s*0 !important/.test(src), "会话行 34 高、无上下外边距（与置顶行统一）");

// 10. 置顶区改为读系统数据（收起分组的置顶也能显示、也能打开、即时跟手）
must(/function\s+storePinnedRows\s*\(/.test(src), "含 storePinnedRows()（读宿主 store）");
must(/\.pinnedSessionIds/.test(src), "读 pinnedSessionIds（置顶名单来自宿主）");
must(/\.openSession\s*\(/.test(src), "用 openSession 打开（收起分组的置顶也能点开）");
must(/\.unpinSession\s*\(/.test(src), "用 unpinSession 取消置顶");
must(/function\s+ensurePinsSubscribed\s*\(/.test(src), "含 ensurePinsSubscribed()（订阅 store 即时刷新）");
must(/function\s+domPinnedRows\s*\(/.test(src), "保留 domPinnedRows() 兜底");
must(/function\s+teardownPinsSubs\s*\(/.test(src), "含 teardownPinsSubs()（卸载时解绑）");
// 10b. 置顶区「跑完未读 / 跑完失败」要有可见状态
must(/function\s+sessionStatusOf\s*\(/.test(src), "含 sessionStatusOf()（读单个会话状态）");
must(src.includes("completionUnread") && src.includes("completionFailed"), "读宿主的完成未读与失败标志");
must(src.includes('" is-unread"') && src.includes('" is-failed"'), "置顶行带 is-unread / is-failed 类");
must(/\.cherry-pin\.is-unread \.cherry-pin__dot\s*\{[^}]*background:\s*var\(--cherry-accent\)/.test(src), "未读时圆点变实心红点");
must(/\.cherry-pin\.is-running \.cherry-pin__dot\s*\{[^}]*var\(--cherry-accent\)/.test(src), "运行中圆点也是红点（与未读区分在光晕）");
must(src.includes("unreadHint") && src.includes("已跑完，未查看"), "未读状态有读屏文案");
must(/const unread = !running/.test(src), "运行中不算未读");
must(/\.cherry-pin\.is-failed \.cherry-pin__dot\s*\{[^}]*background:\s*var\(--cherry-accent\)/.test(src), "失败是实心红点（不是更淡的红）");
must(/\.cherry-pin\.is-failed \.cherry-pin__label\s*\{[^}]*color:\s*var\(--cherry-accent\)/.test(src), "失败态标题用强调色区分，不加粗");
{
  // 只检查不带 body-weight 前缀的基础规则；字重跟随正文字重设置是允许的
  const base = (src.match(/(?:^|\})\s*\.cherry-pin__label\s*\{[^}]*\}/gm) || []).join("\n");
  must(!/font-weight:\s*[56]00/.test(base), "置顶标题基础规则不加粗（字重由正文字重设置决定）");
}

// 10b-2. 会话区顶部标题：16px / 600（2026-12-01 定稿，别按左栏「14 号常规」口径回退）
must(/\[class\*="crumbCurrent"\]\s*\{[^}]*font-size:\s*var\(--cherry-fs-title\)/.test(src), "会话区顶部标题走标题档令牌");
must(/\[class\*="crumbCurrent"\]\s*\{[^}]*font-weight:\s*600/.test(src), "会话区顶部标题加粗 600");

// 10c. 会话标题行是磨砂浮层：高度、滚动区让位、代码块吸顶点三处共用一个变量
must(src.includes("--cherry-header-h:"), "标题行高度抽成 --cherry-header-h");
must(/header\[data-window-drag\]:has\(\[class\*="titleCluster"\]\)\s*\{[^}]*height:\s*var\(--cherry-tab-h\)/.test(src), "标题行搬进顶栏，高度跟顶栏一致");
must(/\[class\*="scrollBody"\]\s*\{[^}]*scroll-padding-top:\s*var\(--cherry-header-h\)/.test(src), "滚动区顶部让位用同一个变量（scroll-padding 不推内容）");
const stripComments = src.replace(/\/\*[\s\S]*?\*\//g, "");
must(!/\[class\*="scrollBody"\]\s*\{[^}]*overscroll-behavior:\s*contain/.test(stripComments), "滚动区不写 overscroll-behavior:contain（会让滚到边界粘住）");
must(!stripComments.includes("content-visibility: auto"), "消息不用 content-visibility（高度估值会跳）");
must(!/\[data-chat-flow-kind\][^{]*\{[^}]*contain:\s*layout/.test(stripComments), "消息条目不加 contain:layout（会让宿主翻页锚点量不准、滚不到顶）");
must(/\[class\*="scrollBody"\]\s*\{[^}]*overflow-anchor:\s*auto/.test(src), "滚动区保留原生滚动锚定");
must(/\[class\*="bannerWrap"\]\s*\{\s*top:\s*var\(--cherry-tab-h\)/.test(src), "代码块吸顶点跟顶栏高度一致");
must(/header\[data-window-drag\]:has\(\[class\*="titleCluster"\]\)\s*\{[^}]*background:\s*transparent/.test(src), "标题行背景透明，透出顶栏玻璃");
must(src.includes('header[data-window-drag]:has([class*="titleCluster"])::after'), "标题行下沿有渐变过渡，内容不被切出硬边");

// 10d. 读屏与收尾（2026-12-01 审查补）
must(src.includes('setAttribute("aria-valuemin", String(SIDEBAR_MIN))'), "拖宽手柄声明可调范围下限");
must(src.includes('setAttribute("aria-valuemax", String(SIDEBAR_MAX))'), "拖宽手柄声明可调范围上限");
must(/aria-valuenow", wNow/.test(src), "拖宽手柄随实测宽度更新当前值");
must(/finally \{[\s\S]{0,200}removeChild\(ta\)/.test(src), "复制兜底的临时输入框在 finally 里摘掉");
must(/clearTimeout\(announceTimer\)/.test(src) && /speechSynthesis\.cancel\(\)/.test(src), "关皮肤时收掉排队播报与正在进行的朗读");

// 11. 窄边栏「更多」菜单：先在图标旁定位再显示，不在右下角闪一下再跳
must(src.includes('data-cherry-railmenu'), "含 data-cherry-railmenu（先藏后显示，消除跳位）");
must(/function\s+railMenuCandidates\s*\(includeHidden\)/.test(src), "railMenuCandidates 支持 includeHidden");
must(src.includes("railMenuGuardTimer"), "有 railMenuGuardTimer 兜底，防止菜单被永久隐藏");
must(/aria-haspopup/.test(src) && /isMenu/.test(src), "按 aria-haspopup 判断菜单型按钮");

// 12. 顶栏视图标签：镜像原生隐藏标签 + 转发点击；主标签只留 对话/记忆/技能，其余进「更多」
must(/function\s+nativeTabButtons\s*\(/.test(src), "含 nativeTabButtons()（读原生标签按钮）");
must(/function\s+cleanNativeLabel\s*\(/.test(src), "含 cleanNativeLabel()（剥掉未读红点与计数）");
must(/function\s+openMoreMenu\s*\(/.test(src), "含 openMoreMenu()（其余视图折进「更多」）");
must(src.includes("VIEW_KEYS"), "含 VIEW_KEYS（主标签白名单，viewKey 实际使用）");
must(src.includes('"\\u5BF9\\u8BDD": 0') || src.includes("对话"), "主标签含 对话");
must(src.includes("cherry-moremenu"), "含 cherry-moremenu 更多下拉样式");
must(/function\s+cleanNativeLabel\s*\(/.test(src) && src.includes("rawText"), "记忆角标从原始文字取数字（rawText）");
must(/cherry-badge/.test(src), "含 cherry-badge 角标");
must(!src.includes("enumerateViews"), "已移除 enumerateViews 枚举菜单（无闪跳）");
must(!src.includes("data-cherry-enum"), "已移除 data-cherry-enum 全局隐藏菜单");
must(src.includes("cherry-rail__collapse") && /cherry-rail__collapse[\s\S]{0,600}toggleSidebar\(/.test(src), "折叠/展开按钮在窄边栏并接 toggleSidebar()");
must(!src.includes("cherry-tabbar__collapse"), "顶部折叠按钮已移除（移植到窄边栏）");
// 13. 本轮六项修复
must(/getElementById\("cherryColToggle"\)/.test(src) && /function\s+buildColToggle\s*\(/.test(src), "窄边栏折叠按钮挂载并有点击绑定");
must(/function\s+toggleSidebar\s*\(/.test(src) && /toggleSidebar[\s\S]{0,300}layoutActions\(\)/.test(src), "折叠开关调用宿主 layoutActions().toggleSidebar()");
must(/::selection\s*\{[^}]*--cherry-accent/.test(src), "含选中文字配色（::selection 用强调色）");
must(/\[class\*="time"\]\s*\{[^}]*color:\s*#63676f/.test(src), "侧栏时间戳调深");
must(/ZH_SHIM/.test(src) === false && src.includes("function zhShim") === false, "已移除强制中文文案替换 zhShim()");
must(/const\s+L10N\s*=/.test(src) && /function\s+tx\s*\(/.test(src), "含 L10N 词典与 tx() 取词");
must(/function\s+langTag\s*\(/.test(src), "含 langTag() 读取宿主语言");

// 14. 左窄边栏图标栏实时跟随宿主面板列表（增删/重排自动重建）
must(/function\s+railEntrySig\s*\(/.test(src), "含 railEntrySig()（面板列表指纹）");
must(/function\s+railSync\s*\(/.test(src), "含 railSync()（跟随宿主重建）");
must(src.includes("railSyncTickOff"), "含 railSyncTickOff（巡检调度注销）");
must(/lastRailSig\s*=\s*railEntrySig\s*\(\)/.test(src), "buildRail 结束时更新 lastRailSig");

// 15. 图标栏移动排序：拖动 + 右键菜单，顺序存 localStorage
must(/function\s+moveRail\s*\(/.test(src), "含 moveRail()（移动排序）");
must(/function\s+openRailMenu\s*\(/.test(src), "含 openRailMenu()（右键菜单）");
must(src.includes("cherry-rail-menu") && src.includes("cherry-rail-menu__item"), "含右键菜单样式");
must(src.includes("cherryRailOrder"), "含 localStorage 顺序键 cherryRailOrder");
must(/function\s+orderedEntries\s*\(/.test(src), "含 orderedEntries()（按自定义顺序排）");
must(src.includes('addEventListener("contextmenu"'), "图标绑定了 contextmenu 右键");
must(src.includes("draggable = true") && src.includes('addEventListener("dragstart"'), "图标支持拖动排序");

// 16. 图标栏：鼠标滑入显示名称 + 右键「隐藏图标」（点宿主面板行 panelUnpin 收进更多）
must(/function\s+showRailTip\s*\(/.test(src) && /function\s+hideRailTip\s*\(/.test(src), "含 showRailTip()/hideRailTip()（悬停名称提示）");
must(src.includes("cherry-rail-tip"), "含 .cherry-rail-tip 悬停提示样式");
must(!/b\.title\s*=\s*label/.test(src), "不再用原生 title（避免双提示，改用自建 tooltip）");
must(src.includes('addEventListener("mouseenter"'), "图标绑定 mouseenter 显示名称");
must(/function\s+hideRailPanel\s*\(/.test(src) && /function\s+canHidePanel\s*\(/.test(src), "含 hideRailPanel()/canHidePanel()（隐藏图标）");
must(src.includes('cherryRailHidden'), "隐藏图标持久化到 localStorage cherryRailHidden");
must(/function\s+restoreHiddenPanels\s*\(/.test(src), "含 restoreHiddenPanels()（恢复隐藏图标）");
must(src.includes('恢复隐藏的图标'), "右键菜单含「恢复隐藏的图标」项");
must(src.includes('tx("hideIcon")'), "右键菜单含「隐藏图标」项（i18n）");

// 17. 会话区标题左边距 20px + 会话区宽度预设（官方/全屏）
must(/\[class\*="titleRow"\]\s*\{[^}]*padding-inline-start:\s*0[^}]*padding-left:\s*0/.test(src), "titleRow 去掉额外左内边距（标题左边距 20px）");
must(src.includes("data-cherry-conv-width"), "含 data-cherry-conv-width 属性");
must(/convWidth:\s*o\.convWidth === "full" \? "full" : "official"/.test(src), "loadCherrySettings 规整 convWidth");
must(src.includes('seg(tx("convWidth")'), "设置页含「会话区宽度」分段（i18n）");
must(/function\s+updateConvWidth\s*\(/.test(src) === false, "全宽由 CSS 驱动，不再保留空的 updateConvWidth()");
must(/addTick\([\s\S]{0,80}ensureContentHooks/.test(src), "ensureContentHooks 注册到 tick 以便会话节点替换后重绑");

// 17b. 审查修复：卸载清理 / 兜底 / 空态 / 性能
must(/function\s+clearPaint\s*\(\s*\)[\s\S]{0,900}indexOf\("data-cherry-"\)/.test(src), "clearPaint 清掉全部 data-cherry-* 属性");
must(/function\s+clearPaint\s*\(\s*\)[\s\S]{0,1400}indexOf\("--cherry-"\)/.test(src), "clearPaint 清掉全部 --cherry-* 变量");
must(src.includes('const acts = document.querySelectorAll(".cherry-act")'), "卸载时移除自建的消息操作按钮");
must(src.includes("function clickHostSidebarToggle"), "含拿不到宿主 actions 时的原生按钮兜底");
must(/if\s*\(!acted\)\s*acted = clickHostSidebarToggle\(\)/.test(src), "toggleSidebar 走兜底路径");
must(src.includes("function onWinResize"), "resize 用具名处理器，卸载可摘除");
must(src.includes("function syncFrameObserver") && src.includes("frameObs.disconnect()"), "frame 观察器换了节点会重挂、卸载时按记录的节点断开");
must(/railEl.innerHTML = ""[\s\S]{0,200}const entries = orderedEntries\(\)/.test(src), "buildRail 先清空再判空");
must(src.includes("cherry-rail__btn--empty"), "图标全隐藏时给出恢复入口");
must(src.includes("RESTORE_SVG"), "恢复入口用回归箭头图标");
must(/empty\.innerHTML = RESTORE_SVG/.test(src), "恢复入口用的是 RESTORE_SVG");
must(src.includes("const CHERRY_DEFAULTS = Object.freeze"), "出厂值集中定义");
must(/Object\.assign\(\{\}, CHERRY_DEFAULTS\)/.test(src), "恢复默认使用全量出厂值");
must(src.includes("取消固定") && /aria-label\*="取消置顶"[^)]*Unpin/.test(src), "取消置顶兜底不再命中裸「置顶」");
must(src.includes("function clickNativeTab"), "视图标签按文案现查原生标签");
must(src.includes("attributeFilter: [\"aria-selected\", \"class\", \"data-conversation-tabs\", \"hidden\"]"), "标签观察器不再监听 style");
must(/const has = body\.hasAttribute\("data-cherry-hide-inline"\)/.test(src), "hide-inline 值不变不写");
must(src.includes("function shrinkImage"), "品牌图上传前先缩放");
must(src.includes("saveFailed"), "存储失败有可见反馈");
must(/return true; \}\s*catch \(e\) \{ return false; \}/.test(src), "saveCherrySettings 返回是否成功");

// 17c. 拖宽手柄：拖拽必须有完整退出路径，且同一时刻只允许一个拖拽
must(/function\s+beginPointerDrag\s*\(/.test(src), "含 beginPointerDrag()（左/右拖宽共用基座）");
must(src.includes('document.addEventListener("pointercancel", stop, true)'), "拖拽接 pointercancel（指针被系统/宿主打断也能收尾）");
must(src.includes('el.addEventListener("lostpointercapture", stop)'), "拖拽接 lostpointercapture（捕获被抢走也能收尾）");
must(src.includes('window.addEventListener("blur", stop)'), "拖拽接窗口失焦（切应用不会留下监听）");
must(/ev\.pointerType === "mouse" && ev\.buttons === 0/.test(src), "move 里检测按键已松开即收尾（防止无按键移动继续改宽）");
must(/if \(activeDragStop\) \{ try \{ activeDragStop\(\); \}/.test(src), "重复按下先收掉上一个拖拽（避免 move 闭包叠加）");
must(/if \(activeDragStop === stop\) activeDragStop = null;/.test(src), "拖拽收尾时清空 activeDragStop");
must(!/document\.addEventListener\("pointermove", move\);/.test(src), "不再残留只接 pointerup 的旧拖拽实现");
must(src.includes("if (activeDragStop) { try { activeDragStop(); } catch (e) { /* ignore */ } activeDragStop = null; }"), "卸载时收掉进行中的拖拽");
must(/\[class\*="sidebarCol"\] \[class\*="panelList"\]/.test(src), "侧栏隐藏规则限定在侧栏内");
must(src.includes('> button[class*="_action"]:has(svg[data-icon*="copy"])'), "只隐藏已被接管的复制按钮");

// 18. 置顶区运行态：运行中的置顶会话圆点用脉冲呼吸效果
must(src.includes("cherry-pin-orbit"), "含 cherry-pin-orbit 环绕弧线动画");
must(src.includes("is-running"), "含置顶项运行态类 is-running");
must(/function\s+isSessionRunning\s*\(/.test(src), "含 isSessionRunning()");
must(src.includes("sessionStatus"), "读取 uiSession.sessionStatus 运行状态");
must(/isSessionRunning:\s*isSessionRunning/.test(src), "__test__ 暴露 isSessionRunning");

// 19. 置顶列表渲染复用节点（不重建，避免运行弧线动画每次重启）
must(!src.includes('list.textContent = ""'), "renderPins 不整表清空（避免动画重启）");
must(src.includes('data-sig'), "renderPins 用 data-sig 跳过无变化重渲染");
must(src.includes('existing.get(row.key)'), "renderPins 按 data-key 复用节点");
must(/list\.insertBefore\(item, list\.children\[i\]/.test(src), "只在顺序变化时重排");

// 19b. 置顶区移动排序：拖动 + 右键菜单，顺序存 localStorage
must(/function\s+readPinOrder\s*\(/.test(src), "含 readPinOrder()（读置顶自定义顺序）");
must(src.includes('PINS_ORDER_KEY = "cherryPinsOrder"'), "顺序存在 cherryPinsOrder 键下");
must(/function\s+orderPinnedRows\s*\(/.test(src), "含 orderPinnedRows()（按自定义顺序排）");
must(/function\s+movePinOrder\s*\(/.test(src), "含 movePinOrder()（纯函数换位）");
must(/function\s+orderedPins\s*\(/.test(src), "含 orderedPins()（置顶行 + 自定义顺序）");
must(/const rows = orderedPins\(\)/.test(src), "renderPins 用 orderedPins() 渲染");
must(/function\s+movePin\s*\(/.test(src), "含 movePin()（菜单/拖动共用）");
must(/function\s+openPinMenu\s*\(/.test(src), "含 openPinMenu()（置顶行右键菜单）");
must(/\.filter\(function \(b\) \{ return !b\.disabled; \}\)/.test(src) && /function menuKeyNav/.test(src), "菜单键盘导航跳过置灰项（三处菜单共用）");
must(/function\s+closePinMenu\s*\(/.test(src), "含 closePinMenu()");
must(/function\s+refocusPin\s*\(/.test(src), "菜单动作后按 data-key 找回焦点");
must(src.includes("cherry-pin-menu"), "置顶区菜单复用 .cherry-rail-menu 样式（附加 cherry-pin-menu）");
must(/\[disabled\]/.test(src) || src.includes("row.disabled = true"), "已在最上/最下时对应菜单项置灰");
must(src.includes(".cherry-rail-menu__item[disabled] { opacity: 0.38; cursor: default; }"), "置灰的菜单项在视觉上看得出来");
must(/function\s+currentPinIds\s*\(\s*\)\s*\{\s*[\s\S]{0,120}orderedPins\(\)/.test(src), "currentPinIds 以当前显示顺序为基准（连续移动不互相覆盖）");
must(/spec\.after != null/.test(src), "movePinOrder 支持 after（往下拖插到目标之后）");
must(src.includes(".cherry-pin.is-dragging { opacity: 0.4; }"), "拖动中的置顶行变淡");
must(src.includes(".cherry-pin.drag-over { box-shadow: inset 0 2px 0 var(--cherry-accent); }"), "落点行上沿画强调色");
must(/item\.draggable = true/.test(src) && /item\.addEventListener\("dragstart"/.test(src), "置顶行支持拖动排序");
must(/item\.addEventListener\("drop"/.test(src), "置顶行接 drop 落位");
must(/item\.addEventListener\("contextmenu"/.test(src), "置顶行绑定了 contextmenu 右键");
must(/e\.shiftKey && \(e\.key === "ArrowUp"/.test(src), "置顶行 Shift+方向键可排序（键盘替代）");
must(/function\s+clearPinDropMarks\s*\(/.test(src) && /function\s+markPinDrop\s*\(/.test(src), "拖动落点标记有清理与去重");
must(src.includes(".cherry-pin.drag-over-below { box-shadow: inset 0 -2px 0 var(--cherry-accent); }"), "往下拖时落点线画在目标下沿");
must(/function\s+pinDropsBelow\s*\(/.test(src), "含 pinDropsBelow()（决定线画在上沿还是下沿）");
must(/pinDropsBelow\(item\) \? \{ after: rowId\(to\) \} : \{ before: rowId\(to\) \}/.test(src), "落点线位置与插入位置一致");
must(/function\s+unmountPins\s*\(\s*\)\s*\{[\s\S]{0,200}closePinMenu\(\)/.test(src), "卸载置顶区时关掉右键菜单");
must(/orderPinnedRows: orderPinnedRows/.test(src) && /movePinOrder: movePinOrder/.test(src), "__test__ 暴露排序纯函数");

// 20. 顶栏标题前的标记固定成强调色圆点；角色图标只留在助手署名与思考提示
must(!src.includes('content: "🍑";'), "图标不再写死 🍑");
must(/\[class\*="titleCluster"\]::before\s*\{[^}]*content:\s*""/.test(src), "顶栏会话标题前是纯色圆点，不画角色图标");
must(/\[class\*="titleCluster"\]::before\s*\{[^}]*background:\s*var\(--cherry-accent\)/.test(src), "圆点用强调色");
must(/\[class\*="titleCluster"\]::before\s*\{[^}]*border-radius:\s*50%/.test(src), "圆点是正圆");
must(/\[data-cherry-done\]::before\s*\{\s*content:\s*var\(--cherry-role-icon/.test(src), "助手署名仍用 --cherry-role-icon");
must(src.includes('var(--cherry-role-name, "小桃子")') && src.includes('"--cherry-role-name"'), "助手标识名称可自定义（--cherry-role-name）并跟随角色图标");
must(src.includes('txt(tx("roleName")') && src.includes("roleName: \"小桃子\""), "设置页含「角色名称」项（i18n），默认小桃子");
must(src.includes('setProperty("--cherry-role-icon"'), "applyCherrySettings 写入 --cherry-role-icon");
must(src.includes('tx("roleBrandIcon")'), "设置页「角色/品牌图标」合并为一行（i18n）");
  must(!src.includes('"aria-label": "思考文案"'), "思考文案自定义已移除");

// 21. 顶部目录标题 → 可自定义品牌名与品牌图标
must(src.includes("brandName"), "含品牌名称设置 brandName");
must(src.includes("brandLogo"), "含品牌图标设置 brandLogo");
must(/function\s+applyBrand\s*\(/.test(src), "含 applyBrand()");
must(src.includes("cherry-tab--brand"), "含品牌态样式 cherry-tab--brand");
must(src.includes('txt(tx("brandName")'), "设置页含「品牌名称」（i18n）");
must(src.includes("品牌图标"), "设置页含「品牌图标」");
must(src.includes("iconBrandRow"), "含角色/品牌图标合并行（可上传图片）");
must(src.includes("readAsDataURL"), "品牌图标支持上传图片");
must(src.includes('accept: "image/*"'), "品牌图标上传接受图片");
must(src.includes("跟随角色图标"), "品牌图标留空跟随角色图标");
must(src.includes('"DeepSeek Harness"'), "品牌名默认 DeepSeek Harness");
// 顶栏这个位置只放品牌图标 + 品牌标题，不显示会话标题（2026-11-28 用户两次纠正）
must(!src.includes("cherry-tab__session"), "顶栏不含会话标题节点");
must(!src.includes("cherry-tab__sep"), "顶栏不含标题分隔线");
must(!src.includes("currentTitle"), "不再读取会话标题");
must(src.includes("if (label.textContent !== brand) label.textContent = brand;"), "顶栏标题只写品牌名");

// 交互复查（键盘可达、状态一致、不无限重建）
must(src.includes("function refocusRail"), "图标栏菜单动作后按名字找回焦点");
must(/if \(e\.key === "Tab"\) \{ close\(\); return true; \}/.test(src) && /function menuKeyNav/.test(src), "菜单 Tab 离开即关闭（三处菜单共用一份键盘导航）");
must(src.includes('btns[i].setAttribute("aria-current", "page")'), "图标栏同步 aria-current");
must(src.includes("function onceRender"), "补渲染用一次性定时器");
must(src.includes("const expectCount = main.length + (rest.length ? 1 : 0);"), "顶栏早退按实际渲染数量比较");
must(src.includes("if (e.target !== item) return;"), "置顶项内按钮按键不触发打开会话");
must(src.includes('if (seq !== memBadgeSeq) return;'), "角标轮询有请求序号守卫");
must(src.includes('const commit = function (next)'), "设置写入副作用移出 React updater");
must(src.includes('if (!small) { announce(tx("imageTooLarge")); return; }'), "图片处理失败不再回落原图");
must(src.includes("function syncFrameObserver"), "frame 观察器换节点会重挂");
must(!src.includes("frame.__cherryRbo"), "不再把观察器挂在 frame 自定义字段上");
must(src.includes('fallbackDisposers'), "ctx.effect 缺失时仍能收尾");
must(src.includes('return 280;'), "侧栏宽度兜底与 CSS 默认一致");
must(src.includes('contentScrollTimer'), "滚动装饰有节流");
must(src.includes('announceLast'), "朗读提示去重");
must(src.includes('.cherry-pins[data-empty="1"] { display: none; }'), "无置顶时不占位");
must(src.includes('visibility: hidden !important; pointer-events: none !important;'), "被藏的账户区保留几何做菜单锚点");

// 会话标题右侧的 Agent 预设胶囊（标准模式/创造模式）：皮肤不再隐藏它
must(src.includes("[data-cherry-preset]"), "模式胶囊按运行时认领的属性选（不再写死宿主编译哈希）");
must(!/nIjNjW/.test(src), "源码里不再残留宿主编译哈希类名");
must(!/\[data-cherry-preset\]\s*\{\s*display:\s*none/.test(src), "模式胶囊不再被 display:none 藏掉");
must(/@container \(width > 400px\)[\s\S]{0,220}data-cherry-preset[\s\S]{0,120}display: inline-flex/.test(src), "标题行够宽时显示模式胶囊（容器查询门控）");
must(src.includes("function adoptHostParts()"), "运行时认领函数存在");
must(/classEndsWith\(node, "_frame"\)/.test(src), "导航刻度条按类名后缀认领（换构建哈希也能命中）");
must(/for \(let up = 0; up < 5/.test(src), "导航刻度条向上找容器（宿主是 frame > marks > mark，隔了一层）");
must(/data-cherry-tick="off"\] \[data-cherry-nav\]/.test(src), "导航条开关作用在认领后的容器上");
must(src.includes('border-radius: var(--cherry-radius-pill) !important;'), "模式胶囊做成圆角胶囊（走胶囊令牌）");

// 正文字重三档：常规 400 / 中粗 500 / 较粗 600，且必须压在 markdown 根节点上
// （宿主用 font 简写把 400 写死在根节点，改外层容器无效）
must(/data-cherry-body-weight="medium"\][^{]*\[class\*="markdown"\]\s*\{\s*font-weight:\s*500 !important/.test(src), "中粗档正文 500");
must(/data-cherry-body-weight="bold"\][^{]*\[class\*="markdown"\]\s*\{\s*font-weight:\s*600 !important/.test(src), "较粗档正文 600");
must(/data-cherry-body-weight="bold"\][^{]*:where\(strong, b\)\s*\{\s*font-weight:\s*700 !important/.test(src), "较粗档下加粗提到 700，保住层级");
must(/data-cherry-body-weight\][^{]*:where\(pre, pre code\)\s*\{\s*font-weight:\s*400 !important/.test(src), "代码块不跟随正文字重");
// 新增设置项必须同时出现在默认值、读回逻辑、应用逻辑、设置界面四处，缺一处就会「点了没反应、刷新还原」
must(src.includes('bodyWeight: "normal"'), "字重有默认值");
must(/bodyWeight:\s*\(o\.bodyWeight === "medium" \|\| o\.bodyWeight === "bold"\)/.test(src), "字重能从存储读回（漏掉会被默认值顶掉）");
must(/setAttribute\("data-cherry-body-weight"/.test(src), "字重写到 body 上");
must(/seg\(tx\("bodyWeight"\), "bodyWeight", \["normal", "medium", "bold"\]/.test(src), "设置界面有字重三档");

// 输出
let failed = 0;
for (const c of checks) {
  if (c.ok) console.log("  ✓ " + c.msg);
  else { failed++; console.error("  ✗ " + c.msg); }
}
if (failed) {
  console.error(`\n冒烟检查未通过：${failed}/${checks.length} 项失败`);
  process.exit(1);
}
console.log(`\n冒烟检查通过：${checks.length}/${checks.length}`);
