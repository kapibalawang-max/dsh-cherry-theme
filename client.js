window.__ModuleLoader__.load({
  id: "dsh-cherry-theme",
  factory: (require) => {
    "use strict";

    const React = require("react");

    const NS = "dsh-cherry-theme";
    const STYLE_ID = "dsh-cherry-theme-styles";
    const SKIN_ATTR = "data-cherry-skin";

    const FALLBACK = {
      nav: "玻璃主题",
      title: "玻璃主题",
      desc: "把界面排成玻璃质感的样子：最左一条图标栏，右侧是列表和对话两块面板，配合樱桃红点缀。",
      light: "浅色",
      dark: "深色",
      footnote: "自动跟随系统深浅色，装好即生效，无需刷新。",
    };
    const ZH = {
      nav: "玻璃主题",
      title: "玻璃主题",
      desc: "把界面排成玻璃质感的样子：最左一条图标栏，右侧是列表和对话两块面板，配合樱桃红点缀。",
      light: "浅色",
      dark: "深色",
      footnote: "自动跟随系统深浅色，装好即生效，无需刷新。",
    };
    const EN = {
      nav: "Glass Theme",
      title: "Glass Theme",
      desc: "Lays the UI out in glass: a slim icon rail on the far left, then a list panel and a chat panel, with a cherry-red accent.",
      light: "Light",
      dark: "Dark",
      footnote: "Follows the system light/dark automatically. On by default, no refresh needed.",
    };

    /* ---------- 界面文案：跟随宿主语言（<html lang>），中英两套 ---------- */
    function langTag() {
      let raw = "";
      try { raw = (document.documentElement && document.documentElement.getAttribute("lang")) || ""; } catch (e) { raw = ""; }
      if (!raw) { try { raw = (typeof navigator !== "undefined" && navigator.language) || ""; } catch (e) { raw = ""; } }
      return /^zh/i.test(raw) ? "zh" : "en";
    }
    const L10N = {
      zh: {
        nav: "功能", newSession: "新会话", settings: "设置",
        collapse: "折叠会话列表", expand: "展开会话列表",
        moveTop: "移到最上", moveUp: "上移", moveDown: "下移", moveBottom: "移到最下",
        hideIcon: "隐藏图标", restoreIcons: "恢复隐藏的图标（{n}）",
        resizeSidebar: "调整会话列表宽度", resizeRightbar: "调整右侧栏宽度",
        pinned: "置顶区", unpin: "取消置顶", workspaces: "工作区",
        runningHint: "，正在运行", unreadHint: "，已跑完，未查看",
        addWorkspace: "新建工作区", searchSessions: "搜索会话",
        more: "更多", moreViews: "更多视图", convViews: "会话视图",
        appearance: "外观", radius: "圆角", accent: "强调色", convWidth: "会话区宽度",
        bodyText: "正文文字", bodyWeight: "字重",
        wt_normal: "常规", wt_medium: "中粗", wt_bold: "较粗",
        brandRole: "品牌与角色", elements: "界面元素", reset: "恢复默认",
        roleBrandIcon: "角色 / 品牌图标", roleIcon: "角色图标", brandIcon: "品牌图标",
        roleIconTip: "角色图标（思考提示、小桃子署名共用）",
        brandIconTip: "品牌图标：可填 emoji / 图片链接，或点「上传」；留空则跟随角色图标",
        brandIconPreview: "品牌图标预览", upload: "上传", clear: "清除",
        clearTip: "清除（恢复跟随角色图标）", roleName: "角色名称", brandName: "品牌名称",
        swTabs: "顶栏视图标签", swActions: "消息操作按钮", swTick: "会话导航条",
        swMe: "我的头像", swPins: "置顶区", swPerf: "性能模式（关掉磨砂）",
        rad_sm: "小", rad_md: "中", rad_lg: "大",
        acc_blue: "系统蓝", acc_mint: "薄荷绿", acc_purple: "紫罗兰",
        acc_pink: "玫瑰粉", acc_orange: "琥珀橙", acc_graphite: "石墨灰",
        acc_cherry: "樱桃红", acc_indigo: "靛蓝",
        w_official: "官方", w_full: "全屏",
        copy: "复制", speak: "朗读", branch: "在新对话中分支", copied: "已复制",
        saveFailed: "改动已生效，但没能记住（本地存储空间不足），刷新后会恢复原样",
        imageTooLarge: "这张图太大，没能处理，换一张试试",
        unpinFailed: "取消置顶没成功，再试一次",
        meLabel: "我", branches: "在新对话中分支"
      },
      en: {
        nav: "Navigation", newSession: "New session", settings: "Settings",
        collapse: "Collapse session list", expand: "Expand session list",
        moveTop: "Move to top", moveUp: "Move up", moveDown: "Move down", moveBottom: "Move to bottom",
        hideIcon: "Hide icon", restoreIcons: "Restore hidden icons ({n})",
        resizeSidebar: "Resize session list", resizeRightbar: "Resize right panel",
        pinned: "Pinned", unpin: "Unpin", workspaces: "Workspaces",
        runningHint: ", running", unreadHint: ", finished, not read yet",
        addWorkspace: "New workspace", searchSessions: "Search sessions",
        more: "More", moreViews: "More views", convViews: "Conversation views",
        appearance: "Appearance", radius: "Corner radius", accent: "Accent color", convWidth: "Conversation width",
        bodyText: "Body text", bodyWeight: "Weight",
        wt_normal: "Regular", wt_medium: "Medium", wt_bold: "Bold",
        brandRole: "Brand and role", elements: "Interface elements", reset: "Reset to defaults",
        roleBrandIcon: "Role / brand icon", roleIcon: "Role icon", brandIcon: "Brand icon",
        roleIconTip: "Role icon, shared by the thinking hint and assistant signature",
        brandIconTip: "Brand icon: emoji or image URL, or use Upload; leave empty to follow the role icon",
        brandIconPreview: "Brand icon preview", upload: "Upload", clear: "Clear",
        clearTip: "Clear (follow the role icon again)", roleName: "Role name", brandName: "Brand name",
        swTabs: "Top bar view tabs", swActions: "Message action buttons", swTick: "Conversation navigator",
        swMe: "My avatar", swPins: "Pinned section", swPerf: "Performance mode (no blur)",
        rad_sm: "Small", rad_md: "Medium", rad_lg: "Large",
        acc_blue: "Blue", acc_mint: "Mint", acc_purple: "Purple",
        acc_pink: "Pink", acc_orange: "Orange", acc_graphite: "Graphite",
        acc_cherry: "Cherry", acc_indigo: "Indigo",
        w_official: "Official", w_full: "Full width",
        copy: "Copy", speak: "Read aloud", branch: "Branch into new chat", copied: "Copied",
        saveFailed: "Applied, but not saved (local storage is full). It will reset after a refresh.",
        imageTooLarge: "That image could not be processed. Try a smaller one.",
        unpinFailed: "Could not unpin it. Try again.",
        meLabel: "Me", branches: "Branch into new chat"
      }
    };
    function tx(key, vars) {
      const table = L10N[langTag()] || L10N.en;
      let s = table[key];
      if (s == null) s = L10N.en[key] != null ? L10N.en[key] : key;
      if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] == null ? m : String(vars[k]); });
      return s;
    }

    /* ---------- 图标（16 网格，currentColor 描边） ---------- */
    const ICON = {
      layout: '<rect x="2.4" y="3.2" width="11.2" height="9.6" rx="2"/><line x1="6.4" y1="3.2" x2="6.4" y2="12.8"/>',
      list: '<line x1="3" y1="4.5" x2="13" y2="4.5"/><line x1="3" y1="8" x2="13" y2="8"/><line x1="3" y1="11.5" x2="13" y2="11.5"/>',
    };

    function svg(inner, size, sw) {
      return '<svg viewBox="0 0 16 16" width="' + size + '" height="' + size +
        '" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.4) +
        '" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
    }

    const CSS = `
/* ================= 0. 令牌（把界面拆成 底部 chrome / 内容面板 两层） ================= */
body[data-cherry-skin] {
  --cherry-rail: 48px;
  --cherry-tab-h: 46px;
  /* 会话区标题行高度：header 本身、滚动区顶部让位、代码块吸顶点三处共用，别再各写一个数 */
  --cherry-header-h: 54px;
  --cherry-gap: 10px;
  /* 间距阶梯：2/4/6/8/10/12/16。原来 1/3/5/7/9/14/20/21 散着写，全部归到这里；
     6 与 10 是密集控件里的真实档位（图标栏、菜单项），不做合并。 */
  --cherry-space-1: 2px;
  --cherry-space-2: 4px;
  --cherry-space-3: 6px;
  --cherry-space-4: 8px;
  --cherry-space-5: 10px;
  --cherry-space-6: 12px;
  --cherry-space-7: 16px;
  --cherry-radius: 12px;
  /* 圆角三档：小控件 / 行 / 面板（12 是面板、14 是浮层）。原来 5/6/8/9/10/11/12/14/18
     散着写，全部收敛到下面这几个令牌；2px 只留给选中细条，不算档位。 */
  --cherry-radius-xs: 8px;
  --cherry-radius-sm: 10px;
  --cherry-radius-lg: 14px;
  /* 胶囊与正圆：不是「档位」，是形状语义 */
  --cherry-radius-pill: 999px;
  --cherry-radius-round: 50%;
  /* 动效时长两档：微交互 / 转场。原来 120/140/160/180/200/260 混用 */
  /* 字号四档：角标 / 次要 / 正文 / 标题。原来 10/11/12/13/14/15/16 七档混用 */
  --cherry-fs-badge: 11px;
  --cherry-fs-caption: 12px;
  --cherry-fs-body: 13px;
  --cherry-fs-title: 16px;
  --cherry-dur-fast: 140ms;
  --cherry-dur-base: 200ms;
  --cherry-dur-slow: 260ms;
  --cherry-ease-out: cubic-bezier(0.2, 0, 0, 1);
  /* 尺寸/位移变化用标准曲线：起步稍快、收尾极缓，和 ease-out 一样稳但没有前段拖沓 */
  --cherry-ease-standard: cubic-bezier(0.4, 0, 0.2, 1);
  --cherry-chrome: #f1f1f1;
  /* 会话区底色：纯白太刺眼、和外壳也拉不开层次；用极浅的暖灰 #fbfbfc，
     比纯白柔和，又和外壳 #f1f1f1 有一档差，浮岛浮得起来。 */
  --cherry-content: #fbfbfc;
  --cherry-content-2: #f7f7f9;
  --cherry-input: #f2f2f4;
  --cherry-bubble: #eeeff2;
  --cherry-tab-active: #e2e2e2;
  --cherry-accent: #ee5a4d;
  /* hover 色从强调色派生：换主题色（蓝/绿/粉…）时跟着变，不再固定为樱桃红。
     color-mix 的 88% 与原 #d8402f 基本一致，肉眼同一档。 */
  --cherry-accent-hover: color-mix(in srgb, var(--cherry-accent) 88%, #000);
  --cherry-divider: rgba(20, 20, 25, 0.10);
  --cherry-icon: #6b6b73;
  --cherry-tree-line: rgba(20, 20, 25, 0.13);
  --cherry-row-active: rgba(15, 17, 21, 0.09);
  /* 输入卡片不画边框：靠一层比内容底稍深的填充色分区；聚焦不改变外观 */
  --cherry-composer-fill: #f2f2f2;


  /* ===== 液态玻璃配方 =====
     玻璃 = 半透明底（够透，能看见后面的光）+ 强磨砂 + 饱和度提升 + 内高光 + 外柔影。
     三层高光：顶边一道亮线、左上角一团柔光、底边一道内阴影，做出「有厚度的玻璃」。 */
  /* 浅色底上玻璃最容易「看不见」：白玻璃压浅底 = 没有对比。
     窗口透明后背后是桌面，玻璃要够透才能看见桌面被磨砂；靠冷色描边立住轮廓、投影压深。 */
  /* 对比度下限：22% 白玻璃在深色壁纸后面只剩 1.6:1，正文直接读不清。
     实测把不透明度提到 80% 后，最差壁纸（纯黑）下正文仍 ≥7:1、图标 ≥3:1，
     同时保留磨砂与内高光，桌面移动仍能隐约透上来。 */
  --cherry-glass: color-mix(in srgb, #ffffff 80%, transparent);
  --cherry-glass-strong: color-mix(in srgb, #ffffff 90%, transparent);
  --cherry-glass-edge: rgba(255, 255, 255, 0.95);
  --cherry-glass-rim: rgba(120, 132, 158, 0.30);
  --cherry-glass-shadow: rgba(20, 20, 25, 0.22);
  /* 会话区顶部的玻璃反光：面板是实色（正文要清晰），只靠顶部一层很淡的白渐变
     让它看起来像被一块玻璃压着，和外壳的玻璃连成一片。 */
  --cherry-content-sheen: rgba(255, 255, 255, 0.52);
  --cherry-content-edge: rgba(255, 255, 255, 0.95);
  /* 16px 是实测出来的上限：34px 时侧栏滚动只有 45-50 帧（每三帧掉一帧），
     16px 满 60 帧，再往上 20px 又开始掉。玻璃的质感主要来自内高光与描边，
     模糊半径只是背后的桌面糊多少，16px 与 34px 肉眼几乎分不出，所以取 16。 */
  --cherry-glass-blur: 16px;
  /* 小控件（页签、选项、输入框、头像）用更小的模糊半径：视觉几乎一样，GPU 便宜很多 */
  --cherry-glass-blur-sm: 8px;
  /* 性能模式：开启后整块磨砂关掉、玻璃退回实色（见 data-cherry-perf 规则）。
     只压半径没用——16px 压到 10px，肉眼和帧率都看不出来，等于开关白给。 */
  --cherry-glass-sat: 200%;
  /* 玻璃内高光：顶边亮线 + 左上柔光 + 底边内阴影，外面再套一圈冷色描边 */
  --cherry-glass-sheen:
    inset 0 1px 0 var(--cherry-glass-edge),
    inset 0 20px 30px -22px rgba(255, 255, 255, 0.95),
    inset 0 -1px 0 rgba(255, 255, 255, 0.4),
    0 0 0 0.5px var(--cherry-glass-rim);
  /* 阴影三档：贴地 / 浮岛 / 弹窗。原来六种写法混用 */
  --cherry-shadow-ground: 0 1px 2px rgba(20, 20, 25, 0.10);
  --cherry-shadow-island: 0 1px 2px rgba(20, 20, 25, 0.14), 0 14px 34px -12px rgba(20, 20, 25, 0.30);
  --cherry-shadow-popover: 0 16px 40px -12px rgba(20, 20, 25, 0.30);
  /* 浮岛投影：贴地一层 + 大范围柔影，浮起来才像一块玻璃板 */
  --cherry-glass-drop: var(--cherry-shadow-island);
  /* 浮岛外壳底：比玻璃深一档的柔和渐变，浮岛浮在上面才有层次 */
  /* 窗口本身是 macOS 原生 vibrancy（毛玻璃）：body 留透明，系统级玻璃才透得上来；
     外壳与浮岛再叠自己的玻璃。系统「降低透明度」时由下面的回退规则改回实色。 */
  background: transparent !important;
}

/* ===== 宿主令牌兜底值（浅色）=====
   宿主以后改令牌名或换主题系统时，上面那些 var(--dsw-x, ...) 不会变成透明或继承色，
   而是回落到这里的一套纯字面值（不带任何宿主变量，所以自身不会跟着塌）。 */
body[data-cherry-skin] {
  --cherry-fb-fg1: #0f1115;
  --cherry-fb-fg2: #61666b;
  --cherry-fb-fg3: #81858c;
  --cherry-fb-line1: rgba(20, 20, 25, 0.12);
  --cherry-fb-line2: rgba(20, 20, 25, 0.06);
  --cherry-fb-content: #fbfbfc;
  --cherry-fb-content2: #f7f7f9;
  --cherry-fb-input: #f2f2f4;
  --cherry-fb-tabactive: #e2e2e2;
  --cherry-fb-hover: rgba(15, 17, 21, 0.09);
  --cherry-fb-accent: #ee5a4d;
  --cherry-fb-warn: #b25000;
  --cherry-fb-success: #248a3d;
  --cherry-fb-danger: #d70015;
  --cherry-fb-info: #0a84ff;
  --cherry-fb-shadow: rgba(15, 17, 21, 0.35);
  --cherry-fb-icon: #6b6b73;
  --cherry-fb-chrome: #f1f1f1;
  --cherry-fb-bubble: #eeeff2;
  --cherry-fb-composer: #f2f2f2;
  --cherry-fb-radius: 12px;
}

/* ===== 宿主令牌兜底值（深色）=====
   宿主以后改令牌名或换主题系统时，上面那些 var(--dsw-x, ...) 不会变成透明或继承色，
   而是回落到这里的一套纯字面值（不带任何宿主变量，所以自身不会跟着塌）。 */
body[data-cherry-skin][data-ds-dark-theme] {
  --cherry-fb-fg1: #f9fafb;
  --cherry-fb-fg2: #cfd3d6;
  --cherry-fb-fg3: #a6a6ac;
  --cherry-fb-line1: rgba(255, 255, 255, 0.16);
  --cherry-fb-line2: rgba(255, 255, 255, 0.10);
  --cherry-fb-content: #1f1f22;
  --cherry-fb-content2: #232327;
  --cherry-fb-input: #2a2a2e;
  --cherry-fb-tabactive: #454548;
  --cherry-fb-hover: rgba(255, 255, 255, 0.13);
  --cherry-fb-accent: #ff5a4d;
  --cherry-fb-warn: #ff9f0a;
  --cherry-fb-success: #30d158;
  --cherry-fb-danger: #ff453a;
  --cherry-fb-info: #409cff;
  --cherry-fb-shadow: rgba(0, 0, 0, 0.6);
  --cherry-fb-icon: #a6a6ac;
  --cherry-fb-chrome: #17171a;
  --cherry-fb-bubble: #2b2b30;
  --cherry-fb-composer: #2c2c31;
  --cherry-fb-radius: 12px;
}

body[data-cherry-skin][data-ds-dark-theme] {
  --cherry-chrome: #17171a;
  /* 会话区底色：原来 #171717 太黑、和外壳几乎同色，浮岛浮不起来；
     提到 #1f1f22，比外壳亮一档，正文长时间看也不刺眼。 */
  --cherry-content: #1f1f22;
  --cherry-content-2: #232327;
  --cherry-input: #2a2a2e;
  --cherry-bubble: #2b2b30;
  --cherry-tab-active: #454548;
  --cherry-accent: #ff5a4d;
  --cherry-accent-hover: color-mix(in srgb, var(--cherry-accent) 86%, #fff);
  --cherry-divider: rgba(255, 255, 255, 0.12);
  --cherry-icon: #a6a6ac;
  --cherry-tree-line: rgba(255, 255, 255, 0.16);
  --cherry-row-active: rgba(255, 255, 255, 0.13);
  --cherry-composer-fill: #2c2c31;
  /* 液态玻璃（深色）：深色底要立得住——太透会让桌面亮色透上来、面板发灰、文字对比掉。
     86% / 92% 是对比度下限：浅色壁纸下深色玻璃只有到这一档，图标才不至于掉到 1.5:1。 */
  --cherry-glass: color-mix(in srgb, #1b1b1f 86%, transparent);
  --cherry-glass-strong: color-mix(in srgb, #1b1b1f 92%, transparent);
  --cherry-glass-edge: rgba(255, 255, 255, 0.34);
  --cherry-glass-rim: rgba(255, 255, 255, 0.18);
  --cherry-glass-shadow: rgba(0, 0, 0, 0.7);
  /* 深色同样只取很淡的一档：再高正文区就开始发灰。 */
  --cherry-content-sheen: rgba(255, 255, 255, 0.115);
  --cherry-content-edge: rgba(255, 255, 255, 0.62);
  --cherry-glass-sheen:
    inset 0 1px 0 var(--cherry-glass-edge),
    inset 0 20px 30px -22px rgba(255, 255, 255, 0.30),
    inset 0 -1px 0 rgba(255, 255, 255, 0.10),
    0 0 0 0.5px var(--cherry-glass-rim);
  --cherry-shadow-ground: 0 1px 2px rgba(0, 0, 0, 0.5);
  --cherry-shadow-island: 0 1px 1.5px rgba(0, 0, 0, 0.5), 0 12px 34px -10px rgba(0, 0, 0, 0.7);
  --cherry-shadow-popover: 0 16px 44px -12px rgba(0, 0, 0, 0.75);
  --cherry-glass-drop: var(--cherry-shadow-island);
  /* 自足深色令牌：即使宿主主题引擎未及时切换，皮肤也强制整套深色（跟随系统兜底） */
  --dsw-alias-bg-base: var(--dsw-static-neutral-bluish-950, var(--cherry-fb-chrome));
  --dsw-alias-bg-layer-1: var(--dsw-static-neutral-bluish-875, var(--cherry-fb-chrome));
  --dsw-alias-bg-layer-2: var(--dsw-static-neutral-bluish-850, var(--cherry-fb-chrome));
  --dsw-alias-bg-layer-3: var(--dsw-static-neutral-bluish-800, var(--cherry-fb-content2));
  --dsw-alias-bg-overlay: var(--dsw-static-neutral-bluish-700, var(--cherry-fb-icon));
  --dsw-alias-label-primary: var(--dsw-static-neutral-bluish-50, var(--cherry-fb-fg1));
  --dsw-alias-label-secondary: var(--dsw-static-neutral-bluish-300, var(--cherry-fb-icon));
  --dsw-alias-label-tertiary: var(--dsw-static-neutral-bluish-400, var(--cherry-fb-icon));
  --dsw-alias-label-caption: var(--dsw-static-neutral-bluish-600, var(--cherry-fb-icon));
  --dsw-alias-label-dimmed: var(--dsw-static-neutral-bluish-200, var(--cherry-fb-line1));
  --dsw-alias-border-l1: #ffffff0f;
  --dsw-alias-border-l2: #ffffff1f;
  --dsw-alias-border-l3: #ffffff29;
  --dsw-alias-border-l4: #fff3;
  --dsw-alias-brand-primary: var(--dsw-static-neutral-bluish-50, var(--cherry-fb-fg1));
  --dsw-alias-button-info-fill: var(--dsw-static-deepseek-400, var(--cherry-fb-info));
  --dsw-alias-state-business-primary: var(--dsw-static-deepseek-400, var(--cherry-fb-info));
  --dsw-alias-interactive-bg-hover: #ffffff14;
  --dsw-alias-card-fill: var(--dsw-static-neutral-850, var(--cherry-fb-chrome));
  --dsw-alias-card-fill-hover: var(--dsw-static-neutral-800, var(--cherry-fb-content2));
  --dsw-alias-markdown-code-block: var(--dsw-static-neutral-bluish-900, var(--cherry-fb-chrome));
  --dsw-alias-markdown-code-block-banner: var(--dsw-static-neutral-bluish-850, var(--cherry-fb-chrome));
  --dsw-alias-markdown-inline-code: var(--dsw-static-neutral-800, var(--cherry-fb-content2));
  --dsw-alias-scrollbar-bg-l1: var(--dsw-static-neutral-700, var(--cherry-fb-icon));
  --dsw-alias-scrollbar-bg-l2: var(--dsw-static-neutral-700, var(--cherry-fb-icon));
  --dsw-alias-scrollbar-hover-l1: var(--dsw-static-neutral-600, var(--cherry-fb-icon));
  --dsw-alias-scrollbar-hover-l2: var(--dsw-static-neutral-600, var(--cherry-fb-icon));
  --dsw-specific-input-major: var(--dsw-static-neutral-bluish-850, var(--cherry-fb-chrome));
  --dsw-specific-sidebar-fill: var(--dsw-static-neutral-bluish-900, var(--cherry-fb-chrome));
  --dsw-specific-bubble: var(--dsw-static-neutral-bluish-850, var(--cherry-fb-chrome));
  --dsw-specific-sidebar-nav-item-active: var(--dsw-static-neutral-bluish-750, var(--cherry-fb-input));
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l4, var(--cherry-fb-line2));
  background: transparent !important;
}

/* ================= 1. 外框：留出左侧图标栏，底色用 chrome ================= */
body[data-cherry-skin]:not([data-cherry-bot]) div:has(> [data-rightbar-col]) {
  box-sizing: border-box !important;
  /* 顶部条贴窗口上沿，内容从它下面 + 一道缝开始；
     左侧让出「左边距一道缝 + 图标栏宽度 + 图标栏与列表之间一道缝」，和顶部那道缝等宽 */
  padding: calc(var(--cherry-tab-h) + var(--cherry-gap)) var(--cherry-gap) var(--cherry-gap) calc(var(--cherry-gap) * 2 + var(--cherry-rail)) !important;
  /* 列间不留 gap：缝隙改由列内 padding 造，左右两侧和中间那道缝才能一样宽 */
 gap: 0 !important;
  /* 外框透明：缝隙里透出的就是 macOS 桌面（窗口本身是原生 vibrancy） */
  background: transparent !important;
  overflow: hidden !important;
  grid-template-columns: var(--cherry-sidebar-w, 280px) minmax(0px, 1fr) 0px !important;
}
/* 彩色底光已去掉：窗口透明后，玻璃背后就是 macOS 桌面本身，
   不需要再叠一层彩色光假装背景（那样会挡住桌面、也把玻璃染上色）。 */
body[data-cherry-skin] { position: relative; }
/* 折叠/展开瞬态过渡：仅由用户点折叠按钮触发（窗口缩放/自动收起不加类，保持实时跟手） */
body[data-cherry-skin][data-cherry-anim]:not([data-cherry-bot]) div:has(> [data-rightbar-col]) {
  transition: grid-template-columns var(--cherry-dur-slow) var(--cherry-ease-standard) !important;
}
@media (prefers-reduced-motion: reduce) {
  body[data-cherry-skin][data-cherry-anim] div:has(> [data-rightbar-col]) { transition: none !important; }
}

/* 系统「降低透明度 / 提高对比度」：玻璃整体退回实色，文字对比不受影响（与 Glisse 同一套原则） */
/* ===== 性能模式（设置里可开）：整块磨砂关掉，玻璃退回实色 =====
   原来只把半径 16px 压到 10px，肉眼分不出、合成开销也几乎没降，开关等于白给。
   现在直接 blur 0 + 实色底：背后壁纸不再参与模糊，界面变成哑光平面板，
   只留一圈极淡描边把层次分开，皮肤自己的过渡也一起归零。
   壁纸是纯色时不糊东西，差别主要落在「内高光消失 + 切换不再渐变」上。 */
body[data-cherry-skin][data-cherry-perf="on"] {
  --cherry-glass-blur: 0px;
  --cherry-glass-blur-sm: 0px;
  --cherry-glass: var(--cherry-chrome);
  --cherry-glass-strong: var(--cherry-chrome);
  --cherry-glass-sheen: 0 0 0 0.5px var(--cherry-glass-rim);
  --cherry-glass-drop: 0 1px 2px rgba(20, 20, 25, 0.10);
  /* 浮起的柔影也收掉：卡片回到同一个平面上，只留 1px 贴地影，
     投影是大面积合成项，去掉之后整窗重绘明显变轻。 */
  --cherry-shadow-island: var(--cherry-shadow-ground);
  --cherry-shadow-popover: var(--cherry-shadow-ground);
  /* 皮肤自己的过渡一并归零：展开/收起、页签切换、悬停浮起都变成瞬间到位，
     不用再等 140-260ms，手感更利落，也少一批逐帧重绘。 */
  --cherry-dur-fast: 0ms;
  --cherry-dur-base: 0ms;
  --cherry-dur-slow: 0ms;
}
/* 大面板直接不建 backdrop root：光把半径写 0 仍然会采样背后的图层，
   面积一大就还是白花钱，这里干脆摘掉。 */
body[data-cherry-skin][data-cherry-perf="on"] .cherry-tabbar,
body[data-cherry-skin][data-cherry-perf="on"] .cherry-rail,
body[data-cherry-skin][data-cherry-perf="on"] [data-composer-card],
body[data-cherry-skin][data-cherry-perf="on"] [class*="sidebarCol"],
body[data-cherry-skin][data-cherry-perf="on"] [data-rightbar-col] [data-sidebar-right-panel] {
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
}
@media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
  body[data-cherry-skin] {
    --cherry-glass: var(--cherry-chrome);
    --cherry-glass-strong: var(--cherry-chrome);
    --cherry-glass-edge: transparent;
    --cherry-glass-rim: transparent;
    --cherry-glass-sheen: none;
    --cherry-glass-drop: 0 1px 2px rgba(20, 20, 25, 0.12);
    background: var(--cherry-chrome) !important;
  }
  body[data-cherry-skin] .cherry-tabbar,
  body[data-cherry-skin] .cherry-rail,
  body[data-cherry-skin]:not([data-cherry-bot]) [class*="sidebarCol"],
  body[data-cherry-skin] .cherry-menu,
  body[data-cherry-skin] .cherry-rail-menu,
  body[data-cherry-skin] .cherry-moremenu,
  body[data-cherry-skin] .cherry-update-toast,
  body[data-cherry-skin] .cherry-tab--active,
  body[data-cherry-skin] .cherry-viewtab.is-active,
  body[data-cherry-skin] .cherry-set-group__body,
  body[data-cherry-skin] .cherry-set__input,
  body[data-cherry-skin] .cherry-set__opt.is-on {
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
  }
  body[data-cherry-skin]::before { display: none; }
}

/* 侧栏收起（跟随宿主 data-sidebar-collapsed / 抽屉态）：首列真正归 0，内容面板补回左圆角，不留残宽 */
body[data-cherry-skin][data-cherry-sb-closed]:not([data-cherry-bot]) div:has(> [data-rightbar-col]) {
  grid-template-columns: 0px minmax(0px, 1fr) 0px !important;
}
body[data-cherry-skin][data-cherry-sb-closed]:not([data-cherry-bot]):not([data-cherry-sb-drawer]) [class*="sidebarCol"] {
  overflow: hidden !important;
  border: 0 !important;
  box-shadow: none !important;
  background: transparent !important;
}
body[data-cherry-skin][data-cherry-sb-closed] .cherry-resizer { display: none !important; }
body[data-cherry-skin][data-cherry-sb-closed]:not([data-cherry-bot]) [class*="centerCol"] {
  border-left: 0 !important;
  border-radius: var(--cherry-radius) !important;
}
body[data-cherry-skin][data-cherry-sb-closed][data-cherry-rb-open]:not([data-cherry-bot]) [class*="centerCol"] {
  border-radius: var(--cherry-radius) !important;
}

/* 窄屏抽屉浮层（宿主 <768px 时把侧栏切成 absolute 浮层 + drawerMask 遮罩）：
   宿主负责定位（position:absolute / z-index:71 / 宽度内联）与遮罩点击关闭，皮肤只补外观——
   玻璃底、右侧圆角、投影，并让出顶部自建标签栏的高度，避免被顶栏压住。 */
body[data-cherry-skin][data-cherry-sb-drawer]:not([data-cherry-bot]) [class*="sidebarCol"] {
  top: calc(var(--cherry-tab-h) + var(--cherry-gap)) !important;
  border-radius: 0 var(--cherry-radius) var(--cherry-radius) 0 !important;
  background: var(--cherry-glass-strong) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-island) !important;
  overflow: hidden !important;
}
/* 抽屉打开时遮罩层要盖住中间内容、但落在顶栏之下，避免顶栏被遮罩糊住 */
body[data-cherry-skin][data-cherry-sb-drawer]:not([data-cherry-bot]) [data-sidebar-mask] {
  top: calc(var(--cherry-tab-h) + var(--cherry-gap)) !important;
}

/* ================= 1b. 顶部浏览器式标签栏（外壳） ================= */
.cherry-tabbar {
  position: fixed;
  /* 顶部条：横贯整窗，贴着窗口上沿（不是浮岛） */
  left: 0; right: 0; top: 0;
  height: var(--cherry-tab-h);
  z-index: 26;
  display: flex; align-items: center; justify-content: space-between;
  /* 左侧让出 macOS 红黄绿按钮（系统画在窗口 (16,18)），品牌块落在按钮右边；
     右侧多让出一组按钮的宽度，会话右侧那组操作键才能排在视图标签后面 */
  padding: 0 calc(var(--cherry-space-6) + 118px) 0 84px;
  box-sizing: border-box;
  background: var(--cherry-glass);
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  border-radius: 0;
  box-shadow: var(--cherry-glass-sheen), 0 6px 18px -12px var(--cherry-glass-shadow);
  -webkit-app-region: drag;
  font-family: inherit;
}
.cherry-tabbar__tabs {
  display: flex; align-items: center; gap: var(--cherry-space-4);
  min-width: 0; height: 100%;
  flex: 1 1 auto;
  -webkit-app-region: drag;
}
.cherry-tabbar__drag {
  flex: 1 1 auto;
  height: 100%;
  -webkit-app-region: drag;
}
/* 图标栏可拖窗口（空白处），但按钮/头像保持可点 */
.cherry-rail__btn, .cherry-rail__avatar { -webkit-app-region: no-drag; }
/* 顶栏内只有真正的按钮/标签不可拖，其余整条都可拖动窗口 */
.cherry-tabbar .cherry-tabbar__btn,
.cherry-tabbar .cherry-viewtablist,
.cherry-tabbar .cherry-viewtab,
.cherry-tabbar .cherry-viewtab * {
  -webkit-app-region: no-drag;
}
.cherry-tab {
  display: flex; align-items: center; gap: var(--cherry-space-2);
  height: 28px; max-width: 240px;
  padding: 0 var(--cherry-space-4) 0 var(--cherry-space-5);
  border-radius: var(--cherry-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2));
  font-size: var(--cherry-fs-caption);
  -webkit-app-region: drag;
}
.cherry-tab--active {
  background: var(--cherry-glass-strong);
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1));
  box-shadow: inset 0 0.5px 0 var(--cherry-glass-edge), 0 1px 2px rgba(0, 0, 0, 0.06);
}
.cherry-tab__emoji { font-size: var(--cherry-fs-title); line-height: 1; flex: 0 0 auto; display: flex; align-items: center; color: var(--cherry-icon); -webkit-app-region: drag; }
.cherry-tab__emoji svg { display: block; -webkit-app-region: drag; }
.cherry-tab__label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; -webkit-app-region: drag; }
.cherry-tab__close {
  width: 16px; height: 16px; flex: 0 0 auto;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: var(--cherry-radius-xs);
  background: transparent; color: inherit; opacity: 0.55; cursor: pointer;
  font-size: var(--cherry-fs-caption); line-height: 1;
}
.cherry-tab__close:hover { opacity: 1; background: color-mix(in srgb, var(--cherry-icon) 18%, transparent); }
.cherry-tab__add {
  width: 26px; height: 26px; flex: 0 0 auto;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: var(--cherry-radius-xs);
  background: transparent; color: var(--cherry-icon);
  font-size: var(--cherry-fs-title); line-height: 1; cursor: pointer;
}
.cherry-tab__add:hover { background: color-mix(in srgb, var(--cherry-icon) 16%, transparent); color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); }
.cherry-tab--brand { background: transparent !important; box-shadow: none !important; gap: var(--cherry-space-3); color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); transform: translateY(1px); }
.cherry-tab--brand { max-width: min(320px, 46vw); }
.cherry-tab--brand .cherry-tab__label { font-weight: 700; font-size: var(--cherry-fs-body); flex: 0 1 auto; min-width: 0; }
.cherry-tab--brand .cherry-tab__emoji { font-size: var(--cherry-fs-title); }
.cherry-tabbar__right { display: flex; align-items: center; gap: var(--cherry-space-1); -webkit-app-region: no-drag; }
.cherry-tabbar__btn {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: var(--cherry-radius-xs);
  background: transparent; color: var(--cherry-icon); cursor: pointer;
}
.cherry-tabbar__btn:hover { background: var(--cherry-glass-strong); box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-ground); color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); }
/* 会话区原来的「对话/记忆/技能…」视图行，移植到顶栏：镜像按钮，点击转派到原生标签 */
.cherry-viewtabs {
  display: flex; align-items: center; gap: var(--cherry-space-1); justify-content: flex-end;
  min-width: 0; flex: 0 1 auto; max-width: 60%; overflow-x: auto; overflow-y: hidden; height: 100%;
  scrollbar-width: none;
  -webkit-app-region: no-drag;
  position: relative;
}
/* 右侧栏折叠键：放在视图标签最右边。只在右侧栏展开时出现——
   收起态没有「要折叠的东西」，那个位置留给宿主自己的展开按钮。 */
.cherry-tabbar__fold {
  display: none;
  position: fixed;
  right: var(--cherry-space-6);
  top: 0;
  width: 28px; height: var(--cherry-tab-h);
  align-items: center; justify-content: center;
  border: 0; padding: 0; margin: 0;
  border-radius: var(--cherry-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2));
  cursor: pointer; -webkit-app-region: no-drag;
  z-index: 29;
  transition: background-color var(--cherry-dur-fast) var(--cherry-ease-out), color var(--cherry-dur-fast) var(--cherry-ease-out);
}
body[data-cherry-skin][data-cherry-rb-open] .cherry-tabbar__fold { display: inline-flex; }
.cherry-tabbar__fold:hover { background: var(--cherry-glass-strong); box-shadow: var(--cherry-glass-sheen); color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); }
.cherry-tabbar__fold:active { transform: scale(0.95); }
.cherry-tabbar__fold:focus-visible { outline: 2px solid color-mix(in srgb, var(--cherry-accent) 65%, transparent); outline-offset: 1px; }
@media (prefers-reduced-motion: reduce) { .cherry-tabbar__fold { transition: none; } .cherry-tabbar__fold:active { transform: none; } }
/* 溢出渐隐：标签超出可用宽度时，在还有内容的那一侧压一道渐隐，提示可以横向滑。
   滚动条是隐藏的，没有这道渐隐时溢出完全看不出来。 */
.cherry-viewtabs::before,
.cherry-viewtabs::after {
  content: ""; position: absolute; top: 0; bottom: 0; width: 22px;
  pointer-events: none; opacity: 0; transition: opacity var(--cherry-dur-fast) var(--cherry-ease-out); z-index: 1;
}
.cherry-viewtabs::before {
  left: 0;
  background: linear-gradient(to right, var(--cherry-glass), transparent);
}
.cherry-viewtabs::after {
  right: 0;
  background: linear-gradient(to left, var(--cherry-glass), transparent);
}
.cherry-viewtabs[data-overflow-start="1"]::before { opacity: 1; }
.cherry-viewtabs[data-overflow-end="1"]::after { opacity: 1; }
.cherry-viewtab {
  display: inline-flex; align-items: center;
  height: 26px; padding: 0 var(--cherry-space-5); max-width: 168px;
  border: 0; border-radius: var(--cherry-radius-xs); background: transparent;
  color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2));
  font-size: var(--cherry-fs-caption); line-height: 1; white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis; cursor: pointer;
  flex: 0 1 auto;
}
.cherry-viewtab:hover { background: color-mix(in srgb, var(--cherry-icon) 12%, transparent); color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); }
.cherry-viewtab.is-active { background: var(--cherry-glass-strong); -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm)); backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm)); box-shadow: var(--cherry-glass-sheen), 0 1px 3px var(--cherry-glass-shadow); color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); font-weight: 600; }
/* 选中态靠玻璃底 + 加粗表达，不再加前置小圆点（会和未读角标叠成两个点，语义重复） */
.cherry-badge { margin-left: var(--cherry-space-2); min-width: 16px; height: 16px; padding: 0 var(--cherry-space-2); border-radius: var(--cherry-radius-xs); background: var(--cherry-accent); color: #fff; font-size: var(--cherry-fs-badge); line-height: 16px; font-weight: 700; text-align: center; flex: 0 0 auto; }
.cherry-viewtablist { display: flex; align-items: center; gap: var(--cherry-space-1); min-width: 0; }
.cherry-viewtabs::-webkit-scrollbar { display: none; }
.cherry-menu {
  min-width: 148px; padding: var(--cherry-space-3);
  background: var(--cherry-glass-strong);
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  border: 0.5px solid var(--dsw-alias-border-l2, var(--cherry-fb-line1));
  border-radius: var(--cherry-radius);
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-popover);
  display: flex; flex-direction: column; gap: var(--cherry-space-1);
  -webkit-app-region: no-drag;
}
.cherry-menu__item {
  text-align: left; border: 0; background: transparent;
  color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2));
  font-size: var(--cherry-fs-caption); padding: 7px var(--cherry-space-5); border-radius: var(--cherry-radius-xs); cursor: pointer;
}
.cherry-menu__item:hover, .cherry-menu__item:focus-visible { background: var(--cherry-glass-strong); box-shadow: var(--cherry-glass-sheen); color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); }
/* 键盘焦点必须看得见：不再用 outline:none 抹掉，也不和悬停共用一条规则 */
.cherry-menu__item:focus-visible { outline: 2px solid color-mix(in srgb, var(--cherry-accent) 60%, transparent); outline-offset: -2px; }
.cherry-menu__item.is-active { color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); font-weight: 600; }
.cherry-native-tabs-hidden { display: none !important; }
/* 原生标签行的父行（宿主.titleRow 里那一条）视觉隐藏但保留测量/无障碍 */
/* 只藏宿主 popup 的包装层（radix popper），不动页面上任何 [role=menu]：
   之前把全应用的 role=menu/listbox 一起藏，属性挂着的那几百毫秒里别的右键菜单会整体消失。
   且只藏还没被我们摆好的那一层，摆好后立刻撤属性。 */
body[data-cherry-railmenu] [data-radix-popper-content-wrapper]:not([data-cherry-placed]) { visibility: hidden !important; opacity: 0 !important; }
/* 折叠左侧会话列表 + 手动拖宽手柄：收放状态统一由 data-cherry-sb-closed 驱动（规则见文件上方） */
.cherry-resizer {
  position: fixed; width: 10px; z-index: 35; cursor: col-resize;
  background: transparent; -webkit-app-region: no-drag;
}
/* 右侧栏：隐藏宿主左栏手柄（用自建左拖宽），右栏手柄对齐到真实边界 */
body[data-cherry-skin]:not([data-cherry-bot]) [data-side="sidebar"] { display: none !important; }
body[data-cherry-skin]:not([data-cherry-bot]) [data-side="rightbar"] { margin-left: -56px !important; }


/* ===== 交互期降级（拖动窗口边缘、拖分栏、拖侧栏时）=====
   缩放一帧要重算全窗样式，磨砂与大柔影最贵：实测 4 次缩放里样式重算 90ms、屏蔽皮肤后只有 36ms。
   拖动期间把外壳的磨砂关掉、柔影压成贴地影，松手 240ms 后自动恢复，肉眼只在拖动瞬间少一层磨砂。 */
body[data-cherry-skin][data-cherry-busy] .cherry-tabbar,
body[data-cherry-skin][data-cherry-busy] .cherry-rail,
body[data-cherry-skin][data-cherry-busy]:not([data-cherry-bot]) [class*="sidebarCol"],
body[data-cherry-skin][data-cherry-busy] [data-composer-card],
body[data-cherry-skin][data-cherry-busy] [class*="centerCol"] {
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  box-shadow: var(--cherry-glass-sheen) !important;
}

/* ================= 2. 两块内容面板：列表 + 对话，平铺、细分割线 ================= */
body[data-cherry-skin]:not([data-cherry-bot]) [class*="sidebarCol"] {
  /* 右边留一道缝，与对话区隔开；缝宽和外壳其它缝一致 */
  margin: 0 var(--cherry-gap) 0 0 !important;
  /* 液态玻璃：列表面板是外壳的一部分，半透明 + 强磨砂 + 内高光，让底光透上来 */
  background: var(--cherry-glass) !important;
  background-image: none !important;
  /* 侧栏占了整窗模糊面积的一半以上（实测 24.5 万 px²），但它本身已经 80% 不透明，
     背后的磨砂肉眼几乎看不出——这一层模糊去掉，玻璃质感由底色与内高光承担。 */
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  border: 0 !important;
  /* 浮岛：四角圆角 + 玻璃内高光 + 浮起投影 */
  border-radius: var(--cherry-radius) !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-glass-drop) !important;
  overflow: hidden !important;
}
body[data-cherry-skin]:not([data-cherry-bot]) [class*="centerCol"] { margin: 0 !important;
  /* 阅读面保持实色（正文要清晰），外圈仍给玻璃内高光与浮岛投影，和另外两块一致；
     顶部再叠一层很淡的白渐变，读起来像玻璃压在面板上沿。 */
  background: var(--cherry-content) !important;
  border: 0 !important;
  border-radius: var(--cherry-radius) !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-glass-drop) !important;
  overflow: hidden !important;
  --dsw-alias-bg-base: var(--cherry-content);
  --dsw-radius-panel: 10px;
}
/* 会话区顶部那道玻璃。
   会话面板本身是实色阅读面（正文要清晰），但它内部的会话容器还铺了一层实色，
   把面板自己的内高光和渐变全盖住了——这就是深色下顶边看着「没上玻璃」的原因。
   所以玻璃不做在面板背景上，改成压在内容上面的一层：顶部一条亮边 + 一段往下淡掉的白雾，
   和左边栏顶部那块玻璃接得上。指针事件穿透，不影响点选。 */
body[data-cherry-skin]:not([data-cherry-bot]):not([data-cherry-perf="on"]) [class*="centerCol"] {
  position: relative !important;
}
body[data-cherry-skin]:not([data-cherry-bot]):not([data-cherry-perf="on"]) [class*="centerCol"]::after {
  content: "" !important;
  position: absolute !important;
  left: 0; right: 0; top: 0;
  height: 104px;
  pointer-events: none !important;
  z-index: 3;
  border-radius: var(--cherry-radius) var(--cherry-radius) 0 0;
  background: linear-gradient(to bottom,
    var(--cherry-content-sheen) 0,
    color-mix(in srgb, var(--cherry-content-sheen) 22%, transparent) 56px,
    transparent 100%);
  box-shadow: inset 0 1px 0 var(--cherry-content-edge);
}
body[data-cherry-skin] [data-rightbar-col] {
  position: static !important;
  width: 0 !important;
  overflow: visible !important;
  background: transparent !important;
  border: 0 !important;
  box-shadow: none !important;
  --dsw-alias-bg-base: var(--cherry-content);
}
/* 浮层右侧栏整体下移，避开自建顶栏，露出自身的「分屏 / 全屏 / 收起」按钮；
   全屏态保持宿主原始的整窗铺满 */
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel]:not([data-sidebar-right-panel="fullscreen"]) {
  /* 抽屉式右侧栏：浮岛形态（顶部条下方、四周留缝、四角圆角），从右往左滑入。
     材质与左侧列表一致：半透明玻璃 + 强磨砂 + 内高光 + 浮岛投影。 */
  top: calc(var(--cherry-tab-h) + var(--cherry-gap)) !important;
  bottom: var(--cherry-gap) !important;
  right: var(--cherry-gap) !important;
  left: auto !important;
  background: var(--cherry-glass) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  border: 0 !important;
  border-radius: var(--cherry-radius) !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-glass-drop) !important;
  overflow: hidden !important;
  transform: translateX(calc(100% + var(--cherry-gap)));
  transition: transform var(--cherry-dur-base) var(--cherry-ease-standard);
  pointer-events: none;
}
body[data-cherry-skin][data-cherry-rb-open] [data-rightbar-col] [data-sidebar-right-panel]:not([data-sidebar-right-panel="fullscreen"]) {
  transform: translateX(0);
  pointer-events: auto;
  /* 只在展开时提升为合成层（滑入动画用），收起后不再常驻占一层 */
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel]:not([data-sidebar-right-panel="fullscreen"]) {
    transition: none !important;
  }
}
/* 右侧栏展开＝浮在所有内容之上：不挤占中间会话宽度；宽度拖拽/全屏仍走宿主原生 */
/* 宿主内层的 dock/float 容器不再单独画边框底色，统一由上面的浮层外框承担（避免内圆外方） */
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-host="dock"],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-host="float"] {
  background: transparent !important;
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
}
/* 全屏态：铺满整窗、方角；给实底，避免因内层透明而透出底层内容。
   顶部必须让出顶栏高度 —— 宿主全屏面板是 absolute;top:0，会从窗口最顶端开始，
   而自建顶栏（fixed、z-index 26、不透明）正好压在它上面，把页签行连同 × 关闭按钮整个盖住，
   表现为「全屏后点不到关闭标签」。与非全屏抽屉一样从顶栏下面起算即可。 */
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] {
  top: var(--cherry-tab-h) !important;
  /* 全屏铺满整窗：保持实色，否则玻璃会透出底下的会话内容、正文读不清 */
  background: var(--cherry-content) !important;
}
/* 全屏态内层恢复实色（上面把 dock 内层清透明了，全屏要盖回来） */
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] [data-dockkit-host="dock"],
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] [data-dockkit-pane],
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] [data-dockkit-pane-body],
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] [data-dockkit-tab-host],
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] [data-dockkit-tab-host-body],
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"] [data-dockkit-content] {
  background: var(--cherry-content) !important;
}
body[data-cherry-skin][data-ds-dark-theme] [data-rightbar-col] [data-sidebar-right-panel]:not([data-sidebar-right-panel="fullscreen"]) {
  box-shadow: var(--cherry-glass-sheen), var(--cherry-glass-drop) !important;
}

/* 右侧栏页签标题：可关闭页签（打开文件 / 图片后的「标题 + ×」）保留宿主自带的右侧渐隐，
   否则长标题会一直画到页签右边缘、压住 × 关闭按钮；只有不可关闭的引导页签（「开始」）才去掉遮罩 */
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-tab-quiet] [class*="tabTitle"] {
  -webkit-mask-image: none !important;
  mask-image: none !important;
}
/* 展开/收起用 transform 滑入滑出（见上方抽屉规则）；始终保持 flex 布局，收起时靠 translateX(100%) 移出窗口右侧 */
/* 注意：只对「抽屉(push/dock)」形态强制 flex。窗口 <768 时宿主把右侧面板切成 fullscreen 形态，
   收起时靠宿主 display:none 隐藏；这里若无差别 display:flex!important 会让它复活成一张铺满全窗的白板，把内容盖住 */
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel]:not([data-sidebar-right-panel="fullscreen"]) { display: flex !important; }
/* 全屏形态：仅在真实展开（aria-hidden=false）时显示，收起态交回宿主隐藏，避免窄窗白屏 */
body[data-cherry-skin] [data-rightbar-col] [data-sidebar-right-panel="fullscreen"][aria-hidden="true"] { display: none !important; }
/* 内部面板/分栏不再各自圆角，统一由外层浮层圆角裁剪，保证只有一套圆角 */
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-pane],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-column],
body[data-cherry-skin] [data-dockkit-host="dock"] {
  border-radius: 0 !important;
  overflow: hidden !important;
}
/* 关键：宿主给 dock 面板内层铺了不透明底色（--dsw-alias-bg-base），会把外层玻璃整个盖死，
   表现为「右侧栏没有玻璃效果」。把这些内层底色清成透明，外层玻璃才透得出来。
   全屏态除外（铺满整窗要实色，见下方规则）。 */
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-host="dock"],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-pane],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-pane-body],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-tab-host],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-tab-host-body],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-content] {
  background: transparent !important;
}
/* 右侧栏抽屉左缘的拖拽手柄（自由调节宽度） */
.cherry-rb-resizer {
  position: fixed;
  width: 8px; margin-left: -4px;
  z-index: 60;
  cursor: col-resize;
  background: transparent;
  display: none;
}
/* 拖宽手柄：完全隐形，只保留可拖拽的鼠标指针，不显示任何线条/底色 */
.cherry-rb-resizer:hover,
.cherry-rb-resizer:focus {
  background: transparent;
  outline: none;
}
/* 键盘聚焦时给一条可见的环（鼠标点不显示），与左栏手柄一致 */
.cherry-rb-resizer:focus-visible {
  background: transparent;
  outline: 2px solid var(--cherry-accent);
  outline-offset: -2px;
}
/* 右侧栏抽屉展开时，把中间内容整体左让出抽屉宽度，避免输入框/发送键被抽屉盖住。
   不做 padding 过渡：padding 变化每帧触发整块会话区重排，代价高；抽屉本身有 transform 滑入，
   内容同步让位视觉上几乎无差。 */
body[data-cherry-skin] [class*="centerCol"] {
  transition: none;
}
body[data-cherry-skin][data-cherry-rb-open] [class*="centerCol"] {
  padding-right: var(--cherry-rb-pad, 0px) !important;
}
@media (prefers-reduced-motion: reduce) {
  body[data-cherry-skin] [class*="centerCol"] { transition: none !important; }
}
/* 消息条目不再做任何渲染隔离。
   content-visibility 会让屏幕外消息按估值算高度（滚动条跳、页面跳、跟底打架）；
   contain: layout 又会把每条消息变成独立布局容器，宿主「加载更早」的翻页锚点
   （[data-chat-paging-anchor] 量的是消息相对滚动容器的位置）因此量不准，
   表现为某些长会话滚不到顶、上滚没反应。两条都撤掉，交回宿主原生布局。 */

/* 「加载更早」按钮：宿主默认底色是 interactive-bg-hover-solid（浅色下几乎和背景同色），
   皮肤里换成玻璃小胶囊，保证滚到顶部时看得见、点得到。 */
body[data-cherry-skin] [data-chat-history] {
  padding: var(--cherry-space-5) 0 var(--cherry-space-3) !important;
}
body[data-cherry-skin] [data-chat-history] > button {
  background: var(--cherry-glass-strong) !important;
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)) !important;
  border: 0.5px solid var(--cherry-glass-edge) !important;
  border-radius: var(--cherry-radius-pill) !important; padding: var(--cherry-space-2) var(--cherry-space-6) !important;
  font-size: var(--cherry-fs-caption) !important;
  line-height: 18px !important;
  box-shadow: var(--cherry-glass-sheen) !important;
  transition: background-color var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out) !important;
}
body[data-cherry-skin] [data-chat-history] > button:hover:not(:disabled) {
  background: color-mix(in srgb, var(--cherry-accent) 14%, var(--cherry-glass-strong)) !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-ground) !important;
}
body[data-cherry-skin] [data-chat-history] > button:disabled {
  opacity: 0.72 !important;
}
/* 会话区滚动条：恢复宿主默认显示（不再隐藏）。皮肤只保留滚动行为相关的必要设定，
   滚动条本身交回宿主，宽度、颜色、悬停加深都按宿主原样。 */
body[data-cherry-skin] [class*="scrollBody"] {
  /* 不要写 overscroll-behavior: contain —— 它会让触控板/滚轮滚到边界时"粘住"，
     表现为滚不到头、到底后继续滚没反馈。宿主自己按需用 none，交给它管。 */
  /* 不要写 scroll-behavior: smooth —— 宿主切会话时用 scrollTop 直接定位到底部，
     平滑滚动会把这次定位变成动画，动画途中被重渲染打断就停在半路（停不到最新消息）。 */
  scroll-behavior: auto;
  /* 顶部让出标题行浮层的高度；用 scroll-padding 而不是 padding-top，
     这样「滚到底」时最后一条消息不会被这段留白顶出可视区。 */
  scroll-padding-top: var(--cherry-header-h);
  /* 新消息追加时靠浏览器原生的滚动锚定保持视口稳定，不要关掉 */
  overflow-anchor: auto;
}
/* 「深度求索中…」思考提示行：鲸鱼尾巴图标 + 文字统一改皮肤强调色 */
body[data-cherry-skin] [data-chat-running] {
  --dsw-alias-label-deep-diving: var(--cherry-accent) !important;
  --dsw-alias-label-deep-diving-shimmer: color-mix(in srgb, var(--cherry-accent) 45%, transparent) !important;
  color: var(--cherry-accent) !important;
}
body[data-cherry-skin] [data-chat-running] svg,
body[data-cherry-skin] [data-chat-running] svg path {
  fill: var(--cherry-accent) !important;
  color: var(--cherry-accent) !important;
}
/* 把「深度求索中…」前的鲸鱼尾巴图标换成 🍑 桃子 */
body[data-cherry-skin] [data-chat-running] [class*="runningIcon"] {
  display: none !important;
}
body[data-cherry-skin] [data-chat-running] [class*="runningContent"]::before {
  content: var(--cherry-run-icon, "🍑");
  font-size: var(--cherry-fs-body);
  line-height: 1;
  margin-right: var(--cherry-space-3);
  flex: none;
}
.cherry-set__input {
  flex: 1;
  min-width: 0;
  height: 28px; padding: 0 var(--cherry-space-4);
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(0,0,0,0.12));
  border-radius: var(--cherry-radius-xs);
  background: var(--cherry-glass-strong);
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm));
  box-shadow: var(--cherry-glass-sheen);
  color: inherit;
  font-size: var(--cherry-fs-body);
  box-sizing: border-box;
}
/* 聚焦：柔光而不是硬描边（与输入卡片同一口径） */
.cherry-set__input:focus-visible {
  outline: none;
  border-color: color-mix(in srgb, var(--cherry-accent) 55%, transparent);
  box-shadow: var(--cherry-glass-sheen), 0 0 0 1px color-mix(in srgb, var(--cherry-accent) 40%, transparent), 0 0 14px -2px color-mix(in srgb, var(--cherry-accent) 45%, transparent);
}
.cherry-set__pair {
  display: flex;
  align-items: center;
  gap: var(--cherry-space-4);
  flex: 1;
  min-width: 0;
  justify-content: flex-end;
}
.cherry-set__input--icon {
  flex: 0 0 44px;
  width: 44px;
  text-align: center;
  padding: 0 var(--cherry-space-2);
}
.cherry-set__divider {
  flex: 0 0 auto;
  width: 0.5px;
  height: 20px;
  background: var(--dsw-alias-border-l2, rgba(0,0,0,0.12));
  margin: 0 var(--cherry-space-1);
}
.cherry-set__pair .cherry-set__input { min-width: 0; }
.cherry-set__logo-preview {
  flex: 0 0 28px; width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center;
  border-radius: var(--cherry-radius-xs); background: var(--cherry-glass); box-shadow: var(--cherry-glass-sheen); overflow: hidden;
}
.cherry-set__logo-preview img { width: 24px; height: 24px; object-fit: contain; display: block; }
.cherry-set__logo-emoji { font-size: var(--cherry-fs-title); line-height: 1; }
.cherry-set__logo-btn {
  flex: 0 0 auto; height: 28px; padding: 0 var(--cherry-space-5); border-radius: var(--cherry-radius-xs); cursor: pointer;
  border: 0.5px solid var(--dsw-alias-border-l2, rgba(0,0,0,0.12));
  background: var(--cherry-glass-strong); color: inherit; font-size: var(--cherry-fs-caption);
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm));
  box-shadow: var(--cherry-glass-sheen);
  transition: transform var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out);
}
.cherry-set__logo-btn:hover { transform: translateY(-0.5px); box-shadow: var(--cherry-glass-sheen), 0 4px 12px -4px var(--cherry-glass-shadow); }
.cherry-set__logo-btn:active { transform: translateY(0) scale(0.98); }
.cherry-set__file { display: none !important; }
.cherry-set-group { display: flex; flex-direction: column; gap: var(--cherry-space-4); }
.cherry-set-group__title { font-size: var(--cherry-fs-caption); font-weight: 600; letter-spacing: 0.02em; color: var(--dsw-alias-label-secondary, #666); padding-left: var(--cherry-space-1); }
.cherry-set-group__body { display: flex; flex-direction: column; border: 0.5px solid var(--dsw-alias-border-l2, rgba(0,0,0,0.1)); border-radius: var(--cherry-radius-lg); overflow: hidden; background: var(--cherry-glass); -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)); backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)); box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-island); }
.cherry-set-group__body > .cherry-set__row { padding: 9px var(--cherry-space-6); min-height: 42px; }
.cherry-set-group__body > .cherry-set__row + .cherry-set__row { border-top: 0.5px solid var(--dsw-alias-border-l2, rgba(0,0,0,0.07)); }
body[data-cherry-skin] [class*="sidebarCol"] [class*="_root"] {
  width: 100% !important;
  max-width: 100% !important;
  box-sizing: border-box !important;
}

/* 插件页 / 工作台等：同样用内容底色，去掉接缝 */
body[data-cherry-skin] [data-plugin-panel],
body[data-cherry-skin] [data-plugin-body],
body[data-cherry-skin] [class*="pageBar"]::before {
  background: var(--cherry-content) !important;
}

/* ================= 3. 左侧图标栏（真正的布局骨架） ================= */
.cherry-rail {
  position: fixed;
  /* 浮岛：顶部从顶部条下方起算（顶栏高度 + 一道缝），左右下各让出 gap */
  left: var(--cherry-gap); top: calc(var(--cherry-tab-h) + var(--cherry-gap)); bottom: var(--cherry-gap);
  width: var(--cherry-rail);
  z-index: 30;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--cherry-space-3);
  /* 交通灯归顶部条了，图标栏顶部回到常规内边距 */
 padding: var(--cherry-space-6) 0;
  box-sizing: border-box;
  background: var(--cherry-glass);
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  border-radius: var(--cherry-radius);
  box-shadow: var(--cherry-glass-sheen), var(--cherry-glass-drop);
  color: var(--cherry-icon);
  -webkit-app-region: no-drag;
  font-family: inherit;
}
/* 顶部条已横贯整窗可拖，图标栏这条只留一小段空白即可 */
.cherry-rail::before {
  content: "";
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 10px;
  -webkit-app-region: drag;
}
.cherry-rail__btn {
  width: 36px; height: 36px;
  display: grid; place-items: center;
  border: 0; padding: 0;
  border-radius: var(--cherry-radius-xs);
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: transform var(--cherry-dur-fast) var(--cherry-ease-out), opacity var(--cherry-dur-fast) var(--cherry-ease-out), background-color var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out);
}
.cherry-rail__btn:hover {
  background: var(--cherry-glass-strong);
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-ground);
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1));
  transform: translateY(-1px);
}
.cherry-rail__btn:active { transform: translateY(0) scale(0.94); }
.cherry-rail__btn.is-active {
  /* 当前面板：一片被点亮的玻璃，带内高光与柔影 */
  background: var(--cherry-glass-strong);
  box-shadow: var(--cherry-glass-sheen), 0 2px 10px -3px var(--cherry-glass-shadow);
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1));
}
.cherry-rail__btn svg, .cherry-rail__btn img { width: 18px; height: 18px; display: block; }
.cherry-rail__btn > span { display: inline-flex; align-items: center; justify-content: center; }
.cherry-rail__btn > span > svg { width: 18px; height: 18px; }
.cherry-rail__btn--new { color: var(--cherry-icon); }
.cherry-rail__btn--new:hover { color: var(--cherry-accent); }
.cherry-rail__btn--empty { color: var(--cherry-icon); opacity: 0.72; }
.cherry-rail__btn--empty:hover { color: var(--cherry-accent); opacity: 1; }

.cherry-rail__sep {
  width: 22px; height: 0.5px; margin: 3px 0 var(--cherry-space-2); flex: 0 0 auto;
  background: color-mix(in srgb, var(--cherry-icon) 24%, transparent);
}
.cherry-rail__spacer { flex: 1 1 auto; }
.cherry-rail__avatar {
  width: 26px; height: 26px; min-width: 26px; flex: 0 0 auto;
  aspect-ratio: 1 / 1;
  border-radius: var(--cherry-radius-pill) !important; overflow: hidden; border: 0; padding: 0;
  display: grid; place-items: center; cursor: pointer;
  background: var(--cherry-glass-strong);
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm));
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-ground);
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); font-size: var(--cherry-fs-body); font-weight: 600;
  transition: transform var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out);
}
.cherry-rail__avatar:hover { transform: translateY(-1px); }
.cherry-rail__avatar:active { transform: translateY(0) scale(0.94); }
.cherry-rail__avatar img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: var(--cherry-radius-pill) !important; }
.cherry-rail__avatar:hover { box-shadow: 0 0 0 2px color-mix(in srgb, var(--cherry-accent) 50%, transparent); }
/* 图标可拖动排序：拖动中半透明，落点上方显示强调色指示线 */
.cherry-rail__panel.is-dragging { opacity: 0.4; }
.cherry-rail__panel.drag-over { box-shadow: inset 0 2px 0 var(--cherry-accent); }
/* 右键菜单（移动排序） */
.cherry-rail-menu {
  /* 右键菜单压在插件更新提示条（9999）之下，两个浮层同时出现时不会互相盖住 */
  position: fixed; z-index: 9100; min-width: 132px;
  padding: var(--cherry-space-2); margin: 0;
  background: var(--cherry-glass-strong);
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  border: 0.5px solid var(--cherry-divider);
  border-radius: var(--cherry-radius);
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-popover);
  display: flex; flex-direction: column; gap: 1px;
  font-family: inherit;
}
body[data-cherry-skin][data-ds-dark-theme] .cherry-rail-menu {
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.4);
}
.cherry-rail-menu__item {
  appearance: none; border: 0; background: transparent;
  text-align: left; cursor: pointer;
  padding: var(--cherry-space-3) var(--cherry-space-5); border-radius: var(--cherry-radius-xs);
  font-size: var(--cherry-fs-body); line-height: 18px; color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1));
  font-family: inherit;
  transition: background-color var(--cherry-dur-fast) var(--cherry-ease-out);
}
.cherry-rail-menu__item:hover,
.cherry-rail-menu__item:focus-visible { background: var(--cherry-glass-strong); box-shadow: var(--cherry-glass-sheen); outline: 2px solid color-mix(in srgb, var(--cherry-accent) 60%, transparent); outline-offset: 1px; }
.cherry-rail-menu__item[disabled] { opacity: 0.38; cursor: default; }
.cherry-rail-menu__item[disabled]:hover { background: transparent; }
.cherry-rail-menu__sep { height: 1px; margin: var(--cherry-space-2) var(--cherry-space-3); background: var(--cherry-divider); }
/* 鼠标悬停显示图标名称 */
.cherry-rail-tip {
  position: fixed; z-index: 10000; pointer-events: none;
  padding: var(--cherry-space-2) var(--cherry-space-4); border-radius: var(--cherry-radius-xs);
  background: rgba(20, 20, 25, 0.92); color: #fff;
  font-size: var(--cherry-fs-caption); line-height: 16px; white-space: nowrap;
  transform: translateY(-50%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.22);
  max-width: 240px; overflow: hidden; text-overflow: ellipsis;
  font-family: inherit;
}
body[data-cherry-skin][data-ds-dark-theme] .cherry-rail-tip { background: rgba(60, 60, 64, 0.96); }

/* 侧栏底部的插件动作条：跟着账户行一起隐形。这里没有插件在用，藏了看不出影响；
   真要有插件往 sidebar.footer.action 放按钮，会连按钮一起看不见——属于已知取舍。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="footerActions"] {
  position: absolute; right: 6px; bottom: 6px; width: auto; height: auto;
  visibility: hidden !important; pointer-events: none !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="footerActions"] > * {
  visibility: hidden !important; pointer-events: none !important;
}
/* 头像已搬到图标栏底部，隐藏侧栏底部重复的账户行（含 settingsArea 里的账户头像）。
   注意不能用 display:none：账户菜单的锚点在这块里面，盒子一塌，弹层就跑到左上角。
   保留几何、只让它看不见也点不到。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="anchor"]:has([class*="avatar"]) {
  /* 同样保留盒子：这层可能就是账户菜单的锚点（anchor-name 挂在它身上），
     display:none 会让弹层贴到窗口左上角。 */
  position: absolute; right: 6px; bottom: 6px; width: auto; height: auto;
  visibility: hidden !important; pointer-events: none !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="settingsArea"] {
  /* 账户菜单的锚点是这块，display:none 会让弹层塌到左上角。
     保留盒子（visibility:hidden 仍有几何），只让它看不见、不可点。 */
  position: absolute; right: 6px; bottom: 6px; width: auto; height: auto;
  visibility: hidden !important; pointer-events: none !important;
}

/* 侧栏里被搬到图标栏的功能区、品牌行、顶部折叠按钮：全部隐藏 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="panelList"] {
  display: none !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="topStrip"] {
  display: none !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="logoRow"] {
  display: none !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="newSession"] {
  display: none !important;
}
/* 工作区标题上方留白 +8px */
body[data-cherry-skin] [data-sidebar-workspace-header] {
  margin-top: var(--cherry-space-1) !important;
  align-items: center !important;
}
/* 侧栏「工作区」标题：文案改回「工作区」，不加粗；与右侧图标严格上下居中 */
body[data-cherry-skin] [data-sidebar-workspace-header] [class*="sectionLabel"] {
  font-size: 0 !important;
  font-weight: 400 !important;
  display: flex !important;
  align-items: center !important;
  height: 30px !important;
  line-height: 30px !important;
}
body[data-cherry-skin] [data-sidebar-workspace-header] [class*="sectionLabel"]::before {
  content: var(--cherry-ws-label, "Workspaces");
  font-size: var(--cherry-fs-caption);
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 30px;
  display: inline-flex;
  align-items: center;
  height: 30px;
  /* 显式用次级正文色：此前继承宿主 sectionLabel 的偏淡灰，浅色下只有约 3.6:1，小字不达标 */
  color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2)) !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="scrollArea"] {
  grid-template-rows: 2px max-content 2px max-content !important;
}

/* 工作区标题行右侧的搜索：收起态不显示（2026-12-03 用户要求隐藏这颗图标）。
   展开态不能藏——那时这一格就是搜索输入框本身。 */
body[data-cherry-skin] [data-sidebar-workspace-header] [class*="searchSlot"]:not([class*="Expanded"]) {
  display: none !important;
}
body[data-cherry-skin] [data-sidebar-workspace-header] [class*="searchSlot"] {
  display: flex !important;
  align-items: center !important;
  /* 这一格宿主只给了 flex:1 + max-width:28px + min-width:0，标题一占满它就被压成
     1px 宽——按钮还在、AX 里能量到 1×26、屏幕上就是一个点。必须把宽度锁死、不参与收缩。 */
  flex: 0 0 28px !important;
  min-width: 28px !important;
  max-width: 28px !important;
}
body[data-cherry-skin] [data-sidebar-workspace-header] [class*="searchSlot"]:not([class*="Expanded"]) [class*="searchButton"] {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  /* 宽度必须连 flex 基准一起定死：只写 width 时它作为 flex 子项会被压到 1px，
     按钮还在、点不到也看不见。 */
  flex: 0 0 26px !important;
  min-width: 26px !important;
  width: 26px !important;
  height: 26px !important; padding: 0 !important;
  border-radius: var(--cherry-radius-xs) !important;
  color: var(--cherry-icon) !important;
}
body[data-cherry-skin] [data-sidebar-workspace-header] [class*="searchSlot"]:not([class*="Expanded"]) [class*="searchButton"]:hover {
  background: var(--dsw-alias-interactive-bg-hover, var(--cherry-fb-hover)) !important;
  color: var(--cherry-accent) !important;
}

/* ================= 3.1 工作区列表：文件树（缩进 + 折线 + 组间距） ================= */
body[data-cherry-skin] [class*="sidebarCol"] [role="tree"] {
  padding: var(--cherry-space-2) 0 var(--cherry-space-6) !important;
}
/* 工作区组之间留一点呼吸感：组与组之间 8px，第一组不留 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="groupSection"] {
  margin-top: var(--cherry-space-4) !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="groupSection"]:first-child { margin-top: 0 !important;
}
/* 工作区行当组标题：降一档字号、加粗，前面留出可点的三角 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] {
  height: 34px !important;
  padding: 0 var(--cherry-space-4) !important;
  border-radius: var(--cherry-radius-xs) !important;
  gap: var(--cherry-space-2) !important;
}
/* 不要展开三角：展开与否靠文件夹图标变强调色 + 下面的会话行是否出现 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] [class*="chevron"] {
  display: none !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] [class*="folder"] {
  width: 18px !important;
  height: 20px !important;
  flex: 0 0 auto !important;
  align-items: center !important;
  justify-content: center !important;
}
/* 宿主默认在悬停时把文件夹图标换成两个行内按钮；图标留着，按钮排在后面 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"]:hover [class*="folder"],
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"]:focus-within [class*="folder"] {
  display: flex !important;
}
/* 目录图标交还宿主：皮肤不再覆盖工作区行的文件夹图标，收起/展开沿用宿主自带的那个。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] [class*="rowActions"] {
  gap: var(--cherry-space-1) !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] [class*="rowActions"] [class*="iconButton"] {
  width: 22px !important;
  height: 22px !important;
  border-radius: var(--cherry-radius-xs) !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] [class*="title"] {
  font-size: var(--cherry-fs-body) !important;
  font-weight: 400 !important;
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)) !important;
}
/* 会话行缩进挂在工作区下，用半像素竖线连起来（去掉宿主那个空图标槽） */
/* 行与行贴齐：行自身不留上下外边距，外层壳的 2px 上边距也清掉 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="groupSection"] > span:has(> [class*="sessionRow"]) { margin-top: 0 !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] {
  height: 34px !important; margin: 0 !important; padding: 0 var(--cherry-space-4) 0 21px !important;
  border-radius: var(--cherry-radius-xs) !important;
  position: relative !important;
}
/* 会话槽位改成挂在竖线上的状态点：运行中转圈时就是线上的一个小圈，空闲时什么都没有 */
/* 会话槽位：默认回到正常流（标题前），这样宿主注入的定时时钟图标能正常显示在标题前。
   状态点不再占用槽位，改用行上的 ::after 画在树线上（见下方状态点规则）。
   空闲时槽位里只有宿主那颗 idle 状态点，会被隐藏，等于不占位。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] > [class*="slot"] {
  position: static !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: auto !important;
  min-width: 0 !important;
  height: auto !important;
  margin: 0 var(--cherry-space-2) 0 0 !important;
  overflow: visible !important;
  z-index: 1 !important;
  color: var(--dsw-alias-label-tertiary, var(--cherry-fb-fg3)) !important;
}
/* 含定时图标的槽位：整体绝对定位到灰色树线上（left:14px），不占标题前的位置 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] > [class*="slot"]:has([data-session-schedule-mark]) {
  position: absolute !important;
  left: 14px !important;
  top: 50% !important;
  transform: translate(-50%, -50%) !important;
  width: 14px !important;
  height: 14px !important; margin: 0 !important;
  z-index: 3 !important;
}
/* 有时钟的会话行：标题右移一点，别和树线上的时钟贴在一起 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-session-schedule-mark]) [class*="title"] {
  padding-left: var(--cherry-space-3) !important;
}
/* 定时图标本身：14px、次级文字色，落在树线上 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] > [class*="slot"] > * > [data-session-schedule-mark],
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] > [class*="slot"] > [data-session-schedule-mark] {
  visibility: visible !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 14px !important;
  height: 14px !important;
  color: var(--dsw-alias-label-tertiary, var(--cherry-fb-fg3)) !important;
  background: var(--cherry-content) !important;
  border-radius: var(--cherry-radius-round) !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] > [class*="slot"] > * > [data-session-schedule-mark] svg,
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] > [class*="slot"] > [data-session-schedule-mark] svg {
  width: 14px !important;
  height: 14px !important;
  display: block !important;
}
/* 状态点优先：同一行既有状态点又有定时图标时，树线位置让给状态点，定时图标隐藏。
   这条必须排在时钟「可见」规则之后，否则会被 display:inline-flex !important 盖回去。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-state="ongoing"], [data-state="done"], [data-state="warning"], [data-state="error"]) [class*="slot"] [data-session-schedule-mark],
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-state="ongoing"], [data-state="done"], [data-state="warning"], [data-state="error"]) [data-session-schedule-mark] {
  display: none !important;
}
/* 隐藏宿主原来的状态点（转圈 svg / 圆点，含空闲态那颗），状态改由行上的 ::after 画在树线上。
   slot 里的内容被插槽渲染器包了一层 div（display:contents），所以状态点可能在第 2 层。
   只藏带 data-state 的元素，定时时钟图标 [data-session-schedule-mark] 不受影响。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] > [class*="slot"] [data-state] {
  display: none !important;
}
/* 基础点：状态点画在「会话行」上，绝对定位到灰色树线（left:14px）。
   只有明确处于 ongoing / done / warning / error 时才画；空闲会话不画，只剩灰色细线。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-state="ongoing"], [data-state="done"], [data-state="warning"], [data-state="error"])::after {
  content: "" !important;
  position: absolute !important;
  left: 14px !important;
  top: 50% !important;
  width: 6px !important;
  height: 6px !important; margin: -3px 0 0 -3px !important;
  border-radius: var(--cherry-radius-round) !important;
  background: var(--cherry-accent) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--cherry-accent) 18%, transparent) !important;
  pointer-events: none !important;
  z-index: 2 !important;
}
/* 运行中：强调色 + 沿树线上下滑动 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-state="ongoing"])::after {
  background: var(--cherry-accent) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--cherry-accent) 18%, transparent) !important;
  animation: cherry-run-slide 1.4s var(--cherry-ease-out) infinite !important;
}
/* 运行结束未查看：绿色，静止 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-state="done"])::after {
  background: var(--dsw-alias-state-success-primary, #34c759) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-success-primary, #34c759) 20%, transparent) !important;
  animation: none !important;
  transform: none !important;
}
/* 等待审批 / 计划确认 / 待回答：琥珀色，静止（宿主给 warning） */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-state="warning"])::after {
  background: var(--dsw-alias-state-warn-primary, #ff9f0a) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-warn-primary, #ff9f0a) 20%, transparent) !important;
  animation: none !important;
  transform: none !important;
}
/* 运行失败：红色，静止 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-state="error"])::after {
  background: var(--dsw-alias-state-error-primary, #ff3b30) !important;
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-error-primary, #ff3b30) 20%, transparent) !important;
  animation: none !important;
  transform: none !important;
}
/* 沿竖线上下滑动：±4px，两端稍慢，像一颗珠子在轨道上往返 */
@keyframes cherry-run-slide {
  0%   { transform: translateY(-4px); }
  50%  { transform: translateY(4px); }
  100% { transform: translateY(-4px); }
}
@media (prefers-reduced-motion: reduce) {
  body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:has([data-state="ongoing"], [data-state="done"], [data-state="warning"], [data-state="error"])::after {
    animation: none !important;
    transform: none !important;
  }
}
/* 灰色树线：用行背景的一条 0.5px 竖线画（不占伪元素），
   ::before 让给「当前会话强调色细条」，::after 让给「状态点」。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] {
  background-image: linear-gradient(to right, transparent 13.75px, var(--cherry-tree-line) 13.75px, var(--cherry-tree-line) 14.25px, transparent 14.25px) !important;
  background-repeat: no-repeat !important;
  background-position: 0 0 !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] [class*="title"] {
  font-size: var(--cherry-fs-body) !important;
  font-weight: 400 !important;
}
/* 标题过长时宿主会在悬停时把它向左推着跑；这里改成直接省略号，不动文字 */
body[data-cherry-skin] [class*="sidebarCol"] [data-marquee] {
  text-overflow: ellipsis !important;
  mask-image: none !important;
  animation: none !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [data-marquee] > [class*="travel"] {
  animation: none !important;
  transform: none !important;
  display: inline !important;
}
/* 会话行右侧三颗按钮（更多 / 归档 / 置顶）与右键菜单重复，不再显示；
   但宿主是拿这三颗按钮的位置当右键菜单的锚点，直接 display:none 会让菜单飞到窗口左上角。
   所以保留盒子（隐形、不可点、不占文字宽度），固定停在行的右缘。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] {
  position: relative !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] [class*="rowActions"] {
  display: flex !important;
  position: absolute !important;
  right: 6px !important;
  top: 0 !important;
  bottom: 0 !important;
  align-items: center !important;
  width: auto !important;
  height: auto !important; margin: 0 !important;
  pointer-events: none !important;
  visibility: hidden !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:hover [class*="rowResting"],
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:focus-within [class*="rowResting"] {
  display: flex !important;
}
/* 会话行时间戳：默认压得很淡，悬停/选中时提亮，行内文字始终是主角 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"] [class*="time"] {
  /* 默认压淡但别压到看不清：0.78 下对比约 3.5:1，悬停/选中到 1 */
  opacity: 0.78;
  transition: opacity var(--cherry-dur-fast) var(--cherry-ease-out);
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:hover [class*="time"],
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"][aria-selected="true"] [class*="time"] {
  opacity: 1;
}
/* 会话行 / 工作区行：悬停浮起一片玻璃（半透明、透出岛面色，不贴成实心块） */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"],
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] {
  transition: background-color var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out), transform var(--cherry-dur-fast) var(--cherry-ease-out);
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:hover,
body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"]:hover {
  background: var(--cherry-glass-strong) !important;
  box-shadow: var(--cherry-glass-sheen) !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:active {
  transform: scale(0.985);
}
/* 当前会话：玻璃底 + 内高光 + 左侧强调色细条（半透明，透出岛面色），不加粗。
   细条用 ::after 画在行左缘，比整块色块轻，扫读时一眼能定位「现在在哪」。 */
body[data-cherry-skin] [class*="sidebarCol"] [role="treeitem"][aria-selected="true"] {
  background: var(--cherry-glass-strong) !important;
  box-shadow: var(--cherry-glass-sheen) !important;
}
/* 当前会话的强调色细条：用 ::before 画（树线改由背景渐变承担，见下方树线规则）。
   这样 ::after 留给状态点，两者不冲突。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"][aria-selected="true"]::before {
  content: "";
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 2.5px;
  height: 16px;
  border-radius: 2px;
  background: var(--cherry-accent);
  pointer-events: none;
  z-index: 3;
}

/* ================= 3.2 左列表空态引导 ================= */
/* 宿主自己有空态（[class*="emptyState"]，文案「No sessions yet」之类），
   这里只把它排得更居中、更淡，并在上方补一个极淡的图标，别让整块纯空白。 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="emptyState"] { margin-top: 56px !important;
  color: var(--dsw-alias-label-tertiary, var(--cherry-fb-fg3)) !important;
  font-size: var(--cherry-fs-caption) !important;
  line-height: 20px !important;
  text-align: center;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="emptyState"]::before {
  content: "";
  display: block;
  width: 34px; height: 34px;
  margin: 0 auto var(--cherry-space-2);
  opacity: 0.32;
  background-color: currentColor;
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%2024%2024'%20fill%3D'none'%20stroke%3D'black'%20stroke-width%3D'1.6'%20stroke-linecap%3D'round'%20stroke-linejoin%3D'round'%3E%3Cpath%20d%3D'M4%205.5h16v10.5H9l-5%203.5z'%2F%3E%3C%2Fsvg%3E") !important;
  mask-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%2024%2024'%20fill%3D'none'%20stroke%3D'black'%20stroke-width%3D'1.6'%20stroke-linecap%3D'round'%20stroke-linejoin%3D'round'%3E%3Cpath%20d%3D'M4%205.5h16v10.5H9l-5%203.5z'%2F%3E%3C%2Fsvg%3E") !important;
  -webkit-mask-size: 34px 34px !important;
  mask-size: 34px 34px !important;
  -webkit-mask-repeat: no-repeat !important;
  mask-repeat: no-repeat !important;
  -webkit-mask-position: center !important;
  mask-position: center !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="emptyState"] [class*="emptyAction"] {
  /* 空态动作：强调色 + 下划线 + 加粗，单靠颜色对比不足（约 2.9:1），下划线补足识别 */
  color: var(--cherry-accent) !important;
  font-weight: 600 !important;
  text-decoration: underline !important;
  text-underline-offset: 3px !important;
  text-decoration-thickness: 1px !important;
}

/* ================= 4. 对话标题：头像 + 名字 ================= */
body[data-cherry-skin] [class*="titleCluster"] {
  display: flex !important;
  align-items: center !important; gap: 0 !important;
}
body[data-cherry-skin] [class*="titleCluster"] [class*="crumbs"] { margin: 0 !important; padding: 0 !important; gap: 0 !important;
}
/* 会话区顶部标题：16px / 600。
   2026-12-01 定稿——顶栏（会话区顶端）的会话名要比左栏目录名大一号并加粗，
   和左栏「目录名与会话标题统一 14px 常规」是两处不同的位置，别再拿左栏口径回退这里。 */
body[data-cherry-skin] [class*="crumbCurrent"] {
  display: inline-block !important;
  font-weight: 600 !important;
  font-size: var(--cherry-fs-title) !important;
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)) !important;
  letter-spacing: 0.2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  /* 不能再写死视口比例：桌面宽屏下这一簇被压成内容宽，标题只拿到两百来像素就
     被 overflow 硬切（省略号根本没机会出现），右边一大片空白。改成吃满容器宽度，
     由 flex 决定能伸多长，超出才交给省略号。 */
  max-width: 100% !important;
  min-width: 0 !important;
}
/* 宿主 .titleCluster 的 flex:1 单独不够：外层 grid 列按内容宽算，整簇被挤成内容宽。
   这一簇和它的面包屑容器都要显式撑开，标题才拿得到整条剩余宽度。 */
body[data-cherry-skin] [class*="titleCluster"] {
  flex: 1 1 auto !important;
  min-width: 0 !important;
}
body[data-cherry-skin] [class*="titleCluster"] [class*="crumbs"] {
  flex: 1 1 auto !important;
  min-width: 0 !important;
}
/* 顶栏会话标题前的标记：固定一枚强调色圆点，不跟角色图标走。
   --cherry-role-icon 仍在用，只是退出这个位置——思考提示和助手署名「🍑 小桃子」照旧。 */
body[data-cherry-skin] [class*="titleCluster"]::before {
  content: "" !important;
  flex: 0 0 auto !important;
  align-self: center !important;
  width: 8px !important;
  height: 8px !important;
  margin-right: 2px !important;
  border-radius: 50% !important;
  /* 小尺寸下光靠 border-radius 在部分像素密度上会被栅格化成圆角方块，
     再补一层圆形裁切，保证任何缩放下都是正圆。 */
  clip-path: circle(50% at 50% 50%) !important;
  background: var(--cherry-accent) !important;
}
/* Agent 预设（标准模式/创造模式等）：会话标题右侧一枚小胶囊，不再隐藏 */
/* display 由下面的容器查询决定：标题行够宽就显示，太窄（标题会挤成两三个字）才交给宿主收起 */
body[data-cherry-skin] header[data-window-drag] [class*="headerActions"] [data-cherry-preset] {
  align-items: center !important;
  gap: var(--cherry-space-2) !important;
  flex: 0 0 auto !important;
  height: 20px !important;
  max-width: 168px !important;
  margin: 0 0 0 var(--cherry-space-4) !important; padding: 0 var(--cherry-space-4) 0 5px !important;
  border-radius: var(--cherry-radius-pill) !important;
  background: var(--cherry-glass-strong) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm)) !important;
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm)) !important;
  box-shadow: inset 0 0.5px 0 var(--cherry-glass-edge) !important;
  color: var(--cherry-icon) !important;
  font-size: var(--cherry-fs-caption) !important;
  font-weight: 500 !important;
  line-height: 20px !important;
  letter-spacing: 0.2px;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}
@container (width > 400px) {
  body[data-cherry-skin] header[data-window-drag] [class*="headerActions"] [data-cherry-preset] {
    display: inline-flex !important;
  }
}
body[data-cherry-skin] header[data-window-drag] [class*="headerActions"] [data-cherry-preset-icon] {
  flex: 0 0 auto !important;
  width: 13px !important;
  height: 13px !important;
  color: var(--cherry-icon) !important;
  opacity: 0.85;
}
/* 顶栏一条拖拽用的空白，顺带让左侧图标栏与标签栏底色连成一片 */
body[data-cherry-skin] [class*="leadingSeat"] {
  display: none !important;
}

/* ================= 5. 视图标签：改成小圆角胶囊，激活态樱桃红 ================= */
body[data-cherry-skin] [data-conversation-tabs] [role="tab"] {
  border-radius: var(--cherry-radius-xs) !important;
  padding: var(--cherry-space-2) var(--cherry-space-5) !important; margin: 0 var(--cherry-space-1) !important;
}
body[data-cherry-skin] [data-conversation-tabs] [role="tab"][aria-selected="true"] {
  background: var(--cherry-tab-active) !important;
  color: var(--cherry-accent) !important;
  font-weight: 600 !important;
}
body[data-cherry-skin] [data-conversation-tabs] [role="tab"][aria-selected="true"]::after {
  display: none !important;
  background: transparent !important;
}

.cherry-viewtab--more { font-weight: 500; }
.cherry-moremenu { z-index: 60; min-width: 132px; padding: var(--cherry-space-3); border-radius: var(--cherry-radius); background: var(--cherry-glass-strong, #fff); -webkit-backdrop-filter: saturate(var(--cherry-glass-sat, 190%)) blur(var(--cherry-glass-blur, 34px)); backdrop-filter: saturate(var(--cherry-glass-sat, 190%)) blur(var(--cherry-glass-blur, 34px)); box-shadow: var(--cherry-glass-sheen, inset 0 0.5px 0 transparent), var(--cherry-shadow-popover, 0 12px 34px -10px rgba(0,0,0,0.16)); border: 0.5px solid var(--cherry-divider, rgba(0,0,0,0.12)); }
.cherry-moremenu__item { display: block; width: 100%; text-align: left; padding: var(--cherry-space-4) var(--cherry-space-5); border: 0; background: transparent; color: var(--cherry-icon, #333); font-size: var(--cherry-fs-body); border-radius: var(--cherry-radius-xs); cursor: pointer; }
.cherry-moremenu__item:hover, .cherry-moremenu__item:focus-visible { background: var(--cherry-glass-strong); box-shadow: var(--cherry-glass-sheen); }
.cherry-moremenu__item:focus-visible { outline: 2px solid color-mix(in srgb, var(--cherry-accent) 60%, transparent); outline-offset: -2px; }
.cherry-moremenu__item:focus-visible { outline: 2px solid color-mix(in srgb, var(--cherry-accent) 65%, transparent); outline-offset: -2px; background: var(--dsw-alias-interactive-bg-hover, rgba(0,0,0,0.06)); }
.cherry-moremenu__item.is-active { color: var(--cherry-accent, #ee5a4d); font-weight: 600; }

/* 原生会话视图标签行已搬到顶栏显示，这里把会话头里那一条隐藏（保留 DOM 供读取/点击）。
   注意：不能对它 display:none —— 宿主按这一行的宽度决定渲染几个标签，宽度归 0 时只剩「Chat」一个，
   顶栏镜像就会缺项。改用 visibility:hidden + 高度收 0（宽度保留，宿主仍算成 6 个）。 */
body[data-cherry-skin] .tabs:has(> [data-conversation-tabs]),
body[data-cherry-skin] [class*="tabs"]:has(> [data-conversation-tabs]) {
  visibility: hidden !important;
  height: 0 !important;
  min-height: 0 !important;
  overflow: hidden !important; margin: 0 !important; padding: 0 !important;
}

/* 会话标题搬到顶栏：标题行浮到窗口最上方那条上，和顶栏同一水平线。
   它还是原来那个元素，所以双击改名、会话菜单、模式胶囊、切会话跟随全都照旧。
   - 定位：跟顶栏同高同位置，横贯整窗，但背景透明（透出顶栏自己的玻璃）
   - 不挡操作：整行 pointer-events:none，只有标题簇本身可点
   - 会话区不再为它留 54px：内容直接从窗口顶开始，靠 scroll-padding 让开顶栏 */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) {
  position: fixed !important;
  top: 0 !important;
  left: 0 !important;
  right: 0 !important;
  width: 100% !important;
  height: var(--cherry-tab-h) !important;
  min-height: var(--cherry-tab-h) !important;
  padding: 0 !important;
  align-items: center !important;
  align-content: center !important;
  border-bottom: none !important;
  background: transparent !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  box-shadow: none !important;
  z-index: 27 !important;
  /* 不拦截点击：顶栏的品牌名、视图标签照常可点可拖 */
  pointer-events: none !important;
}
/* 标题行不需要下沿渐变（顶栏本身有边界） */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"])::after {
  content: none !important;
  display: none !important;
}
/* 标题 + 模式胶囊作为一组整体居中：标题不再撑开，两者紧贴一起落在窗口正中。
   左右留白对称，窗口变宽变窄仍然居中。
   只有标题和胶囊接收鼠标（双击改名、悬浮菜单），其余区域继续穿透给顶栏。 */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="titleRow"] {
  padding: 0 !important;
  gap: 0 !important;
  justify-content: center !important;
  pointer-events: none !important;
}
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="titleCluster"] {
  flex: 0 1 auto !important;
  justify-content: center !important;
  min-width: 0 !important;
  max-width: none !important;
  pointer-events: auto !important;
  padding: 4px 0 !important;
  overflow: visible !important;
  -webkit-mask-image: none !important;
  mask-image: none !important;
}
/* 里层的路径条不撑满，宽度跟着内容走，外层才居中得起来 */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="crumbs"] {
  flex: 0 1 auto !important;
  justify-content: center !important;
  min-width: 0 !important;
}
/* 右侧按钮组必须能点：整条标题行设了穿透，这几块要单独放开。 */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="headerActions"],
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="headerUtilities"],
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="headerCorner"],
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="headerLeading"] {
  pointer-events: auto !important;
}
/* 顶栏右端那组操作键贴到窗口最右边，排在视图标签「更多」后面。
   它们是两块独立区域（工具区 utilities ＋ 角落区 corner，折叠按钮在 corner 里），
   宿主正常布局下角落区只跟在前一个元素后面 8px，不会自己贴右，
   所以两块都要单独定位，按「工具区在左、折叠键在最右」的顺序错开。 */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="headerUtilities"] {
  position: fixed !important;
  /* 紧贴最右那颗折叠键的左边（折叠键 28 宽 + 右偏 12 + 间距 6） */
  right: 46px !important;
  top: 0 !important;
  height: var(--cherry-tab-h) !important;
  display: flex !important;
  align-items: center !important;
  gap: 6px !important;
  margin: 0 !important;
  z-index: 28 !important;
}
/* 折叠键：最右一个。展开态要在右侧栏里不显示（那时展开按钮本来也隐藏了），
   收起态才出现，正好接替「展开」按钮的位置。 */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="headerCorner"] {
  position: fixed !important;
  right: var(--cherry-space-6) !important;
  top: 0 !important;
  height: var(--cherry-tab-h) !important;
  display: flex !important;
  align-items: center !important;
  margin: 0 !important;
  z-index: 29 !important;
}
/* 右侧栏面板内自带的折叠键收起来：折叠入口统一放在顶栏，
   和原来的「展开」按钮同一个位置，不再分散在面板里。
   全屏态例外——全屏时面板铺满整窗，顶栏被盖住，必须保留面板内的折叠键。 */
body[data-cherry-skin][data-cherry-rb-open] [data-sidebar-right-panel]:not([data-sidebar-right-panel="fullscreen"]) [data-sidebar-right-toggle] {
  display: none !important;
}
/* 模式胶囊（headerActions）继续留在标题旁边，不跟着跑 */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="headerActions"] {
  position: static !important;
  flex: 0 0 auto !important;
  margin: 0 0 0 8px !important;
}
/* 标题簇内容居中后，右侧的按钮组仍在最右；给整条右侧留出让视图标签的位置，
   按钮才不会压到顶栏右上角那排标签上。 */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) {
  /* 左右对称留白：中间那组（标题 + 模式）才能真正落在窗口正中 */
  padding-left: 288px !important;
  padding-right: 288px !important;
}
/* 窄窗：顶栏一行要放产品名 + 会话名 + 视图标签，挤不下时标题收窄并截断，
   避免三个区块互相压字。 */
@media (max-width: 900px) {
  body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) {
    padding-left: 180px !important;
    padding-right: 180px !important;
  }
  body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="crumbs"] {
    overflow: hidden !important;
  }
  body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="crumbCurrent"] {
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
    display: block !important;
  }
}
/* 极窄：顶栏空间不够，标题直接让位（产品名和视图标签优先） */
@media (max-width: 640px) {
  body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="titleCluster"] {
    display: none !important;
  }
}
/* 会话区内容顶部让出顶栏高度：标题行搬到顶栏后不再占会话区位置，
   但内容仍要避开顶栏，否则静止时第一条消息会被顶栏盖住。 */
body[data-cherry-skin] [data-conversation-content] [class*="scrollBody"] {
  padding-top: var(--cherry-tab-h) !important;
  scroll-padding-top: var(--cherry-tab-h) !important;
}
body[data-cherry-skin] [data-conversation-content] [class*="scrollBody"] [data-chat-flow-kind] {
  scroll-margin-top: var(--cherry-tab-h);
}
/* 代码块顶部标题栏（语言名 + 复制按钮）天生 sticky top:0：
   吸附点下移到顶栏下沿，避免它钻进顶栏区域被盖住 */
/* 会话面板浮层：宿主把它绝对定位在会话内容里，位置跟着内容区走。
   但触发它的按钮已经被挪到顶栏最右，两者不再对齐，看起来像浮层漂了。
   这里把浮层改成贴着窗口右上角、在触发按钮正下方展开。 */
body[data-cherry-skin] [data-session-panel] {
  position: fixed !important;
  top: calc(var(--cherry-tab-h) + 4px) !important;
  right: calc(var(--cherry-space-6) + 6px) !important;
  max-height: calc(100vh - var(--cherry-tab-h) - 20px) !important;
}
body[data-cherry-skin] [data-conversation-content] [class*="bannerWrap"] {
  top: var(--cherry-tab-h) !important;
}

/* 审批弹窗（ApprovalPanel）：宿主把「命令 / 说明」用 tertiary 低对比色，看不清；提高到主/次文字色 */
body[data-cherry-skin] [data-approval-key] [class*="_headline"] {
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)) !important;
}
body[data-cherry-skin] [data-approval-key] [class*="_command"] {
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)) !important;
  opacity: 1 !important;
}
body[data-cherry-skin] [data-approval-key] [class*="_description"] {
  color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2)) !important;
}
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="titleRow"] {
  min-height: 0 !important;
  height: 100% !important; margin: 0 !important; padding-inline-start: 0 !important; padding-left: 0 !important;
  display: flex !important;
  align-items: center !important;
}

/* ================= 6. 输入区：贴合内容底色 + 圆角卡 + 樱桃发送键 ================= */
body[data-cherry-skin] [data-composer-seat] {
  /* 座位底色透明：输入卡是玻璃，背后要能看见会话内容（渐变实底会把玻璃背后的东西盖死） */
  background: transparent !important;
  --dsw-radius-panel: 16px;
  --dsw-specific-input-major: var(--cherry-composer-fill);
  --dsw-alias-button-info-fill: var(--cherry-accent);
  --dsw-alias-button-info-hover: var(--cherry-accent-hover);
  --dsw-alias-state-business-primary: var(--cherry-accent);
}

/* 输入卡片：液态玻璃（半透明 + 强磨砂 + 内高光 + 柔影），不画边框；聚焦不加额外效果 */
body[data-cherry-skin] [data-composer-card] {
  background: var(--cherry-glass) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  border: 0 !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-island) !important;
  transition: none !important;
}

/* ===== 输入框「加号」命令菜单（/ 命令、附件等）：液态玻璃 =====
   它走宿主 MenuSurface，带 data-trigger-menu 标记，材质同样由内层 .material 画。
   这里按 [data-trigger-menu] 定位，不依赖哈希类名。 */
body[data-cherry-skin] [data-trigger-menu] > [aria-hidden="true"] {
  /* 弹窗里是文字列表，玻璃必须够实才读得清：用 94% 内容底色，只留一点点透光 */
  background: color-mix(in srgb, var(--cherry-content) 94%, transparent) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
}
body[data-cherry-skin] [data-trigger-menu] {
  border-radius: var(--cherry-radius-lg) !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-popover) !important;
}

/* ===== 输入框的「权限 / 模型」选择弹窗：液态玻璃 =====
   这两个弹窗都走宿主的 MenuSurface（[data-menu-material="translucent"]），
   材质由内层 .material（背景 --dsw-menu-surface-fill + backdrop-filter --dsw-menu-backdrop-filter）画。
   宿主默认给的是一层偏灰的半透明底，这里换成皮肤的玻璃令牌：更透、强磨砂、内高光。
   只针对「从输入框触发的菜单」——用 [data-anchor-side] 区分不了来源，所以按「弹窗里含菜单项」+
   限定在输入卡片附近弹出的菜单，用 body 上的标记类由 JS 打（见 mountComposerMenuGlass）。 */
body[data-cherry-skin][data-cherry-composer-menu] [data-menu-material="translucent"] > [aria-hidden="true"] {
  /* 弹窗里是文字列表，玻璃必须够实才读得清：用 94% 内容底色，只留一点点透光 */
  background: color-mix(in srgb, var(--cherry-content) 94%, transparent) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
}
body[data-cherry-skin][data-cherry-composer-menu] [data-menu-material="translucent"] {
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-popover) !important;
  border-radius: var(--cherry-radius-lg) !important;
}
/* 输入框里的「权限选择器 / 模型选择器」触发按钮：默认透明，悬停浮起一片玻璃。
   宿主给它们的是透明底 + 无边框（.trigger 类），这里补玻璃材质；
   用属性选择器定位（class 名带哈希，不可依赖），并限定在输入卡片内，避免误伤别处。 */
body[data-cherry-skin] [data-composer-card] [class*="trigger"]:not([class*="triggerIcon"]):not([class*="triggerLabel"]):not([class*="triggerEffort"]) {
  border-radius: var(--cherry-radius-sm) !important;
  transition: background-color var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out), transform var(--cherry-dur-fast) var(--cherry-ease-out);
}
body[data-cherry-skin] [data-composer-card] [class*="trigger"]:not([class*="triggerIcon"]):not([class*="triggerLabel"]):not([class*="triggerEffort"]):hover {
  background: var(--cherry-glass-strong) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm)) !important;
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm)) !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-ground) !important;
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)) !important;
}
body[data-cherry-skin] [data-composer-card] [class*="trigger"]:not([class*="triggerIcon"]):not([class*="triggerLabel"]):not([class*="triggerEffort"]):active {
  transform: scale(0.97);
}
/* 模型名这类次要读数用的是宿主给的浅灰，压在输入卡片上只有 2:1 左右，小字看不清。
   提到「图标色压 7 成 + 主文字 3 成」，浅色深色都在 5:1 以上，仍比主文字淡一档。 */
body[data-cherry-skin] [data-composer-card] [class*="triggerEffort"] {
  color: color-mix(in srgb, var(--cherry-icon) 70%, var(--dsw-alias-label-primary, var(--cherry-fb-fg1))) !important;
}
/* 展开中（aria-expanded=true）保持玻璃底，和弹出的菜单连成一片 */
body[data-cherry-skin] [data-composer-card] [class*="trigger"][aria-expanded="true"] {
  background: var(--cherry-glass-strong) !important;
  box-shadow: var(--cherry-glass-sheen) !important;
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)) !important;
}
/* 底部状态读数：宿主给每一项的标签加了 overflow:hidden + 省略号，空间一紧就把数字
   吃掉，只剩「缓存命中 …」这种读不懂的残句。读数本身不能被截，把这部分改成不收缩，
   窄屏先牺牲图标和内边距，数字留全。 */
body[data-cherry-skin] [data-composer-dock] [class*="label"] {
  overflow: visible !important;
  text-overflow: clip !important;
  min-width: max-content !important;
}
body[data-cherry-skin] [data-composer-dock] [class*="pill"] {
  flex: none !important;
}
/* 窄屏：不再用媒体查询硬藏左列表。
   宿主在 <1024px 自动收起侧栏（narrow），<768px 切成 absolute 抽屉浮层（drawer + drawerMask）。
   皮肤只跟随宿主状态（data-cherry-sb-closed / data-cherry-sb-drawer）收放，不自己按宽度一刀切，
   否则收起态点折叠按钮展开、或窄屏抽屉打开时，侧栏仍被 display:none 藏死、永远看不到。
   收起时首列归 0 已由下方 data-cherry-sb-closed 规则统一处理。 */
@media (max-width: 720px) {
  body[data-cherry-skin] [data-composer-dock] [class*="pill"] svg { display: none !important; }
  body[data-cherry-skin] [data-composer-dock] [class*="pill"] { padding: 0 var(--cherry-space-1) !important; gap: 0 !important; }
  body[data-cherry-skin] [data-composer-dock] [class*="sep"] { margin: 0 var(--cherry-space-2) !important; }
  /* 权限级别属于点错要出事的状态，不能只剩一个没有文字的图形。
     窄屏保留文字，压到 11px 并限宽，宁可挤掉模型名也不让档位消失。 */
  body[data-cherry-skin] [data-composer-card] [class*="triggerIcon"] ~ [class*="triggerLabel"] {
    display: inline !important;
    font-size: var(--cherry-fs-badge) !important;
    max-width: 4.6em !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    white-space: nowrap !important;
  }
}
/* 聚焦不加任何边框或光晕：点进输入框外观不变，只有光标和文字在响应 */
body[data-cherry-skin] [data-composer-card]:focus-within {
  border: 0 !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-island) !important;
}

/* ================= 7. 用户气泡：中性灰圆泡 ================= */
body[data-cherry-skin] [data-message-bubble] {
  background: var(--cherry-bubble) !important;
  border: 0 !important;
  border-radius: var(--cherry-radius) !important; padding: var(--cherry-space-4) var(--cherry-space-6) !important;
  box-shadow: none !important;
}

body[data-cherry-skin] [class*="actions"][data-clock] { color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2)) !important; }

/* ================= 7b. 助手消息：头像 + 名字 ================= */
/* 助手回复的「🍑 小桃子」标识：放到本轮「已完成 / 用时」这一行的前面 */
/* 署名「🍑 小桃子」：文字用次级正文色保证对比（强调色小字在浅底上只有约 3.4:1），
   角色图标单独用强调色，保留一点品牌色。 */
body[data-cherry-skin] [data-cherry-done]::before {
  content: var(--cherry-role-icon, "🍑") " " var(--cherry-role-name, "小桃子");
  margin-right: var(--cherry-space-3);
  font-size: inherit;
  font-weight: inherit;
  color: var(--dsw-alias-label-secondary, inherit);
  letter-spacing: 0.2px;
  white-space: pre;
  flex: none;
}

/* ================= 7c. 用户消息：右侧强调色正圆头像 ================= */
body[data-cherry-skin] [data-chat-flow-kind="user"] [class*="userStack"] {
  position: relative;
}
body[data-cherry-skin] [data-chat-flow-kind="user"] [class*="userStack"]::after {
  content: var(--cherry-me-label, "我");
  position: absolute;
  right: -40px;
  top: 50%;
  transform: translateY(-50%);
  width: 26px;
  height: 26px;
  border-radius: var(--cherry-radius-round);
  -webkit-clip-path: circle(50%);
  clip-path: circle(50%);
  background: var(--cherry-accent);
  color: #ffffff;
  font-size: var(--cherry-fs-caption);
  line-height: 26px;
  font-weight: 600;
  text-align: center;
  box-sizing: border-box;
  overflow: hidden;
}
/* 消息行右侧留足头像位，避免头像被滚动容器裁成缺角 */
body[data-cherry-skin] [data-chat-flow-kind="user"] { padding-right: 48px;
}
/* 「我的头像」开关关闭时：隐藏头像并收回预留位 */
body[data-cherry-skin][data-cherry-me="off"] [data-chat-flow-kind="user"] [class*="userStack"]::after { display: none; }
body[data-cherry-skin][data-cherry-me="off"] [data-chat-flow-kind="user"] { padding-right: 0; }

/* ================= 7d. 消息气泡操作按钮（复制 / 朗读 / 分支） ================= */
body[data-cherry-skin] .cherry-act {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: var(--cherry-space-3);
  border: none;
  border-radius: var(--cherry-radius-xs);
  background: transparent;
  color: var(--dsw-alias-label-tertiary, var(--cherry-fb-fg3));
  cursor: pointer;
}
body[data-cherry-skin] .cherry-act:hover {
  background: var(--cherry-glass-strong);
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-ground);
  color: var(--cherry-accent);
}
body[data-cherry-skin] .cherry-act svg { width: 16px; height: 16px; }
body[data-cherry-skin] .cherry-act.is-on { color: var(--cherry-accent); }
/* 只隐藏已经被皮肤接管的「复制 / 分支」两颗，宿主和别的插件追加的动作保持可见。
   关键条件 sw=on：皮肤自绘的那两颗只在「消息操作按钮」开关打开时才画，开关关着的时候
   这两条如果照样生效，就等于把宿主原生的复制与分支藏了、自绘的又不画——整排只剩别的
   插件插进来的「朗读」，看上去就是「分支按钮消失了」。开关关掉时必须把原生还给宿主。 */
body[data-cherry-skin][data-cherry-actions="on"] [class*="actions"][data-clock] > button[class*="_action"]:has(svg[data-icon*="copy"]),
body[data-cherry-skin][data-cherry-actions="on"] [class*="actions"][data-clock] > button[class*="_action"]:has(svg[data-icon*="branch"]) { display: none !important; }

/* ================= 7e. 侧栏置顶区（工作区上方） ================= */
.cherry-pins { display: flex; flex-direction: column; padding: var(--cherry-space-3) 0 var(--cherry-space-3); }
/* 没有置顶会话时整块不占位：空标题行既不能点也不该占 30px。 */
.cherry-pins[data-empty="1"] { display: none; }
.cherry-pins__head {
  display: flex; align-items: center; gap: var(--cherry-space-3);
  height: 28px; padding: 0 var(--cherry-space-4) 0 var(--cherry-space-6); margin: 0 0 var(--cherry-space-1);
  border-radius: var(--cherry-radius-xs); color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2));
  user-select: none;
}
.cherry-pins__title { font-size: var(--cherry-fs-caption); line-height: 20px; font-weight: 600; letter-spacing: 0.02em; color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2)); display: inline-flex; align-items: center; gap: var(--cherry-space-2); }
/* 置顶区标题前不再画强调色小点：顶部窗口标题已经有一枚，两块重复（2026-12-03 用户要求去掉）。
   置顶区靠上方位置和计数胶囊与工作区分开。 */
.cherry-pins__count {
  font-size: var(--cherry-fs-badge); line-height: 1;
  min-width: 16px; height: 16px; padding: 0 var(--cherry-space-2);
  display: inline-flex; align-items: center; justify-content: center;
  border-radius: var(--cherry-radius-pill);
  background: color-mix(in srgb, var(--cherry-icon) 14%, transparent);
  color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2));
}
.cherry-pins__count:empty { display: none; }
/* flex 排布：相邻两行的上下外边距不合并，4+4 才是真正的「上下各留 4」 */
.cherry-pins__list { display: flex; flex-direction: column; gap: 0; padding: 1px 0 0; }
.cherry-pin {
  position: relative; display: flex; align-items: center; gap: var(--cherry-space-4);
  height: 34px; margin: 0; padding: 0 var(--cherry-space-4) 0 30px; border-radius: var(--cherry-radius-xs);
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); font-size: var(--cherry-fs-body); line-height: 22px;
  cursor: pointer; outline: none;
}
/* 置顶项并入工作区那条竖线：红点落在线上，行结构与会话行一致 */
.cherry-pin::before {
  content: ""; position: absolute; left: 17px; top: 0; bottom: 0;
  width: 0.5px; background: var(--cherry-tree-line); pointer-events: none;
}
.cherry-pin:hover { background: var(--cherry-glass-strong); box-shadow: var(--cherry-glass-sheen); }
/* 当前打开的那条置顶：玻璃底 + 内高光，和普通悬停区分；不额外投影，避免像一张浮起的小卡片 */
.cherry-pin.is-active,
.cherry-pin[aria-current="true"] { background: var(--cherry-glass-strong); box-shadow: var(--cherry-glass-sheen); }
/* 拖动排序：被拖的那行变淡，落点那行上沿画一条强调色，和图标栏一致 */
.cherry-pin.is-dragging { opacity: 0.4; }
.cherry-pin.drag-over { box-shadow: inset 0 2px 0 var(--cherry-accent); }
.cherry-pin.drag-over-below { box-shadow: inset 0 -2px 0 var(--cherry-accent); }
/* 置顶当前项只靠底色区分，不加粗（与会话标题一致） */
.cherry-pin:focus-visible { background: var(--dsw-alias-interactive-bg-hover, var(--cherry-fb-hover)); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--cherry-accent) 60%, transparent); }
.cherry-pin__dot {
  position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
  width: 6px; height: 6px; border-radius: var(--cherry-radius-round);
  background: var(--cherry-icon); opacity: 0.32; flex: 0 0 auto;
  transition: opacity var(--cherry-dur-fast) var(--cherry-ease-out), background-color var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out);
}
/* 运行中：红点在转；跑完没看过：红点常亮并带一圈光晕；跑完且出错：再深一档 */
.cherry-pin.is-running .cherry-pin__dot { background: var(--cherry-accent); opacity: 1; }
.cherry-pin.is-unread .cherry-pin__dot {
  background: var(--cherry-accent); opacity: 1;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--cherry-accent) 16%, transparent);
}
.cherry-pin.is-failed .cherry-pin__dot {
  background: var(--cherry-accent);
  opacity: 1;
  /* 失败要一眼分得出来：实心点外面再套一圈断开感的环，比「更淡的红」醒目 */
  box-shadow: 0 0 0 2px var(--cherry-content), 0 0 0 4px color-mix(in srgb, var(--cherry-accent) 46%, transparent);
}
/* 置顶条目一律不加粗（既定口径：当前项只靠底色区分）；失败态靠标题色 + 双环点区分 */
.cherry-pin.is-failed .cherry-pin__label { color: var(--cherry-accent); }
@keyframes cherry-pin-orbit { to { transform: rotate(360deg); } }
.cherry-pin.is-running .cherry-pin__dot::before { content: ""; position: absolute; inset: -5px; border-radius: var(--cherry-radius-round); background: conic-gradient(from 0deg, transparent 0 70%, color-mix(in srgb, var(--cherry-accent) 30%, transparent) 86%, var(--cherry-accent) 100%); -webkit-mask: radial-gradient(circle closest-side, transparent calc(100% - 1.2px), #000 calc(100% - 1.2px)); mask: radial-gradient(circle closest-side, transparent calc(100% - 1.2px), #000 calc(100% - 1.2px)); animation: cherry-pin-orbit 1.4s linear infinite; }
@media (prefers-reduced-motion: reduce) { .cherry-pin.is-running .cherry-pin__dot::before { animation: none; } }
.cherry-pin__label { flex: 1 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: var(--cherry-fs-body); }
.cherry-pin__off {
  flex: 0 0 auto; display: none; align-items: center; justify-content: center;
  width: 20px; height: 20px; padding: 0; border: none; border-radius: var(--cherry-radius-xs);
  background: transparent; color: var(--dsw-alias-label-tertiary, var(--cherry-fb-fg3)); cursor: pointer;
}
.cherry-pin:hover .cherry-pin__off, .cherry-pin:focus-within .cherry-pin__off { display: inline-flex; }
.cherry-pin__off:hover { background: var(--cherry-glass-strong); box-shadow: var(--cherry-glass-sheen); color: var(--cherry-accent); }
.cherry-pin__off svg { width: 12px; height: 12px; }
/* 置顶区展开时，隐藏各组里重复出现的置顶行 */
body[data-cherry-skin][data-cherry-hide-inline="on"] [class*="sidebarCol"] [role="treeitem"][data-row-key^="session:"]:has([class*="pinIndicator"]) { display: none !important; }

/* ================= 8. 设置面板介绍卡 ================= */
/* 会话列表里的文件夹图标：展开的项目用强调色 */
body[data-cherry-skin] [class*="folderActive"],
body[data-cherry-skin] [role="treeitem"][aria-expanded="true"] [class*="folder"] { color: var(--cherry-accent) !important; }
.cherry-sec { display: flex; flex-direction: column; gap: var(--cherry-space-6); padding: var(--cherry-space-1) 0; }
.cherry-sec__head { display: flex; flex-direction: row; align-items: center; justify-content: space-between; gap: var(--cherry-space-6); }
.cherry-sec__reset { border: 0.5px solid var(--dsw-alias-border-l2, rgba(0,0,0,0.1)); background: var(--cherry-glass); color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2)); font-size: var(--cherry-fs-caption); line-height: 22px; padding: 0 var(--cherry-space-5); border-radius: var(--cherry-radius-xs); cursor: pointer; box-shadow: var(--cherry-glass-sheen); transition: transform var(--cherry-dur-fast) var(--cherry-ease-out); }
.cherry-sec__reset:hover { background: var(--cherry-glass-strong); color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); transform: translateY(-0.5px); }
.cherry-sec__reset:focus-visible { outline: 2px solid color-mix(in srgb, var(--cherry-accent) 65%, transparent); outline-offset: 1px; }
.cherry-sec__title { margin: 0; font-size: var(--cherry-fs-title); line-height: 22px; font-weight: 600; color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)); }
.cherry-sec__desc { margin: 0; font-size: var(--cherry-fs-body); line-height: 20px; color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2)); }
.cherry-set { display: flex; flex-direction: column; gap: var(--cherry-space-4); margin-top: var(--cherry-space-3); }
.cherry-set__row { display: flex; align-items: center; justify-content: space-between; gap: var(--cherry-space-6); min-height: 34px; }
.cherry-set__label { font-size: var(--cherry-fs-body); color: var(--dsw-alias-label-primary, #111); }
.cherry-set__seg { display: inline-flex; gap: var(--cherry-space-1); background: color-mix(in srgb, var(--cherry-icon) 10%, transparent); border-radius: var(--cherry-radius-sm); padding: var(--cherry-space-1); box-shadow: inset 0 1px 2px rgba(20,20,25,0.10); }
.cherry-set__opt { font-size: var(--cherry-fs-caption); line-height: 24px; padding: 0 var(--cherry-space-6); border: 0; border-radius: var(--cherry-radius-xs); background: transparent; color: var(--dsw-alias-label-secondary, #666); cursor: pointer; transition: background-color var(--cherry-dur-fast) var(--cherry-ease-out), color var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out); }
.cherry-set__row--swatch { align-items: center; }
/* 主题色色板：一排圆点，选中项白环 + 柔光 */
.cherry-swatches { display: flex; align-items: center; gap: var(--cherry-space-4); flex-wrap: wrap; justify-content: flex-end; }
.cherry-swatch {
  width: 22px; height: 22px; padding: 0; border: 0; border-radius: var(--cherry-radius-round);
  background: var(--sw, #888); cursor: pointer; flex: 0 0 auto;
  box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.16), 0 1px 2px rgba(0, 0, 0, 0.14);
  transition: transform var(--cherry-dur-fast) var(--cherry-ease-out), box-shadow var(--cherry-dur-fast) var(--cherry-ease-out);
}
.cherry-swatch:hover { transform: scale(1.12); }
.cherry-swatch:active { transform: scale(0.96); }
.cherry-swatch.is-on {
  box-shadow: 0 0 0 2px var(--cherry-content), 0 0 0 3.5px var(--sw, #888), 0 2px 8px -2px color-mix(in srgb, var(--sw, #888) 60%, transparent);
}
.cherry-swatch:focus-visible { outline: 2px solid color-mix(in srgb, var(--cherry-accent) 65%, transparent); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) { .cherry-swatch { transition: none; } }
.cherry-set__opt.is-on { background: var(--cherry-glass-strong); color: var(--dsw-alias-label-primary, #111); -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm)); backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur-sm)); box-shadow: var(--cherry-glass-sheen), 0 1px 3px rgba(0,0,0,0.12); }
.cherry-set__switch { position: relative; width: 40px; height: 22px; border-radius: var(--cherry-radius-pill); border: 0; background: color-mix(in srgb, var(--cherry-icon) 24%, transparent); cursor: pointer; transition: background-color var(--cherry-dur-base) var(--cherry-ease-out); padding: 0; flex: 0 0 auto; box-shadow: inset 0 1px 2px rgba(20,20,25,0.14); }
.cherry-set__switch.is-on { background: var(--cherry-accent, #ee5a4d); }
.cherry-set__knob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: var(--cherry-radius-round); background: #fff; box-shadow: 0 1px 3px rgba(20,20,25,0.28), inset 0 0.5px 0 rgba(255,255,255,0.9); transition: transform var(--cherry-dur-base) var(--cherry-ease-out); }
.cherry-set__switch.is-on .cherry-set__knob { transform: translateX(18px); }
body[data-cherry-skin][data-cherry-tabs="off"] .cherry-viewtabs { display: none !important; }
body[data-cherry-skin][data-cherry-actions="off"] .cherry-act { display: none !important; }
body[data-cherry-skin][data-cherry-tick="off"] [data-cherry-nav] { display: none !important; }
.cherry-sec__foot { margin: 0; font-size: var(--cherry-fs-caption); line-height: 18px; color: var(--dsw-alias-label-secondary, var(--cherry-fb-fg2)); }

/* ===================== 9. 交互质感：过渡 / 按压 / 聚焦 / 完整显示 ===================== */
.cherry-tabbar__btn, .cherry-tab__add, .cherry-rail__btn, .cherry-rail__avatar {
  transition: transform var(--cherry-dur-fast) var(--cherry-ease-out), opacity var(--cherry-dur-fast) var(--cherry-ease-out);
}
.cherry-tabbar__btn:active, .cherry-tab__add:active, .cherry-rail__btn:active {
  transform: scale(0.96);
}
.cherry-tab:focus-visible, .cherry-tab__close:focus-visible, .cherry-tab__add:focus-visible,
.cherry-tabbar__btn:focus-visible, .cherry-viewtab:focus-visible, .cherry-act:focus-visible,
.cherry-rail__btn:focus-visible, .cherry-rail__avatar:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--cherry-accent) 65%, transparent);
  outline-offset: 2px;
}
.cherry-tab__label { font-weight: 600; }
.cherry-viewtab.is-active { box-shadow: var(--cherry-glass-sheen), 0 1px 3px rgba(0, 0, 0, 0.06); }
body[data-cherry-skin] [data-rightbar-col] { min-width: 0 !important; }
body[data-cherry-skin] [data-rightbar-col] * { min-width: 0; }
/* ================= 10. DS Bot 适配层 =================
   DS Bot 会把 DSH 的左侧栏替换成它自己的 .bt-leftcol（position:fixed，自带 rail 模式），
   并把会话区画在 [data-bt-center] 上。此时皮肤的「左图标栏 + 列表 + 对话」三段外壳会和它抢位置：
   图标栏被压在 .bt-leftcol 下面、对话区被留出 48px 空白。所以 body 一旦带上 data-cherry-bot
   （由脚本按 .bt-leftcol 是否出现来判定），外壳重排规则全部让位，只保留配色与质感。 */
body[data-cherry-skin][data-cherry-bot] {
  --bt-accent: var(--cherry-accent);
  --bt-accent-soft: color-mix(in srgb, var(--cherry-accent) 14%, transparent);
  --bt-main: var(--cherry-content);
  --bt-sidebar: var(--cherry-chrome);
  --bt-card: var(--cherry-content);
  --bt-bubble: var(--cherry-bubble);
  --bt-line: var(--cherry-divider);
  --bt-font: inherit;
}
body[data-cherry-skin][data-cherry-bot][data-ds-dark-theme] {
  --bt-main: var(--cherry-content);
  --bt-sidebar: var(--cherry-chrome);
  --bt-card: var(--cherry-content);
  --bt-bubble: var(--cherry-bubble);
  --bt-line: var(--cherry-divider);
  --bt-accent-soft: color-mix(in srgb, var(--cherry-accent) 18%, transparent);
}
/* 外壳重排规则让位：DS Bot 自己算栅格与内边距（它按 pushed - collapsedWidth 写列外边距），
   皮肤只把自建图标栏与顶栏留出的那 48px / 46px 让给它，其余一律交还宿主。 */
body[data-cherry-skin][data-cherry-bot] div:has(> [data-rightbar-col]) {
  box-sizing: border-box !important;
  padding: var(--cherry-tab-h) var(--cherry-gap) var(--cherry-gap) var(--cherry-rail) !important; gap: 0 !important;
  background: var(--cherry-chrome) !important;
  overflow: hidden !important;
  /* 栅格交回 DS Bot：它按「自己左栏宽度 - 宿主收起宽度」写 [data-bt-center] 的 margin-left，
     皮肤只要把图标栏/顶栏的留白放在 frame 的 padding 里，它的相对算法就仍然成立。 */
  grid-template-columns: revert !important;
}
body[data-cherry-skin][data-cherry-bot] [class*="sidebarCol"] { margin: 0 !important;
  background: transparent !important;
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  overflow: visible !important;
}
body[data-cherry-skin][data-cherry-bot] [class*="centerCol"] {
  background: var(--cherry-chrome) !important;
  border: 0 !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  transition: none !important;
}
body[data-cherry-skin][data-cherry-bot] [data-side="sidebar"],
body[data-cherry-skin][data-cherry-bot] [data-side="rightbar"] {
  display: revert !important; margin-left: 0 !important;
}
/* DS Bot 的加载遮罩（.bt-opening，z-index 30）与对话面板（.bt-pane，z-index 45）都会盖到外壳上，
   自建图标栏与顶栏在共存模式下抬到它们之上，保证品牌位与图标始终可点。 */
body[data-cherry-skin][data-cherry-bot] .cherry-rail,
body[data-cherry-skin][data-cherry-bot] .cherry-tabbar { z-index: 55 !important; }

/* 自建拖宽手柄与置顶区在 DS Bot 模式里没有位置（拖宽交回 DS Bot 自己的 .bt-leftcol-grip） */
body[data-cherry-skin][data-cherry-bot] .cherry-resizer,
body[data-cherry-skin][data-cherry-bot] .cherry-rb-resizer,
body[data-cherry-skin][data-cherry-bot] #cherry-pins { display: none !important; }
/* DS Bot 的两块面板：团队栏与对话区各成一张卡，正好是 Cherry 的「列表 + 对话」两栏，
   所以整体右移 48px（让出图标栏）、下移 46px（让出顶栏），并补上皮肤圆角。 */
body[data-cherry-skin][data-cherry-bot] .bt-leftcol {
  left: var(--cherry-rail) !important;
  top: var(--cherry-tab-h) !important;
  bottom: var(--cherry-gap) !important;
  background: var(--cherry-glass) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  border-right: 0.5px solid var(--cherry-divider) !important;
  border-radius: var(--cherry-radius) 0 0 var(--cherry-radius) !important;
  overflow: hidden !important;
}
body[data-cherry-skin][data-cherry-bot] .bt-pane {
  margin-left: var(--cherry-rail) !important;
  top: var(--cherry-tab-h) !important;
  right: var(--cherry-gap) !important;
  bottom: var(--cherry-gap) !important;
  background: var(--cherry-content) !important;
  border: 0.5px solid var(--cherry-divider) !important;
  border-left: 0 !important;
  border-radius: 0 var(--cherry-radius) var(--cherry-radius) 0 !important;
  overflow: hidden !important;
}
/* 会话标题行：DS Bot 的 .bt-head 就长在这条 header 里，定高会把它的内容挤没 */
body[data-cherry-skin][data-cherry-bot] header[data-window-drag]:has([class*="titleCluster"]) {
  height: auto !important;
  min-height: 0 !important;
  box-shadow: none !important;
  border-bottom: 0 !important;
  background: transparent !important;
}
/* 顶栏视图标签行：DS Bot 模式下保留宿主原生行（.bt-head 依赖这一行的布局） */
body[data-cherry-skin][data-cherry-bot] [class*="tabs"]:has(> [data-conversation-tabs]) {
  visibility: visible !important;
  height: auto !important;
  min-height: 0 !important;
  overflow: visible !important;
  margin: revert !important;
  padding: revert !important;
}
/* 输入区：DS Bot 里沿用同一套「浅底分区、不画边框、聚焦无效果」的输入卡，但不再改宿主的内容宽度变量 */
body[data-cherry-skin][data-cherry-bot] [data-composer-seat] {
  background: transparent !important;
}
body[data-cherry-skin][data-cherry-bot] [data-composer-card] {
  background: var(--cherry-glass) !important;
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur)) !important;
  border: 0 !important;
  border-radius: var(--cherry-radius-lg) !important;
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-island) !important;
}
body[data-cherry-skin][data-cherry-bot] [data-composer-card]:focus-within {
  border: 0 !important;
  box-shadow: none !important;
}
/* DS Bot 自己的聊天气泡：换成皮肤的气泡色与圆角 */
body[data-cherry-skin][data-cherry-bot] .bt-bubble {
  background: var(--cherry-bubble) !important;
  border-radius: var(--cherry-radius) !important;
}
body[data-cherry-skin][data-cherry-bot] .bt-ububble {
  background: color-mix(in srgb, var(--cherry-accent) 12%, var(--cherry-content)) !important;
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1)) !important;
  border-radius: var(--cherry-radius) !important;
}
body[data-cherry-skin][data-cherry-bot] .bt-send {
  background: var(--cherry-accent) !important;
  color: #fff !important;
}
body[data-cherry-skin][data-cherry-bot] .bt-send:not(:disabled):hover {
  background: var(--cherry-accent-hover) !important;
}
body[data-cherry-skin][data-cherry-bot] .bt-row {
  border-radius: var(--cherry-radius-sm) !important;
}
body[data-cherry-skin][data-cherry-bot] .bt-row:hover {
  background: var(--cherry-row-active) !important;
}

/* 输入框文本层聚焦不画任何环（整块玻璃卡已说明这是输入区） */
body[data-cherry-skin] [data-composer-seat] [contenteditable="true"]:focus-visible,
body[data-cherry-skin] [data-composer-seat] textarea:focus-visible {
  outline: none !important;
}
.cherry-resizer:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--cherry-accent) 65%, transparent);
  outline-offset: 2px;
}
.cherry-sr-live { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* 会话历史导航刻度条（TurnNavigator）从内容区左侧移到右侧 */
body[data-cherry-skin] [data-cherry-nav] { left: auto !important; right: 12px !important; }
body[data-cherry-skin] [data-cherry-nav] [class*="_mark"]::before {
  left: auto !important;
  right: 0 !important;
  transform-origin: right center !important;
}
body[data-cherry-skin] [data-cherry-nav] [class*="_mark"]:focus-visible::after { inset: 0 0 0 auto !important; }
body[data-cherry-skin] [data-cherry-nav] [class*="_preview"] {
  left: auto !important;
  right: calc(100% + 10px) !important;
}
@media (prefers-reduced-motion: reduce) {
  .cherry-tabbar__btn, .cherry-tab__add, .cherry-rail__btn, .cherry-rail__avatar { transition: none; }
  body[data-cherry-skin] [class*="scrollBody"] { scroll-behavior: auto; }
  body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"],
  body[data-cherry-skin] [class*="sidebarCol"] [class*="projectRow"] { transition: none; }
  body[data-cherry-skin] [class*="sidebarCol"] [class*="sessionRow"]:active { transform: none; }
  .cherry-tabbar__btn:active, .cherry-tab__add:active, .cherry-rail__btn:active { transform: none; }
}
/* 全屏会话宽度：纯 CSS 实现——切会话、拉窗口都即时生效，无闪跳、无逐帧脚本开销。
   全屏时消息区、标题行内容、输入框统一左右各留 40px。 */
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="scrollBody"] [class*="column"]:has([data-chat-flow-kind]) {
  max-width: none !important;
}
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="scroll"]:not([class*="scrollBody"]):has([data-chat-flow-kind]) { padding-left: 40px !important; padding-right: 40px !important;
}
/* 输入框上方的消息等待区（会话滚动体）在右侧栏收起时也铺满整宽、与输入框同宽；右侧栏展开时保留宿主预留空间避免压字 */
body[data-cherry-skin][data-cherry-conv-width="full"]:not([data-cherry-rb-open]) [class*="scrollBody"]:has([class*="composerStack"]:not([class*="Hero"])) { padding-right: 0 !important;
}
/* 标题行内容左边距对齐到 40px（titleCluster 原有 margin-left:-4，这里补到 36 → 净 40） */
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="titleCluster"] {
  margin-left: var(--cherry-space-7) !important;
}
/* 输入框卡片跟随 40px 边距（仅会话内输入框；新会话首屏 composerHero 保持原生居中布局，避免目录/模式行被拉散） */
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [class*="_root"] { padding-left: 40px !important; padding-right: 40px !important;
}
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [data-composer-card] {
  max-width: none !important;
  width: 100% !important;
}
/* 全屏时卡片铺满整宽，底行（添加 / 权限 / 模型 / 发送）跟随卡片左右两端对齐：
   左端是「添加 + 权限」，右端是「模型 + 发送」，两组各自内部间距统一 10px。
   宿主默认组内间距是 12px，这里在全屏下收到 10px。
   用后代选择器（不写直接子级）——宿主的底行可能隔着包裹层，直接子级选择器会漏。
   同时把两组强制贴到各自端点、清掉可能存在的自动外边距，避免组内被拉开。 */
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [data-composer-card] > [class*="_row"],
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [data-composer-card] > div > [class*="_row"] {
  justify-content: space-between !important;
}
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [data-composer-card] [class*="tools"] {
  justify-content: flex-start !important;
  gap: 10px !important;
}
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [data-composer-card] [class*="modes"] {
  justify-content: flex-start !important;
  gap: 10px !important;
  margin-left: 0 !important;
}
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [data-composer-card] [class*="trailing"] {
  justify-content: flex-end !important;
  gap: 10px !important;
  margin-left: auto !important;
}
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [data-composer-card] [class*="standardControls"] {
  justify-content: flex-end !important;
  gap: 10px !important;
  margin-left: 0 !important;
}
/* 消息排队区（QueueDock）在会话内全屏时与输入框卡片同宽（官方模式保持宿主默认的内收附着样式） */
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="composerStack"]:not([class*="Hero"]) [data-queue-dock] {
  width: calc(100% - 120px) !important;
  max-width: none !important; padding-left: 0 !important; padding-right: 0 !important;
  margin-left: auto !important;
  margin-right: auto !important;
}
/* 全屏时「我发的消息」气泡不再受宿主 70% 内容宽上限，按满列宽显示 */
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="userStack"] {
  max-width: 100% !important;
}
/* 全屏时内容已铺满，隐藏宿主原生的左右宽度拖拽把手（否则中间会多出可拖的「调节」竖条） */
body[data-cherry-skin][data-cherry-conv-width="full"] [class*="widthHandle"] {
  display: none !important;
}
/* 插件更新提示条：不强制刷新，用户点了才重新加载 */
.cherry-update-toast {
  position: fixed; left: 50%; bottom: 22px; transform: translateX(-50%);
  z-index: 9999; border: 0.5px solid var(--dsw-alias-border-l2, var(--cherry-fb-line1));
  background: var(--cherry-glass-strong);
  -webkit-backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  backdrop-filter: saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur));
  color: var(--dsw-alias-label-primary, var(--cherry-fb-fg1));
  font-size: var(--cherry-fs-body); line-height: 1; padding: var(--cherry-space-5) var(--cherry-space-7); border-radius: var(--cherry-radius-pill);
  box-shadow: var(--cherry-glass-sheen), var(--cherry-shadow-popover); cursor: pointer;
}
.cherry-update-toast:hover { color: var(--cherry-accent); }
/* ===== 深色模式整体校准 =====
   深色下几个常见问题：①玻璃太透→面板发灰、文字对比掉（已在令牌里调实）；
   ②分隔线/描边太淡→结构糊成一片；③代码块、引用块、表格这些正文块和底色贴太近；
   ④滚动条在深色里几乎看不见。这里逐项补。 */
body[data-cherry-skin][data-ds-dark-theme] {
  /* 分隔线提亮一档，深色下结构才分得开 */
  --cherry-divider: rgba(255, 255, 255, 0.16);
  --cherry-tree-line: rgba(255, 255, 255, 0.20);
  /* 悬停/选中底色提亮，深色下才有反馈 */
  --cherry-row-active: rgba(255, 255, 255, 0.16);
}
/* 正文块：代码块、引用块、表格在深色里和底色拉开一档，边界清楚 */
body[data-cherry-skin][data-ds-dark-theme] [data-conversation-content] pre,
body[data-cherry-skin][data-ds-dark-theme] [data-conversation-content] blockquote,
body[data-cherry-skin][data-ds-dark-theme] [data-conversation-content] table {
  border-color: rgba(255, 255, 255, 0.14) !important;
}
body[data-cherry-skin][data-ds-dark-theme] [data-conversation-content] blockquote {
  background: rgba(255, 255, 255, 0.04) !important;
}
/* 行内代码：深色下给一点亮底，别和正文糊在一起 */
body[data-cherry-skin][data-ds-dark-theme] [data-conversation-content] :not(pre) > code {
  background: rgba(255, 255, 255, 0.10) !important;
}
/* 会话区滚动条在深色下同样隐藏（滚动能力保留） */
/* 侧栏时间戳：深色下再提亮一点，别太淡 */
body[data-cherry-skin][data-ds-dark-theme] [class*="sidebarCol"] [class*="time"] { color: #a8acb4 !important; }

/* ====== 本轮修复：选中色 / 置顶行高 / 侧栏时间戳 / 窄窗会话列表开关 / 视图标签切换器 / 会话页签区分 ====== */
body[data-cherry-skin] ::selection { background: color-mix(in srgb, var(--cherry-accent) 26%, transparent); color: inherit; }
body[data-cherry-skin] ::-moz-selection { background: color-mix(in srgb, var(--cherry-accent) 26%, transparent); color: inherit; }

/* 侧栏时间戳调深一点，别太淡 */
body[data-cherry-skin] [class*="sidebarCol"] [class*="time"] { color: #63676f !important; }
body[data-cherry-skin][data-ds-dark-theme] [class*="sidebarCol"] [class*="time"] { color: #9a9ea6 !important; }

/* ===== 字体与排版美化（柔和版：只调字距 / 渲染 / 数字，不改字重） ===== */
body[data-cherry-skin] {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
  font-feature-settings: "kern" 1, "liga" 1, "calt" 1;
}
/* 正文中文轻微字距，读起来更透气 */
body[data-cherry-skin] [data-conversation-content] [data-chat-flow-kind] { letter-spacing: 0.012em; }
/* 正文字重三档。宿主没有字重设置项：正文写死 400、加粗 600，中文字形在 400 下偏轻，
   想要厚一点只能改皮肤。只动正文根节点的字重，标题、加粗、代码各自的口径不变。
   必须压在 markdown 根节点上——宿主用 font 简写把 400 写死在那儿，改外层容器是无效的。 */
body[data-cherry-skin][data-cherry-body-weight="medium"] [data-conversation-content] [class*="markdown"] { font-weight: 500 !important; }
body[data-cherry-skin][data-cherry-body-weight="bold"] [data-conversation-content] [class*="markdown"] { font-weight: 600 !important; }
/* 加粗在「较粗」档下再提一档，否则正文 600 会和加粗糊成一片，层级反而没了。 */
body[data-cherry-skin][data-cherry-body-weight="bold"] [data-conversation-content] [class*="markdown"] :where(strong, b) { font-weight: 700 !important; }
/* 代码不跟随正文：等宽字形本来就显重，跟着变粗会糊成一团。 */
body[data-cherry-skin][data-cherry-body-weight] [data-conversation-content] [class*="markdown"] :where(pre, pre code) { font-weight: 400 !important; }
/* 左栏目录名 / 会话标题 / 置顶条目：字重跟随「正文字重」设置，和会话区保持一致。
   默认（normal）仍是 400；medium 跟到 500，bold 跟到 600。 */
body[data-cherry-skin][data-cherry-body-weight="medium"] [class*="sidebarCol"] [class*="projectRow"] [class*="title"],
body[data-cherry-skin][data-cherry-body-weight="medium"] [class*="sidebarCol"] [class*="sessionRow"] [class*="title"],
body[data-cherry-skin][data-cherry-body-weight="medium"] .cherry-pin__label { font-weight: 500 !important; }
body[data-cherry-skin][data-cherry-body-weight="bold"] [class*="sidebarCol"] [class*="projectRow"] [class*="title"],
body[data-cherry-skin][data-cherry-body-weight="bold"] [class*="sidebarCol"] [class*="sessionRow"] [class*="title"],
body[data-cherry-skin][data-cherry-body-weight="bold"] .cherry-pin__label { font-weight: 600 !important; }
/* 时间 / 计数 / 角标 / 表格数字用等宽数字，纵向对齐更齐整 */
body[data-cherry-skin] [class*="time"],
body[data-cherry-skin] .cherry-pins__count,
body[data-cherry-skin] .cherry-badge,
body[data-cherry-skin] table td,
body[data-cherry-skin] table th { font-variant-numeric: tabular-nums; }
/* 导航 / 标题只做轻微字距微调，不加重字重 */
body[data-cherry-skin] [role="treeitem"][data-row-key^="session:"] [class*="title"] { letter-spacing: 0.01em; }
body[data-cherry-skin] [data-sidebar-workspace-header] [class*="sectionLabel"]::before { letter-spacing: 0.03em; }
body[data-cherry-skin] .cherry-pins__title { letter-spacing: 0.02em; }
body[data-cherry-skin] .cherry-menu__item,
body[data-cherry-skin] .cherry-moremenu__item { letter-spacing: 0.01em; }
body[data-cherry-skin] .cherry-sec__title { letter-spacing: 0.01em; }
/* 代码 / 行内代码统一等宽字形 */
body[data-cherry-skin] code,
body[data-cherry-skin] pre,
body[data-cherry-skin] kbd { font-family: "SF Mono", "JetBrains Mono", ui-monospace, "Cascadia Code", Menlo, Consolas, monospace; }

`;


    let railEl = null;

    function clearPaint() {
      const body = document.body;
      if (!body) return;
      body.removeAttribute(SKIN_ATTR);
      // 卸载时把皮肤写在 body 上的状态与变量一次清干净，否则反复开关会越积越脏，
      // 残留的 data-cherry-* 还会继续命中样式表里的规则。
      const attrs = [];
      for (let i = 0; i < body.attributes.length; i++) {
        const n = body.attributes[i].name;
        if (n.indexOf("data-cherry-") === 0) attrs.push(n);
      }
      for (let i = 0; i < attrs.length; i++) body.removeAttribute(attrs[i]);
      const props = [];
      for (let i = 0; i < body.style.length; i++) {
        const n = body.style[i];
        if (n.indexOf("--cherry-") === 0) props.push(n);
      }
      for (let i = 0; i < props.length; i++) body.style.removeProperty(props[i]);
      // 播报区也是自建的，留着会让下次挂载复用一块带旧文案的节点。
      try {
        const lr = document.getElementById("cherry-live");
        if (lr && lr.parentNode) lr.parentNode.removeChild(lr);
      } catch (e) { /* ignore */ }
      // 关掉皮肤时把还在排队的播报与正在进行的朗读一起收掉：
      // 否则播报区被摘掉后定时器仍会写一次，朗读则会继续把这一段读完。
      // 这两个变量声明在本函数之后，早期调用会撞 TDZ，所以整段包 try。
      try {
        if (announceTimer) { clearTimeout(announceTimer); announceTimer = 0; }
      } catch (e) { /* ignore */ }
      try {
        if (speakUtter && window.speechSynthesis) window.speechSynthesis.cancel();
        speakUtter = null;
      } catch (e) { /* ignore */ }
    }

    function pickLocale(services) {
      try {
        return services && services.locale ? services.locale : null;
      } catch (error) {
        return null;
      }
    }

    function makeTranslate(services) {
      const locale = pickLocale(services);
      let bound = null;
      if (locale && typeof locale.bind === "function") {
        try {
          bound = locale.bind(NS);
        } catch (error) {
          bound = null;
        }
      }
      return function t(key) {
        if (typeof bound === "function") {
          try {
            const text = bound(key);
            if (typeof text === "string" && text.length > 0 && text !== key) return text;
          } catch (error) {
            /* 落到本地字典 */
          }
        }
        return FALLBACK[key] || key;
      };
    }

    const CHERRY_SETTINGS_KEY = "cherrySettings";
    const CHERRY_RADIUS = { sm: "8px", md: "12px", lg: "16px" };
    /* 主题色预设：以苹果液态风（iOS / macOS Tahoe）的系统色为基准。
       每个色给浅深两档：浅色下用稍深一档保证对比，深色下用更亮一档。 */
    const CHERRY_ACCENTS = {
      blue: "#0a84ff", mint: "#30d158", purple: "#bf5af2",
      pink: "#ff375f", orange: "#ff9f0a", graphite: "#8e8e93",
      cherry: "#ee5a4d", indigo: "#4f7cff"
    };
    const CHERRY_ACCENTS_DARK = {
      blue: "#409cff", mint: "#4ade80", purple: "#d07bff",
      pink: "#ff5f7e", orange: "#ffb340", graphite: "#aeaeb2",
      cherry: "#ff5a4d", indigo: "#6f93ff"
    };

    /* ---------- 布局魔法数集中定义 ---------- */
    const SIDEBAR_MIN = 200;
    const SIDEBAR_MAX = 480;
    const RIGHTBAR_DEFAULT_WIDTH = 360;
    // 左栏展开宽度（像素）：null 表示跟随窗口自适应默认值；用户拖过之后记死。
    let sbUserWidth = null;
    // 最近一次窗口 resize 的时间戳（仅记录，便于调试；自动收放现在也走过渡）。
    // 首次同步不做过渡，避免页面刚加载时从「展开」闪一下收起来。
    let sbFirstSync = true;

    /* ---------- 单一调度器：把原先 6 个常驻定时器合并成一个心跳 ----------
       心跳节奏自适应：
       - 窗口在后台 / 最小化：整轮跳过，不烧 CPU；
       - 页面可见但用户最近没操作（空闲）：心跳放慢到 1.2s，兜底对齐没必要那么勤；
       - 用户刚有操作（指针 / 键盘 / 滚动 / 改窗口）：回到 600ms，跟手。
       这样静止看界面时 CPU 几乎为零，一动手就恢复灵敏。 */
    const __tickTasks = [];
    let __tickTimer = null;
    let __tickCount = 0;
    let __tickInterval = 600;
    let __lastInputAt = 0;
    const TICK_FAST = 600;
    const TICK_IDLE = 1200;
    const IDLE_AFTER_MS = 2500;
    function noteInput() { __lastInputAt = Date.now(); }
    function retuneTick() {
      const idle = Date.now() - __lastInputAt > IDLE_AFTER_MS;
      const want = idle ? TICK_IDLE : TICK_FAST;
      if (want === __tickInterval) return;
      __tickInterval = want;
      if (__tickTimer) { try { clearInterval(__tickTimer); } catch (e) { /* ignore */ } __tickTimer = null; }
      startTickTimer();
    }
    function startTickTimer() {
      if (__tickTimer || typeof window === "undefined") return;
      __tickTimer = setInterval(function () {
        __tickCount++;
        // 窗口在后台 / 最小化时整轮跳过：这些 tick 全是「对齐宿主 DOM」的活，
        // 看不见的时候做没有意义，白烧 CPU 和电量。
        if (typeof document !== "undefined" && document.hidden) return;
        // 空闲判定：每拍检查一次，需要时换挡（clearInterval 由 retuneTick 做）
        if (Date.now() - __lastInputAt > IDLE_AFTER_MS && __tickInterval !== TICK_IDLE) { retuneTick(); return; }
        for (let i = 0; i < __tickTasks.length; i++) {
          const task = __tickTasks[i];
          if (__tickCount % task.every === 0) { try { task.fn(); } catch (e) { /* ignore */ } }
        }
      }, __tickInterval);
    }
    function ensureTick() {
      if (__tickTimer || typeof window === "undefined") return;
      __lastInputAt = Date.now();
      startTickTimer();
      // 用户一有操作就把心跳拨回快速档（只在空闲→活跃的边界触发一次重排，不每帧都动）
      const wake = function () {
        noteInput();
        if (__tickInterval !== TICK_FAST) retuneTick();
      };
      try {
        ["pointerdown", "keydown", "wheel", "touchstart"].forEach(function (ev) {
          window.addEventListener(ev, wake, { passive: true, capture: true });
        });
        window.addEventListener("resize", wake, { passive: true });
      } catch (e) { /* ignore */ }
    }
    function stopTick() {
      if (__tickTimer) { try { clearInterval(__tickTimer); } catch (e) { /* ignore */ } __tickTimer = null; }
    }
    function addTick(fn, every) {
      const task = { fn: fn, every: Math.max(1, every || 1) };
      __tickTasks.push(task);
      ensureTick();
      return function () {
        const idx = __tickTasks.indexOf(task);
        if (idx >= 0) __tickTasks.splice(idx, 1);
        if (!__tickTasks.length) stopTick();
      };
    }
    let __cherrySettings = null;
    // 设置项的出厂值：加载回退、「恢复默认」、字段默认文案都从这里取，避免三处各写一份。
    const CHERRY_DEFAULTS = Object.freeze({
      radius: "md", accent: "cherry", tabs: true, actions: true, tick: true,
      meAvatar: true, pins: true, convWidth: "official",
      runIcon: "🍑", brandName: "DeepSeek Harness",
      brandLogo: "", roleName: "小桃子", bodyWeight: "normal", perf: false
    });
    function loadCherrySettings() {
      const def = CHERRY_DEFAULTS;
      try {
        const raw = localStorage.getItem(CHERRY_SETTINGS_KEY);
        if (!raw) return def;
        const o = JSON.parse(raw) || {};
        return {
          radius: CHERRY_RADIUS[o.radius] ? o.radius : def.radius,
          accent: CHERRY_ACCENTS[o.accent] ? o.accent : def.accent,
          tabs: o.tabs !== false,
          actions: o.actions !== false,
          tick: o.tick !== false,
          meAvatar: o.meAvatar !== false,
          pins: o.pins !== false,
          convWidth: o.convWidth === "full" ? "full" : "official",
          runIcon: (typeof o.runIcon === "string" && o.runIcon.trim()) ? o.runIcon : def.runIcon,
          brandName: (typeof o.brandName === "string" && o.brandName.trim()) ? o.brandName : def.brandName,
          brandLogo: (typeof o.brandLogo === "string") ? o.brandLogo : def.brandLogo,
          roleName: (typeof o.roleName === "string" && o.roleName.trim()) ? o.roleName : def.roleName,
          // 新增项必须在这里显式读回来：漏掉就会被默认值顶掉，表现为「点了没反应、刷新就还原」。
          bodyWeight: (o.bodyWeight === "medium" || o.bodyWeight === "bold") ? o.bodyWeight : def.bodyWeight,
          perf: o.perf === true
        };
      } catch (e) { return def; }
    }
    // 存储写失败（图片太大超出配额、隐私模式禁用存储）时返回 false，让调用方给出可见反馈。
    function saveCherrySettings(s) {
      try { localStorage.setItem(CHERRY_SETTINGS_KEY, JSON.stringify(s)); return true; }
      catch (e) { return false; }
    }
    function applyCherrySettings(s) {
      try {
        __cherrySettings = s || __cherrySettings;
        const b = document.body;
        if (!b) return;
        b.setAttribute("data-cherry-tabs", s.tabs ? "on" : "off");
        b.setAttribute("data-cherry-actions", s.actions ? "on" : "off");
        b.setAttribute("data-cherry-tick", s.tick ? "on" : "off");
        b.setAttribute("data-cherry-me", s.meAvatar ? "on" : "off");
        b.setAttribute("data-cherry-pins", s.pins ? "on" : "off");
        b.setAttribute("data-cherry-body-weight", s.bodyWeight === "medium" || s.bodyWeight === "bold" ? s.bodyWeight : "normal");
        b.setAttribute("data-cherry-perf", s.perf ? "on" : "off");
        b.setAttribute("data-cherry-conv-width", s.convWidth === "full" ? "full" : "official");
        b.style.setProperty("--cherry-radius", CHERRY_RADIUS[s.radius] || CHERRY_RADIUS.md);
        const accentKey = CHERRY_ACCENTS[s.accent] ? s.accent : "cherry";
        const dark = b.hasAttribute("data-ds-dark-theme");
        b.style.setProperty("--cherry-accent", (dark ? CHERRY_ACCENTS_DARK : CHERRY_ACCENTS)[accentKey]);
        b.setAttribute("data-cherry-accent", accentKey);
        const runIcon = String(s.runIcon == null ? "" : s.runIcon).replace(/["\\]/g, "").trim() || "🍑";
        b.style.setProperty("--cherry-run-icon", JSON.stringify(runIcon));
        b.style.setProperty("--cherry-role-icon", JSON.stringify(runIcon));
        const roleName = String(s.roleName == null ? "" : s.roleName).replace(/["\\]/g, "").trim() || "小桃子";
        b.style.setProperty("--cherry-role-name", JSON.stringify(roleName));
        b.style.setProperty("--cherry-me-label", JSON.stringify(tx("meLabel")));
        b.style.setProperty("--cherry-ws-label", JSON.stringify(tx("workspaces")));
        b.style.setProperty("--cherry-add-ws", JSON.stringify(tx("addWorkspace")));
        b.style.setProperty("--cherry-search-sessions", JSON.stringify(tx("searchSessions")));
        try { applyBrand(); } catch (e2) { /* ignore */ }
      } catch (e) { /* ignore */ }
    }

    // 顶部「目录标题」位置改作品牌位：品牌图标（emoji 或图片链接）+ 品牌名称。
    // 未设置（品牌名称与图标均为空）时保持原样（文件夹图标 + 当前工作区/会话标题）。
    function applyBrand() {
      try {
        if (!tabEl) return;
        const em = tabEl.querySelector(".cherry-tab__emoji");
        const lb = tabEl.querySelector(".cherry-tab__label");
        const tab = tabEl.querySelector(".cherry-tab");
        if (!em || !lb) return;
        const s = __cherrySettings || {};
        let logo = String(s.brandLogo == null ? "" : s.brandLogo).trim();
        if (!logo) logo = String(s.runIcon == null ? "" : s.runIcon).trim() || "🍑"; // 品牌图标留空 → 跟随角色图标
        const name = String(s.brandName == null ? "" : s.brandName).trim() || "DeepSeek Harness";
        // 品牌名改完立刻生效，不再等 6 秒的低频 tick
        if (lb.textContent !== name) lb.textContent = name;
        if (tab && tab.title !== name) tab.title = name;
        // 图标没变就不重建节点：远程图每 6 秒重建一次 <img> 会闪一下
        if (em.dataset.brandSig === logo) { if (tab) tab.classList.add("cherry-tab--brand"); return; }
        em.dataset.brandSig = logo;
        em.innerHTML = "";
        if (/^(https?:\/\/|data:image\/)/i.test(logo)) {
          const img = document.createElement("img");
          img.alt = ""; img.src = logo;
          img.style.cssText = "width:16px;height:16px;object-fit:contain;display:block;border-radius:4px";
          // 图片挂了就退回 emoji，不留一个破图
          img.addEventListener("error", function () {
            if (!img.parentNode) return;
            em.innerHTML = "";
            em.textContent = String(s.runIcon == null ? "" : s.runIcon).trim() || "🍑";
          });
          em.appendChild(img);
        } else {
          em.textContent = logo;
        }
        if (tab) tab.classList.add("cherry-tab--brand");
      } catch (e) { /* ignore */ }
    }

    // 会话区宽度预设：official=宿主默认；full=内容列铺满、左右各留 20px。
    // 全宽由样式表里 body[data-cherry-conv-width="full"] 的两条规则驱动（消息列 max-width:none
    // + 滚动容器左右 padding:20px），切会话/拉窗口都即时生效，不需要逐帧计算。

    // 把「🍑 小桃子」标识挂到本轮「已完成/用时」按钮前（每个 turn-process 一个）
    function markDoneLabels() {
      const seen = {};
      const mark = function (btn) {
        if (!btn) return;
        const holder = btn.closest("[data-chat-turn]");
        const turn = holder ? holder.getAttribute("data-chat-turn") : "";
        const key = turn || "__single";
        if (seen[key]) return;
        seen[key] = 1;
        if (btn.getAttribute("data-cherry-done") !== "1") btn.setAttribute("data-cherry-done", "1");
      };
      // 首选锚点：turn-process 里那颗按钮（老结构）
      const procs = document.querySelectorAll('[data-chat-flow-kind="turn-process"] button');
      for (let i = 0; i < procs.length; i++) mark(procs[i]);
      if (Object.keys(seen).length) return;
      // 兜底锚点：宿主把「已完成 / 用时」折叠按钮放在 [data-chat-turn] 容器里，
      // 它带 aria-expanded，是最稳定的结构特征（不依赖文案与哈希类名）。
      /* 原来对每颗按钮都量一次 getBoundingClientRect —— 那是强制同步布局，
         几百条消息的会话滚一下就要重排几百次。改用 offsetParent 判断是否在渲染树里，
         它读的是已算好的布局信息，不会触发新一轮重排。 */
      const heads = document.querySelectorAll("[data-chat-turn] button[aria-expanded]");
      for (let i = 0; i < heads.length; i++) {
        if (heads[i].offsetParent !== null) mark(heads[i]);
      }
    }
    /* ---------- 液态玻璃公共件 ----------
       自建控件（图标栏按钮、视图页签、菜单、设置页控件）统一用这一套材质：
       半透明底 + 磨砂 + 顶边高光 + 柔影，深浅各一套令牌。 */
    const GLASS_EDGE = "inset 0 0.5px 0 var(--cherry-glass-edge)";
    function glassStyle(extra) {
      const base = {
        background: "var(--cherry-glass)",
        WebkitBackdropFilter: "saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur))",
        backdropFilter: "saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur))",
        boxShadow: GLASS_EDGE
      };
      if (extra) Object.assign(base, extra);
      return base;
    }
    function glassStrongStyle(extra) {
      const base = {
        background: "var(--cherry-glass-strong)",
        WebkitBackdropFilter: "saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur))",
        backdropFilter: "saturate(var(--cherry-glass-sat)) blur(var(--cherry-glass-blur))",
        boxShadow: GLASS_EDGE + ", 0 8px 24px var(--cherry-glass-shadow)"
      };
      if (extra) Object.assign(base, extra);
      return base;
    }

    function SkinSection(props) {
      const t = props.t;
      const [s, setS] = React.useState(loadCherrySettings());
      const logoFileRef = React.useRef(null);
      // 副作用（写存储、应用到页面）必须留在 updater 外面：React 严格模式会把
      // updater 跑两遍，写在里面的存储写入与提示会重复触发。
      const commit = function (next) {
        setS(next);
        const ok = saveCherrySettings(next);
        applyCherrySettings(next);
        if (!ok) announce(tx("saveFailed"));
      };
      const update = function (patch) {
        commit(Object.assign({}, s, patch));
      };
      const onPickLogo = function (ev) {
        const f = ev.target.files && ev.target.files[0];
        try { ev.target.value = ""; } catch (e) { /* ignore */ }
        if (!f) return;
        const reader = new FileReader();
        reader.onload = function () {
          // 本地存储只有几 MB，图片原样塞进去会超配额。先缩到 64px 内的方图再存，
          // 屏幕上最大也只显示到这个尺寸，看不出差别。
          shrinkImage(String(reader.result || ""), 64, function (small) {
            // 缩放失败时不再回落原图：原图一定超配额，存进去等于每次上传都静默丢设置。
            if (!small) { announce(tx("imageTooLarge")); return; }
            const p = {}; p.brandLogo = small;
            update(p);
          });
        };
        reader.readAsDataURL(f);
      };
      /* 主题色色板：一排圆形色块，点一下换色。比文字分段控件更直观，8 个色也不会排成两行。
         选中项外圈一道白环 + 一圈柔光，键盘方向键可切换。 */
      const swatches = function (label, field, keys) {
        const cur = s[field];
        const idx = keys.indexOf(cur);
        const dark = document.body && document.body.hasAttribute("data-ds-dark-theme");
        const palette = dark ? CHERRY_ACCENTS_DARK : CHERRY_ACCENTS;
        return React.createElement("div", { className: "cherry-set__row cherry-set__row--swatch" },
          React.createElement("span", { className: "cherry-set__label" }, label),
          React.createElement("div", {
            className: "cherry-swatches", role: "radiogroup", "aria-label": label,
            onKeyDown: function (e) {
              const dir = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1
                : (e.key === "ArrowLeft" || e.key === "ArrowUp") ? -1 : 0;
              if (!dir) return;
              const base = idx < 0 ? 0 : idx;
              const next = (base + dir + keys.length) % keys.length;
              e.preventDefault();
              const p = {}; p[field] = keys[next];
              update(p);
              try {
                const box = e.currentTarget;
                setTimeout(function () {
                  const dots = box ? box.querySelectorAll(".cherry-swatch") : [];
                  if (dots[next]) dots[next].focus();
                }, 0);
              } catch (err) { /* ignore */ }
            }
          },
            keys.map(function (k) {
              const on = k === cur;
              return React.createElement("button", {
                key: k,
                type: "button",
                className: "cherry-swatch" + (on ? " is-on" : ""),
                role: "radio",
                "aria-checked": on ? "true" : "false",
                "aria-label": tx("acc_" + k),
                title: tx("acc_" + k),
                tabIndex: on ? 0 : -1,
                style: { "--sw": palette[k] || palette.cherry },
                onClick: function () { const p = {}; p[field] = k; update(p); }
              });
            })
          )
        );
      };
      const seg = function (label, field, options, fmt) {
        return React.createElement("div", { className: "cherry-set__row" },
          React.createElement("span", { className: "cherry-set__label" }, label),
          React.createElement("div", {
            className: "cherry-set__seg", role: "group", "aria-label": label,
            // 一组互斥选项，方向键应当能换选项（和原生单选组一致），不用 Tab 一个个挪。
            onKeyDown: function (e) {
              const dir = (e.key === "ArrowRight" || e.key === "ArrowDown") ? 1
                : (e.key === "ArrowLeft" || e.key === "ArrowUp") ? -1 : 0;
              if (!dir) return;
              const cur = options.indexOf(s[field]);
              const base = cur < 0 ? 0 : cur;
              const next = (base + dir + options.length) % options.length;
              e.preventDefault();
              const p = {}; p[field] = options[next];
              update(p);
              // 选完把焦点跟到新的那颗按钮上，连续按方向键可以一路切
              try {
                const box = e.currentTarget;
                setTimeout(function () {
                  const btns = box ? box.querySelectorAll(".cherry-set__opt") : [];
                  if (btns[next]) btns[next].focus();
                }, 0);
              } catch (err) { /* ignore */ }
            }
          },
            options.map(function (opt) {
              const p = {}; p[field] = opt;
              const on = s[field] === opt;
              return React.createElement("button", {
                key: opt,
                className: "cherry-set__opt" + (on ? " is-on" : ""),
                type: "button",
                "aria-pressed": on ? "true" : "false",
                style: on ? glassStrongStyle({ boxShadow: GLASS_EDGE + ", 0 1px 3px rgba(0,0,0,0.12)" }) : null,
                onClick: function () { update(p); }
              }, fmt ? fmt(opt) : opt);
            })
          )
        );
      };
      const sw = function (label, field) {
        return React.createElement("div", { className: "cherry-set__row" },
          React.createElement("span", { className: "cherry-set__label" }, label),
          React.createElement("button", {
            className: "cherry-set__switch" + (s[field] ? " is-on" : ""),
            role: "switch", "aria-checked": s[field] ? "true" : "false", "aria-label": label,
            style: { boxShadow: GLASS_EDGE },
            onClick: function () { const p = {}; p[field] = !s[field]; update(p); }
          }, React.createElement("span", { className: "cherry-set__knob" }))
        );
      };
      const txt = function (label, field, placeholder) {
        return React.createElement("div", { className: "cherry-set__row" },
          React.createElement("span", { className: "cherry-set__label" }, label),
          React.createElement("input", {
            className: "cherry-set__input", type: "text", "aria-label": label,
            value: s[field] == null ? "" : s[field],
            placeholder: placeholder || "",
            style: null,
            onChange: function (e) { const p = {}; p[field] = e.target.value; update(p); }
          })
        );
      };
      const iconBrandRow = function () {
        const logo = s.brandLogo == null ? "" : s.brandLogo;
        const isImg = /^(https?:\/\/|data:image\/)/i.test(logo);
        const fallbackEmoji = (s.runIcon && String(s.runIcon).trim()) || "🍑";
        return React.createElement("div", { className: "cherry-set__row" },
          React.createElement("span", { className: "cherry-set__label" }, tx("roleBrandIcon")),
          React.createElement("div", { className: "cherry-set__pair" },
            React.createElement("input", {
              className: "cherry-set__input cherry-set__input--icon", type: "text",
              value: s.runIcon == null ? "" : s.runIcon,
              placeholder: "🍑", title: tx("roleIconTip"),
              "aria-label": tx("roleIcon"),
              onChange: function (e) { const p = {}; p.runIcon = e.target.value; update(p); }
            }),
            React.createElement("span", { className: "cherry-set__divider", "aria-hidden": "true" }),
            React.createElement("span", { className: "cherry-set__logo-preview", title: tx("brandIconPreview") },
              isImg ? React.createElement("img", { src: logo, alt: "" })
                    : React.createElement("span", { className: "cherry-set__logo-emoji" }, logo || fallbackEmoji)
            ),
            React.createElement("input", {
              className: "cherry-set__input", type: "text",
              value: logo, placeholder: fallbackEmoji,
              title: tx("brandIconTip"),
              "aria-label": tx("brandIcon"),
              onChange: function (e) { const p = {}; p.brandLogo = e.target.value; update(p); }
            }),
            React.createElement("button", {
              className: "cherry-set__logo-btn", type: "button", title: tx("upload"),
              "aria-label": tx("upload"),
              onClick: function () { if (logoFileRef.current) logoFileRef.current.click(); }
            }, tx("upload")),
            logo ? React.createElement("button", {
              className: "cherry-set__logo-btn", type: "button", title: tx("clearTip"),
              "aria-label": tx("clearTip"),
              onClick: function () { const p = {}; p.brandLogo = ""; update(p); }
            }, tx("clear")) : null
          )
        );
      };
      const group = function (title, rows) {
        return React.createElement("div", { className: "cherry-set-group" },
          React.createElement("div", { className: "cherry-set-group__title" }, title),
          React.createElement("div", { className: "cherry-set-group__body" }, rows)
        );
      };
      return React.createElement("div", { className: "cherry-sec" },
        React.createElement("div", { className: "cherry-sec__head" },
          React.createElement("h2", { className: "cherry-sec__title" }, t("title")),
          React.createElement("button", {
            className: "cherry-sec__reset", type: "button",
            onClick: function () {
              // 直接回到出厂值全量，别只回滚其中几项（品牌名/图标/角色名这些也要一起复原）。
              const next = Object.assign({}, CHERRY_DEFAULTS);
              commit(next);
            }
          }, tx("reset"))
        ),
        group(tx("appearance"), [
          seg(tx("radius"), "radius", ["sm", "md", "lg"], function (o) { return tx("rad_" + o); }),
          swatches(tx("accent"), "accent", ["blue", "mint", "purple", "pink", "orange", "graphite", "cherry", "indigo"]),
          seg(tx("convWidth"), "convWidth", ["official", "full"], function (o) { return tx("w_" + o); }),
          seg(tx("bodyWeight"), "bodyWeight", ["normal", "medium", "bold"], function (o) { return tx("wt_" + o); })
        ]),
        group(tx("brandRole"), [
          iconBrandRow(),
          txt(tx("roleName"), "roleName", "小桃子"),
          txt(tx("brandName"), "brandName", "DeepSeek Harness"),
          React.createElement("input", { ref: logoFileRef, type: "file", accept: "image/*", className: "cherry-set__file", onChange: onPickLogo })
        ]),
        group(tx("elements"), [
          sw(tx("swTabs"), "tabs"),
          sw(tx("swActions"), "actions"),
          sw(tx("swTick"), "tick"),
          sw(tx("swMe"), "meAvatar"),
          sw(tx("swPins"), "pins"),
          sw(tx("swPerf"), "perf")
        ]),
        React.createElement("p", { className: "cherry-sec__foot" }, t("footnote"))
      );
    }

    let railObserver = null;
    let railBuildTimer = null;
    let railSyncTickOff = null;
    let compactTickOff = null;
    let railObservedList = null;
    let lastRailSig = "";
    let hostPartsTickOff = null;
    let railDragLabel = null;
    let railMenuEl = null;
    let railMenuAnchor = null;
    let railTipEl = null;

    function panelEntries() {
      const list = document.querySelector('[class*="panelList"]');
      if (!list) return [];
      return Array.prototype.slice.call(list.children).filter(function (el) {
        return el && el.querySelector && el.querySelector("button");
      });
    }

    function panelLabel(entry) {
      const b = entry.querySelector("button");
      if (!b) return "";
      const t = b.querySelector('[class*="panelTitle"]');
      return ((t && t.textContent) || b.getAttribute("aria-label") || "").trim();
    }

    // 宿主面板列表的"指纹"（顺序 + 文案），用于检测宿主增删/重排后重建图标栏
    function railEntrySig() {
      const vis = panelEntries().filter(function (e) { return !isRailHidden(panelLabel(e)); });
      return vis.map(panelLabel).join("\u0001");
    }

    function panelActive(entry) {
      if (entry.className && entry.className.indexOf("panelEntryActive") !== -1) return true;
      const b = entry.querySelector("button");
      if (!b) return false;
      const cur = b.getAttribute("aria-current");
      return cur === "page" || cur === "true";
    }

    function syncRailActive() {
      if (!railEl) return;
      const entries = panelEntries();
      const activeByLabel = {};
      for (let i = 0; i < entries.length; i++) {
        activeByLabel[panelLabel(entries[i])] = panelActive(entries[i]);
      }
      const btns = railEl.querySelectorAll(".cherry-rail__panel");
      for (let i = 0; i < btns.length; i++) {
        const lb = btns[i].getAttribute("aria-label") || btns[i].title || "";
        const on = !!activeByLabel[lb];
        btns[i].classList.toggle("is-active", on);
        // 视觉高亮了，语义也要跟上，否则读屏只说「按钮」，不知道当前在哪个面板。
        if (on) btns[i].setAttribute("aria-current", "page");
        else btns[i].removeAttribute("aria-current");
      }
    }

    // ---- 图标栏「移动排序」：拖动 + 右键菜单，顺序存 localStorage ----
    const RAIL_ORDER_KEY = "cherryRailOrder";
    // 隐藏的图标持久化到 localStorage（宿主重启后仍生效）
    const RAIL_HIDDEN_KEY = "cherryRailHidden";
    function readHidden() {
      try { const v = JSON.parse(localStorage.getItem(RAIL_HIDDEN_KEY) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; }
    }
    function writeHidden(arr) {
      try { localStorage.setItem(RAIL_HIDDEN_KEY, JSON.stringify(arr || [])); } catch (e) { /* ignore */ }
    }
    function isRailHidden(label) { return readHidden().indexOf(label) !== -1; }
    function readRailOrder() {
      try {
        const v = JSON.parse(localStorage.getItem(RAIL_ORDER_KEY) || "[]");
        return Array.isArray(v) ? v : [];
      } catch (e) { return []; }
    }
    function orderedEntries() {
      const entries = panelEntries().filter(function (e) { return !isRailHidden(panelLabel(e)); });
      const order = readRailOrder();
      if (!order.length) return entries;
      const pos = {};
      for (let i = 0; i < order.length; i++) pos[order[i]] = i;
      const dec = [];
      for (let i = 0; i < entries.length; i++) {
        const lb = panelLabel(entries[i]);
        dec.push({ en: entries[i], i: i, p: Object.prototype.hasOwnProperty.call(pos, lb) ? pos[lb] : (1e6 + i) });
      }
      dec.sort(function (a, b) { return a.p - b.p; });
      return dec.map(function (d) { return d.en; });
    }
    function currentRailLabels() {
      const out = [];
      if (!railEl) return out;
      const btns = railEl.querySelectorAll(".cherry-rail__panel");
      for (let i = 0; i < btns.length; i++) {
        const lb = btns[i].getAttribute("aria-label") || btns[i].title || "";
        if (lb) out.push(lb);
      }
      return out;
    }
    function clearRailDropMarks() {
      if (railDropMark) { try { railDropMark.classList.remove("drag-over"); } catch (e) { /* ignore */ } railDropMark = null; }
      if (!railEl) return;
      const arr = railEl.querySelectorAll(".cherry-rail__panel.drag-over");
      for (let i = 0; i < arr.length; i++) arr[i].classList.remove("drag-over");
    }
    let railDropMark = null;
    // 拖动时 dragover 每帧都会来，只在目标真的换了才改 DOM，别每帧全量扫一遍再写类名。
    function markRailDrop(btn) {
      if (railDropMark === btn) return;
      clearRailDropMarks();
      if (btn) { btn.classList.add("drag-over"); railDropMark = btn; }
    }
    function applyRailOrder(labels) {
      try { localStorage.setItem(RAIL_ORDER_KEY, JSON.stringify(labels)); } catch (e) { /* ignore */ }
      try { buildRail(); syncRailActive(); } catch (e) { /* ignore */ }
    }
    function moveRail(fromLabel, spec) {
      const cur = currentRailLabels();
      const i = cur.indexOf(fromLabel);
      if (i < 0) return;
      cur.splice(i, 1);
      if (spec && spec.before != null) {
        const j = cur.indexOf(spec.before);
        if (j < 0) cur.push(fromLabel); else cur.splice(j, 0, fromLabel);
      } else if (spec && spec.mode === "top") {
        cur.unshift(fromLabel);
      } else if (spec && spec.mode === "bottom") {
        cur.push(fromLabel);
      } else if (spec && spec.mode === "up") {
        cur.splice(Math.max(0, i - 1), 0, fromLabel);
      } else if (spec && spec.mode === "down") {
        cur.splice(Math.min(cur.length, i + 1), 0, fromLabel);
      } else {
        cur.splice(i, 0, fromLabel);
        return;
      }
      applyRailOrder(cur);
    }
    function onDocClickRailMenu(e) { if (railMenuEl && !railMenuEl.contains(e.target)) closeRailMenu(); }
    // 菜单内方向键导航：右键菜单打开后焦点必须能走进去，否则键盘用户无法排序/隐藏图标。
    function railMenuItems() {
      if (!railMenuEl) return [];
      return Array.prototype.slice.call(railMenuEl.querySelectorAll(".cherry-rail-menu__item"));
    }
    function onKeyRailMenu(e) {
      // Escape 关掉菜单后把焦点还给触发它的那个图标按钮，键盘用户不丢位置。
      menuKeyNav(e, railMenuEl, closeRailMenu, railMenuAnchor);
    }
    /* ---------- 弹出菜单公共件 ----------
       「图标栏右键菜单」「置顶右键菜单」「更多视图菜单」三处原来各抄一份定位、聚焦与
       键盘导航，键盘行为一改就得改三遍。这里收成三个小工具，三处共用。 */
    // 贴边钳制：菜单不许跑出窗口（8px 内边距），x/y 是希望出现的左上角
    function placeMenuAt(menu, x, y) {
      if (!menu) return;
      const rect = menu.getBoundingClientRect();
      let left = x;
      let top = y;
      if (left + rect.width > window.innerWidth - 8) left = window.innerWidth - 8 - rect.width;
      if (top + rect.height > window.innerHeight - 8) top = window.innerHeight - 8 - rect.height;
      menu.style.left = Math.max(8, Math.round(left)) + "px";
      menu.style.top = Math.max(8, Math.round(top)) + "px";
    }
    function focusMenuFirst(menu, selector) {
      if (!menu) return;
      const first = menu.querySelector(selector || ".cherry-rail-menu__item");
      if (first) { try { first.focus(); } catch (e) { /* ignore */ } }
    }
    // 菜单内键盘导航：方向键循环、Home/End 跳到首尾；Escape 关闭并把焦点还给入口按钮。
    // 返回 true 表示这个按键已被菜单吃掉。
    function menuKeyNav(e, menu, close, back, itemSel) {
      const isEsc = e.key === "Escape" || e.keyCode === 27;
      if (isEsc) {
        close();
        if (back) { try { back.focus(); } catch (err) { /* ignore */ } }
        return true;
      }
      if (e.key === "Tab") { close(); return true; }
      // 置灰项无法聚焦，跳过去才不会「按了没反应」。
      const items = menu
        ? Array.prototype.slice.call(menu.querySelectorAll(itemSel || ".cherry-rail-menu__item")).filter(function (b) { return !b.disabled; })
        : [];
      if (!items.length) return false;
      const cur = items.indexOf(document.activeElement);
      let next = -1;
      if (e.key === "ArrowDown" || e.keyCode === 40) next = cur < 0 ? 0 : (cur + 1) % items.length;
      else if (e.key === "ArrowUp" || e.keyCode === 38) next = cur < 0 ? items.length - 1 : (cur - 1 + items.length) % items.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = items.length - 1;
      if (next < 0) return false;
      e.preventDefault();
      e.stopPropagation();
      try { items[next].focus(); } catch (err) { /* ignore */ }
      return true;
    }

    function hideRailTip() {
      if (railTipEl && railTipEl.parentNode) { try { railTipEl.parentNode.removeChild(railTipEl); } catch (e) { /* ignore */ } }
      railTipEl = null;
    }
    function showRailTip(btn, label) {
      if (!label || !btn) return;
      hideRailTip();
      const tip = document.createElement("div");
      tip.className = "cherry-rail-tip";
      tip.textContent = label;
      document.body.appendChild(tip);
      railTipEl = tip;
      const r = btn.getBoundingClientRect();
      const tw = tip.getBoundingClientRect().width;
      let left = r.right + 8;
      if (left + tw > window.innerWidth - 8) left = r.left - 8 - tw;
      tip.style.left = Math.max(8, Math.round(left)) + "px";
      tip.style.top = Math.round(r.top + r.height / 2) + "px";
    }
    // 隐藏图标：记到 localStorage 并重建图标栏（不依赖宿主，重启后仍生效；可随时恢复）
    function canHidePanel(label, btn) {
      if (!label) return false;
      // 「更多」这类弹出菜单的入口本身不能藏：藏了之后里面的面板就再也点不到了。
      try {
        const hv = btn ? btn.getAttribute("aria-haspopup") : null;
        if (hv === "menu" || hv === "true" || hv === "dialog") return false;
      } catch (e) { /* ignore */ }
      return true;
    }
    function hideRailPanel(label) {
      if (!label) return false;
      const h = readHidden();
      if (h.indexOf(label) === -1) { h.push(label); writeHidden(h); }
      try { buildRail(); syncRailActive(); } catch (e) { /* ignore */ }
      return true;
    }
    function restoreHiddenPanels() {
      writeHidden([]);
      try { buildRail(); syncRailActive(); } catch (e) { /* ignore */ }
    }
    // 菜单动作会重建图标栏，按名字把焦点还给对应图标（找不到就落到折叠键上）。
    function refocusRail(label) {
      let target = null;
      try {
        const all = railEl ? railEl.querySelectorAll(".cherry-rail__panel") : [];
        for (let i = 0; i < all.length; i++) {
          if (all[i].getAttribute("aria-label") === label) { target = all[i]; break; }
        }
        if (!target) target = railEl ? railEl.querySelector("#cherryColToggle") : null;
      } catch (e) { target = null; }
      if (target) { try { target.focus(); } catch (e) { /* ignore */ } }
    }
    function closeRailMenu() {
      if (railMenuEl && railMenuEl.parentNode) { try { railMenuEl.parentNode.removeChild(railMenuEl); } catch (e) { /* ignore */ } }
      railMenuEl = null;
      railMenuAnchor = null;
      try { document.removeEventListener("click", onDocClickRailMenu, true); } catch (e) { /* ignore */ }
      try { document.removeEventListener("keydown", onKeyRailMenu, true); } catch (e) { /* ignore */ }
    }
    function openRailMenu(x, y, label, anchorBtn) {
      closeRailMenu();
      hideRailTip();
      const menu = document.createElement("div");
      menu.className = "cherry-rail-menu";
      menu.setAttribute("role", "menu");
      menu.setAttribute("aria-label", label || "");
      railMenuAnchor = anchorBtn || null;
      const items = [
        { t: tx("moveTop"), mode: "top" },
        { t: tx("moveUp"), mode: "up" },
        { t: tx("moveDown"), mode: "down" },
        { t: tx("moveBottom"), mode: "bottom" }
      ];
      const hiddenCount = readHidden().length;
      const hideable = canHidePanel(label, anchorBtn);
      if (hideable) items.push({ t: tx("hideIcon"), hide: true, sep: true });
      if (hiddenCount > 0) items.push({ t: tx("restoreIcons", { n: hiddenCount }), restore: true, sep: !hideable });
      for (let k = 0; k < items.length; k++) {
        const it = items[k];
        let row;
        if (it.sep) {
          const sep = document.createElement("div");
          sep.className = "cherry-rail-menu__sep";
          sep.setAttribute("role", "separator");
          menu.appendChild(sep);
        }
        row = document.createElement("button");
        row.type = "button";
        row.className = "cherry-rail-menu__item";
        row.setAttribute("role", "menuitem");
        row.textContent = it.t;
        row.addEventListener("click", function (e) {
          e.preventDefault(); e.stopPropagation();
          closeRailMenu();
          if (it.hide) { hideRailPanel(label); refocusRail(label); return; }
          if (it.restore) { restoreHiddenPanels(); refocusRail(label); return; }
          moveRail(label, { mode: it.mode });
          // 重建后焦点会掉到 body，键盘用户得重新 Tab 回来；按名字找回那颗图标。
          refocusRail(label);
        });
        menu.appendChild(row);
      }
      document.body.appendChild(menu);
      railMenuEl = menu;
      placeMenuAt(menu, x, y);
      // 焦点进菜单：右键菜单是键盘可达的，打开后第一项就应拿到焦点（与「更多视图」菜单一致）。
      focusMenuFirst(menu);
      // 同步挂监听：排到 setTimeout(0) 里的话，若同一 tick 内就关闭或卸载，
      // 回调仍会注册两个 document 监听，之后没人摘，点击/回车会被它们一直拦。
      document.addEventListener("click", onDocClickRailMenu, true);
      document.addEventListener("keydown", onKeyRailMenu, true);
    }

    const PLUS_SVG = '<svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>';
    // 图标栏空态的「恢复隐藏的图标」：一条回归的箭头，比加号更能说明是复原动作。
    const RESTORE_SVG = '<svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.4A5.2 5.2 0 1 1 2.9 9.8"/><path d="M3 3.1v3.4h3.4"/></svg>';

    function findAvatarImg() {
      const imgs = document.querySelectorAll('[class*="footerActions"] img, [class*="sidebarCol"] img');
      return imgs.length ? imgs[imgs.length - 1] : null;
    }

    function applyAvatarImage(btn, img) {
      if (!img || !img.getAttribute("src")) return false;
      btn.textContent = "";
      const el = document.createElement("img");
      el.src = img.getAttribute("src");
      el.alt = "";
      el.width = 26; el.height = 26;
      el.style.width = "100%";
      el.style.height = "100%";
      el.style.objectFit = "cover";
      el.style.display = "block";
      el.style.borderRadius = "50%";
      el.style.clipPath = "circle(50%)";
      btn.appendChild(el);
      btn._avatarImg = img;
      return true;
    }

    function buildFootAvatar() {
      const wrap = document.createElement("button");
      wrap.type = "button";
      wrap.className = "cherry-rail__avatar";
      wrap.title = tx("settings");
      wrap.setAttribute("aria-label", tx("settings"));
      wrap.style.width = "26px";
      wrap.style.height = "26px";
      wrap.style.minWidth = "26px";
      wrap.style.aspectRatio = "1 / 1";
      wrap.style.borderRadius = "50%";
      wrap.style.clipPath = "circle(50%)";
      wrap.style.overflow = "hidden";
      wrap.style.padding = "0";
      wrap.style.border = "0";
      const img = findAvatarImg();
      if (!applyAvatarImage(wrap, img)) wrap.textContent = "C";
      wrap.addEventListener("click", function () {
        // 目标：点了头像直接进设置页。
        // 宿主账户菜单锚在「账户区」上，而账户区被皮肤用 display:none 藏了，
        // 于是弹层会跑到右上角。所以只有真正找到并点中设置项时才走这条路径；
        // 找不到就把菜单原样关掉，绝不留一个错位的弹层。
        const settingsLabels = [tx("settings"), "\u8bbe\u7f6e", "Settings", "Preferences"];
        const findLeaf = function (scope) {
          const nodes = (scope || document).querySelectorAll('div,span,a,button,[role="menuitem"]');
          for (let i = 0; i < nodes.length; i++) {
            const el = nodes[i];
            if (el.childElementCount) continue;
            const txt = (el.textContent || "").trim();
            if (!txt || txt.length > 24) continue;
            if (settingsLabels.indexOf(txt) >= 0) return el;
          }
          return null;
        };
        const direct = document.querySelector('[class*="settingsArea"] button[aria-haspopup="dialog"]')
          || document.querySelector('button[aria-haspopup="dialog"][aria-label="' + tx("settings") + '"]')
          || document.querySelector('button[aria-haspopup="dialog"]:has([class*="gear" i])');
        if (direct) { try { direct.click(); return; } catch (e) { /* 继续走账户菜单 */ } }

        const trigger = document.querySelector('[class*="settingsArea"] button, [class*="settingsArea"] [role="button"]');
        if (!trigger) {
          // 没有账户区可直接点：退回到键盘路径（宿主的快捷键/命令入口），不做假动作。
          try { document.dispatchEvent(new KeyboardEvent("keydown", { key: ",", metaKey: true, bubbles: true })); } catch (e) { /* ignore */ }
          return;
        }
        let done = false;
        let mo = null;
        let timer = 0;
        const cleanup = function () {
          if (mo) { try { mo.disconnect(); } catch (e) { /* ignore */ } mo = null; }
          if (timer) { try { clearTimeout(timer); } catch (e) { /* ignore */ } timer = 0; }
        };
        const attempt = function () {
          if (done) return;
          const leaf = findLeaf();
          if (!leaf) return;
          done = true;
          cleanup();
          try { leaf.click(); } catch (e) { /* ignore */ }
        };
        try {
          mo = new MutationObserver(attempt);
          mo.observe(document.body, { childList: true, subtree: true });
        } catch (e) { mo = null; }
        try { trigger.click(); } catch (e) { /* ignore */ }
        timer = setTimeout(function () {
          timer = 0;
          if (done) return;
          cleanup();
          // 没找到设置项：把刚弹出的账户菜单关掉（Escape），避免右上角留下错位弹层。
          try { document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", keyCode: 27, bubbles: true })); } catch (e) { /* ignore */ }
        }, 400);
      });
      return wrap;
    }

    function refreshFootAvatar() {
      if (!railEl) return;
      const btn = railEl.querySelector(".cherry-rail__avatar");
      if (!btn || btn.querySelector("img")) return;
      applyAvatarImage(btn, findAvatarImg());
    }

    // 只认真正像菜单的浮层：早期这里还带 [class*="popover"]，会把设置页的
    // 弹出说明、日期面板之类无关浮层一起挪位置。
    const RAIL_MENU_SEL = '[data-radix-popper-content-wrapper],[role="menu"],[role="listbox"],[role="dialog"],[class*="menu"],[class*="Menu"],[class*="dropdown"]';
    let railMenuGuardTimer = null;
    let railMenuPlacedEl = null;
    function railMenuCandidates(includeHidden) {
      const arr = [];
      let nodes = [];
      try { nodes = document.querySelectorAll(RAIL_MENU_SEL); } catch (e) { return arr; }
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        const cs = getComputedStyle(el);
        if (cs.position !== "fixed" && cs.position !== "absolute") continue;
        if (cs.display === "none") continue;
        if (!includeHidden && (cs.visibility === "hidden" || cs.opacity === "0")) continue;
        arr.push(el);
      }
      return arr;
    }
    function repositionRailMenu(anchor, beforeSet) {
      try {
        const r = anchor.getBoundingClientRect();
        const all = railMenuCandidates(document.body.hasAttribute("data-cherry-railmenu"));
        let target = null;
        for (let i = all.length - 1; i >= 0; i--) {
          const el = all[i];
          if (beforeSet && beforeSet.has(el)) continue;
          if (el === anchor || anchor.contains(el)) continue;
          const b = el.getBoundingClientRect();
          if (b.width < 24 || b.height < 24) continue;
          target = el; break;
        }
        if (!target) return;
        target.style.position = "fixed";
        target.style.transform = "none";
        target.style.left = Math.round(r.right + 10) + "px";
        let top = Math.round(r.top);
        const h = target.getBoundingClientRect().height || 0;
        if (top + h > window.innerHeight - 10) top = Math.max(10, window.innerHeight - 10 - h);
        target.style.top = top + "px";
        target.style.zIndex = "9999";
        // 已经摆好：标记放行，样式表只藏没标记的那层（别的菜单不受影响）。
        try { target.setAttribute("data-cherry-placed", ""); railMenuPlacedEl = target; } catch (e) { /* ignore */ }
      } catch (e) { /* ignore */ }
    }
    function updateColToggle() {
      const btn = document.getElementById("cherryColToggle");
      if (!btn) return;
      const expanded = !document.body.hasAttribute("data-cherry-sb-collapsed");
      // 常显：放在窄边栏底部，随时可折叠/展开会话列表
      btn.style.display = "";
      btn.setAttribute("aria-pressed", expanded ? "false" : "true");
      btn.title = expanded ? tx("collapse") : tx("expand");
      btn.setAttribute("aria-label", expanded ? tx("collapse") : tx("expand"));
    }
    let cherryAnimTimer = null;
    function flashLayoutAnim() {
      try {
        const b = document.body;
        if (cherryAnimTimer) clearTimeout(cherryAnimTimer);
        b.setAttribute("data-cherry-anim", "");
        cherryAnimTimer = setTimeout(function () {
          b.removeAttribute("data-cherry-anim");
          cherryAnimTimer = null;
        }, 320);
      } catch (e) { /* ignore */ }
    }
    // 折叠/展开统一交给宿主 layout 状态：宽屏切换 sidebar 0↔280、窄屏切换 narrowExpanded、
    // 抽屉切换 drawerOpen，宿主三种情形都能正确处理。皮肤只跟随它的 data-sidebar-collapsed /
    // data-sidebar-drawer 属性把首列收放，避免两套状态互相打架导致的收起/展开不灵。
    function toggleSidebar() {
      flashLayoutAnim();
      let acted = false;
      try {
        const a = layoutActions();
        if (a && typeof a.toggleSidebar === "function") { a.toggleSidebar(); acted = true; }
      } catch (e) { acted = false; }
      // 拿不到宿主 actions（宿主升级改了内部结构）时退回点宿主自己的按钮，
      // 不让折叠键变成点了毫无反应的死键。
      if (!acted) acted = clickHostSidebarToggle();
      if (!acted) return;
      // 宿主状态经 React 重渲染反映到 frame 属性，立即与随后几拍各同步一次，保证收放即时
      [0, 40, 120, 260].forEach(function (d) {
        setTimeout(function () {
          try { syncSidebar(); } catch (e) { /* ignore */ }
          try { placeResizer(); } catch (e) { /* ignore */ }
        }, d);
      });
    }

    // 折叠/展开会话列表按钮（移植到窄边栏底部，常显）
    function buildColToggle() {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "cherryColToggle";
      btn.className = "cherry-rail__btn cherry-rail__collapse";
      btn.title = tx("collapse");
      btn.setAttribute("aria-label", tx("collapse"));
      btn.innerHTML = svg(ICON.layout, 18);
      btn.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        try { toggleSidebar(); } catch (err) { /* ignore */ }
      });
      return btn;
    }

    function buildRail() {
      if (!railEl) return false;
      // 先清空再判断：图标被全部隐藏时也要把旧按钮清掉，否则最后一个会一直赖在栏上。
      railEl.innerHTML = "";
      const entries = orderedEntries();
      const hidden = readHidden().length;
      if (!entries.length) {
        railEl.appendChild(buildColToggle());
        // 只有「确实藏了图标」时才给恢复入口；宿主还没渲染出面板列表时别摆一颗空按钮。
        if (hidden > 0) {
          const empty = document.createElement("button");
          empty.type = "button";
          empty.className = "cherry-rail__btn cherry-rail__btn--empty";
          empty.title = tx("restoreIcons", { n: hidden });
          empty.setAttribute("aria-label", tx("restoreIcons", { n: hidden }));
          empty.innerHTML = RESTORE_SVG;
          empty.addEventListener("click", function (e) {
            e.preventDefault(); e.stopPropagation();
            writeHidden([]);
            buildRail();
          });
          railEl.appendChild(empty);
        }
        // 空态也要记账：不写 lastRailSig 的话 railSync 每 2.4 秒就判定"变了"，
        // 把这两个按钮反复重建，键盘焦点和悬停提示都会被清掉。
        updateColToggle();
        lastRailSig = railEntrySig();
        return true;
      }

      // 最上面：折叠/展开会话列表
      railEl.appendChild(buildColToggle());

      // 第一个：新会话
      const ns = document.createElement("button");
      ns.type = "button";
      ns.className = "cherry-rail__btn cherry-rail__btn--new";
      ns.title = tx("newSession");
      ns.setAttribute("aria-label", tx("newSession"));
      ns.innerHTML = PLUS_SVG;
      ns.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        const target = document.querySelector('button[class*="newSession"]')
          || document.querySelector('[class*="newSessionRow"] button')
          || document.querySelector('button[aria-label*="新会话"]')
          || document.querySelector('button[aria-label*="New session" i]')
          || document.querySelector('button[aria-label*="New chat" i]');
        if (target && typeof target.click === "function") target.click();
      });
      railEl.appendChild(ns);

      const sep = document.createElement("div");
      sep.className = "cherry-rail__sep";
      sep.id = "cherryColSep";
      railEl.appendChild(sep);

      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        const srcBtn = entry.querySelector("button");
        if (!srcBtn) continue;
        const glyphEl = srcBtn.querySelector('[class*="panelGlyph"]');
        const iconEl = glyphEl || srcBtn.querySelector("svg");
        const label = panelLabel(entry);
        const b = document.createElement("button");
        b.type = "button";
        b.className = "cherry-rail__btn cherry-rail__panel" + (panelActive(entry) ? " is-active" : "");
        b._src = srcBtn; // 宿主重建节点时用它判断是否已经陈旧
        if (label) b.setAttribute("aria-label", label);
        // 鼠标滑入显示图标名称
        b.addEventListener("mouseenter", function () { if (label) showRailTip(b, label); });
        b.addEventListener("mouseleave", hideRailTip);
        // 键盘聚焦也出提示：只用鼠标能看懂，键盘用户看不到图标叫什么。
        b.addEventListener("focus", function () { if (label) showRailTip(b, label); });
        b.addEventListener("blur", hideRailTip);
        if (iconEl) b.innerHTML = iconEl.innerHTML || iconEl.outerHTML;
        b.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          // 宿主可能把面板列表整块替换掉，闭包里抓到的旧按钮已经脱窝，
          // 点它什么都不会发生。这里按名字现查一次活着的源按钮。
          let live = b._src;
          if (!live || !live.isConnected) {
            try {
              const now = orderedEntries().filter(function (x) { return panelLabel(x) === label; })[0];
              live = now ? now.querySelector("button") : null;
              if (live) b._src = live;
            } catch (err) { live = null; }
          }
          // 判断这一项是不是"弹出菜单"型（如"更多"），只有它需要重新定位。
          let isMenu = false;
          try {
            const hv = live ? live.getAttribute("aria-haspopup") : null;
            isMenu = hv === "menu" || hv === "true" || hv === "dialog";
          } catch (err) { isMenu = false; }
          let beforeSet = null;
          try { beforeSet = new Set(railMenuCandidates()); } catch (err) { beforeSet = null; }
          // 菜单型：源按钮在隐藏的列表里，宿主会把弹窗锚到(0,0)再碰撞翻到右下角。
          // 先把它藏起来，等我们把它摆到图标旁再显示，避免"先在右下角闪一下再跳过来"。
          if (isMenu) {
            try {
              if (railMenuGuardTimer) { clearTimeout(railMenuGuardTimer); railMenuGuardTimer = null; }
              document.body.setAttribute("data-cherry-railmenu", "");
            } catch (err) { /* ignore */ }
          }
          if (live && typeof live.click === "function") live.click();
          if (isMenu) {
            const doPos = function () { repositionRailMenu(b, beforeSet); };
            const reveal = function () {
              try { document.body.removeAttribute("data-cherry-railmenu"); } catch (err) { /* ignore */ }
              try { if (railMenuPlacedEl) railMenuPlacedEl.removeAttribute("data-cherry-placed"); railMenuPlacedEl = null; } catch (err) { /* ignore */ }
            };
            try {
              requestAnimationFrame(function () {
                doPos();
                requestAnimationFrame(function () { doPos(); reveal(); });
              });
            } catch (err) { doPos(); reveal(); }
            setTimeout(doPos, 120);
            setTimeout(doPos, 300);
            // 兜底：万一没找到菜单，也不能让属性一直挂着把别的菜单永久隐藏。
            railMenuGuardTimer = setTimeout(function () {
              try { document.body.removeAttribute("data-cherry-railmenu"); doPos(); } catch (err) { /* ignore */ }
            }, 620);
          }
          setTimeout(syncRailActive, 120);
        });
        // 拖动排序
        b.draggable = true;
        b.addEventListener("dragstart", function (ev) {
          hideRailTip();
          railDragLabel = label;
          b.classList.add("is-dragging");
          try {
            if (ev.dataTransfer) { ev.dataTransfer.effectAllowed = "move"; ev.dataTransfer.setData("text/plain", label); }
          } catch (err) { /* ignore */ }
        });
        b.addEventListener("dragend", function () {
          b.classList.remove("is-dragging");
          clearRailDropMarks();
          railDragLabel = null;
        });
        b.addEventListener("dragover", function (ev) {
          ev.preventDefault();
          try { if (ev.dataTransfer) ev.dataTransfer.dropEffect = "move"; } catch (err) { /* ignore */ }
          markRailDrop(b);
        });
        b.addEventListener("drop", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          const from = railDragLabel;
          clearRailDropMarks();
          if (from && from !== label) moveRail(from, { before: label });
        });
        // 键盘排序：Shift+↑/↓ 上移下移、Shift+Home/End 移到最上最下，与置顶区一致。
        // 图标栏此前只有鼠标拖拽和右键菜单，键盘用户要重排得先开菜单，这里补上直接快捷键。
        b.addEventListener("keydown", function (ev) {
          if (!ev.shiftKey) return;
          let mode = "";
          if (ev.key === "ArrowUp") mode = "up";
          else if (ev.key === "ArrowDown") mode = "down";
          else if (ev.key === "Home") mode = "top";
          else if (ev.key === "End") mode = "bottom";
          else return;
          ev.preventDefault();
          ev.stopPropagation();
          moveRail(label, { mode: mode });
          refocusRail(label);
        });
        // 右键菜单（移动排序）
        b.addEventListener("contextmenu", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          hideRailTip();
          // 键盘触发（Shift+F10 / 菜单键）时 clientX/Y 都是 0，菜单会跑到窗口左上角；
          // 没有坐标就贴着自己的图标弹出。
          let x = ev.clientX, y = ev.clientY;
          if (!x && !y) {
            try {
              const r = b.getBoundingClientRect();
              x = Math.round(r.right + 4);
              y = Math.round(r.top);
            } catch (err) { x = 8; y = 8; }
          }
          openRailMenu(x, y, label, b);
        });
        railEl.appendChild(b);
      }

      const spacer = document.createElement("div");
      spacer.className = "cherry-rail__spacer";
      railEl.appendChild(spacer);
      railEl.appendChild(buildFootAvatar());
      updateColToggle();

      lastRailSig = railEntrySig();
      return railEl.querySelectorAll(".cherry-rail__panel").length > 0;
    }

    function attachRailObserver(listArg) {
      const list = listArg || document.querySelector('[class*="panelList"]');
      if (!list || typeof MutationObserver === "undefined") return;
      if (railObserver) { try { railObserver.disconnect(); } catch (error) { /* ignore */ } railObserver = null; }
      railObservedList = list;
      try {
        railObserver = new MutationObserver(function () { syncRailActive(); });
        railObserver.observe(list, { subtree: true, attributes: true, attributeFilter: ["class", "aria-current"], childList: true });
      } catch (error) { /* ignore */ }
    }

    // 让图标栏始终和宿主面板列表保持一致：宿主增删/重排/启用插件后自动重建，
    // 面板列表节点被整体替换时自动重新挂监听。靠全局 tick 低频巡检兜底。
    /* ---------- 宿主构建哈希名：运行时认领，不写死 ----------
       宿主的类名是 CSS Modules 产物（形如 `abc123_label`），每次构建哈希都会变。
       皮肤原来把这些哈希直接写进选择器，宿主一升级规则就静默失效、也不报错。
       现在改成按「类名后缀」认领元素，认领后打 data-cherry-* 属性，样式只认属性。 */
    function classStr(el) {
      const c = el && el.className;
      return typeof c === "string" ? c : "";
    }
    function classEndsWith(el, suffix) {
      const list = classStr(el).split(/\s+/);
      for (let i = 0; i < list.length; i++) {
        if (list[i].length > suffix.length && list[i].slice(-suffix.length) === suffix) return true;
      }
      return false;
    }
    let hostPartsMiss = 0;
    function adoptHostParts() {
      // 找不到就退避：每 3 拍全文档扫一次代价不小（尤其模式胶囊要 querySelectorAll('*')），
      // 连续 30 次都没命中就改成每 20 拍试一次，直到宿主真的渲染出来。
      hostPartsMiss += 1;
      // 宿主后来才渲染出对话框/导航条时（打开会话、切回会话区），计数必须清零，
      // 否则要等退避窗口过去才认领得到，用户会觉得开关失灵。
      try {
        if (document.querySelector('[class*="_frame"]') && !document.querySelector("[data-cherry-nav]")) hostPartsMiss = 0;
      } catch (e) { /* ignore */ }
      if (hostPartsMiss > 30 && hostPartsMiss % 20 !== 0) return;
      try {
        // 会话历史导航刻度条：容器里每一颗刻度都是 frame 的后代，但中间还隔着一层
        // （frame > marks > mark），所以不能只看 parentElement，要往上找到带 _frame 的那层。
        if (!document.querySelector("[data-cherry-nav]")) {
          const marks = document.querySelectorAll('[class*="_mark"]');
          for (let i = 0; i < marks.length; i++) {
            let node = marks[i];
            for (let up = 0; up < 5 && node; up++) {
              node = node.parentElement;
              if (!node) break;
              if (classEndsWith(node, "_frame")) { node.setAttribute("data-cherry-nav", "1"); break; }
            }
            if (document.querySelector("[data-cherry-nav]")) break;
          }
        }
        // 顶栏模式胶囊：headerActions 里那个以 _label 结尾的容器（图标是它的兄弟或子节点）
        if (!document.querySelector("[data-cherry-preset]")) {
          const acts = document.querySelector('header[data-window-drag] [class*="headerActions"]');
          if (acts) {
            const kids = acts.querySelectorAll("*");
            for (let i = 0; i < kids.length; i++) {
              const el = kids[i];
              if (!classEndsWith(el, "_label")) continue;
              el.setAttribute("data-cherry-preset", "1");
              for (let j = 0; j < el.children.length; j++) {
                if (classEndsWith(el.children[j], "_icon")) el.children[j].setAttribute("data-cherry-preset-icon", "1");
              }
              if (el.previousElementSibling && classEndsWith(el.previousElementSibling, "_icon")) {
                el.previousElementSibling.setAttribute("data-cherry-preset-icon", "1");
              }
              break;
            }
          }
        }
      } catch (error) { /* ignore */ }
      if (document.querySelector("[data-cherry-preset]") && document.querySelector("[data-cherry-nav]")) hostPartsMiss = 0;
    }

    function railSync() {
      if (!railEl) return;
      const list = document.querySelector('[class*="panelList"]');
      // 列表暂时不在（切页、宿主重排）时 buildRail 已经把空态记账了（lastRailSig=""），
      // 这里直接返回即可；列表回来后指纹自然对不上，会自动重建。
      if (!list) return;
      if (railEntrySig() !== lastRailSig) buildRail();
      else {
        // 指纹没变但宿主把列表节点整块换掉了：按钮手里的源按钮已经脱窝，
        // 不重建的话点击全打空（自愈只在点击那一刻发生，视觉上仍是死的）。
        const btns = railEl.querySelectorAll(".cherry-rail__panel");
        for (let i = 0; i < btns.length; i++) {
          if (btns[i]._src && !btns[i]._src.isConnected) { buildRail(); break; }
        }
      }
      if (list !== railObservedList) attachRailObserver(list);
    }

    function mountRail() {
      if (railEl || !document.body) return;
      const rail = document.createElement("div");
      rail.className = "cherry-rail";
      rail.setAttribute("role", "navigation");
      rail.setAttribute("aria-label", tx("nav"));
      document.body.appendChild(rail);
      railEl = rail;
      const attempt = function () {
        if (!railEl) return;
        if (buildRail()) {
          syncRailActive();
          attachRailObserver();
          railSyncTickOff = addTick(railSync, 8);
          adoptHostParts();
          hostPartsTickOff = addTick(adoptHostParts, 3);
          // 宿主的导航列表常比皮肤晚一拍出现：空栏时每 250ms 补一次，最多 5 秒，
          // 别让用户对着一条空栏等 2.4 秒的常规轮询（列表一到就自动停）。
          if (!document.querySelector('[class*="panelList"]')) {
            let warmTries = 0;
            const warmUp = function () {
              if (!railEl || warmTries > 20) return;
              warmTries += 1;
              railSync();
              setTimeout(warmUp, 250);
            };
            warmUp();
          }
          try { syncSidebar(); } catch (e) { /* ignore */ }
          compactTickOff = addTick(syncSidebar, 4);
          setTimeout(refreshFootAvatar, 600);
          setTimeout(refreshFootAvatar, 1600);
          setTimeout(refreshFootAvatar, 3200);
        } else {
          railBuildTimer = setTimeout(attempt, 300);
        }
      };
      attempt();
    }

    function unmountRail() {
      try { closeRailMenu(); } catch (error) { /* ignore */ }
      try { hideRailTip(); } catch (error) { /* ignore */ }
      if (railMenuGuardTimer) { try { clearTimeout(railMenuGuardTimer); } catch (error) { /* ignore */ } railMenuGuardTimer = null; }
      // 这个属性挂上时全局菜单都被藏起来，卸载不清会让会话右键、视图菜单永久不可见。
      try { document.body.removeAttribute("data-cherry-railmenu"); } catch (error) { /* ignore */ }
      if (railBuildTimer) { try { clearTimeout(railBuildTimer); } catch (error) { /* ignore */ } railBuildTimer = null; }
      if (railSyncTickOff) { try { railSyncTickOff(); } catch (error) { /* ignore */ } railSyncTickOff = null; }
      if (hostPartsTickOff) { try { hostPartsTickOff(); } catch (error) { /* ignore */ } hostPartsTickOff = null; }
      if (compactTickOff) { try { compactTickOff(); } catch (error) { /* ignore */ } compactTickOff = null; }
      if (railObserver) {
        try { railObserver.disconnect(); } catch (error) { /* ignore */ }
        railObserver = null;
      }
      railObservedList = null;
      if (railEl && railEl.parentNode) railEl.parentNode.removeChild(railEl);
      railEl = null;
    }

    let tabEl = null;
    let tabObserver = null;
    let viewTabTimers = [];
    let tabLabelTickOff = null;
    let viewTabTickOff = null;
    let viewTabObserver = null;
    let viewTabRenderRaf = 0;
    let viewTabClick = null;
    let tabLabelClick = null;
    let memBadgeCount = 0;
    let memBadgeSeq = 0;
    let memBadgeTickOff = null;
    function applyMemBadge() {
      const n = memBadgeCount;
      const els = document.querySelectorAll('.cherry-viewtab .cherry-badge');
      for (let i = 0; i < els.length; i++) {
        /* 没有未读时把文字也清空：display:none 的元素虽然看不见，但它的文字仍会
           拼进按钮的可读名称里（读屏会把「记忆」读成「记忆 0」）。 */
        els[i].textContent = n > 0 ? (n > 99 ? "99+" : String(n)) : "";
        els[i].style.display = n > 0 ? "" : "none";
      }
    }
    function pollMemBadge() {
      const seq = ++memBadgeSeq;
      try {
        fetch("/memory-evolve/api/badge", { headers: { accept: "application/json" }, credentials: "same-origin" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            // 慢请求晚到不能用旧值盖掉新值（卸载后重挂也会这样）
            if (seq !== memBadgeSeq) return;
            if (d && typeof d.suggestions !== "undefined") { memBadgeCount = Number(d.suggestions) || 0; applyMemBadge(); }
          })
          .catch(function () { /* ignore */ });
      } catch (e) { /* ignore */ }
    }
    function mountMemBadge() {
      pollMemBadge();
      if (memBadgeTickOff) { try { memBadgeTickOff(); } catch (e) {} memBadgeTickOff = null; }
      memBadgeTickOff = addTick(pollMemBadge, 20);
      try { window.addEventListener("dsh-memory-evolve:badge-change", pollMemBadge); window.addEventListener("focus", pollMemBadge); } catch (e) {}
    }
    function unmountMemBadge() {
      if (memBadgeTickOff) { try { memBadgeTickOff(); } catch (e) {} memBadgeTickOff = null; }
      try { window.removeEventListener("dsh-memory-evolve:badge-change", pollMemBadge); window.removeEventListener("focus", pollMemBadge); } catch (e) {}
    }
    let resizerEl = null;
    let resizerPlaceTickOff = null;

    // 顶栏只有品牌块（自定义品牌名，留空回落 DeepSeek Harness），不显示会话标题。
    function brandText() {
      const s = __cherrySettings || {};
      return String(s.brandName == null ? "" : s.brandName).trim() || "DeepSeek Harness";
    }

    function mountTabBar() {
      if (tabEl || !document.body) return;
      const bar = document.createElement("div");
      bar.className = "cherry-tabbar";
      bar.innerHTML =
        '<div class="cherry-tabbar__tabs">' +
          '<div class="cherry-tab cherry-tab--active">' +
            '<span class="cherry-tab__emoji" aria-hidden="true"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.9 4.3a1 1 0 0 1 1-1h3.05a1 1 0 0 1 .78.37l.72.9a1 1 0 0 0 .78.37h5.07a1 1 0 0 1 1 1v6.05a1 1 0 0 1-1 1H2.9a1 1 0 0 1-1-1z"/></svg></span>' +
            '<span class="cherry-tab__label"></span>' +
          '</div>' +
          '<div class="cherry-tabbar__drag"></div>' +
          '<div class="cherry-viewtabs"></div>' +
          '<button type="button" class="cherry-tabbar__fold" title="收起右侧栏" aria-label="收起右侧栏">' +
            '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke-width="1" aria-hidden="true">' +
              '<path vector-effect="non-scaling-stroke" d="M13.5 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V13.5C1.5 14.0523 1.94772 14.5 2.5 14.5H13.5C14.0523 14.5 14.5 14.0523 14.5 13.5V2.5C14.5 1.94772 14.0523 1.5 13.5 1.5Z" stroke="currentColor"/>' +
              '<path vector-effect="non-scaling-stroke" d="M5.5 1.5V14.5" stroke="currentColor"/>' +
            '</svg>' +
          '</button>' +
        '</div>';
      document.body.appendChild(bar);
      tabEl = bar;
      const label = bar.querySelector(".cherry-tab__label");
      const chip = bar.querySelector(".cherry-tab");
      const setLabel = function () {
        if (!label) return;
        const brand = brandText();
        if (label.textContent !== brand) label.textContent = brand;
        if (chip && chip.title !== brand) chip.title = brand;
        applyBrand();
      };
      setLabel();
      /* 顶栏只有品牌块：设置里改品牌名/图标后由低频 tick 兜底刷新 */
      tabLabelTickOff = addTick(setLabel, 10);

      /* 视图标签：镜像会话头里原生 [data-conversation-tabs] 的可见标签到顶栏。
         原生那一行由 CSS 隐藏（保留 DOM 供读取/点击），点顶栏胶囊时转发给对应原生 tab，
         自身 React onClick 生效完成切换；不点开宿主「更多」菜单、不隐藏弹层，无闪跳。 */
      /* 折叠键：转发给右侧栏自带的折叠按钮，不自己改宿主状态 */
      const foldBtn = bar.querySelector(".cherry-tabbar__fold");
      if (foldBtn) {
        foldBtn.addEventListener("click", function (e) {
          e.stopPropagation();
          try {
            const real = document.querySelector('[data-sidebar-right-toggle]');
            if (real) { real.click(); return; }
            const alt = document.querySelector('button[aria-label*="收起右侧"], button[aria-label*="Collapse right" i]');
            if (alt) alt.click();
          } catch (err) { /* ignore */ }
        });
      }
      const viewWrap = bar.querySelector(".cherry-viewtabs");
      if (viewWrap) {
        viewWrap.addEventListener("keydown", function (e) {
          const tabs = Array.prototype.slice.call(viewWrap.querySelectorAll('[role="tab"]'));
          const idx = tabs.indexOf(document.activeElement);
          if (idx < 0) return;
          let ni = -1;
          if (e.key === "ArrowRight") ni = (idx + 1) % tabs.length;
          else if (e.key === "ArrowLeft") ni = (idx - 1 + tabs.length) % tabs.length;
          else if (e.key === "Home") ni = 0;
          else if (e.key === "End") ni = tabs.length - 1;
          else return;
          e.preventDefault();
          tabs[ni].focus();
        });
        // 横向滚动时刷新溢出渐隐（左/右哪边还有内容）
        viewWrap.addEventListener("scroll", function () {
          try { updateViewTabsOverflow(); } catch (e) { /* ignore */ }
        }, { passive: true });
      }
      function nativeTabButtons() {
        const src = document.querySelector('[data-conversation-tabs]');
        if (!src) return [];
        return Array.prototype.slice.call(src.querySelectorAll('[role="tab"]'));
      }
      var ZH_LABELS = { "chat": "\u5BF9\u8BDD", "memory": "\u8BB0\u5FC6", "skills": "\u6280\u80FD" };
      /* 主标签按语义认，不按语言认 */
      var VIEW_KEYS = { chat: ["chat", "\u5BF9\u8BDD"], memory: ["memory", "\u8BB0\u5FC6"], skills: ["skills", "\u6280\u80FD"] };
      function viewKey(label) {
        var l = String(label || "").trim().toLowerCase();
        for (var k in VIEW_KEYS) {
          if (!VIEW_KEYS.hasOwnProperty(k)) continue;
          for (var i = 0; i < VIEW_KEYS[k].length; i++) if (VIEW_KEYS[k][i].toLowerCase() === l) return k;
        }
        return "";
      }
      /* 原生标签文字可能带未读徽标（"\u{1F534} Memory (1)"）和尾部计数，先清成纯名字再判断 */
      function cleanNativeLabel(raw) {
        var s = String(raw || "");
        /* 去掉 emoji 与符号 */
        s = s.replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u200D]/gu, " ");
        /* 去掉尾部 (数字) 或 数字 */
        s = s.replace(/\(\s*\d+\s*\)\s*$/u, " ").replace(/\s+\d+\s*$/u, " ");
        return s.replace(/\s+/g, " ").trim();
      }
      function normalizeLabel(raw) {
        var clean = cleanNativeLabel(raw);
        if (langTag() !== "zh") return clean;
        var key = clean.toLowerCase().replace(/\s+/g, "");
        if (ZH_LABELS[key]) return ZH_LABELS[key];
        return clean;
      }
      function readNativeTabs() {
        var all = nativeTabButtons();
        return all.map(function (b) {
          var text = b.textContent || "";
          return {
            label: normalizeLabel(text),
            raw: cleanNativeLabel(text),
            rawText: text,
            active: b.getAttribute("aria-selected") === "true",
            index: all.indexOf(b)
          };
        }).filter(function (x) { return x.label; });
      }
      let lastTabSig = "";
      function makeViewTab(info) {
        const m = document.createElement("button");
        m.type = "button";
        m.className = "cherry-viewtab" + (info.active ? " is-active" : "");
        m.textContent = info.label;
        m.title = info.label;
        m.dataset.tabIndex = String(info.index);
        if (viewKey(info.label) === "memory") {
          const cm = /\((\d+)\)|(\d+)/.exec(String(info.rawText || ""));
          const rawN = cm ? Number(cm[1] || cm[2]) : 0;
          const bd = document.createElement("span"); bd.className = "cherry-badge";
          /* 角标是装饰性的数字，不该被读成标签名的一部分。 */
          bd.setAttribute("aria-hidden", "true");
          bd.textContent = rawN > 0 ? String(rawN) : "";
          bd.style.display = rawN > 0 ? "" : "none";
          m.appendChild(bd);
        }
        m.setAttribute("role", "tab");
        m.setAttribute("aria-selected", info.active ? "true" : "false");
        m.tabIndex = info.active ? 0 : -1;
        m.addEventListener("click", function (ev) {
          ev.stopPropagation();
          clickNativeTab(info);
          onceRender(60);
          onceRender(200);
        });
        return m;
      }
      // 按文案现查原生标签：插件注册视图会让标签顺序变化，
      // 用渲染那一刻记住的序号点下去会点错（点「记忆」跳去别的视图）。
      function clickNativeTab(info) {
        // 比较键必须和 readNativeTabs 用同一套清洗（normalizeLabel + cleanNativeLabel），
        // 否则宿主把未读数写成「记忆 (3)」时永远匹配不上，只能退回渲染那一刻的旧序号。
        const label = String((info && info.label) || "");
        let btns = [];
        try { btns = nativeTabButtons(); } catch (e) { btns = []; }
        let target = null;
        for (let i = 0; i < btns.length; i++) {
          let t = "";
          try { t = normalizeLabel(btns[i].textContent || ""); } catch (e) { t = ""; }
          if (t && t === label) { target = btns[i]; break; }
        }
        if (!target && btns[info.index]) target = btns[info.index];
        if (target) { try { target.click(); } catch (e) { /* ignore */ } }
      }
      /* 一次性补渲染：跑完把定时器 id 从数组里摘掉，别让它随点击次数无限增长
         （原来只增不减，长期开着会攒成几百个已完成的 id）。 */
      function onceRender(delay) {
        const id = setTimeout(function () {
          const at = viewTabTimers.indexOf(id);
          if (at !== -1) viewTabTimers.splice(at, 1);
          safeRender();
        }, delay);
        viewTabTimers.push(id);
        return id;
      }
      function renderViewTabs() {
        if (!viewWrap) return;
        const tabs = readNativeTabs();
        if (!tabs.length) { if (viewWrap.childElementCount) viewWrap.innerHTML = ""; lastTabSig = ""; if (closeMoreMenu) closeMoreMenu(); return; }
        const sig = tabs.map(function (x) { return x.label + (x.active ? "*" : ""); }).join("/");
        /* 只把「对话/记忆/技能」三个高频挂在顶栏，其余折进「更多」下拉 */
        const main = [], rest = [];
        for (let i = 0; i < tabs.length; i++) {
          if (viewKey(tabs[i].label) && main.length < 3) main.push(tabs[i]); else rest.push(tabs[i]);
        }
        /* 早退要按「这次真正会渲染几个」来比：写死 Math.min(tabs.length,3) 在主标签
           不足三个（某个视图被禁用）时永远对不上，会每 7.2 秒整块重建顶栏、清掉焦点。 */
        const expectCount = main.length + (rest.length ? 1 : 0);
        if (sig === lastTabSig && viewWrap.querySelectorAll(".cherry-viewtab").length === expectCount) return;
        lastTabSig = sig;
        const frag = document.createDocumentFragment();
        const listEl = document.createElement("div");
        listEl.className = "cherry-viewtablist";
        listEl.setAttribute("role", "tablist");
        listEl.setAttribute("aria-label", tx("convViews"));
        for (let i = 0; i < main.length; i++) listEl.appendChild(makeViewTab(main[i]));
        frag.appendChild(listEl);
        if (rest.length) {
          const restActive = rest.some(function (x) { return x.active; });
          const restActiveLabel = (rest.filter(function (x) { return x.active; })[0] || {}).label || "";
          const mb = document.createElement("button");
          mb.type = "button";
          mb.className = "cherry-viewtab cherry-viewtab--more" + (restActive ? " is-active" : "");
          mb.textContent = tx("more");
          mb.title = tx("moreViews");
          mb.setAttribute("aria-haspopup", "menu");
          mb.setAttribute("aria-expanded", "false");
          /* 当前视图折进「更多」时，主标签组里没有任何 aria-selected=true，
             读屏会读不出「现在看的是哪个」。把名字挂到「更多」按钮上补全这层语义。 */
          if (restActive && restActiveLabel) {
            mb.setAttribute("aria-label", tx("moreViews") + "：" + restActiveLabel);
            mb.setAttribute("data-active-view", restActiveLabel);
          }
          mb.tabIndex = 0;
          mb.addEventListener("click", function (ev) {
            ev.stopPropagation();
            openMoreMenu(mb, rest);
          });
          frag.appendChild(mb);
        }
        /* 重建会把当前聚焦的标签节点一起删掉，焦点掉回 body；先记下是谁，建完再还回去。
           同时先关掉「更多」菜单：锚点按钮马上要被删，菜单会悬在旧坐标上。 */
        let focusLabel = "";
        try {
          const act = document.activeElement;
          if (act && viewWrap.contains(act)) focusLabel = act.getAttribute("aria-label") || act.textContent || "";
        } catch (e) { focusLabel = ""; }
        try { closeMoreMenu(); } catch (e) { /* ignore */ }
        viewWrap.innerHTML = "";
        viewWrap.appendChild(frag);
        if (focusLabel) {
          try {
            const all = viewWrap.querySelectorAll(".cherry-viewtab");
            for (let i = 0; i < all.length; i++) {
              const nm = all[i].getAttribute("aria-label") || all[i].textContent || "";
              if (nm === focusLabel) { all[i].focus(); break; }
            }
          } catch (e) { /* ignore */ }
        }
        try { applyMemBadge(); } catch (e) { /* ignore */ }
        try { updateViewTabsOverflow(); } catch (e) { /* ignore */ }
      }
      /* 顶栏标签溢出提示：标签超出可用宽度时给右/左缘一道渐隐，让用户知道还能横向滑。
         滚动条本身是隐藏的，没有这道渐隐时溢出完全看不出来。 */
      function updateViewTabsOverflow() {
        if (!viewWrap) return;
        const max = viewWrap.scrollWidth - viewWrap.clientWidth;
        const overflow = max > 1;
        const atStart = viewWrap.scrollLeft <= 1;
        const atEnd = viewWrap.scrollLeft >= max - 1;
        viewWrap.setAttribute("data-overflow", overflow ? "1" : "0");
        viewWrap.setAttribute("data-overflow-start", overflow && !atStart ? "1" : "0");
        viewWrap.setAttribute("data-overflow-end", overflow && !atEnd ? "1" : "0");
      }
      var moreMenuEl = null;
      function moreTrigger() { return viewWrap ? viewWrap.querySelector(".cherry-viewtab--more") : null; }
      function closeMoreMenu() {
        if (moreMenuEl && moreMenuEl.parentNode) moreMenuEl.parentNode.removeChild(moreMenuEl);
        moreMenuEl = null;
        const trg = moreTrigger();
        if (trg) trg.setAttribute("aria-expanded", "false");
        try { document.removeEventListener("click", onDocClickMore, true); } catch (e) { /* ignore */ }
        try { document.removeEventListener("keydown", onKeyMoreMenu, true); } catch (e) { /* ignore */ }
      }
      function onDocClickMore(ev) {
        if (moreMenuEl && !moreMenuEl.contains(ev.target)) closeMoreMenu();
      }
      function onKeyMoreMenu(ev) {
        // 与图标栏右键菜单共用一份键盘导航：Escape 回焦到「更多」按钮。
        if (ev.key === "Escape" || ev.keyCode === 27) ev.stopPropagation();
        menuKeyNav(ev, moreMenuEl, closeMoreMenu, moreTrigger(), ".cherry-moremenu__item");
      }
      function openMoreMenu(anchor, rest) {
        closeMoreMenu();
        var menu = document.createElement("div");
        menu.className = "cherry-moremenu";
        menu.setAttribute("role", "menu");
        menu.setAttribute("aria-label", tx("moreViews"));
        for (let i = 0; i < rest.length; i++) {
          (function (info) {
            var it = document.createElement("button");
            it.type = "button";
            it.className = "cherry-moremenu__item" + (info.active ? " is-active" : "");
            it.setAttribute("role", "menuitem");
            it.textContent = info.label;
            it.addEventListener("click", function (ev) {
              ev.stopPropagation();
              clickNativeTab(info);
              closeMoreMenu();
              onceRender(60); onceRender(200);
            });
            menu.appendChild(it);
          })(rest[i]);
        }
        document.body.appendChild(menu);
        var r = anchor.getBoundingClientRect();
        menu.style.position = "fixed";
        menu.style.top = (r.bottom + 6) + "px";
        menu.style.right = Math.max(8, window.innerWidth - r.right) + "px";
        moreMenuEl = menu;
        anchor.setAttribute("aria-expanded", "true");
        var first = menu.querySelector(".cherry-moremenu__item");
        if (first) { try { first.focus(); } catch (e) { /* ignore */ } }
        // 同步挂：排到 setTimeout(0) 的话，同一 tick 内被关掉/卸载后回调仍会注册监听，
        // 之后没人摘，按 Escape 会一直被抢焦点。
        document.addEventListener("click", onDocClickMore, true);
        document.addEventListener("keydown", onKeyMoreMenu, true);
      }
      function safeRender() { try { renderViewTabs(); } catch (e) { /* ignore */ } }
      renderViewTabs();
      onceRender(120);
      onceRender(500);
      onceRender(1200);
      /* 原生标签行出现/变化（打开会话、切视图、插件注册视图）立即重镜像，不等 tick */
      try {
        viewTabObserver = new MutationObserver(function () {
          if (viewTabRenderRaf) return;
          viewTabRenderRaf = requestAnimationFrame(function () { viewTabRenderRaf = 0; safeRender(); });
        });
        viewTabObserver.observe(document.body, {
          childList: true, subtree: true,
          // 不监听 style：皮肤自己会改样式，盯 style 会让观察器被自己的改动反复触发。
          attributes: true, attributeFilter: ["aria-selected", "class", "data-conversation-tabs", "hidden"]
        });
      } catch (e) { /* ignore */ }
      /* 打开/切换会话时也补几拍，覆盖原生行被整体重建的时机 */
      viewTabClick = function (e) {
        try {
          var hit = e.target && e.target.closest && e.target.closest('[role="treeitem"][data-row-key^="session:"]');
          if (hit) { setTimeout(safeRender, 0); setTimeout(safeRender, 120); setTimeout(safeRender, 320); }
        } catch (err) { /* ignore */ }
      };
      try { document.addEventListener("click", viewTabClick, true); } catch (e) { /* ignore */ }
      viewTabTickOff = addTick(safeRender, 12);
    }

    function unmountTabBar() {
      if (viewTabTickOff) { try { viewTabTickOff(); } catch (e) { /* ignore */ } viewTabTickOff = null; }
      if (viewTabObserver) { try { viewTabObserver.disconnect(); } catch (e) { /* ignore */ } viewTabObserver = null; }
      if (viewTabRenderRaf) { try { cancelAnimationFrame(viewTabRenderRaf); } catch (e) { /* ignore */ } viewTabRenderRaf = 0; }
      if (viewTabClick) { try { document.removeEventListener("click", viewTabClick, true); } catch (e) { /* ignore */ } viewTabClick = null; }
      try { closeMoreMenu(); } catch (e) { /* ignore */ }
      if (tabLabelTickOff) { try { tabLabelTickOff(); } catch (e) { /* ignore */ } tabLabelTickOff = null; }
      for (let i = 0; i < viewTabTimers.length; i++) { try { clearTimeout(viewTabTimers[i]); } catch (e) { /* ignore */ } }
      viewTabTimers = [];
      if (tabObserver) { try { tabObserver.disconnect(); } catch (e) { /* ignore */ } tabObserver = null; }
      if (tabLabelClick) { try { document.removeEventListener("click", tabLabelClick, true); } catch (e) { /* ignore */ } tabLabelClick = null; }
      if (tabEl && tabEl.parentNode) tabEl.parentNode.removeChild(tabEl);
      tabEl = null;
    }

    /* ===== 内容区：助手名（用户头像为纯 CSS） ===== */
    let contentObserver = null;
    let contentScrollEl = null;
    let contentHooksTickOff = null;
    let contentRaf = 0;
    let contentScrollTimer = 0;

    function decorateContent() {
      /* 不再「先全清再全设」：那样每次装饰都会产生几百次属性增删，
         浏览器要跟着重算样式。只补还没标记的，已标记的直接跳过。 */
      markDoneLabels();
      enhanceActions();
    }

    let speakUtter = null;
    const COPY_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.7"/><path d="M10.5 3.6V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v6.6a1 1 0 0 0 1 1h.6"/></svg>';
    const SPK_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.4h2.3L8.8 4v8L5.3 9.6H3z"/><path d="M11 5.7a3.4 3.4 0 0 1 0 4.6"/><path d="M12.8 3.9a6 6 0 0 1 0 8.2"/></svg>';
    const BR_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="4" cy="3.6" r="1.5"/><circle cx="4" cy="12.4" r="1.5"/><circle cx="12" cy="6" r="1.5"/><path d="M4 5.1v5.8M5.5 3.6h3.4A1.6 1.6 0 0 1 10.5 5.2v.6"/></svg>';

    /* 取一段文字。原来用 innerText —— 它要读排版结果，等于每次都逼浏览器先算一遍布局，
       历史会话一长（几百条消息）滚动时就是几十次强制重排。textContent 只读节点树，不触发布局。
       代价是保留原始空白，所以统一压一下。 */
    function flatText(el) {
      const t = (el && el.textContent) || "";
      return t.replace(/[ \t]+/g, " ").replace(/\n{2,}/g, "\n").trim();
    }
    function rowText(row) {
      const p = row.parentElement;
      if (!p) return "";
      const b = p.querySelector("[data-message-bubble]");
      const bt = flatText(b);
      if (bt) return bt;
      const bodies = p.querySelectorAll('[class*="body"]');
      for (let i = bodies.length - 1; i >= 0; i--) { const tx = flatText(bodies[i]); if (tx) return tx; }
      return flatText(p);
    }
    function ensureLiveRegion() {
      let el = document.getElementById("cherry-live");
      if (!el) {
        el = document.createElement("div");
        el.id = "cherry-live"; el.className = "cherry-sr-live";
        el.setAttribute("aria-live", "polite"); el.setAttribute("role", "status");
        document.body.appendChild(el);
      }
      return el;
    }
    // 无障碍播报：异步结果（保存成功/失败）只说给读屏，不弹提示框。
    let announceLast = "";
    let announceTimer = 0;
    function announce(text) {
      const msg = String(text || "");
      // 同一句话短时间内重复（连点按钮）不必再播一遍
      if (!msg || msg === announceLast) return;
      announceLast = msg;
      if (announceTimer) { try { clearTimeout(announceTimer); } catch (e) { /* ignore */ } }
      try {
        const lr = ensureLiveRegion();
        lr.textContent = "";
        announceTimer = setTimeout(function () {
          announceTimer = 0;
          try { lr.textContent = msg; } catch (e) { /* ignore */ }
        }, 30);
      } catch (e) { /* ignore */ }
      // 一句话播完就允许下次重播（同一条消息隔开时间还是应该再播）
      setTimeout(function () { if (announceLast === msg) announceLast = ""; }, 1500);
    }
    // 把选中的图片缩成 max×max 以内的 PNG dataURL，避免撑爆本地存储配额。
    function shrinkImage(dataUrl, max, done) {
      try {
        const img = new Image();
        img.onload = function () {
          try {
            const scale = Math.min(1, max / Math.max(img.width || max, img.height || max));
            const w = Math.max(1, Math.round((img.width || max) * scale));
            const h = Math.max(1, Math.round((img.height || max) * scale));
            const cv = document.createElement("canvas");
            cv.width = w; cv.height = h;
            const ctx = cv.getContext("2d");
            if (!ctx) { done(null); return; }
            ctx.drawImage(img, 0, 0, w, h);
            done(cv.toDataURL("image/png"));
          } catch (e) { done(null); }
        };
        img.onerror = function () { done(null); };
        img.src = dataUrl;
      } catch (e) { done(null); }
    }
    function copyTextToClipboard(txt, btn) {
      const flash = function () {
        btn.classList.add("is-on");
        setTimeout(function () { btn.classList.remove("is-on"); }, 900);
        try { const lr = ensureLiveRegion(); lr.textContent = tx("copied"); setTimeout(function () { if (lr.textContent === tx("copied")) lr.textContent = ""; }, 1200); } catch (e) { /* ignore */ }
      };
      const fallback = function () {
        // 临时输入框必须在 finally 里摘掉：execCommand 在部分环境会抛错，
        // 原来的写法一抛就跳过 removeChild，在 body 上留一个不可见的 textarea。
        let ta = null;
        try {
          ta = document.createElement("textarea");
          ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select();
          document.execCommand("copy");
          flash();
        } catch (e) {
          /* ignore */
        } finally {
          if (ta && ta.parentNode) { try { ta.parentNode.removeChild(ta); } catch (e) { /* ignore */ } }
        }
      };
      try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt).then(flash, fallback); return; } } catch (e) { }
      fallback();
    }
    function speakText(txt, btn) {
      try {
        const synth = window.speechSynthesis;
        if (!synth) return;
        if (btn.classList.contains("is-on")) { synth.cancel(); btn.classList.remove("is-on"); speakUtter = null; return; }
        if (speakUtter && synth.speaking) synth.cancel();
        const u = new SpeechSynthesisUtterance(txt);
        // 朗读语言跟随界面语言，而不是写死中文（英文界面下用英文读音）。
        u.lang = (document.documentElement.getAttribute("lang") || (langTag() === "zh" ? "zh-CN" : "en-US"));
        u.onend = function () { btn.classList.remove("is-on"); speakUtter = null; };
        u.onerror = function () { btn.classList.remove("is-on"); speakUtter = null; };
        speakUtter = u; btn.classList.add("is-on"); synth.speak(u);
      } catch (e) { }
    }
    function enhanceActions() {
      const rows = document.querySelectorAll('[class*="actions"][data-clock]');
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        // 幂等判据必须看「按钮还在不在」，不能只看一次性标记：宿主会复用同一个行元素，
        // 重渲染时把 children 整个换掉。只认标记的话，皮肤补的按钮被 React 清掉后再也补不回来，
        // 而行里的原生复制/分支已被下面的 CSS 藏掉，整排就只剩别的插件插进来的那颗。
        if (row.querySelector(".cherry-act")) { row.setAttribute("data-cherry-act", "1"); continue; }
        row.setAttribute("data-cherry-act", "1");
        const txt = rowText(row);
        const mk = function (title, svg, handler) {
          const b = document.createElement("button");
          b.type = "button"; b.className = "cherry-act"; b.title = title; b.setAttribute("aria-label", title); b.innerHTML = svg;
          b.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); handler(b); });
          return b;
        };
        // 原生「分支」按图标认，不按位置猜：宿主把其它插件的动作插在复制与分支之间，
        // 第 2 颗不一定是分支；宿主在某些状态下干脆不给分支，那就跟着不给。
        const nativeBranch = row.querySelector('button[class*="_action"]:has(svg[data-icon*="branch"])');
        const copyB = mk(tx("copy"), COPY_SVG, function (b) { copyTextToClipboard(txt, b); });
        const spkB = mk(tx("speak"), SPK_SVG, function (b) { speakText(txt, b); });
        row.appendChild(copyB);
        row.appendChild(spkB);
        if (nativeBranch) {
          const brB = mk(tx("branch"), BR_SVG, function () { try { nativeBranch.click(); } catch (e) { } });
          row.appendChild(brB);
        }
      }
    }

    // 流式输出期间 mutation 极密集，合并到每帧最多跑一次装饰，避免反复全量扫描 + 量布局。
    function scheduleDecorate() {
      if (contentRaf) return;
      contentRaf = requestAnimationFrame(function () { contentRaf = 0; try { decorateContent(); } catch (e) { /* ignore */ } });
    }
    function onContentScroll() {
      // 滚动过程中不补装饰：宿主只在「加载更早」时才重建节点，
      // 普通滚动不会让皮肤加的东西失效，滚动中反复全量扫描纯属白烧 CPU。
      // 等手停下来 200ms 再补一次，覆盖「加载更早」那种真正需要补的情况。
      if (contentScrollTimer) { try { clearTimeout(contentScrollTimer); } catch (e) { /* ignore */ } }
      contentScrollTimer = setTimeout(function () {
        contentScrollTimer = 0;
        scheduleDecorate();
      }, 200);
    }

    // 宿主打开/切换会话时会把 [data-conversation-content] 与 [data-conversation-scroll]
    // 整体替换掉。所以不能只在挂载时绑一次：必须比对新旧节点，发现换了就换绑，
    // 否则观察者会挂在已卸载的旧节点上，署名与消息操作按钮从此不再出现。
    let contentEl = null;
    function ensureContentHooks() {
      let content = null;
      let scroll = null;
      try {
        content = document.querySelector("[data-conversation-content]");
        scroll = document.querySelector("[data-conversation-scroll]");
      } catch (e) { return; }
      let rebound = false;
      if (content !== contentEl) {
        if (contentObserver) { try { contentObserver.disconnect(); } catch (e) { /* ignore */ } contentObserver = null; }
        contentEl = content;
        rebound = !!content;
        if (content && typeof MutationObserver !== "undefined") {
          try {
            /* 只盯节点增删。原来还盯 characterData，流式输出时每个字都会触发一次
               全量扫描 + 补按钮，几百条消息的会话里这是主要卡顿源；文字变化不需要补装饰。 */
            contentObserver = new MutationObserver(scheduleDecorate);
            contentObserver.observe(content, { childList: true, subtree: true });
            // 会话区一换绑，说明刚打开/切换了会话，导航条这类只存在于会话里的部件
            // 多半刚刚挂上：立刻认领一次，不用等下一轮心跳（最多省 1.8 秒的空窗）。
            try { adoptHostParts(); } catch (e2) { /* ignore */ }
          } catch (e) { contentObserver = null; }
        }
      }
      if (scroll && scroll !== contentScrollEl) {
        if (contentScrollEl) { try { contentScrollEl.removeEventListener("scroll", onContentScroll); } catch (e) { /* ignore */ } }
        contentScrollEl = scroll;
        try { scroll.addEventListener("scroll", onContentScroll, { passive: true }); } catch (e) { /* ignore */ }
      }
      if (rebound) {
        try { decorateContent(); } catch (e) { /* ignore */ }
      }
      return !!(content && scroll);
    }

    /* 输入框的「权限 / 模型」选择弹窗：宿主用同一个 MenuSurface 渲染所有菜单，
       没法从 DOM 直接区分来源。做法：菜单弹出时看它离输入卡片最近的那个触发按钮是谁——
       只要弹窗的锚点按钮在输入卡片内，就给 body 打标记，CSS 据此把弹窗换成玻璃。 */
    let composerMenuObserver = null;
    function markComposerMenus() {
      try {
        // 绝大多数时间没有任何菜单：先看 body 上有没有菜单节点，没有就直接返回，
        // 省掉每拍两次 querySelector 的开销。
        if (!document.querySelector('[data-menu-material="translucent"]')) {
          if (document.body.hasAttribute("data-cherry-composer-menu")) document.body.removeAttribute("data-cherry-composer-menu");
          return;
        }
        const card = document.querySelector("[data-composer-card]");
        const menus = document.querySelectorAll('[data-menu-material="translucent"]');
        let fromComposer = false;
        for (let i = 0; i < menus.length; i++) {
          const m = menus[i];
          if (m.getAttribute("aria-hidden") === "true") continue;
          // 弹窗是否贴着输入卡片：比较两者的包围盒，弹窗在卡片上方且水平有重叠即算
          if (!card) continue;
          const cr = card.getBoundingClientRect();
          const mr = m.getBoundingClientRect();
          if (!mr.width || !mr.height) continue;
          const above = mr.bottom <= cr.top + 8;
          const overlapX = mr.left < cr.right && mr.right > cr.left;
          if (above && overlapX) fromComposer = true;
        }
        const b = document.body;
        if (fromComposer && !b.hasAttribute("data-cherry-composer-menu")) b.setAttribute("data-cherry-composer-menu", "");
        else if (!fromComposer && b.hasAttribute("data-cherry-composer-menu")) b.removeAttribute("data-cherry-composer-menu");
      } catch (e) { /* ignore */ }
    }
    let composerMenuTickOff = null;
    let composerMenuRaf = 0;
    function mountComposerMenuGlass() {
      if (composerMenuObserver) return;
      try {
        // 这个观察者挂在 body 上（菜单可能挂在任何层），流式输出时 body 子树每帧都在变，
        // 每批 mutation 都跑一次全量查询 + 两次 getBoundingClientRect 会强制同步布局。
        // 合并到每帧最多一次。
        composerMenuObserver = new MutationObserver(function () {
          if (composerMenuRaf) return;
          composerMenuRaf = requestAnimationFrame(function () {
            composerMenuRaf = 0;
            markComposerMenus();
          });
        });
        composerMenuObserver.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["aria-hidden", "data-menu-phase"] });
      } catch (e) { composerMenuObserver = null; }
      // 兜底：弹窗是 CSS 锚定定位，弹出瞬间可能还没量出包围盒，轻量轮询补几拍
      try { if (!composerMenuTickOff) composerMenuTickOff = addTick(markComposerMenus, 1); } catch (e) { /* ignore */ }
    }
    function unmountComposerMenuGlass() {
      if (composerMenuObserver) { try { composerMenuObserver.disconnect(); } catch (e) { /* ignore */ } composerMenuObserver = null; }
      if (composerMenuRaf) { try { cancelAnimationFrame(composerMenuRaf); } catch (e) { /* ignore */ } composerMenuRaf = 0; }
      if (composerMenuTickOff) { try { composerMenuTickOff(); } catch (e) { /* ignore */ } composerMenuTickOff = null; }
      try { document.body.removeAttribute("data-cherry-composer-menu"); } catch (e) { /* ignore */ }
    }

    function mountContentHooks() {
      try { mountComposerMenuGlass(); } catch (e) { /* ignore */ }
      if (ensureContentHooks()) return;
      // 不再自递归重试：外层 tick 每 1.2 秒会再调一次 ensureContentHooks，
      // 停在插件市场这类没有对话内容的页面时不会堆起无上限的定时器。
      return;
    }

    function unmountContentHooks() {
      try { unmountComposerMenuGlass(); } catch (e) { /* ignore */ }
      if (contentHooksTickOff) { try { contentHooksTickOff(); } catch (e) { /* ignore */ } contentHooksTickOff = null; }
      if (contentObserver) { try { contentObserver.disconnect(); } catch (e) { /* ignore */ } contentObserver = null; }
      contentEl = null;
      if (contentScrollEl) { try { contentScrollEl.removeEventListener("scroll", onContentScroll); } catch (e) { /* ignore */ } contentScrollEl = null; }
      if (contentScrollTimer) { try { clearTimeout(contentScrollTimer); } catch (e) { /* ignore */ } contentScrollTimer = 0; }
      if (contentRaf) { try { cancelAnimationFrame(contentRaf); } catch (e) { /* ignore */ } contentRaf = 0; }
      const marked = document.querySelectorAll("[data-cherry-head]");
      for (let i = 0; i < marked.length; i++) marked[i].removeAttribute("data-cherry-head");
      // 皮肤往消息操作条里加过按钮：卸载时连按钮带标记一起撤掉，
      // 否则关掉皮肤后还会剩下看不见、但 Tab 能聚焦的幽灵按钮。
      const acts = document.querySelectorAll(".cherry-act");
      for (let i = 0; i < acts.length; i++) { if (acts[i].parentNode) acts[i].parentNode.removeChild(acts[i]); }
      const rows = document.querySelectorAll("[data-cherry-act]");
      for (let i = 0; i < rows.length; i++) rows[i].removeAttribute("data-cherry-act");
      const dones = document.querySelectorAll("[data-cherry-done]");
      for (let i = 0; i < dones.length; i++) dones[i].removeAttribute("data-cherry-done");
    }

    // 读外壳缝隙宽度（--cherry-gap），用于把列表面板的实测宽度换算回栅格列宽
    function SIDEBAR_GAP_PX() {
      try {
        const v = getComputedStyle(document.body).getPropertyValue("--cherry-gap").trim();
        const n = parseFloat(v);
        if (!isNaN(n)) return n;
      } catch (e) { /* ignore */ }
      return 10;
    }
    function sidebarWidthPx() {
      const v = getComputedStyle(document.body).getPropertyValue("--cherry-sidebar-w").trim();
      if (v && v.slice(-2) === "px") { const n = parseFloat(v); if (!isNaN(n)) return n; }
      // 与 CSS 里的默认展开宽度保持一致（280px），否则键盘第一次按方向键会从 240 起跳。
      return 280;
    }
    // 把左栏展开宽度落成「纯像素」写到 --cherry-sidebar-w：栅格首列只有是像素长度时
    // 0↔展开才能被 CSS 过渡插值（min()/max() 表达式是硬跳，没有过渡）。
    function syncSidebarOpenWidth() {
      try {
        let w;
        if (sbUserWidth != null) {
          w = sbUserWidth;
          if (w < SIDEBAR_MIN) w = SIDEBAR_MIN;
          if (w > SIDEBAR_MAX) w = SIDEBAR_MAX;
      } else {
          w = Math.round(Math.min(300, Math.max(168, window.innerWidth * 0.19)));
        }
        // 值没变就不写：每 600ms 无条件写内联变量会让整页样式重算，界面发黏。
        const cur = document.body.style.getPropertyValue("--cherry-sidebar-w").trim();
        if (cur === w + "px") { __sbSettledW = w; return; }
        // 缩放/拖宽过程中先走规则级更新（不改继承变量，重算范围小一个数量级），
        // 变量留到安静下来那一刻再写一次，供 JS 侧读宽度。
        __sbSettledW = w;
        if (!sbDragStyle(w)) document.body.style.setProperty("--cherry-sidebar-w", w + "px");
        scheduleSbSettle();
      } catch (e) { /* ignore */ }
    }
    // 右侧栏宽度：宿主把右栏宽度写在 frame 的内联 grid 第三段 minmax(0px, Xpx) 里。
    // 我们自己用 !important 覆盖了 grid，所以要把这个 X 镜像到 --cherry-rb-w，
    // 否则右栏被压成 0、宿主拖拽手柄也会落在离边界很远的地方。
    function syncRightbarWidth() {
      const frame = document.querySelector('div:has(> [data-rightbar-col])');
      if (!frame) return;
      const inline = frame.style.gridTemplateColumns || "";
      let val = 0;
      const m = inline.match(/minmax\(\s*0px\s*,\s*([\d.]+)px\s*\)\s*$/);
      if (m) { const n = parseFloat(m[1]); if (isFinite(n)) val = Math.max(0, Math.round(n)); }
      if (frame.hasAttribute("data-rightbar-collapsed")) val = 0;
      // 只在值真的变了才写，避免每拍都触发样式重算。
      const b = document.body;
      if (b.style.getPropertyValue("--cherry-rb-w").trim() !== val + "px") b.style.setProperty("--cherry-rb-w", val + "px");
      const open = val > 0;
      if (open !== b.hasAttribute("data-cherry-rb-open")) {
        if (open) b.setAttribute("data-cherry-rb-open", "");
        else b.removeAttribute("data-cherry-rb-open");
      }
      try {
        const p = rbPanelEl();
        const pw = p ? p.getBoundingClientRect().width : 0;
        // 让位宽度 = 抽屉宽度 + 右侧那道缝（与 placeRbResizer 口径一致）
        const pad = (val > 0 && pw >= 20 ? Math.round(pw + SIDEBAR_GAP_PX()) : 0) + "px";
        if (b.style.getPropertyValue("--cherry-rb-pad").trim() !== pad) b.style.setProperty("--cherry-rb-pad", pad);
      } catch (e) { /* ignore */ }
    }
    function frameEl() {
      return document.querySelector('div:has(> [data-rightbar-col])');
    }
    // 以宿主真实布局状态为唯一权威：frame 的 data-sidebar-collapsed / data-sidebar-drawer。
    // 收起（含抽屉）时栅格首列归 0，彻底消除窗口收窄过程中的左侧残宽；
    // 展开时宽度由 --cherry-sidebar-w（或响应式默认值）决定，拖宽手感照旧。
    /* ---------- DS Bot 共存判定 ----------
       DS Bot 会在 body 下挂一个 .bt-leftcol 作为它自己的左栏，并把会话画在 [data-bt-center] 上；
       它的 .bt-head 长在 DSH 的会话标题 header 里。只要它出现，皮肤就切成「只上色、不重排」模式：
       body 打上 data-cherry-bot，CSS 里所有外壳重排规则都对它让位。 */
    function botMode() {
      try {
        const col = document.querySelector(".bt-leftcol");
        if (col) {
          // DS Bot 收起成 rail / 隐藏自己左栏（普通 DSH 会话）时不算接管：
          // 那种情况下 DSH 自己的侧栏会回来，皮肤要继续负责重排。
          const mode = col.getAttribute("data-left");
          if (mode === "hidden") return false;
          if (mode === "rail") return true;
          const w = col.getBoundingClientRect().width;
          if (w > 0) return true;
        }
        // 左栏节点还没挂上但会话已经画在 Bot 面板上时，也算接管。
        return !!document.querySelector(".bt-pane") && !!document.querySelector("[data-bt-center]");
      } catch (e) { return false; }
    }
    function syncBotMode() {
      try {
        const b = document.body;
        if (!b) return;
        const on = botMode();
        if (on !== b.hasAttribute("data-cherry-bot")) {
          if (on) b.setAttribute("data-cherry-bot", "");
          else b.removeAttribute("data-cherry-bot");
        }
      } catch (e) { /* ignore */ }
    }
    function syncSidebar() {
      try {
        const b = document.body;
        if (!b) return;
        syncBotMode();
        const frame = frameEl();
        if (!frame) { updateColToggle(); return; }
        const drawer = frame.hasAttribute("data-sidebar-drawer");
        const hostCollapsed = frame.hasAttribute("data-sidebar-collapsed");
        const closed = hostCollapsed || drawer;
        const was = b.hasAttribute("data-cherry-sb-closed");
        if (closed) b.setAttribute("data-cherry-sb-closed", "");
        else b.removeAttribute("data-cherry-sb-closed");
        // drawer=侧栏做浮层（窄窗）；此时栅格首列也要 0，但侧栏本体仍按正常样式显示
        if (drawer) b.setAttribute("data-cherry-sb-drawer", ""); else b.removeAttribute("data-cherry-sb-drawer");
        // 宿主侧栏「真的收起」状态（不含抽屉浮层，抽屉打开时侧栏是可见的）
        if (hostCollapsed) b.setAttribute("data-cherry-sb-collapsed", ""); else b.removeAttribute("data-cherry-sb-collapsed");
        // 状态真的翻转时给一次过渡。窗口收窄/放宽跨过阈值引起的自动收放也走过渡：
        // 用户明确要求「收窄过程中左栏折叠要有动画」。连续拖动改变宽度本身仍不加过渡
        // （过渡类只在这 320ms 内存在，其余时间宽度实时跟手）。
        if (was !== closed && !sbFirstSync) {
          try { flashLayoutAnim(); } catch (e) { /* ignore */ }
        }
        if (sbFirstSync) sbFirstSync = false;
        updateColToggle();
      } catch (e) { /* ignore */ }
    }
    function placeResizer() {
      try { syncRightbarWidth(); } catch (e) { /* ignore */ }
      try { syncSidebarOpenWidth(); } catch (e) { /* ignore */ }
      try { syncSidebar(); } catch (e) { /* ignore */ }
      if (!resizerEl) return;
      if (document.body.hasAttribute("data-cherry-sb-closed")) { resizerEl.style.display = "none"; return; }
      const sc = document.querySelector('[class*="sidebarCol"]');
      if (!sc) { resizerEl.style.display = "none"; return; }
      const r = sc.getBoundingClientRect();
      if (r.width < 4) { resizerEl.style.display = "none"; return; }
      resizerEl.style.display = "block";
      // 读屏要能报出当前宽度：只在与上次不同时才写，避免每 600ms 抖一次无障碍事件。
      const wNow = String(Math.round(r.width));
      if (resizerEl.getAttribute("aria-valuenow") !== wNow) {
        resizerEl.setAttribute("aria-valuenow", wNow);
        resizerEl.setAttribute("aria-valuetext", wNow + "px");
      }
      // 位置没变就不写，省掉每 600ms 一次的无谓样式重算。
      const left = (r.right - 5) + "px";
      const top = r.top + "px";
      const height = r.height + "px";
      if (resizerEl.style.left !== left) resizerEl.style.left = left;
      if (resizerEl.style.top !== top) resizerEl.style.top = top;
      if (resizerEl.style.height !== height) resizerEl.style.height = height;
    }
    // 具名 resize 处理器，卸载时才能精确摘掉（匿名函数摘不掉，会一直留在窗口上）。
    let __winResizeRaf = 0;
    function onWinResize() {
      // 缩放会连发几十个 resize 事件，每个都同步量一次布局等于自己给自己制造卡顿；
      // 合成到下一帧只算一次，同帧内的多次调用直接丢弃。
      // 注意：这里刻意不加 data-cherry-busy。属性一变就是一次全窗重新匹配选择器，
      // 实测把「省下的磨砂」又赔回去了；磨砂只在按住拖分栏时才值得临时关掉。
      if (__winResizeRaf) return;
      __winResizeRaf = requestAnimationFrame(function () {
        __winResizeRaf = 0;
        try { placeResizer(); } catch (e) { /* ignore */ }
      });
    }

    /* ---------- 拖拽基座 ----------
       左/右拖宽手柄共用。两条硬要求：
       1) 一次只允许一个拖拽在跑，重复按下先收掉上一个（否则 move 闭包会叠加，一次移动加两倍宽）。
       2) 退出路径必须齐：pointerup 之外还要接 pointercancel / lostpointercapture / 窗口失焦。
       之前只接了 pointerup，一旦它没送到（切应用、系统手势、宿主抢走指针捕获），move 闭包就永久
       留在 document 上，而 pointermove 不按键也会触发 —— 表现为「拉宽后鼠标一动宽度就跳」。
       另外 move 里再挡一层：鼠标类型的事件若已无按键按下，直接判定拖拽结束。 */
    let activeDragStop = null;
    /* 交互期降级：拖动窗口边缘 / 拖分栏 / 拖侧栏时，外壳暂时关掉磨砂与大柔影。
       样式重算最贵的一档就是全窗磨砂，拖动结束后 240ms 自动恢复，人眼只在拖动瞬间少一层磨砂。 */
    let __busyTimer = 0;
    function beginBusy() {
      if (typeof document === "undefined" || !document.body) return;
      try {
        // 同一个值重复 setAttribute 也会让浏览器重新匹配选择器（每次都是全窗重算），
        // 所以只在真的没设过时写一次。
        if (!document.body.hasAttribute("data-cherry-busy")) document.body.setAttribute("data-cherry-busy", "");
      } catch (e) { return; }
      if (__busyTimer) { try { clearTimeout(__busyTimer); } catch (e) { /* ignore */ } }
      __busyTimer = setTimeout(function () {
        __busyTimer = 0;
        try { document.body.removeAttribute("data-cherry-busy"); } catch (e) { /* ignore */ }
      }, 240);
    }

    /* 拖宽侧栏时改的是整窗栅格。写 body 上的 CSS 变量会让整棵树重新继承 → 整体重算样式；
       实测 80 帧拖动重算近 1 秒。这里改成只改一条规则的声明，命中元素只有外壳那一层，
       重算范围小得多，松手后删掉这条覆盖，回到变量驱动的常规路径。 */
    let __sbDragSheet = null;
    let __sbDragRule = null;
    let __sbSettledW = 0;
    let __sbSettleTimer = 0;
    function scheduleSbSettle() {
      // 安静 260ms 后：删掉规则级覆盖、把最终宽度写回变量一次。
      // 这样长时间不动的稳态仍然由常规变量驱动，不会留下一条常驻的覆盖规则。
      if (__sbSettleTimer) { try { clearTimeout(__sbSettleTimer); } catch (e) { /* ignore */ } }
      __sbSettleTimer = setTimeout(function () {
        __sbSettleTimer = 0;
        sbDragStyleClear();
        if (__sbSettledW) {
          try {
            const cur = document.body.style.getPropertyValue("--cherry-sidebar-w").trim();
            if (cur !== __sbSettledW + "px") document.body.style.setProperty("--cherry-sidebar-w", __sbSettledW + "px");
          } catch (e) { /* ignore */ }
        }
      }, 260);
    }

    function sbDragStyle(wpx) {
      try {
        if (!__sbDragSheet) {
          __sbDragSheet = document.createElement("style");
          __sbDragSheet.id = "cherry-sb-drag";
          (document.head || document.documentElement).appendChild(__sbDragSheet);
        }
        const sheet = __sbDragSheet.sheet;
        if (!sheet) return false;
        if (!__sbDragRule) {
          sheet.insertRule("body[data-cherry-skin]:not([data-cherry-bot]):not([data-cherry-sb-closed]) div:has(> [data-rightbar-col]){grid-template-columns:0px minmax(0px, 1fr) 0px !important;}", sheet.cssRules.length);
          __sbDragRule = sheet.cssRules[sheet.cssRules.length - 1];
        }
        __sbDragRule.style.setProperty("grid-template-columns", wpx + "px minmax(0px, 1fr) 0px");
        return true;
      } catch (e) { return false; }
    }
    function sbDragStyleClear() {
      try { if (__sbDragRule) __sbDragRule.style.removeProperty("grid-template-columns"); } catch (e) { /* ignore */ }
    }

    let __pendingRbW = null;
    let __rbDragRaf = 0;
    let __pendingSbW = null;
    let __pendingResizerLeft = null;
    let __sbDragRaf = 0;
    function beginPointerDrag(el, e, onMove, onEnd) {
      if (activeDragStop) { try { activeDragStop(); } catch (err) { /* ignore */ } }
      // 拖拽期间必须实时跟手：若刚点过折叠按钮，260ms 过渡类还在，拖动会追不上鼠标、看着像抖。
      try { document.body.removeAttribute("data-cherry-anim"); } catch (err) { /* ignore */ }
      const startX = e.clientX;
      const pointerId = e.pointerId;
      let done = false;
      try { beginBusy(); } catch (err) { /* ignore */ }
      const move = function (ev) {
        if (done) return;
        if (pointerId != null && ev.pointerId != null && ev.pointerId !== pointerId) return;
        if (ev.pointerType === "mouse" && ev.buttons === 0) { stop(); return; }
        try { beginBusy(); } catch (err) { /* ignore */ }
        try { onMove(ev, startX); } catch (err) { /* ignore */ }
      };
      const stop = function () {
        if (done) return;
        done = true;
        document.removeEventListener("pointermove", move, true);
        document.removeEventListener("pointerup", stop, true);
        document.removeEventListener("pointercancel", stop, true);
        window.removeEventListener("blur", stop);
        try { el.removeEventListener("lostpointercapture", stop); } catch (err) { /* ignore */ }
        if (el && el.releasePointerCapture) {
          try { if (!el.hasPointerCapture || el.hasPointerCapture(pointerId)) el.releasePointerCapture(pointerId); } catch (err) { /* ignore */ }
        }
        if (activeDragStop === stop) activeDragStop = null;
        try { onEnd(); } catch (err) { /* ignore */ }
      };
      document.addEventListener("pointermove", move, true);
      document.addEventListener("pointerup", stop, true);
      document.addEventListener("pointercancel", stop, true);
      window.addEventListener("blur", stop);
      try { el.addEventListener("lostpointercapture", stop); } catch (err) { /* ignore */ }
      activeDragStop = stop;
      return stop;
    }
    function mountResizer() {
      if (resizerEl || !document.body) return;
      try { syncRightbarWidth(); } catch (e) { /* ignore */ }
      try {
        const saved = parseFloat(localStorage.getItem("cherrySidebarW") || "");
        if (saved >= SIDEBAR_MIN && saved <= SIDEBAR_MAX) sbUserWidth = saved;
      } catch (e) { /* ignore */ }
      try { syncSidebarOpenWidth(); } catch (e) { /* ignore */ }
      const el = document.createElement("div");
      el.className = "cherry-resizer";
      el.tabIndex = 0;
      el.setAttribute("role", "separator");
      el.setAttribute("aria-orientation", "vertical");
      el.setAttribute("aria-label", tx("resizeSidebar"));
      // separator 光有 role 不够：读屏要能说出「现在多宽、可调范围多大」。
      // 宽度由 placeResizer 每次实测后写回，键盘调宽时也能立刻听到变化。
      el.setAttribute("aria-valuemin", String(SIDEBAR_MIN));
      el.setAttribute("aria-valuemax", String(SIDEBAR_MAX));
      el.addEventListener("keydown", function (e) {
        let cur = sidebarWidthPx(); let nw = cur;
        if (e.key === "ArrowLeft") nw = cur - 16;
        else if (e.key === "ArrowRight") nw = cur + 16;
        else return;
        e.preventDefault();
        if (nw < SIDEBAR_MIN) nw = SIDEBAR_MIN; if (nw > SIDEBAR_MAX) nw = SIDEBAR_MAX;
        sbUserWidth = Math.round(nw);
        document.body.style.setProperty("--cherry-sidebar-w", Math.round(nw) + "px");
        try { localStorage.setItem("cherrySidebarW", String(Math.round(nw))); } catch (err) { /* ignore */ }
        placeResizer();
      });
      el.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        const sc = document.querySelector('[class*="sidebarCol"]');
        // 列表面板右侧留了 gap 的 margin，实测宽度比栅格列窄 gap，补回来才是真实列宽
        const startW = sc ? sc.getBoundingClientRect().width + SIDEBAR_GAP_PX() : sidebarWidthPx();
        try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        beginPointerDrag(el, e, function (ev, startX) {
          let w = startW + (ev.clientX - startX);
          if (w < SIDEBAR_MIN) w = SIDEBAR_MIN; if (w > SIDEBAR_MAX) w = SIDEBAR_MAX;
          sbUserWidth = Math.round(w);
          // 拖宽时指针事件可能一帧来好几次：宽度与手柄位置都攒到下一帧统一写，
          // 并且手柄直接用指针坐标定位，不再 getBoundingClientRect（那是一次强制布局）。
          __pendingSbW = Math.round(w);
          __pendingResizerLeft = Math.round(ev.clientX - 5) + "px";
          if (!__sbDragRaf) {
            __sbDragRaf = requestAnimationFrame(function () {
              __sbDragRaf = 0;
              if (__pendingSbW != null) {
                if (!sbDragStyle(__pendingSbW)) document.body.style.setProperty("--cherry-sidebar-w", __pendingSbW + "px");
                __pendingSbW = null;
              }
              if (__pendingResizerLeft) {
                if (el.style.left !== __pendingResizerLeft) el.style.left = __pendingResizerLeft;
                __pendingResizerLeft = null;
              }
            });
          }
        }, function () {
          __pendingSbW = null; __pendingResizerLeft = null;
          sbDragStyleClear();
          try { syncSidebarOpenWidth(); } catch (e2) { /* ignore */ }
          try { localStorage.setItem("cherrySidebarW", String(Math.round(sidebarWidthPx()))); } catch (err) { /* ignore */ }
          placeResizer();
        });
      });
      document.body.appendChild(el);
      resizerEl = el;
      placeResizer();
      resizerPlaceTickOff = addTick(placeResizer, 2);
      window.addEventListener("resize", onWinResize);
      // 右侧栏开合/拖宽时宿主会改 frame 内联 grid，实时镜像到 --cherry-rb-w
      syncFrameObserver();
    }
    // 观察器挂在宿主 frame 上。frame 节点会被宿主整块替换（切页、重载会话区），
    // 所以不能只在挂载时绑一次：记下当前观察的是哪个节点，每拍核对，换了就重挂。
    let frameObs = null;
    let frameObsNode = null;
    function syncFrameObserver() {
      let frame = null;
      try { frame = document.querySelector('div:has(> [data-rightbar-col])'); } catch (e) { frame = null; }
      if (frameObsNode && frameObsNode !== frame && frameObs) {
        try { frameObs.disconnect(); } catch (e) { /* ignore */ }
        frameObs = null; frameObsNode = null;
      }
      if (!frame || frameObs) return;
      try {
        let frameRaf = 0;
        frameObs = new MutationObserver(function () {
          // 宿主拖分栏时每帧都在改 frame 的内联 grid，观察器会连发；
          // 合成到下一帧统一处理，避免同帧内反复量宽度。
          if (frameRaf) return;
          frameRaf = requestAnimationFrame(function () {
            frameRaf = 0;
            try { syncRightbarWidth(); } catch (e) { /* ignore */ }
            try { syncSidebar(); } catch (e) { /* ignore */ }
          });
        });
        frameObs.observe(frame, { attributes: true, attributeFilter: ["style", "data-sidebar-collapsed", "data-sidebar-drawer"] });
        frameObsNode = frame;
      } catch (e) { frameObs = null; frameObsNode = null; }
    }
    function unmountResizer() {
      if (activeDragStop) { try { activeDragStop(); } catch (e) { /* ignore */ } activeDragStop = null; }
      if (resizerPlaceTickOff) { try { resizerPlaceTickOff(); } catch (e) { /* ignore */ } resizerPlaceTickOff = null; }
      try { window.removeEventListener("resize", onWinResize); } catch (e) { /* ignore */ }
      // 观察器必须断开：它挂在宿主的 frame 节点上，不断开会随着反复开关越积越多。
      // 用记下来的那个节点断开，不要重新查（重查可能拿到新节点，旧的永远断不掉）。
      try { if (frameObs) frameObs.disconnect(); } catch (e) { /* ignore */ }
      frameObs = null; frameObsNode = null;
      // 复位首屏标记：重新挂载后第一次同步不该播一次收放动画。
      sbFirstSync = true;
      if (resizerEl && resizerEl.parentNode) resizerEl.parentNode.removeChild(resizerEl);
      resizerEl = null;
    }

    let sysThemeTickOff = null;
    let sysThemeMql = null;
    let sysThemeOnChange = null;
    // 跟随系统外观：当应用处于「跟随系统」时，独立监听系统深浅色变化，
    // 兜底把 body 的 data-ds-dark-theme 同步到当前系统值（不干扰固定浅色/深色选择）。
    function syncSystemTheme() {
      try {
        const root = document.documentElement;
        const src = root && root.getAttribute("data-ds-theme-source");
        if (src !== "system") return; // 用户固定了浅色/深色，交给宿主，不干预
        if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
        const want = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const body = document.body;
        if (!body) return;
        if (body.hasAttribute("data-ds-dark-theme") !== want) {
          body.toggleAttribute("data-ds-dark-theme", want);
          // 深浅切了，强调色要按新档重算（浅色档 / 深色档两套色值）
          try { if (__cherrySettings) applyCherrySettings(__cherrySettings); } catch (e2) { /* ignore */ }
        }
      } catch (e) { /* ignore */ }
    }
    function sysThemeKick() { syncSystemTheme(); }
    function mountSystemTheme() {
      if (typeof window === "undefined") return;
      syncSystemTheme();
      try {
        if (typeof window.matchMedia === "function") {
          sysThemeMql = window.matchMedia("(prefers-color-scheme: dark)");
          sysThemeOnChange = function () { syncSystemTheme(); };
          if (sysThemeMql.addEventListener) sysThemeMql.addEventListener("change", sysThemeOnChange);
          else if (sysThemeMql.addListener) sysThemeMql.addListener(sysThemeOnChange);
        }
      } catch (e) { /* ignore */ }
      try {
        window.addEventListener("focus", sysThemeKick);
        document.addEventListener("visibilitychange", sysThemeKick);
        window.addEventListener("pageshow", sysThemeKick);
      } catch (e) { /* ignore */ }
      sysThemeTickOff = addTick(syncSystemTheme, 2);
    }
    function unmountSystemTheme() {
      if (sysThemeTickOff) { try { sysThemeTickOff(); } catch (e) { /* ignore */ } sysThemeTickOff = null; }
      try {
        if (sysThemeMql && sysThemeOnChange) {
          if (sysThemeMql.removeEventListener) sysThemeMql.removeEventListener("change", sysThemeOnChange);
          else if (sysThemeMql.removeListener) sysThemeMql.removeListener(sysThemeOnChange);
        }
        window.removeEventListener("focus", sysThemeKick);
        document.removeEventListener("visibilitychange", sysThemeKick);
        window.removeEventListener("pageshow", sysThemeKick);
      } catch (e) { /* ignore */ }
      sysThemeMql = null; sysThemeOnChange = null;
    }

    /* 自动开合右侧栏已按用户要求移除；仅保留「用户手动拖过」标记 */
    let rbUserAdjusted = false;
    function layoutActions() {
      try {
        // 用「含有右栏列的那个栅格」定位宿主 frame：比 class 里含 frame 更精确，
        // 不会在宿主改类名/多个含 frame 的元素出现时命中错的节点。
        const el = document.querySelector('div:has(> [data-rightbar-col])')
          || document.querySelector('[class*="frame"]');
        if (!el) return null;
        const k = Object.keys(el).filter(function (x) { return x.indexOf("__reactFiber$") === 0; })[0];
        let f = k ? el[k] : null;
        for (let i = 0; i < 12 && f; i++) {
          const a = f.memoizedProps && f.memoizedProps.actions;
          if (a && typeof a.setRightbar === "function") return a;
          f = f.return;
        }
      } catch (e) { /* ignore */ }
      return null;
    }
    // 拿不到宿主 layout actions 时的退路：直接点宿主自带的折叠按钮。
    // 宽窗是侧栏顶部那颗，窄窗/抽屉是标题栏那颗，两者按可见性挑。
    function clickHostSidebarToggle() {
      const sel = 'button[aria-label="Collapse sidebar"], button[aria-label="Open sidebar"],'
        + 'button[aria-label*="收起侧边栏"], button[aria-label*="展开侧边栏"],'
        + 'button[aria-label*="收起边栏"], button[aria-label*="展开边栏"]';
      let nodes = [];
      try { nodes = Array.prototype.slice.call(document.querySelectorAll(sel)); } catch (e) { return false; }
      if (!nodes.length) return false;
      // 宿主那颗按钮在宽屏下常是 0 尺寸（靠皮肤自己的折叠键代替），所以先挑可见的，
      // 没有可见的就退回第一颗——程序化 click 仍会触发宿主的 React 处理。
      let pick = null;
      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i].getBoundingClientRect();
        if (r.width > 0 && r.height > 0) { pick = nodes[i]; break; }
      }
      if (!pick) {
        for (let i = 0; i < nodes.length; i++) {
          if (!nodes[i].disabled) { pick = nodes[i]; break; }
        }
      }
      if (!pick) return false;
      try { pick.click(); return true; } catch (e) { return false; }
    }
    function applyDefaultRightWidth() {
      if (rbUserAdjusted) return;
      const a = layoutActions();
      if (!a) return;
      try { a.setRightbar(RIGHTBAR_DEFAULT_WIDTH); } catch (e) { /* ignore */ }
    }
    function onRbHandlePointerDown(e) {
      try {
        const t = e.target;
        if (t && t.closest && t.closest('[data-side="rightbar"]')) {
          rbUserAdjusted = true;
          setTimeout(function () { try { syncRightbarWidth(); } catch (err) { /* ignore */ } }, 0);
        }
      } catch (err) { /* ignore */ }
    }
    function onRbToggleClick(e) {
      try {
        const t = e.target;
        const btn = t && t.closest ? t.closest('button[aria-label]') : null;
        const al = btn ? btn.getAttribute("aria-label") || "" : "";
        if (al && /right sidebar|右侧边栏|右侧栏|fullscreen/i.test(al)) {
          [0, 60, 160, 320].forEach(function (ms) { setTimeout(function () { try { syncRightbarWidth(); } catch (err) { /* ignore */ } }, ms); });
          // 抽屉展开：有保存的宽度用保存值；否则首次默认 360 宽
          if (/open right sidebar|展开右侧|打开右侧/i.test(al)) {
            [0, 80, 240, 400].forEach(function (ms) { setTimeout(function () { try {
              if (rbResizeSaved) { applyRbWidth(rbResizeSaved); rbUserAdjusted = true; }
              else if (!rbUserAdjusted) { applyDefaultRightWidth(); }
              syncRightbarWidth();
            } catch (err) { /* ignore */ } }, ms); });
          }
        }
      } catch (err) { /* ignore */ }
    }
    /* ---------- 右侧栏宽度拖拽手柄（抽屉左缘，自由调节宽度） ---------- */
    let rbResizerEl = null;
    let rbResizeSaved = 0;
    let rbResizerTickOff = null;
    function rbPanelEl() {
      return document.querySelector('[data-rightbar-col] [data-sidebar-right-panel]:not([data-sidebar-right-panel="fullscreen"])');
    }
    function applyRbWidth(w) {
      const p = rbPanelEl();
      if (!p) return;
      p.style.setProperty("--dsh-sidebar-right-panel-width", Math.round(w) + "px");
    }
    function rbPanelWidth() {
      const p = rbPanelEl();
      return p ? p.getBoundingClientRect().width : 0;
    }
    function placeRbResizer() {
      const p = rbPanelEl();
      const open = document.body.hasAttribute("data-cherry-rb-open");
      let w = 0;
      if (p) {
        const r = p.getBoundingClientRect();
        if (open && r.width >= 20) {
          w = r.width;
          if (rbResizerEl) {
            rbResizerEl.style.display = "block";
            const left = (r.left - 3) + "px";
            const top = r.top + "px";
            const height = r.height + "px";
            if (rbResizerEl.style.left !== left) rbResizerEl.style.left = left;
            if (rbResizerEl.style.top !== top) rbResizerEl.style.top = top;
            if (rbResizerEl.style.height !== height) rbResizerEl.style.height = height;
          }
        }
      }
      if (rbResizerEl && !w) rbResizerEl.style.display = "none";
      try {
        // 让位宽度 = 抽屉宽度 + 抽屉右侧那道缝（面板右缘离窗口边留了 gap），
        // 否则会话区右缘会被抽屉盖住一条。
        const pad = (w > 0 ? Math.round(w + SIDEBAR_GAP_PX()) : 0) + "px";
        if (document.body.style.getPropertyValue("--cherry-rb-pad").trim() !== pad) document.body.style.setProperty("--cherry-rb-pad", pad);
      } catch (e) { /* ignore */ }
    }
    function mountRbResizer() {
      if (rbResizerEl || !document.body) return;
      try { const s0 = parseFloat(localStorage.getItem("cherryRbW") || ""); if (s0 > 0) rbResizeSaved = s0; } catch (e) { /* ignore */ }
      const el = document.createElement("div");
      el.className = "cherry-rb-resizer";
      el.tabIndex = 0;
      el.setAttribute("role", "separator");
      el.setAttribute("aria-orientation", "vertical");
      el.setAttribute("aria-label", tx("resizeRightbar"));
      el.addEventListener("keydown", function (e) {
        let cur = rbPanelWidth(); let nw = cur;
        if (e.key === "ArrowLeft") nw = cur + 16; else if (e.key === "ArrowRight") nw = cur - 16; else return;
        e.preventDefault();
        // 下限跟宿主一致（宿主 setRightbar clamp 300 起），否则键盘能调到宿主不认的宽度。
        nw = Math.max(300, Math.min(Math.min(760, window.innerWidth * 0.72), nw));
        applyRbWidth(nw); rbUserAdjusted = true; rbResizeSaved = Math.round(nw);
        try { localStorage.setItem("cherryRbW", String(Math.round(nw))); } catch (err) { /* ignore */ }
        placeRbResizer();
      });
      el.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        const startW = rbPanelWidth();
        try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        beginPointerDrag(el, e, function (ev, startX) {
          let w = startW + (startX - ev.clientX);
          w = Math.max(300, Math.min(Math.min(760, window.innerWidth * 0.72), w));
          // 同侧栏：攒到下一帧只写一次，避免一帧内多轮样式重算
          __pendingRbW = Math.round(w);
          if (!__rbDragRaf) {
            __rbDragRaf = requestAnimationFrame(function () {
              __rbDragRaf = 0;
              if (__pendingRbW != null) { applyRbWidth(__pendingRbW); rbUserAdjusted = true; __pendingRbW = null; }
              try { placeRbResizer(); } catch (e2) { /* ignore */ }
            });
          }
        }, function () {
          rbResizeSaved = Math.round(rbPanelWidth());
          try { localStorage.setItem("cherryRbW", String(rbResizeSaved)); } catch (err) { /* ignore */ }
          placeRbResizer();
        });
      });
      document.body.appendChild(el);
      rbResizerEl = el;
      placeRbResizer();
      rbResizerTickOff = addTick(placeRbResizer, 2);
      try { window.addEventListener("resize", placeRbResizer); } catch (e) { /* ignore */ }
    }
    function unmountRbResizer() {
      if (rbResizerTickOff) { try { rbResizerTickOff(); } catch (e) { /* ignore */ } rbResizerTickOff = null; }
      try { window.removeEventListener("resize", placeRbResizer); } catch (e) { /* ignore */ }
      if (rbResizerEl && rbResizerEl.parentNode) rbResizerEl.parentNode.removeChild(rbResizerEl);
      rbResizerEl = null;
    }
    function mountAutoRight() {
      if (typeof window === "undefined") return;
      /* 按用户要求：不再强制右侧栏宽度（展开后恢复宿主默认），也不再监听窗口宽度自动开合；
         只保留「用户手动拖过」标记探针。 */
      try { document.addEventListener("pointerdown", onRbHandlePointerDown, true); } catch (e) { /* ignore */ }
      try { document.addEventListener("click", onRbToggleClick, true); } catch (e) { /* ignore */ }
      [0, 120, 400, 800].forEach(function (ms) { setTimeout(function () { try { syncRightbarWidth(); } catch (e) { /* ignore */ } }, ms); });
      try { mountRbResizer(); } catch (e) { /* ignore */ }
    }
    function unmountAutoRight() {
      try { document.removeEventListener("pointerdown", onRbHandlePointerDown, true); } catch (e) { /* ignore */ }
      try { document.removeEventListener("click", onRbToggleClick, true); } catch (e) { /* ignore */ }
      try { unmountRbResizer(); } catch (e) { /* ignore */ }
    }

    let __cherryHotInit = null;
    let __cherryHotLastSig = null;
    let __cherryHotTickOff = null;

    /* 更新提示：插件清单变化时不再强制整页刷新（会丢草稿），改为在底部弹一条可点刷新提示 */
    function showUpdateBanner() {
      try {
        if (typeof document === "undefined" || !document.body) return;
        if (document.getElementById("cherry-update-toast")) return;
        const b = document.createElement("button");
        b.id = "cherry-update-toast";
        b.type = "button";
        b.className = "cherry-update-toast";
        b.textContent = "插件有更新，点此刷新";
        b.addEventListener("click", function () { try { location.reload(); } catch (e) { /* ignore */ } });
        document.body.appendChild(b);
      } catch (e) { /* ignore */ }
    }
    function pluginInventoryService(ctx) {
      try {
        var r = (ctx && ctx.remote) || (ctx && ctx.services && ctx.services.remote) || null;
        if (!r && ctx && typeof ctx.get === "function") { try { r = ctx.get("remote"); } catch (e) { r = null; } }
        if (r && r.pluginInventory && typeof r.pluginInventory.list === "function") return r.pluginInventory;
      } catch (e) { /* ignore */ }
      return null;
    }
    function pluginInvSig(list) {
      try {
        var arr = (list && (list.plugins || list.bundles || list.items)) || list || [];
        if (!arr || typeof arr.length !== "number") return null;
        var out = [];
        for (var i = 0; i < arr.length; i++) {
          var p = arr[i] || {};
          var id = p.id || p.name || p.package || p.pkg || "";
          var en = (p.enabled === false || p.active === false || p.state === "disabled") ? 0 : 1;
          out.push(String(id) + ":" + en);
        }
        out.sort();
        return out.join(",");
      } catch (e) { return null; }
    }
    function mountPluginHotReload(ctx) {
      try {
        if (typeof window === "undefined") return;
        var inv = pluginInventoryService(ctx);
        if (!inv) return;
        __cherryHotLastSig = null;
        var tick = function () {
          try {
            Promise.resolve(inv.list()).then(function (list) {
              var sig = pluginInvSig(list);
              if (sig === null) return;
              if (__cherryHotLastSig !== null && sig !== __cherryHotLastSig) {
                try { showUpdateBanner(); } catch (e) { /* ignore */ }
                if (__cherryHotTickOff) { try { __cherryHotTickOff(); } catch (e2) { /* ignore */ } __cherryHotTickOff = null; }
                return;
              }
              __cherryHotLastSig = sig;
            }).catch(function () { /* ignore */ });
          } catch (e) { /* ignore */ }
        };
        __cherryHotInit = setTimeout(tick, 1200);
        __cherryHotTickOff = addTick(tick, 15);
      } catch (e) { /* ignore */ }
    }
    function unmountPluginHotReload() {
      if (__cherryHotTickOff) { try { __cherryHotTickOff(); } catch (e) { /* ignore */ } __cherryHotTickOff = null; }
      if (__cherryHotInit) { try { clearTimeout(__cherryHotInit); } catch (e) { /* ignore */ } __cherryHotInit = null; }
      const t = document.getElementById("cherry-update-toast");
      if (t && t.parentNode) t.parentNode.removeChild(t);
    }

    /* ================= 侧栏置顶区（收集各会话的置顶） ================= */
    let __pinsTickOff = null;
    const UNPIN_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 4.5 11.5 11.5 M11.5 4.5 4.5 11.5"/></svg>';
    let __pinsCtx = null;
    const __pinsUnsubs = [];
    let __pinsSubscribed = false;
    let __pinsRenderScheduled = false;
    function svcOf(name) {
      try {
        const c = __pinsCtx;
        if (!c) return null;
        if (typeof c.get === "function") { const s = c.get(name); if (s) return s; }
        if (c[name]) return c[name];
      } catch (e) { /* ignore */ }
      return null;
    }
    function snapOf(store) {
      try { return (store && typeof store.getSnapshot === "function") ? store.getSnapshot() : null; } catch (e) { return null; }
    }
    function sessionRowNodes() {
      const out = [];
      const nodes = document.querySelectorAll('[role="treeitem"][data-row-key^="session:"]');
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].closest("#cherry-pins")) continue;
        out.push(nodes[i]);
      }
      return out;
    }
    function domPinnedRows() {
      const list = [];
      const nodes = sessionRowNodes();
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!n.querySelector('[class*="pinIndicator"]')) continue;
        const titleEl = n.querySelector('[class*="title"]');
        const title = ((titleEl ? titleEl.textContent : n.textContent) || "").trim() || "未命名会话";
        list.push({ key: n.getAttribute("data-row-key"), title: title });
      }
      return list;
    }
    /* 读宿主原生 store 取置顶名单与标题：不再依赖已被画出来的行，所以会话所在
       分组折叠、行还没渲染时也能拿到、也能打开。 */
    function storePinnedRows() {
      const ws = svcOf("workspaces");
      const se = svcOf("sessions");
      if (!ws || !se) return null;
      let ids = null;
      try { ids = ws.pinnedSessionIds; } catch (e) { /* ignore */ }
      if (!Array.isArray(ids)) { const wsnap = snapOf(ws.list) || snapOf(ws); if (wsnap && Array.isArray(wsnap.pinnedSessionIds)) ids = wsnap.pinnedSessionIds; }
      if (!Array.isArray(ids)) return null;
      const wsnap2 = snapOf(ws.list) || snapOf(ws) || {};
      let archived = null;
      try { archived = ws.archivedSessionIds; } catch (e) { /* ignore */ }
      if (!Array.isArray(archived)) archived = wsnap2.archivedSessionIds;
      const byId = se.byId || (snapOf(se.list) || snapOf(se) || {}).byId || {};
      if (!byId || typeof byId !== "object") return null;
      if (!Object.keys(byId).length) return null; /* 会话尚未加载 → 交给 DOM 兜底 */
      const out = [];
      const seen = {};
      for (let i = 0; i < ids.length; i++) {
        const id = ids[i];
        // 宿主持久化里万一出现重复 id，列表只会渲染一条、计数却写 2，对不上。
        if (seen[id]) continue;
        seen[id] = 1;
        const s = byId[id];
        if (!s) continue;
        if (s.origin === "subagent" || s.blank) continue;
        if (Array.isArray(archived) && archived.indexOf(id) >= 0) continue;
        const title = String(s.title || s.name || "").trim();
        if (!title) continue;
        out.push({ key: "session:" + id, title: title });
      }
      return out;
    }
    function pinnedRows() {
      const store = storePinnedRows();
      if (store && store.length) return store;
      const dom = domPinnedRows();
      if (dom.length) return dom;
      return store || dom;
    }
    function findSessionRow(key) {
      const nodes = sessionRowNodes();
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].getAttribute("data-row-key") === key) return nodes[i];
      }
      return null;
    }
    function rowId(key) { return (key && key.indexOf("session:") === 0) ? key.slice(8) : key; }

    /* ---- 置顶区「移动排序」：拖动 + 右键菜单，顺序存 localStorage ---- */
    // 宿主只管「谁被置顶」，不管顺序（置顶名单按置顶时间倒序），自定义顺序得自己记。
    const PINS_ORDER_KEY = "cherryPinsOrder";
    let pinDragKey = null;
    let pinDropMark = null;
    let pinMenuEl = null;
    let pinMenuAnchor = null;
    function readPinOrder() {
      try {
        const v = JSON.parse(localStorage.getItem(PINS_ORDER_KEY) || "[]");
        return Array.isArray(v) ? v : [];
      } catch (e) { return []; }
    }
    function writePinOrder(ids) {
      try { localStorage.setItem(PINS_ORDER_KEY, JSON.stringify(ids || [])); } catch (e) { /* ignore */ }
    }
    /* 按存下来的 id 顺序排；名单里没有的（新置顶的）保持宿主顺序接在后面。 */
    function orderPinnedRows(rows, order) {
      if (!Array.isArray(rows) || !rows.length) return [];
      if (!Array.isArray(order) || !order.length) return rows.slice();
      const pos = {};
      for (let i = 0; i < order.length; i++) pos[order[i]] = i;
      const dec = [];
      for (let i = 0; i < rows.length; i++) {
        const id = rowId(rows[i].key);
        dec.push({ r: rows[i], i: i, p: Object.prototype.hasOwnProperty.call(pos, id) ? pos[id] : (1e6 + i) });
      }
      dec.sort(function (a, b) { return a.p - b.p; });
      return dec.map(function (d) { return d.r; });
    }
    /* 把 fromId 挪到 spec 指定的位置，返回新的 id 序列（纯函数，方便单测）。 */
    function movePinOrder(ids, fromId, spec) {
      const cur = Array.isArray(ids) ? ids.slice() : [];
      const i = cur.indexOf(fromId);
      if (i < 0) return cur;
      // 落点就是自己：顺序不该变（拖动时目标会瞬时等于来源）。
      if (spec && (spec.before === fromId || spec.after === fromId)) return cur;
      cur.splice(i, 1);
      if (spec && spec.before != null) {
        const j = cur.indexOf(spec.before);
        if (j < 0) cur.push(fromId); else cur.splice(j, 0, fromId);
      } else if (spec && spec.after != null) {
        const j = cur.indexOf(spec.after);
        if (j < 0) cur.push(fromId); else cur.splice(j + 1, 0, fromId);
      } else if (spec && spec.mode === "top") {
        cur.unshift(fromId);
      } else if (spec && spec.mode === "bottom") {
        cur.push(fromId);
      } else if (spec && spec.mode === "up") {
        cur.splice(Math.max(0, i - 1), 0, fromId);
      } else if (spec && spec.mode === "down") {
        cur.splice(Math.min(cur.length, i + 1), 0, fromId);
      } else {
        cur.splice(i, 0, fromId);
      }
      return cur;
    }
    // 必须以「当前看到的顺序」为基准，否则每次移动都会退回宿主置顶时间序，把上一次的结果抹掉。
    function currentPinIds() {
      return orderedPins().map(function (r) { return rowId(r.key); });
    }
    function orderedPins() { return orderPinnedRows(pinnedRows(), readPinOrder()); }
    function applyPinOrder(ids) {
      writePinOrder(ids);
      const el = document.getElementById("cherry-pins");
      if (el) { try { renderPins(el); } catch (e) { /* ignore */ } }
      schedulePinsRender();
    }
    function movePin(key, spec) { applyPinOrder(movePinOrder(currentPinIds(), rowId(key), spec)); }
    function clearPinDropMarks() {
      if (pinDropMark) {
        try { pinDropMark.classList.remove("drag-over"); pinDropMark.classList.remove("drag-over-below"); } catch (e) { /* ignore */ }
        pinDropMark = null;
      }
      const el = document.getElementById("cherry-pins");
      if (!el) return;
      const arr = el.querySelectorAll(".cherry-pin.drag-over, .cherry-pin.drag-over-below");
      for (let i = 0; i < arr.length; i++) { arr[i].classList.remove("drag-over"); arr[i].classList.remove("drag-over-below"); }
    }
    // 往下拖时插到目标之后（线画在它下沿），往上拖时插到目标之前（线画在它上沿），线在哪儿就落在哪儿。
    function pinDropsBelow(item) {
      if (!item || !pinDragKey) return false;
      const ids = currentPinIds();
      const a = ids.indexOf(rowId(pinDragKey));
      const b = ids.indexOf(rowId(item.getAttribute("data-key")));
      return a >= 0 && b >= 0 && a < b;
    }
    // dragover 每帧都来，只在目标真的换了才改 DOM。
    function markPinDrop(item) {
      if (pinDropMark === item) return;
      clearPinDropMarks();
      if (!item) return;
      item.classList.add(pinDropsBelow(item) ? "drag-over-below" : "drag-over");
      pinDropMark = item;
    }
    // 菜单动作会重渲染列表，焦点会掉到 body：按 data-key 把焦点还回那一行。
    function refocusPin(key) {
      let target = null;
      try { target = document.querySelector('#cherry-pins .cherry-pin[data-key="' + key + '"]'); } catch (e) { target = null; }
      if (target) { try { target.focus(); } catch (e) { /* ignore */ } }
    }
    function pinMenuItems() {
      if (!pinMenuEl) return [];
      return Array.prototype.slice.call(pinMenuEl.querySelectorAll(".cherry-rail-menu__item"));
    }
    function onDocClickPinMenu(e) { if (pinMenuEl && !pinMenuEl.contains(e.target)) closePinMenu(); }
    function onKeyPinMenu(e) {
      menuKeyNav(e, pinMenuEl, closePinMenu, pinMenuAnchor);
    }
    function closePinMenu() {
      if (pinMenuEl && pinMenuEl.parentNode) { try { pinMenuEl.parentNode.removeChild(pinMenuEl); } catch (e) { /* ignore */ } }
      pinMenuEl = null;
      pinMenuAnchor = null;
      try { document.removeEventListener("click", onDocClickPinMenu, true); } catch (e) { /* ignore */ }
      try { document.removeEventListener("keydown", onKeyPinMenu, true); } catch (e) { /* ignore */ }
    }
    function openPinMenu(x, y, key, anchorItem) {
      closePinMenu();
      const menu = document.createElement("div");
      menu.className = "cherry-rail-menu cherry-pin-menu";
      menu.setAttribute("role", "menu");
      menu.setAttribute("aria-label", tx("pinned"));
      pinMenuAnchor = anchorItem || null;
      const ids = currentPinIds();
      const at = ids.indexOf(rowId(key));
      const items = [
        { t: tx("moveTop"), mode: "top", off: at === 0 },
        { t: tx("moveUp"), mode: "up", off: at <= 0 },
        { t: tx("moveDown"), mode: "down", off: at < 0 || at === ids.length - 1 },
        { t: tx("moveBottom"), mode: "bottom", off: at < 0 || at === ids.length - 1 },
        { t: tx("unpin"), unpin: true, sep: true }
      ];
      for (let k = 0; k < items.length; k++) {
        const it = items[k];
        if (it.sep) {
          const sep = document.createElement("div");
          sep.className = "cherry-rail-menu__sep";
          sep.setAttribute("role", "separator");
          menu.appendChild(sep);
        }
        const row = document.createElement("button");
        row.type = "button";
        row.className = "cherry-rail-menu__item";
        row.setAttribute("role", "menuitem");
        row.textContent = it.t;
        if (it.off) { row.disabled = true; row.setAttribute("aria-disabled", "true"); }
        row.addEventListener("click", function (e) {
          e.preventDefault(); e.stopPropagation();
          if (it.off) return;
          closePinMenu();
          if (it.unpin) { unpinSession(key); return; }
          movePin(key, { mode: it.mode });
          refocusPin(key);
        });
        menu.appendChild(row);
      }
      document.body.appendChild(menu);
      pinMenuEl = menu;
      placeMenuAt(menu, x, y);
      focusMenuFirst(menu, ".cherry-rail-menu__item:not([disabled])");
      // 同步挂监听：排到 setTimeout(0) 里的话，同 tick 内关闭会漏摘两个 document 监听。
      document.addEventListener("click", onDocClickPinMenu, true);
      document.addEventListener("keydown", onKeyPinMenu, true);
    }
    function openSessionRow(key) {
      const id = rowId(key);
      const uw = svcOf("uiWorkspace");
      if (uw && typeof uw.openSession === "function") {
        try {
          uw.openSession(id);
          // 切会话后宿主行要晚一拍才更新 aria-selected；只靠 1.2s 轮询会让高亮慢半拍。
          schedulePinsRender();
          setTimeout(schedulePinsRender, 80);
          setTimeout(schedulePinsRender, 240);
          return;
        } catch (e) { /* fall through */ }
      }
      const n = findSessionRow(key);
      if (n) { try { n.click(); } catch (e) { /* ignore */ } }
    }
    function unpinSession(key) {
      const id = rowId(key);
      const ws = svcOf("workspaces");
      if (ws && typeof ws.unpinSession === "function") {
        let ok = true;
        try { ws.unpinSession(id); } catch (e) { ok = false; }
        if (ok) {
          // 宿主是异步落盘的：一拍之后还在名单里就说明没成功，别让用户以为点了个寂寞。
          setTimeout(function () {
            try {
              const left = pinnedRows().some(function (r) { return rowId(r.key) === id; });
              if (left) announce(tx("unpinFailed"));
            } catch (e) { /* ignore */ }
          }, 400);
          return;
        }
      }
      const n = findSessionRow(key);
      if (!n) return;
      try {
        const btn = n.querySelector('[class*="pinnedAction"]');
        if (btn) { btn.click(); return; }
        n.dispatchEvent(new MouseEvent("pointerenter", { bubbles: true }));
        // 兜底只认「取消」：带上裸的「置顶」会把已经置顶的会话又置一次，
        // 表现为点了取消反而没变化。
        const b2 = n.querySelector('button[aria-label*="取消置顶"], button[aria-label*="取消固定"], button[aria-label*="Unpin" i]');
        if (b2) b2.click();
      } catch (e) { /* ignore */ }
    }
    function schedulePinsRender() {
      if (__pinsRenderScheduled) return;
      __pinsRenderScheduled = true;
      const run = function () {
        __pinsRenderScheduled = false;
        try { const el = document.getElementById("cherry-pins"); if (el) { renderPins(el); syncPinsHideInline(); } } catch (e) { /* ignore */ }
      };
      try { if (typeof requestAnimationFrame === "function") requestAnimationFrame(run); else setTimeout(run, 16); } catch (e) { setTimeout(run, 16); }
    }
    function ensurePinsSubscribed() {
      if (__pinsSubscribed) return;
      const ws = svcOf("workspaces");
      const se = svcOf("sessions");
      if (!ws || !se) return;
      const ui = svcOf("uiSession");
      let status = null;
      try { status = (ui && ui.sessionStatus) || svcOf("uiSession.sessionStatus"); } catch (e) { status = null; }
      const targets = [ws, se, ws.list, se.list, status];
      for (let i = 0; i < targets.length; i++) {
        const st = targets[i];
        if (st && typeof st.subscribe === "function") {
          try { const off = st.subscribe(schedulePinsRender); if (typeof off === "function") __pinsUnsubs.push(off); } catch (e) { /* ignore */ }
        }
      }
      __pinsSubscribed = true;
    }
    function teardownPinsSubs() {
      for (let i = 0; i < __pinsUnsubs.length; i++) { try { __pinsUnsubs[i](); } catch (e) { /* ignore */ } }
      __pinsUnsubs.length = 0;
      __pinsSubscribed = false;
    }
    function buildPinsEl() {
      const el = document.createElement("div");
      el.id = "cherry-pins";
      el.className = "cherry-pins";
      el.setAttribute("role", "region");
      el.setAttribute("aria-label", tx("pinned"));
      const head = document.createElement("div");
      head.className = "cherry-pins__head";
      const titleSpan = document.createElement("span");
      titleSpan.className = "cherry-pins__title";
      titleSpan.textContent = tx("pinned");
      const count = document.createElement("span");
      count.className = "cherry-pins__count";
      head.appendChild(titleSpan); head.appendChild(count);
      const list = document.createElement("div");
      list.className = "cherry-pins__list";
      el.appendChild(head); el.appendChild(list);
      return el;
    }
    // 运行状态：从 uiSession.sessionStatus 的 snapshot（Map<id,{running}>) 读取；缺失时退回原生行 DOM 的 ongoing 指示。
    function sessionStatusSnapshot() {
      // 优先按服务全名取：uiSession.sessionStatus 是独立服务，从 uiSession 上读属性
      // 在部分宿主版本里会抛错（访问受保护成员），异常被 try 吞掉后整块状态就永远读不到，
      // 表现为「跑完没看」的红点从不出现。
      try {
        const st = svcOf("uiSession.sessionStatus");
        if (st && typeof st.getSnapshot === "function") return st.getSnapshot();
      } catch (e) { /* ignore */ }
      try {
        const ui = svcOf("uiSession");
        const st = (ui && ui.sessionStatus) || svcOf("uiSession.sessionStatus");
        if (st && typeof st.getSnapshot === "function") return st.getSnapshot();
      } catch (e) { /* ignore */ }
      return null;
    }
    // 取单个会话的宿主状态对象：{ running, pendingInteraction, completionUnread, completionFailed }
    function sessionStatusOf(id) {
      if (!id) return null;
      const m = sessionStatusSnapshot();
      if (m && typeof m.get === "function") return m.get(id) || null;
      return null;
    }
    function isSessionRunning(id) {
      if (!id) return false;
      const st = sessionStatusOf(id);
      if (st) return st.running === true;
      try {
        const row = document.querySelector('[role="treeitem"][data-row-key="session:' + id + '"]');
        if (row) return !!row.querySelector('[data-state="ongoing"], [class*="spinner"], [class*="ongoing"]');
      } catch (e) { /* ignore */ }
      return false;
    }
    function renderPins(el) {
      const list = el.querySelector(".cherry-pins__list");
      const count = el.querySelector(".cherry-pins__count");
      if (!list) return;
      const rows = orderedPins();
      // 当前打开的是哪一条：优先读宿主会话行的 aria-selected（稳定锚点，不依赖哈希类名）；
      // 侧栏折叠、置顶行被收起时那条原生行可能压根不渲染，退回会话区自己的 data-conversation-session。
      let activeKey = "";
      try {
        const activeRow = document.querySelector('[role="treeitem"][data-row-key^="session:"][aria-selected="true"]');
        if (activeRow) activeKey = activeRow.getAttribute("data-row-key") || "";
      } catch (e) { /* ignore */ }
      if (!activeKey) {
        try {
          const conv = document.querySelector('[data-conversation-session]');
          const sid = conv && conv.getAttribute("data-conversation-session");
          if (sid) activeKey = "session:" + sid;
        } catch (e) { /* ignore */ }
      }
      const metas = [];
      const sigParts = [];
      for (let i = 0; i < rows.length; i++) {
        const id = rowId(rows[i].key);
        const running = isSessionRunning(id);
        const st = sessionStatusOf(id);
        // 跑完还没看过（宿主按「完成轮次 > 已读轮次」算），运行中不算未读
        const unread = !running && !!(st && st.completionUnread);
        const failed = unread && !!(st && st.completionFailed);
        const active = !!activeKey && rows[i].key === activeKey;
        metas.push({ row: rows[i], running: running, unread: unread, failed: failed, active: active });
        sigParts.push(rows[i].key + "|" + (running ? "1" : "0") + (unread ? "|u" : "") + (failed ? "|f" : "") + (active ? "|a" : "") + "|" + rows[i].title);
      }
      const sig = sigParts.join("\u0001");
      const kids = Array.prototype.slice.call(list.children);
      const sameOrder = kids.length === metas.length && metas.every(function (m, i) {
        return kids[i] && kids[i].getAttribute("data-key") === m.row.key;
      });
      if (list.getAttribute("data-sig") === sig && sameOrder) {
        if (count) count.textContent = metas.length ? String(metas.length) : "";
        return;
      }
      const existing = new Map();
      for (let i = 0; i < kids.length; i++) {
        const k = kids[i].getAttribute("data-key");
        if (k) existing.set(k, kids[i]);
      }
      for (let i = 0; i < metas.length; i++) {
        const meta = metas[i];
        const row = meta.row;
        let item = existing.get(row.key);
        if (!item) {
          item = document.createElement("div");
          item.setAttribute("data-key", row.key);
          item.setAttribute("role", "button");
          item.setAttribute("tabindex", "0");
          const dot = document.createElement("span"); dot.className = "cherry-pin__dot";
          const label = document.createElement("span"); label.className = "cherry-pin__label";
          const off = document.createElement("button");
          off.type = "button"; off.className = "cherry-pin__off"; off.innerHTML = UNPIN_SVG;
          off.title = tx("unpin"); off.setAttribute("aria-label", tx("unpin"));
          off.addEventListener("click", function (e) { e.stopPropagation(); unpinSession(row.key); });
          item.appendChild(dot); item.appendChild(label); item.appendChild(off);
          item.addEventListener("click", function () { openSessionRow(row.key); });
          item.addEventListener("keydown", function (e) {
            // 回车/空格落在「取消置顶」按钮上时不能同时打开会话：
            // 一次回车会既跳走又把置顶删掉，还打开了一个刚被取消的会话。
            if (e.target !== item) return;
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openSessionRow(row.key); }
            // 键盘排序：Shift+↑/↓ 上移下移，Shift+Home/End 移到最上最下。
            if (e.shiftKey && (e.key === "ArrowUp" || e.key === "ArrowDown" || e.key === "Home" || e.key === "End")) {
              e.preventDefault();
              const mode = e.key === "ArrowUp" ? "up" : e.key === "ArrowDown" ? "down" : e.key === "Home" ? "top" : "bottom";
              movePin(row.key, { mode: mode });
              refocusPin(row.key);
            }
          });
          // 拖动排序
          item.draggable = true;
          item.addEventListener("dragstart", function (ev) {
            closePinMenu();
            pinDragKey = item.getAttribute("data-key");
            item.classList.add("is-dragging");
            try {
              if (ev.dataTransfer) { ev.dataTransfer.effectAllowed = "move"; ev.dataTransfer.setData("text/plain", row.key); }
            } catch (err) { /* ignore */ }
          });
          item.addEventListener("dragend", function () {
            item.classList.remove("is-dragging");
            clearPinDropMarks();
            pinDragKey = null;
          });
          item.addEventListener("dragover", function (ev) {
            ev.preventDefault();
            try { if (ev.dataTransfer) ev.dataTransfer.dropEffect = "move"; } catch (err) { /* ignore */ }
            markPinDrop(item);
          });
          item.addEventListener("drop", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            const from = pinDragKey;
            clearPinDropMarks();
            const to = item.getAttribute("data-key");
            if (from && to && from !== to) {
              // 落点就是线所在的位置：往下拖插到目标之后，往上拖插到目标之前。
              movePin(from, pinDropsBelow(item) ? { after: rowId(to) } : { before: rowId(to) });
            }
          });
          // 右键菜单（移动排序 / 取消置顶）
          item.addEventListener("contextmenu", function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            // 键盘触发（Shift+F10 / 菜单键）时 clientX/Y 都是 0，菜单会跑到窗口左上角。
            let x = ev.clientX, y = ev.clientY;
            if (!x && !y) {
              try {
                const r = item.getBoundingClientRect();
                x = Math.round(r.left + 8);
                y = Math.round(r.bottom + 2);
              } catch (err) { x = 8; y = 8; }
            }
            openPinMenu(x, y, item.getAttribute("data-key"), item);
          });
        }
        const cls = "cherry-pin" + (meta.running ? " is-running" : "") +
          (meta.unread ? " is-unread" : "") + (meta.failed ? " is-failed" : "") +
          (meta.active ? " is-active" : "");
        if (item.className !== cls) item.className = cls;
        if (meta.running) item.setAttribute("data-running", "1");
        else item.removeAttribute("data-running");
        if (meta.unread) item.setAttribute("data-unread", "1");
        else item.removeAttribute("data-unread");
        // 读屏也要听得出「跑完了还没看」，而不是只有一个色点
        const wantAria = row.title + (meta.running ? tx("runningHint") : meta.unread ? tx("unreadHint") : "");
        if (item.getAttribute("aria-label") !== wantAria) item.setAttribute("aria-label", wantAria);
        if (meta.active) item.setAttribute("aria-current", "true");
        else item.removeAttribute("aria-current");
        if (item.title !== row.title) item.title = row.title;
        const labelEl = item.querySelector(".cherry-pin__label");
        if (labelEl && labelEl.textContent !== row.title) labelEl.textContent = row.title;
        if (!sameOrder && list.children[i] !== item) list.insertBefore(item, list.children[i] || null);
      }
      for (let i = 0; i < kids.length; i++) {
        const k = kids[i].getAttribute("data-key");
        if (!k || !metas.some(function (m) { return m.row.key === k; })) {
          if (kids[i].parentNode === list) list.removeChild(kids[i]);
        }
      }
      if (metas.length) list.removeAttribute("data-empty");
      else list.setAttribute("data-empty", "1");
      list.setAttribute("data-sig", sig);
      if (count) count.textContent = metas.length ? String(metas.length) : "";
      el.setAttribute("data-empty", metas.length ? "0" : "1");
    }
    function syncPinsHideInline() {
      const body = document.body;
      if (!body) return;
      const enabled = body.getAttribute("data-cherry-pins") !== "off";
      const hide = enabled && pinnedRows().length > 0;
      // 值没变就不写：这条每 1.2 秒跑一次，无条件 setAttribute 会连带整页样式重算。
      const has = body.hasAttribute("data-cherry-hide-inline");
      if (hide && !has) body.setAttribute("data-cherry-hide-inline", "on");
      else if (!hide && has) body.removeAttribute("data-cherry-hide-inline");
    }
    function mountPins(ctx) {
      __pinsCtx = ctx || null;
      const tick = function () {
        try {
          ensurePinsSubscribed();
          const body = document.body;
          if (!body) return;
          if (body.getAttribute("data-cherry-pins") === "off") {
            const cur = document.getElementById("cherry-pins");
            if (cur && cur.parentNode) cur.parentNode.removeChild(cur);
            body.removeAttribute("data-cherry-hide-inline");
            return;
          }
          const region = document.querySelector('[class*="sidebarCol"] [class*="regionArea"]') || document.querySelector('[class*="regionArea"]');
          if (!region) {
            const cur = document.getElementById("cherry-pins");
            if (cur && cur.parentNode) cur.parentNode.removeChild(cur);
            return;
          }
          let el = document.getElementById("cherry-pins");
          if (!el) el = buildPinsEl();
          if (region.firstElementChild !== el) region.insertBefore(el, region.firstElementChild);
          renderPins(el);
          el.style.display = "";
          syncPinsHideInline();
        } catch (e) { /* ignore */ }
      };
      tick();
      __pinsTickOff = addTick(tick, 4);
    }
    function unmountPins() {
      teardownPinsSubs();
      closePinMenu();
      clearPinDropMarks();
      pinDragKey = null;
      __pinsCtx = null;
      if (__pinsTickOff) { try { __pinsTickOff(); } catch (e) { /* ignore */ } __pinsTickOff = null; }
      try { document.body.removeAttribute("data-cherry-hide-inline"); } catch (e) { /* ignore */ }
      const el = document.getElementById("cherry-pins");
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }
    function apply(ctx) {
      const svc = ctx || {};
      const slots = svc.slots || (svc.services && svc.services.slots) || null;
      const locale = pickLocale(svc) || pickLocale(svc.services);
      /* 没有 ctx.effect 时（老宿主/自测环境）不能只是「跑一下就不管」：
         那样所有卸载清理都成了死代码，样式、观察器、document 监听会一直留着。
         这里退化成自己记账，页面卸载时统一收尾。 */
      let fallbackDisposers = null;
      const eff = (typeof ctx.effect === "function")
        ? ctx.effect.bind(ctx)
        : function (fn) {
          const off = fn();
          if (typeof off === "function") {
            if (!fallbackDisposers) {
              fallbackDisposers = [];
              try {
                window.addEventListener("pagehide", function () {
                  const list = fallbackDisposers || [];
                  fallbackDisposers = null;
                  for (let i = 0; i < list.length; i++) { try { list[i](); } catch (e) { /* ignore */ } }
                });
              } catch (e) { /* ignore */ }
            }
            fallbackDisposers.push(off);
          }
          return off;
        };

      eff(function () {
        let style = document.getElementById(STYLE_ID);
        if (!style) {
          style = document.createElement("style");
          style.id = STYLE_ID;
          style.textContent = CSS;
          document.head.appendChild(style);
        }
        return function () { const s = document.getElementById(STYLE_ID); if (s && s.parentNode) s.parentNode.removeChild(s); };
      });

      eff(function () {
        document.body.setAttribute(SKIN_ATTR, "");
        // 窗口是 macOS 原生 vibrancy（毛玻璃），要让系统玻璃透上来，html / body / #root 三层
        // 都不能有不透明底色。这里逐个清空（卸载时还原），否则系统级玻璃被一层白底盖死。
        const htmlEl = document.documentElement;
        const rootEl = document.getElementById("root") || (document.body && document.body.firstElementChild);
        let prevHtmlBg = "";
        let prevRootBg = "";
        try { prevHtmlBg = htmlEl.style.background || ""; htmlEl.style.background = "transparent"; } catch (e) { /* ignore */ }
        if (rootEl) {
          try { prevRootBg = rootEl.style.background || ""; rootEl.style.background = "transparent"; } catch (e) { /* ignore */ }
        }
        return function () {
          try { htmlEl.style.background = prevHtmlBg; } catch (e) { /* ignore */ }
          if (rootEl) { try { rootEl.style.background = prevRootBg; } catch (e) { /* ignore */ } }
          clearPaint();
        };
      });
      eff(function () {
        applyCherrySettings(loadCherrySettings());
        // 全屏宽度改由 CSS 驱动（属性 data-cherry-conv-width 一设即生效，切会话/缩放无需脚本补拍）。
      });

      eff(function () { mountRail(); return function () { unmountRail(); }; });
      eff(function () { mountTabBar(); return function () { unmountTabBar(); }; });
      eff(function () {
        mountContentHooks();
        contentHooksTickOff = addTick(function () { try { ensureContentHooks(); } catch (e) { /* ignore */ } }, 4);
        return function () { unmountContentHooks(); };
      });
      eff(function () { mountResizer(); return function () { unmountResizer(); }; });
      eff(function () { mountPins(svc); return function () { unmountPins(); }; });
      eff(function () { mountSystemTheme(); return function () { unmountSystemTheme(); }; });
      eff(function () { mountAutoRight(); return function () { unmountAutoRight(); }; });
      eff(function () { mountMemBadge(); return function () { unmountMemBadge(); }; });
      eff(function () { mountPluginHotReload(ctx); return function () { unmountPluginHotReload(); }; });


      if (locale && typeof locale.register === "function") {
        eff(function () {
          let dispose = null;
          try { dispose = locale.register(NS, { zh: ZH, en: EN }); } catch (e) { /* ignore */ }
          return function () { if (typeof dispose === "function") { try { dispose(); } catch (e) { /* ignore */ } } };
        });
      }

      if (slots && typeof slots.inject === "function") {
        try {
          eff(function () {
            const t = makeTranslate(svc);
            return slots.inject("settings.section", function () {
              return slots.register(
                { name: "settings.section", id: NS, order: 40, label: function () { return t("nav"); }, locale: NS, inject: function () { return { t: t }; } },
                SkinSection
              );
            });
          });
        } catch (e) { /* ignore */ }
      }
    }


    return {
      inject: ["slots", "locale", "uiConversation", "sessions", "uiSession", "uiSession.sessionStatus"],
      apply,
      __test__: {
        storePinnedRows: storePinnedRows,
        pinnedRows: pinnedRows,
        domPinnedRows: domPinnedRows,
        rowId: rowId,
        isSessionRunning: isSessionRunning,
        orderPinnedRows: orderPinnedRows,
        movePinOrder: movePinOrder,
        readPinOrder: readPinOrder,
        writePinOrder: writePinOrder,
        setPinsCtx: function (c) { __pinsCtx = c || null; },
        // 行为测试用的纯逻辑出口（不依赖真实页面）
        CHERRY_DEFAULTS: CHERRY_DEFAULTS,
        loadCherrySettings: loadCherrySettings,
        saveCherrySettings: saveCherrySettings,
        clearPaint: clearPaint,
        tx: tx,
        langTag: langTag
      }
    };
  }
});
