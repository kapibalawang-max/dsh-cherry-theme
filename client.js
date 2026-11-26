window.__ModuleLoader__.load({
  id: "dsh-cherry-theme",
  factory: (require) => {
    "use strict";

    const React = require("react");

    const NS = "dsh-cherry-theme";
    const STYLE_ID = "dsh-cherry-theme-styles";
    const SKIN_ATTR = "data-cherry-skin";

    const FALLBACK = {
      nav: "樱桃皮肤",
      title: "樱桃皮肤",
      desc: "把界面排成 Cherry Studio 的样子：最左一条图标栏，右侧是列表和对话两块面板，配合樱桃红点缀。",
      light: "浅色",
      dark: "深色",
      footnote: "自动跟随系统深浅色，装好即生效，无需刷新。",
    };
    const ZH = {
      nav: "樱桃皮肤",
      title: "樱桃皮肤",
      desc: "把界面排成 Cherry Studio 的样子：最左一条图标栏，右侧是列表和对话两块面板，配合樱桃红点缀。",
      light: "浅色",
      dark: "深色",
      footnote: "自动跟随系统深浅色，装好即生效，无需刷新。",
    };
    const EN = {
      nav: "Cherry Skin",
      title: "Cherry Skin",
      desc: "Lays the UI out like Cherry Studio: a slim icon rail on the far left, then a list panel and a chat panel, with a cherry-red accent.",
      light: "Light",
      dark: "Dark",
      footnote: "Follows the system light/dark automatically. On by default, no refresh needed.",
    };

    /* ---------- 图标（16 网格，currentColor 描边） ---------- */
    const ICON = {
      sparkle: '<path d="M7 4 C7.5 7.25 8.75 8.5 12 9 C8.75 9.5 7.5 10.75 7 14 C6.5 10.75 5.25 9.5 2 9 C5.25 8.5 6.5 7.25 7 4 Z"/><path d="M12 1.75 C12.225 3.212 12.787 3.775 14.25 4 C12.787 4.225 12.225 4.787 12 6.25 C11.775 4.787 11.213 4.225 9.75 4 C11.213 3.775 11.775 3.212 12 1.75 Z"/>',
      chat: '<path d="M6.3 13.15 A5.75 5.75 0 1 0 2.85 9.7 L2.25 13.75 Z"/>',
      clock: '<circle cx="8" cy="8" r="6"/><path d="M8 4.75 L8 8 L10.5 9.5"/>',
      translate: '<line x1="5" y1="2" x2="5" y2="3.5"/><line x1="2" y1="3.5" x2="8" y2="3.5"/><line x1="2.5" y1="9" x2="6.5" y2="5.25"/><line x1="3.25" y1="5.75" x2="4.565" y2="7.065"/><rect x="6.75" y="6.75" width="7.5" height="7.5" rx="2"/><path d="M8.75 12.25 L10.5 8.5 L12.25 12.25"/><line x1="9.375" y1="11" x2="11.625" y2="11"/>',
      puzzle: '<path d="M2.5 4.75 H5.25 A1.75 1.75 0 1 1 8.25 4.75 H11.25 V7.5 A1.75 1.75 0 1 1 11.25 10.5 V13.5 H2.5 Z"/>',
      file: '<path d="M5.25 2 L9 2 L12.75 5.75 L12.75 12 C12.75 13.105 11.855 14 10.75 14 L5.25 14 C4.145 14 3.25 13.105 3.25 12 L3.25 4 C3.25 2.895 4.145 2 5.25 2 Z"/><path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75"/><line x1="5.5" y1="5.75" x2="7" y2="5.75"/><line x1="5.5" y1="8.5" x2="10.5" y2="8.5"/><line x1="5.5" y1="11" x2="10.5" y2="11"/>',
      search: '<circle cx="7" cy="7" r="4.4"/><line x1="10.4" y1="10.4" x2="13.5" y2="13.5"/>',
      layout: '<rect x="2.4" y="3.2" width="11.2" height="9.6" rx="2"/><line x1="6.4" y1="3.2" x2="6.4" y2="12.8"/>',
    };

    function svg(inner, size, sw) {
      return '<svg viewBox="0 0 16 16" width="' + size + '" height="' + size +
        '" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.4) +
        '" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
    }

    const RAIL = [
      { act: "newSession", icon: "sparkle", label: "新对话", active: true },
      { act: "session", icon: "chat", label: "会话" },
      { act: "nav", icon: "clock", label: "自动化任务", nav: ["自动化任务", "定时任务"] },
      { act: "menu", icon: "translate", label: "更多", nav: [] },
      { act: "nav", icon: "puzzle", label: "插件", nav: ["插件", "Plugins", "Plugin"] },
      { act: "nav", icon: "file", label: "工作台", nav: ["工作台", "文档"] },
    ];

    const CSS = `
/* ================= 0. 令牌（把界面拆成 底部 chrome / 内容面板 两层） ================= */
body[data-cherry-skin] {
  --cherry-rail: 48px;
  --cherry-tab-h: 46px;
  --cherry-gap: 8px;
  --cherry-radius: 12px;
  --cherry-chrome: #f1f1f1;
  --cherry-content: #ffffff;
  --cherry-content-2: #ffffff;
  --cherry-input: #f6f6f6;
  --cherry-bubble: #f2f2f2;
  --cherry-tab-active: #e2e2e2;
  --cherry-accent: #f0503f;
  --cherry-accent-hover: #d8402f;
  --cherry-divider: rgba(20, 20, 25, 0.08);
  --cherry-icon: #7d7d84;
  background: var(--cherry-chrome) !important;
}
body[data-cherry-skin][data-ds-dark-theme] {
  --cherry-chrome: #373639;
  --cherry-content: #171717;
  --cherry-content-2: #1a1a1a;
  --cherry-input: #232324;
  --cherry-bubble: #242426;
  --cherry-tab-active: #454548;
  --cherry-accent: #ff5a4d;
  --cherry-accent-hover: #ff7767;
  --cherry-divider: rgba(255, 255, 255, 0.07);
  --cherry-icon: #a6a6ac;
  /* 自足深色令牌：即使宿主主题引擎未及时切换，皮肤也强制整套深色（跟随系统兜底） */
  --dsw-alias-bg-base: var(--dsw-static-neutral-bluish-950);
  --dsw-alias-bg-layer-1: var(--dsw-static-neutral-bluish-875);
  --dsw-alias-bg-layer-2: var(--dsw-static-neutral-bluish-850);
  --dsw-alias-bg-layer-3: var(--dsw-static-neutral-bluish-800);
  --dsw-alias-bg-overlay: var(--dsw-static-neutral-bluish-700);
  --dsw-alias-label-primary: var(--dsw-static-neutral-bluish-50);
  --dsw-alias-label-secondary: var(--dsw-static-neutral-bluish-300);
  --dsw-alias-label-tertiary: var(--dsw-static-neutral-bluish-400);
  --dsw-alias-label-caption: var(--dsw-static-neutral-bluish-600);
  --dsw-alias-label-dimmed: var(--dsw-static-neutral-bluish-200);
  --dsw-alias-border-l1: #ffffff0f;
  --dsw-alias-border-l2: #ffffff1f;
  --dsw-alias-border-l3: #ffffff29;
  --dsw-alias-border-l4: #fff3;
  --dsw-alias-brand-primary: var(--dsw-static-neutral-bluish-50);
  --dsw-alias-button-info-fill: var(--dsw-static-deepseek-400);
  --dsw-alias-state-business-primary: var(--dsw-static-deepseek-400);
  --dsw-alias-interactive-bg-hover: #ffffff14;
  --dsw-alias-card-fill: var(--dsw-static-neutral-850);
  --dsw-alias-card-fill-hover: var(--dsw-static-neutral-800);
  --dsw-alias-markdown-code-block: var(--dsw-static-neutral-bluish-900);
  --dsw-alias-markdown-code-block-banner: var(--dsw-static-neutral-bluish-850);
  --dsw-alias-markdown-inline-code: var(--dsw-static-neutral-800);
  --dsw-alias-scrollbar-bg-l1: var(--dsw-static-neutral-700);
  --dsw-alias-scrollbar-bg-l2: var(--dsw-static-neutral-700);
  --dsw-alias-scrollbar-hover-l1: var(--dsw-static-neutral-600);
  --dsw-alias-scrollbar-hover-l2: var(--dsw-static-neutral-600);
  --dsw-specific-input-major: var(--dsw-static-neutral-bluish-850);
  --dsw-specific-sidebar-fill: var(--dsw-static-neutral-bluish-900);
  --dsw-specific-bubble: var(--dsw-static-neutral-bluish-850);
  --dsw-specific-sidebar-nav-item-active: var(--dsw-static-neutral-bluish-750);
  --dsw-elevation-stroke-color: var(--dsw-alias-border-l4);
}

/* ================= 1. 外框：留出左侧图标栏，底色用 chrome ================= */
body[data-cherry-skin] div:has(> [data-rightbar-col]) {
  box-sizing: border-box !important;
  padding: var(--cherry-tab-h) var(--cherry-gap) var(--cherry-gap) var(--cherry-rail) !important;
  gap: 0 !important;
  background: var(--cherry-chrome) !important;
  overflow: hidden !important;
  grid-template-columns: var(--cherry-sidebar-w, 240px) minmax(0px, 1fr) minmax(0px, var(--cherry-rb-w, 0px)) !important;
}

/* ================= 1b. 顶部浏览器式标签栏（外壳） ================= */
.cherry-tabbar {
  position: fixed;
  left: var(--cherry-rail); right: 0; top: 0; height: var(--cherry-tab-h);
  z-index: 26;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 12px 0 64px;
  box-sizing: border-box;
  background: var(--cherry-chrome);
  -webkit-app-region: drag;
  font-family: inherit;
}
.cherry-tabbar__tabs {
  display: flex; align-items: center; gap: 8px;
  min-width: 0; height: 100%;
  flex: 1 1 auto;
  -webkit-app-region: no-drag;
}
.cherry-tab {
  display: flex; align-items: center; gap: 8px;
  height: 28px; max-width: 240px;
  padding: 0 8px 0 10px;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.cherry-tab--active {
  background: var(--cherry-tab-active);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.cherry-tab__emoji { font-size: 15px; line-height: 1; flex: 0 0 auto; }
.cherry-tab__label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cherry-tab__close {
  width: 16px; height: 16px; flex: 0 0 auto;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: 5px;
  background: transparent; color: inherit; opacity: 0.55; cursor: pointer;
  font-size: 10px; line-height: 1;
}
.cherry-tab__close:hover { opacity: 1; background: color-mix(in srgb, var(--cherry-icon) 18%, transparent); }
.cherry-tab__add {
  width: 26px; height: 26px; flex: 0 0 auto;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: 7px;
  background: transparent; color: var(--cherry-icon);
  font-size: 17px; line-height: 1; cursor: pointer;
}
.cherry-tab__add:hover { background: color-mix(in srgb, var(--cherry-icon) 16%, transparent); color: var(--dsw-alias-label-primary); }
.cherry-tabbar__right { display: flex; align-items: center; gap: 2px; -webkit-app-region: no-drag; }
.cherry-tabbar__btn {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: 7px;
  background: transparent; color: var(--cherry-icon); cursor: pointer;
}
.cherry-tabbar__btn:hover { background: color-mix(in srgb, var(--cherry-icon) 16%, transparent); color: var(--dsw-alias-label-primary); }
/* 会话区原来的「对话/记忆/技能…」视图行，移植到顶栏：镜像按钮，点击转派到原生标签 */
.cherry-viewtabs {
  display: flex; align-items: center; gap: 2px; justify-content: flex-end;
  min-width: 0; flex: 1 1 auto; overflow: hidden; height: 100%;
  -webkit-app-region: no-drag;
}
.cherry-viewtab {
  display: inline-flex; align-items: center;
  height: 26px; padding: 0 10px; max-width: 168px;
  border: 0; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px; line-height: 1; white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis; cursor: pointer;
  flex: 0 0 auto;
}
.cherry-viewtab:hover { background: color-mix(in srgb, var(--cherry-icon) 12%, transparent); color: var(--dsw-alias-label-primary); }
.cherry-viewtab.is-active { background: var(--cherry-tab-active); color: var(--cherry-accent); font-weight: 600; }
.cherry-native-tabs-hidden { display: none !important; }
body[data-cherry-enum] [role="menu"], body[data-cherry-enum] [data-radix-popper-content-wrapper] { visibility: hidden !important; opacity: 0 !important; }
body[data-cherry-skin] [data-conversation-tabs] { display: none !important; }
body[data-cherry-skin] :has(> [data-conversation-tabs]) { display: none !important; }
/* 折叠左侧会话列表 + 手动拖宽手柄 */
body[data-cherry-collapsed] div:has(> [data-rightbar-col]) {
  grid-template-columns: 0px minmax(0px, 1fr) minmax(0px, var(--cherry-rb-w, 0px)) !important;
}
body[data-cherry-collapsed] [class*="sidebarCol"] { overflow: hidden !important; }
body[data-cherry-collapsed] .cherry-resizer { display: none !important; }
.cherry-tabbar__collapse { margin-right: 4px; }
.cherry-resizer {
  position: fixed; width: 10px; z-index: 35; cursor: col-resize;
  background: transparent; -webkit-app-region: no-drag;
}
/* 右侧栏：隐藏宿主左栏手柄（用自建左拖宽），右栏手柄对齐到真实边界 */
body[data-cherry-skin] [data-side="sidebar"] { display: none !important; }
body[data-cherry-skin] [data-side="rightbar"] { margin-left: -56px !important; }

/* ================= 2. 两块内容面板：列表 + 对话，平铺、细分割线 ================= */
body[data-cherry-skin] [class*="sidebarCol"] {
  margin: 0 !important;
  background: var(--cherry-content-2) !important;
  background-image: none !important;
  border: 0 !important;
  border-right: 0.5px solid var(--cherry-divider) !important;
  border-radius: var(--cherry-radius) 0 0 var(--cherry-radius) !important;
  box-shadow: none !important;
  overflow: hidden !important;
}
body[data-cherry-skin] [class*="centerCol"] {
  margin: 0 !important;
  background: var(--cherry-content) !important;
  border: 0 !important;
  border-left: 0 !important;
  border-radius: 0 var(--cherry-radius) var(--cherry-radius) 0 !important;
  box-shadow: none !important;
  overflow: hidden !important;
  --dsw-alias-bg-base: var(--cherry-content);
  --dsw-radius-panel: 10px;
}
body[data-cherry-skin] [data-rightbar-col] {
  margin: 0 !important;
  background: var(--cherry-content) !important;
  border: 0 !important;
  border-left: 0.5px solid var(--cherry-divider) !important;
  border-radius: 0 var(--cherry-radius) var(--cherry-radius) 0 !important;
  box-shadow: none !important;
  overflow: hidden !important;
  --dsw-alias-bg-base: var(--cherry-content);
}
/* 右侧栏展开（列表未折叠）时：会话面板右侧改直角，与外框右侧圆角拼接 */
body[data-cherry-skin][data-cherry-rb-open]:not([data-cherry-collapsed]) [class*="centerCol"] {
  border-radius: 0 !important;
}
/* 右侧栏内部的面板/分栏随外框裁成圆角 */
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-pane],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-column],
body[data-cherry-skin] [data-dockkit-host="dock"] {
  border-radius: calc(var(--cherry-radius) - 2px) !important;
  overflow: hidden !important;
}
/* 折叠左列表后，会话面板成为最左块：补左上/左下圆角（右侧栏开着时右边保持直角拼接） */
body[data-cherry-collapsed] [class*="centerCol"] {
  border-radius: var(--cherry-radius) 0 0 var(--cherry-radius) !important;
}
body[data-cherry-collapsed]:not([data-cherry-rb-open]) [class*="centerCol"] {
  border-radius: var(--cherry-radius) !important;
}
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
  left: 0; top: 0; bottom: 0;
  width: var(--cherry-rail);
  z-index: 30;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 56px 0 14px;
  box-sizing: border-box;
  background: var(--cherry-chrome);
  color: var(--cherry-icon);
  -webkit-app-region: no-drag;
  font-family: inherit;
}
.cherry-rail__btn {
  width: 34px; height: 34px;
  display: grid; place-items: center;
  border: 0; padding: 0;
  border-radius: 9px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: background-color 120ms ease-out, color 120ms ease-out;
}
.cherry-rail__btn:hover {
  background: color-mix(in srgb, var(--cherry-icon) 16%, transparent);
  color: var(--dsw-alias-label-primary);
}
.cherry-rail__btn.is-active {
  background: color-mix(in srgb, var(--cherry-accent) 15%, transparent);
  color: var(--cherry-accent);
}
.cherry-rail__btn svg, .cherry-rail__btn img { width: 18px; height: 18px; display: block; }
.cherry-rail__btn > span { display: inline-flex; align-items: center; justify-content: center; }
.cherry-rail__btn > span > svg { width: 18px; height: 18px; }
.cherry-rail__btn--new { color: var(--cherry-accent); }
.cherry-rail__sep {
  width: 22px; height: 1px; margin: 3px 0 5px; flex: 0 0 auto;
  background: color-mix(in srgb, var(--cherry-icon) 24%, transparent);
}
.cherry-rail__spacer { flex: 1 1 auto; }
.cherry-rail__avatar {
  width: 26px; height: 26px; min-width: 26px; flex: 0 0 auto;
  aspect-ratio: 1 / 1;
  border-radius: 9999px !important; overflow: hidden; border: 0; padding: 0;
  display: grid; place-items: center; cursor: pointer;
  background: color-mix(in srgb, var(--cherry-icon) 20%, transparent);
  color: var(--dsw-alias-label-primary); font-size: 13px; font-weight: 600;
  transition: box-shadow 120ms ease-out;
}
.cherry-rail__avatar img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 9999px !important; }
.cherry-rail__avatar:hover { box-shadow: 0 0 0 2px color-mix(in srgb, var(--cherry-accent) 50%, transparent); }

/* 头像已搬到图标栏底部，隐藏侧栏底部重复的账户行（含 settingsArea 里的账户头像） */
body[data-cherry-skin] [class*="footerActions"] {
  display: none !important;
}
body[data-cherry-skin] [class*="anchor"]:has([class*="avatar"]) {
  display: none !important;
}
body[data-cherry-skin] [class*="settingsArea"] {
  display: none !important;
}

/* 侧栏里被搬到图标栏的功能区、品牌行、顶部折叠按钮：全部隐藏 */
body[data-cherry-skin] [class*="panelList"] {
  display: none !important;
}
body[data-cherry-skin] [class*="topStrip"] {
  display: none !important;
}
body[data-cherry-skin] [class*="logoRow"] {
  display: none !important;
}
body[data-cherry-skin] [class*="newSession"] {
  display: none !important;
}
/* 工作区标题上方留白收紧 */
body[data-cherry-skin] [data-sidebar-workspace-header] {
  margin-top: -6px !important;
}
body[data-cherry-skin] [class*="sidebarCol"] [class*="scrollArea"] {
  grid-template-rows: 2px max-content 2px max-content !important;
}

/* 恢复原生「搜索会话」按钮：工作区标题行右侧放大镜（未展开固定 28px，展开时铺满） */
body[data-cherry-skin] [class*="searchSlot"]:not([class*="searchSlotExpanded"]) {
  flex: 0 0 28px !important;
  width: 28px !important;
  min-width: 28px !important;
  max-width: 28px !important;
  margin-left: auto !important;
  overflow: visible !important;
}
body[data-cherry-skin] [class*="searchButton"] {
  display: inline-flex !important;
  opacity: 1 !important;
  visibility: visible !important;
  pointer-events: auto !important;
}

/* ================= 4. 对话标题：头像 + 名字 ================= */
body[data-cherry-skin] [class*="titleCluster"] {
  display: flex !important;
  align-items: center !important;
  gap: 9px !important;
}
body[data-cherry-skin] [class*="crumbCurrent"] {
  font-weight: 600 !important;
  font-size: 14px !important;
  color: var(--dsw-alias-label-primary) !important;
}
/* 隐藏 DSH 自带的“创建模式”小标签；标题后不再显示模型分组名 */
body[data-cherry-skin] header[data-window-drag] [class*="headerActions"] {
  display: none !important;
}
/* 顶栏一条拖拽用的空白，顺带让左侧图标栏与标签栏底色连成一片 */
body[data-cherry-skin] [class*="leadingSeat"] {
  display: none !important;
}

/* ================= 5. 视图标签：改成小圆角胶囊，激活态樱桃红 ================= */
body[data-cherry-skin] [data-conversation-tabs] [role="tab"] {
  border-radius: 8px !important;
  padding: 4px 10px !important;
  margin: 0 2px !important;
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

/* 会话区标题行：高度 40px，去掉下面的横线（仅会话标题行，避免影响插件页 header） */
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) {
  min-height: 40px !important;
  height: 40px !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  align-items: center !important;
  border-bottom: none !important;
}
body[data-cherry-skin] header[data-window-drag]:has([class*="titleCluster"]) [class*="titleRow"] {
  min-height: 0 !important;
}

/* ================= 6. 输入区：贴合内容底色 + 圆角卡 + 樱桃发送键 ================= */
body[data-cherry-skin] [data-composer-seat] {
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 0, var(--cherry-content) 28px) !important;
  --dsw-radius-panel: 16px;
  --dsw-specific-input-major: var(--cherry-input);
  --dsw-alias-button-info-fill: var(--cherry-accent);
  --dsw-alias-button-info-hover: var(--cherry-accent-hover);
  --dsw-alias-state-business-primary: var(--cherry-accent);
}

/* ================= 7. 用户气泡：中性灰圆泡 ================= */
body[data-cherry-skin] [data-message-bubble] {
  background: var(--cherry-bubble) !important;
  border: 0 !important;
  border-radius: 16px !important;
  padding: 9px 14px !important;
  box-shadow: none !important;
}

/* ================= 7b. 助手消息：头像 + 名字 ================= */
body[data-cherry-skin] [data-chat-flow-kind="assistant-step"][data-cherry-head]::before {
  content: "🍑   卡皮巴拉小助手";
  display: block;
  margin: 8px 0 8px;
  font-size: 13px;
  line-height: 18px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  letter-spacing: 0.2px;
}

/* ================= 7c. 用户消息：右侧青色头像 ================= */
body[data-cherry-skin] [data-chat-flow-kind="user"] [class*="userStack"] {
  position: relative;
}
body[data-cherry-skin] [data-chat-flow-kind="user"] [class*="userStack"]::after {
  content: "我";
  position: absolute;
  right: -38px;
  bottom: 1px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #46b496;
  color: #ffffff;
  font-size: 12px;
  line-height: 26px;
  font-weight: 600;
  text-align: center;
}
/* 消息行右侧留出头像位，避免被裁 */
body[data-cherry-skin] [data-chat-flow-kind="user"] {
  padding-right: 34px;
}

/* ================= 8. 设置面板介绍卡 ================= */
.cherry-sec { display: flex; flex-direction: column; gap: 14px; padding: 2px 0; }
.cherry-sec__head { display: flex; flex-direction: column; gap: 6px; }
.cherry-sec__title { margin: 0; font-size: 16px; line-height: 22px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.cherry-sec__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.cherry-swatches { display: flex; gap: 12px; }
.cherry-swatch { position: relative; flex: 1; min-width: 0; height: 86px; border-radius: 10px; border: 0.5px solid var(--dsw-alias-border-l2); overflow: hidden; display: block; }
.cherry-swatch__canvas { position: absolute; inset: 0; }
.cherry-swatch__rail { position: absolute; left: 0; top: 0; bottom: 0; width: 16px; }
.cherry-swatch__surface { position: absolute; left: 24px; top: 12px; right: 12px; bottom: 12px; border-radius: 6px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.10); }
.cherry-swatch__label { position: absolute; left: 24px; bottom: 6px; font-size: 11px; line-height: 15px; color: rgba(130, 130, 130, 0.95); }
.cherry-swatch--light .cherry-swatch__rail { background: #f1f1f1; }
.cherry-swatch--light .cherry-swatch__surface { background: #ffffff; }
.cherry-swatch--light .cherry-swatch__canvas { background: #e7e7e7; }
.cherry-swatch--dark .cherry-swatch__rail { background: #373639; }
.cherry-swatch--dark .cherry-swatch__surface { background: #171717; }
.cherry-swatch--dark .cherry-swatch__canvas { background: #101010; }
.cherry-sec__foot { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }
`;

    let railEl = null;

    function clearPaint() {
      const body = document.body;
      if (!body) return;
      body.removeAttribute(SKIN_ATTR);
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

    function SkinSection(props) {
      const t = props.t;
      return React.createElement(
        "div",
        { className: "cherry-sec" },
        React.createElement(
          "div",
          { className: "cherry-sec__head" },
          React.createElement("h2", { className: "cherry-sec__title" }, t("title")),
          React.createElement("p", { className: "cherry-sec__desc" }, t("desc"))
        ),
        React.createElement(
          "div",
          { className: "cherry-swatches" },
          React.createElement(
            "div",
            { className: "cherry-swatch cherry-swatch--light" },
            React.createElement("span", { className: "cherry-swatch__canvas" }),
            React.createElement("span", { className: "cherry-swatch__rail" }),
            React.createElement("span", { className: "cherry-swatch__surface" }),
            React.createElement("span", { className: "cherry-swatch__label" }, t("light"))
          ),
          React.createElement(
            "div",
            { className: "cherry-swatch cherry-swatch--dark" },
            React.createElement("span", { className: "cherry-swatch__canvas" }),
            React.createElement("span", { className: "cherry-swatch__rail" }),
            React.createElement("span", { className: "cherry-swatch__surface" }),
            React.createElement("span", { className: "cherry-swatch__label" }, t("dark"))
          )
        ),
        React.createElement("p", { className: "cherry-sec__foot" }, t("footnote"))
      );
    }

    function findNavButton(labels) {
      const nodes = document.querySelectorAll('button[class*="panelRow"], [class*="panelEntry"] button');
      for (let i = 0; i < nodes.length; i++) {
        const b = nodes[i];
        const txt = (b.getAttribute("aria-label") || b.textContent || "").trim();
        if (!txt) continue;
        for (let j = 0; j < labels.length; j++) {
          const want = labels[j];
          if (want && want.trim() && txt.indexOf(want) !== -1) return b;
        }
      }
      return null;
    }

    let railObserver = null;
    let railBuildTimer = null;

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
      const btns = railEl.querySelectorAll(".cherry-rail__panel");
      for (let i = 0; i < btns.length; i++) {
        const entry = entries[i];
        btns[i].classList.toggle("is-active", entry ? panelActive(entry) : false);
      }
    }

    const PLUS_SVG = '<svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M8 3.2v9.6M3.2 8h9.6"/></svg>';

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

    function nudgeAccountMenu() {
      let tries = 0;
      const fix = function () {
        tries++;
        let item = null;
        const nodes = document.querySelectorAll('button,[role="menuitem"],[role="button"],div,span,a');
        for (let i = 0; i < nodes.length; i++) {
          const el = nodes[i];
          if (el.childElementCount === 0 && (el.textContent || "").trim() === "\u9000\u51fa\u767b\u5f55") { item = el; break; }
        }
        if (item) {
          let pop = null, n = item;
          while (n && n !== document.body) {
            const cs = getComputedStyle(n);
            if (cs.position === "fixed" || cs.position === "absolute") {
              const r = n.getBoundingClientRect();
              if (r.width > 0 && r.width < 700 && r.height > 0 && r.height < 900) pop = n;
            }
            n = n.parentElement;
          }
          if (pop) {
            const host = railEl || document.querySelector(".cherry-rail");
            const rr = host ? host.getBoundingClientRect() : { right: 56 };
            pop.style.setProperty("position", "fixed", "important");
            pop.style.setProperty("left", Math.round(rr.right + 8) + "px", "important");
            pop.style.setProperty("bottom", "60px", "important");
            pop.style.setProperty("top", "auto", "important");
            pop.style.setProperty("right", "auto", "important");
            pop.style.setProperty("transform", "none", "important");
            pop.style.setProperty("margin", "0", "important");
            return;
          }
        }
        if (tries < 25) setTimeout(fix, 40);
      };
      setTimeout(fix, 50);
    }

    function buildFootAvatar() {
      const wrap = document.createElement("button");
      wrap.type = "button";
      wrap.className = "cherry-rail__avatar";
      wrap.title = "设置";
      wrap.setAttribute("aria-label", "设置");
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
        // 直接进入设置页。优先点真正的设置触发按钮；否则走账户菜单，并在菜单出现的同一帧把整个弹出层隐藏，避免右上角弹窗。
        const direct = document.querySelector('button[aria-label="\u8bbe\u7f6e"][aria-haspopup="dialog"]');
        if (direct) { try { direct.click(); } catch (e) { /* ignore */ } return; }
        const trigger = document.querySelector('[class*="settingsArea"] button, [class*="settingsArea"] [role="button"]');
        if (!trigger) return;
        const findLeaf = function (txt, scope) {
          const root = scope || document;
          const nodes = root.querySelectorAll('div,span,a,button,[role="menuitem"]');
          for (let i = 0; i < nodes.length; i++) {
            const el = nodes[i];
            if (el.childElementCount === 0 && (el.textContent || "").trim() === txt) return el;
          }
          return null;
        };
        const hideMenuRoot = function () {
          const leaf = findLeaf("\u9000\u51fa\u767b\u5f55") || findLeaf("\u610f\u89c1\u53cd\u9988") || findLeaf("\u8bbe\u7f6e");
          if (!leaf) return null;
          let root = leaf;
          while (root && root.parentElement && root.parentElement !== document.body) root = root.parentElement;
          if (root && root !== document.body) root.style.setProperty("display", "none", "important");
          return root;
        };
        let done = false, mo = null;
        const finish = function () {
          if (done) return;
          const root = hideMenuRoot();
          if (!root) return;
          done = true;
          if (mo) { try { mo.disconnect(); } catch (e) { /* ignore */ } mo = null; }
          const leaf = findLeaf("\u8bbe\u7f6e", root) || findLeaf("\u8bbe\u7f6e");
          if (leaf) { try { leaf.click(); } catch (e) { /* ignore */ } }
        };
        try {
          mo = new MutationObserver(function () { finish(); });
          mo.observe(document.body, { childList: true, subtree: true });
        } catch (e) { mo = null; }
        trigger.click();
        setTimeout(finish, 300);
        setTimeout(function () { if (mo) { try { mo.disconnect(); } catch (e) { /* ignore */ } mo = null; } }, 2000);
      });
      return wrap;
    }

    function refreshFootAvatar() {
      if (!railEl) return;
      const btn = railEl.querySelector(".cherry-rail__avatar");
      if (!btn || btn.querySelector("img")) return;
      applyAvatarImage(btn, findAvatarImg());
    }

    function buildRail() {
      if (!railEl) return false;
      const entries = panelEntries();
      if (!entries.length) return false;
      railEl.innerHTML = "";

      // 第一个：新会话
      const ns = document.createElement("button");
      ns.type = "button";
      ns.className = "cherry-rail__btn cherry-rail__btn--new";
      ns.title = "新会话";
      ns.setAttribute("aria-label", "新会话");
      ns.innerHTML = PLUS_SVG;
      ns.addEventListener("click", function (e) {
        e.preventDefault(); e.stopPropagation();
        const target = document.querySelector('button[class*="newSession"]')
          || document.querySelector('[class*="newSessionRow"] button')
          || document.querySelector('button[aria-label="新建会话"]')
          || document.querySelector('button[aria-label*="新会话"]');
        if (target && typeof target.click === "function") target.click();
      });
      railEl.appendChild(ns);

      const sep = document.createElement("div");
      sep.className = "cherry-rail__sep";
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
        if (label) { b.title = label; b.setAttribute("aria-label", label); }
        if (iconEl) b.innerHTML = iconEl.innerHTML || iconEl.outerHTML;
        b.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (srcBtn && typeof srcBtn.click === "function") srcBtn.click();
          setTimeout(syncRailActive, 120);
        });
        railEl.appendChild(b);
      }

      const spacer = document.createElement("div");
      spacer.className = "cherry-rail__spacer";
      railEl.appendChild(spacer);
      railEl.appendChild(buildFootAvatar());

      return railEl.querySelectorAll(".cherry-rail__panel").length > 0;
    }

    function attachRailObserver() {
      const list = document.querySelector('[class*="panelList"]');
      if (!list || typeof MutationObserver === "undefined") return;
      try {
        railObserver = new MutationObserver(function () { syncRailActive(); });
        railObserver.observe(list, { subtree: true, attributes: true, attributeFilter: ["class", "aria-current"], childList: true });
      } catch (error) { /* ignore */ }
    }

    function mountRail() {
      if (railEl || !document.body) return;
      const rail = document.createElement("div");
      rail.className = "cherry-rail";
      rail.setAttribute("role", "navigation");
      rail.setAttribute("aria-label", "功能");
      document.body.appendChild(rail);
      railEl = rail;
      const attempt = function () {
        if (!railEl) return;
        if (buildRail()) {
          syncRailActive();
          attachRailObserver();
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
      if (railBuildTimer) { try { clearTimeout(railBuildTimer); } catch (error) { /* ignore */ } railBuildTimer = null; }
      if (railObserver) {
        try { railObserver.disconnect(); } catch (error) { /* ignore */ }
        railObserver = null;
      }
      if (railEl && railEl.parentNode) railEl.parentNode.removeChild(railEl);
      railEl = null;
    }

    let tabEl = null;
    let tabObserver = null;
    let viewTabObserver = null;
    let viewTabTimers = [];
    let viewTabPoll = null;
    let lastViewSig = "";
    let resizerEl = null;
    let resizerPlaceTimer = null;

    function currentTitle() {
      const el = document.querySelector('[class*="crumbCurrent"]');
      const text = el && el.textContent ? el.textContent.trim() : "";
      return text || "Cherry 助手";
    }

    function mountTabBar() {
      if (tabEl || !document.body) return;
      const bar = document.createElement("div");
      bar.className = "cherry-tabbar";
      bar.innerHTML =
        '<div class="cherry-tabbar__tabs">' +
          '<button type="button" class="cherry-tabbar__btn cherry-tabbar__collapse" aria-label="\u6298\u53E0\u4F1A\u8BDD\u5217\u8868">' + svg(ICON.layout, 16) + '</button>' +
          '<div class="cherry-tab cherry-tab--active">' +
            '<span class="cherry-tab__emoji">🍑</span>' +
            '<span class="cherry-tab__label"></span>' +
          '</div>' +
          '<div class="cherry-viewtabs"></div>' +
        '</div>';
      document.body.appendChild(bar);
      tabEl = bar;
      const label = bar.querySelector(".cherry-tab__label");
      const setLabel = function () {
        if (label) label.textContent = currentTitle();
      };
      setLabel();
      viewTabTimers.push(setInterval(setLabel, 700));
      try {
        const crumbs = document.querySelector('[class*="crumbs"]');
        if (crumbs && typeof MutationObserver !== "undefined") {
          tabObserver = new MutationObserver(setLabel);
          tabObserver.observe(crumbs, { childList: true, subtree: true, characterData: true });
        }
      } catch (error) {
        /* 观察标题失败不影响标签栏 */
      }

      /* 视图行搬到顶栏：对话(原生可见) + 更多会话视图里的(记忆/技能/上下文/待办/Memory Evolve) */
      const viewWrap = bar.querySelector(".cherry-viewtabs");
      let hiddenViews = [];
      let currentView = "\u5BF9\u8BDD";
      let viewSig = "";
      const getMoreBtn = function () {
        return document.querySelector('button[aria-label="\u66F4\u591A\u4F1A\u8BDD\u89C6\u56FE"]')
          || (function () {
            const bs = document.querySelectorAll("button");
            for (let i = 0; i < bs.length; i++) {
              const al = bs[i].getAttribute("aria-label") || "";
              if (al.indexOf("\u66F4\u591A") >= 0 && al.indexOf("\u89C6\u56FE") >= 0) return bs[i];
            }
            return null;
          })();
      };
      const openMoreAndClick = function (label) {
        const more = getMoreBtn();
        if (!more) return;
        // 隐藏「更多会话视图」下拉，避免它在界面右下角闪出弹窗
        try { document.body.setAttribute("data-cherry-enum", ""); } catch (e) { /* ignore */ }
        try { more.click(); } catch (e) { try { document.body.removeAttribute("data-cherry-enum"); } catch (e2) { /* ignore */ } return; }
        setTimeout(function () {
          const items = document.querySelectorAll('[role="menu"] [role="menuitem"]');
          let hit = false;
          for (let i = 0; i < items.length; i++) {
            if ((items[i].textContent || "").trim().indexOf(label) === 0) {
              try { items[i].click(); } catch (e) { /* ignore */ }
              hit = true;
              break;
            }
          }
          // 无论是否命中都关闭菜单，并解除隐藏
          try { document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true })); } catch (e) { /* ignore */ }
          setTimeout(function () { try { document.body.removeAttribute("data-cherry-enum"); } catch (e) { /* ignore */ } }, 60);
          if (hit) { currentView = label; renderViewTabs(); }
        }, 170);
      };
      const VIEW_LABELS = ["\u5BF9\u8BDD", "\u8BB0\u5FC6", "\u6280\u80FD", "\u4E0A\u4E0B\u6587", "\u5F85\u529E", "Memory Evolve"];
      const clickNativeTab = function (label) {
        const src = document.querySelector('[data-conversation-tabs]');
        if (!src) return false;
        const bs = src.querySelectorAll('button');
        for (let i = 0; i < bs.length; i++) {
          if ((bs[i].textContent || "").trim() === label) { try { bs[i].click(); return true; } catch (e) { return false; } }
        }
        return false;
      };
      const renderViewTabs = function () {
        if (!viewWrap) return;
        const src = document.querySelector('[data-conversation-tabs]');
        if (src) {
          const row = src.parentElement;
          if (row && row !== document.body) {
            row.classList.add("cherry-native-tabs-hidden");
            row.style.setProperty("display", "none", "important");
          }
          try { src.style.setProperty("display", "none", "important"); } catch (e) { /* ignore */ }
        }
        const sig = VIEW_LABELS.join("/") + "#" + currentView;
        if (sig === viewSig && viewWrap.childNodes.length) return;
        viewSig = sig;
        const frag = document.createDocumentFragment();
        for (let i = 0; i < VIEW_LABELS.length; i++) {
          const label = VIEW_LABELS[i];
          const m = document.createElement("button");
          m.type = "button"; m.className = "cherry-viewtab"; m.textContent = label; m.title = label;
          if (label === currentView) m.classList.add("is-active");
          (function (lb) {
            m.addEventListener("click", function (ev) {
              ev.stopPropagation();
              currentView = lb;
              if (lb === "\u5BF9\u8BDD") { clickNativeTab(lb); renderViewTabs(); }
              else { renderViewTabs(); openMoreAndClick(lb); }
            });
          })(label);
          frag.appendChild(m);
        }
        viewWrap.innerHTML = "";
        viewWrap.appendChild(frag);
      };

      renderViewTabs();
      viewTabTimers.push(setTimeout(renderViewTabs, 120));
      viewTabTimers.push(setTimeout(renderViewTabs, 500));
      viewTabTimers.push(setTimeout(renderViewTabs, 1200));
      viewTabPoll = setInterval(function () { try { renderViewTabs(); } catch (e) { /* ignore */ } }, 800);
      const collapseBtn = bar.querySelector(".cherry-tabbar__collapse");
      if (collapseBtn) {
        collapseBtn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          const b = document.body;
          if (b.hasAttribute("data-cherry-collapsed")) b.removeAttribute("data-cherry-collapsed");
          else b.setAttribute("data-cherry-collapsed", "");
          setTimeout(placeResizer, 60);
        });
      }
    }

    function unmountTabBar() {
      if (viewTabPoll) { try { clearInterval(viewTabPoll); } catch (e) { /* ignore */ } viewTabPoll = null; }
      for (let i = 0; i < viewTabTimers.length; i++) { try { clearTimeout(viewTabTimers[i]); } catch (e) { /* ignore */ } }
      viewTabTimers = [];
      if (tabObserver) { try { tabObserver.disconnect(); } catch (e) { /* ignore */ } tabObserver = null; }
      if (viewTabObserver) { try { viewTabObserver.disconnect(); } catch (e) { /* ignore */ } viewTabObserver = null; }
      if (tabEl && tabEl.parentNode) tabEl.parentNode.removeChild(tabEl);
      tabEl = null;
    }

    /* ===== 内容区：助手名（用户头像为纯 CSS） ===== */
    let contentObserver = null;
    let contentScrollEl = null;
    let contentRaf = 0;
    let contentRetryTimer = null;

    function decorateContent() {
      const steps = document.querySelectorAll('[data-chat-flow-kind="assistant-step"]');
      const lastByTurn = {};
      for (let i = 0; i < steps.length; i++) {
        const el = steps[i];
        const turn = el.getAttribute("data-chat-turn") || "";
        if ((el.textContent || "").trim()) lastByTurn[turn] = el;
      }
      const marked = document.querySelectorAll("[data-cherry-head]");
      for (let i = 0; i < marked.length; i++) marked[i].removeAttribute("data-cherry-head");
      for (const k in lastByTurn) {
        if (lastByTurn[k]) lastByTurn[k].setAttribute("data-cherry-head", "1");
      }
    }

    function onContentScroll() {
      if (contentRaf) return;
      contentRaf = requestAnimationFrame(function () { contentRaf = 0; decorateContent(); });
    }

    function mountContentHooks() {
      const content = document.querySelector("[data-conversation-content]");
      const scroll = document.querySelector("[data-conversation-scroll]");
      if (content && typeof MutationObserver !== "undefined" && !contentObserver) {
        try {
          contentObserver = new MutationObserver(function () { decorateContent(); });
          contentObserver.observe(content, { childList: true, subtree: true, characterData: true });
        } catch (e) { /* ignore */ }
      }
      if (scroll && !contentScrollEl) {
        contentScrollEl = scroll;
        scroll.addEventListener("scroll", onContentScroll, { passive: true });
      }
      decorateContent();
      if (!content || !scroll) {
        contentRetryTimer = setTimeout(function () { contentRetryTimer = null; mountContentHooks(); }, 500);
      }
    }

    function unmountContentHooks() {
      if (contentRetryTimer) { try { clearTimeout(contentRetryTimer); } catch (e) { /* ignore */ } contentRetryTimer = null; }
      if (contentObserver) { try { contentObserver.disconnect(); } catch (e) { /* ignore */ } contentObserver = null; }
      if (contentScrollEl) { try { contentScrollEl.removeEventListener("scroll", onContentScroll); } catch (e) { /* ignore */ } contentScrollEl = null; }
      if (contentRaf) { try { cancelAnimationFrame(contentRaf); } catch (e) { /* ignore */ } contentRaf = 0; }
      const marked = document.querySelectorAll("[data-cherry-head]");
      for (let i = 0; i < marked.length; i++) marked[i].removeAttribute("data-cherry-head");
    }

    function sidebarWidthPx() {
      const v = getComputedStyle(document.body).getPropertyValue("--cherry-sidebar-w").trim();
      if (v && v.slice(-2) === "px") { const n = parseFloat(v); if (!isNaN(n)) return n; }
      return 240;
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
      document.body.style.setProperty("--cherry-rb-w", val + "px");
      if (val > 0) document.body.setAttribute("data-cherry-rb-open", "");
      else document.body.removeAttribute("data-cherry-rb-open");
    }
    function placeResizer() {
      try { syncRightbarWidth(); } catch (e) { /* ignore */ }
      if (!resizerEl) return;
      if (document.body.hasAttribute("data-cherry-collapsed")) { resizerEl.style.display = "none"; return; }
      const sc = document.querySelector('[class*="sidebarCol"]');
      if (!sc) { resizerEl.style.display = "none"; return; }
      const r = sc.getBoundingClientRect();
      if (r.width < 4) { resizerEl.style.display = "none"; return; }
      resizerEl.style.display = "block";
      resizerEl.style.left = (r.right - 5) + "px";
      resizerEl.style.top = r.top + "px";
      resizerEl.style.height = r.height + "px";
    }
    function mountResizer() {
      if (resizerEl || !document.body) return;
      try { syncRightbarWidth(); } catch (e) { /* ignore */ }
      try {
        const saved = parseFloat(localStorage.getItem("cherrySidebarW") || "");
        if (saved >= 200 && saved <= 480) document.body.style.setProperty("--cherry-sidebar-w", saved + "px");
      } catch (e) { /* ignore */ }
      const el = document.createElement("div");
      el.className = "cherry-resizer";
      el.addEventListener("pointerdown", function (e) {
        e.preventDefault();
        const startX = e.clientX;
        const sc = document.querySelector('[class*="sidebarCol"]');
        const startW = sc ? sc.getBoundingClientRect().width : sidebarWidthPx();
        try { el.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        const move = function (ev) {
          let w = startW + (ev.clientX - startX);
          if (w < 200) w = 200; if (w > 480) w = 480;
          document.body.style.setProperty("--cherry-sidebar-w", Math.round(w) + "px");
          placeResizer();
        };
        const up = function () {
          document.removeEventListener("pointermove", move);
          document.removeEventListener("pointerup", up);
          try { localStorage.setItem("cherrySidebarW", String(Math.round(sidebarWidthPx()))); } catch (err) { /* ignore */ }
          placeResizer();
        };
        document.addEventListener("pointermove", move);
        document.addEventListener("pointerup", up);
      });
      document.body.appendChild(el);
      resizerEl = el;
      placeResizer();
      resizerPlaceTimer = setInterval(placeResizer, 500);
      window.addEventListener("resize", placeResizer);
      // 右侧栏开合/拖宽时宿主会改 frame 内联 grid，实时镜像到 --cherry-rb-w
      try {
        const frame = document.querySelector('div:has(> [data-rightbar-col])');
        if (frame && !frame.__cherryRbo) {
          const mo = new MutationObserver(function () { try { syncRightbarWidth(); } catch (e) { /* ignore */ } });
          mo.observe(frame, { attributes: true, attributeFilter: ["style"] });
          frame.__cherryRbo = mo;
        }
      } catch (e) { /* ignore */ }
    }
    function unmountResizer() {
      if (resizerPlaceTimer) { try { clearInterval(resizerPlaceTimer); } catch (e) { /* ignore */ } resizerPlaceTimer = null; }
      try { window.removeEventListener("resize", placeResizer); } catch (e) { /* ignore */ }
      if (resizerEl && resizerEl.parentNode) resizerEl.parentNode.removeChild(resizerEl);
      resizerEl = null;
    }

    let sysThemeTimer = null;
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
      sysThemeTimer = setInterval(syncSystemTheme, 800);
    }
    function unmountSystemTheme() {
      if (sysThemeTimer) { try { clearInterval(sysThemeTimer); } catch (e) { /* ignore */ } sysThemeTimer = null; }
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

    function apply(ctx) {
      const svc = ctx || {};
      const slots = svc.slots || (svc.services && svc.services.slots) || null;
      const locale = pickLocale(svc) || pickLocale(svc.services);
      const eff = (typeof ctx.effect === "function") ? ctx.effect.bind(ctx) : function (fn) { fn(); };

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
        return function () { clearPaint(); };
      });

      eff(function () { mountRail(); return function () { unmountRail(); }; });
      eff(function () { mountTabBar(); return function () { unmountTabBar(); }; });
      eff(function () { mountContentHooks(); return function () { unmountContentHooks(); }; });
      eff(function () { mountResizer(); return function () { unmountResizer(); }; });
      eff(function () { mountSystemTheme(); return function () { unmountSystemTheme(); }; });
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

    return { inject: ["slots", "locale"], apply };
  }
});
