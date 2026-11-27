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
        '" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.4) +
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
  --cherry-gap: 10px;
  --cherry-radius: 12px;
  --cherry-chrome: #f1f1f1;
  --cherry-content: #ffffff;
  --cherry-content-2: #ffffff;
  --cherry-input: #f6f6f6;
  --cherry-bubble: #f2f2f2;
  --cherry-tab-active: #e2e2e2;
  --cherry-accent: #f0503f;
  --cherry-accent-hover: #d8402f;
  --cherry-divider: rgba(20, 20, 25, 0.24);
  --cherry-icon: #6b6b73;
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
  --cherry-divider: rgba(255, 255, 255, 0.22);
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
  -webkit-app-region: drag;
}
.cherry-tabbar__drag {
  flex: 1 1 auto;
  height: 100%;
  -webkit-app-region: drag;
}
/* 顶栏内只有真正的按钮/标签不可拖，其余整条都可拖动窗口 */
.cherry-tabbar .cherry-tabbar__btn,
.cherry-tabbar .cherry-viewtab,
.cherry-tabbar .cherry-viewtab * {
  -webkit-app-region: no-drag;
}
.cherry-tab {
  display: flex; align-items: center; gap: 5px;
  height: 28px; max-width: 240px;
  padding: 0 8px 0 10px;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  -webkit-app-region: drag;
}
.cherry-tab--active {
  background: var(--cherry-tab-active);
  color: var(--dsw-alias-label-primary);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}
.cherry-tab__emoji { font-size: 15px; line-height: 1; flex: 0 0 auto; display: flex; align-items: center; color: var(--cherry-icon); -webkit-app-region: drag; }
.cherry-tab__emoji svg { display: block; -webkit-app-region: drag; }
.cherry-tab__label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; -webkit-app-region: drag; }
.cherry-tab__close {
  width: 16px; height: 16px; flex: 0 0 auto;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: 8px;
  background: transparent; color: inherit; opacity: 0.55; cursor: pointer;
  font-size: 12px; line-height: 1;
}
.cherry-tab__close:hover { opacity: 1; background: color-mix(in srgb, var(--cherry-icon) 18%, transparent); }
.cherry-tab__add {
  width: 26px; height: 26px; flex: 0 0 auto;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: 8px;
  background: transparent; color: var(--cherry-icon);
  font-size: 15px; line-height: 1; cursor: pointer;
}
.cherry-tab__add:hover { background: color-mix(in srgb, var(--cherry-icon) 16%, transparent); color: var(--dsw-alias-label-primary); }
.cherry-tabbar__right { display: flex; align-items: center; gap: 2px; -webkit-app-region: no-drag; }
.cherry-tabbar__btn {
  width: 28px; height: 28px;
  display: grid; place-items: center;
  border: 0; padding: 0; border-radius: 8px;
  background: transparent; color: var(--cherry-icon); cursor: pointer;
}
.cherry-tabbar__btn:hover { background: color-mix(in srgb, var(--cherry-icon) 16%, transparent); color: var(--dsw-alias-label-primary); }
/* 会话区原来的「对话/记忆/技能…」视图行，移植到顶栏：镜像按钮，点击转派到原生标签 */
.cherry-viewtabs {
  display: flex; align-items: center; gap: 2px; justify-content: flex-end;
  min-width: 0; flex: 1 1 auto; overflow-x: auto; overflow-y: hidden; height: 100%;
  scrollbar-width: none;
  -webkit-app-region: no-drag;
}
.cherry-viewtab {
  display: inline-flex; align-items: center;
  height: 26px; padding: 0 10px; max-width: 168px;
  border: 0; border-radius: 8px; background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px; line-height: 1; white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis; cursor: pointer;
  flex: 0 1 auto;
}
.cherry-viewtab:hover { background: color-mix(in srgb, var(--cherry-icon) 12%, transparent); color: var(--dsw-alias-label-primary); }
.cherry-viewtab.is-active { background: var(--cherry-tab-active); color: var(--dsw-alias-label-primary); font-weight: 600; }
.cherry-viewtab.is-active::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: var(--cherry-accent); margin-right: 6px; flex: 0 0 auto; }
.cherry-badge { margin-left: 5px; min-width: 16px; height: 16px; padding: 0 5px; border-radius: 8px; background: var(--cherry-accent); color: #fff; font-size: 10px; line-height: 16px; font-weight: 700; text-align: center; flex: 0 0 auto; }
.cherry-viewtabs::-webkit-scrollbar { display: none; }
.cherry-menu {
  min-width: 148px; padding: 6px;
  background: var(--cherry-content);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: 10px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.16);
  display: flex; flex-direction: column; gap: 2px;
  -webkit-app-region: no-drag;
}
.cherry-menu__item {
  text-align: left; border: 0; background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px; padding: 7px 10px; border-radius: 7px; cursor: pointer;
}
.cherry-menu__item:hover { background: color-mix(in srgb, var(--cherry-icon) 12%, transparent); color: var(--dsw-alias-label-primary); }
.cherry-menu__item.is-active { color: var(--dsw-alias-label-primary); font-weight: 600; }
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
  border: 1px solid var(--cherry-divider) !important;
  border-radius: var(--cherry-radius) 0 0 var(--cherry-radius) !important;
  box-shadow: none !important;
  overflow: hidden !important;
}
body[data-cherry-skin] [class*="centerCol"] {
  margin: 0 !important;
  background: var(--cherry-content) !important;
  border: 1px solid var(--cherry-divider) !important;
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
  border: 0 !important; /* 右侧栏收起(宽0)时不画边框，避免右边多出一条竖线 */
  border-radius: 0 var(--cherry-radius) var(--cherry-radius) 0 !important;
  box-shadow: none !important;
  overflow: hidden !important;
  --dsw-alias-bg-base: var(--cherry-content);
}
/* 右侧栏展开时才给右栏画外框（左为内部隔线、右/上/下为外框） */
body[data-cherry-skin][data-cherry-rb-open] [data-rightbar-col] {
  border: 1px solid var(--cherry-divider) !important;
}
/* 右侧栏展开（列表未折叠）时：会话面板右侧改直角，与外框右侧圆角拼接 */
body[data-cherry-skin][data-cherry-rb-open]:not([data-cherry-collapsed]) [class*="centerCol"] {
  border-radius: 0 !important;
  border-right: 0 !important;
}
/* 右侧栏内部的面板/分栏随外框裁成圆角 */
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-pane],
body[data-cherry-skin] [data-rightbar-col] [data-dockkit-column],
body[data-cherry-skin] [data-dockkit-host="dock"] {
  border-radius: 8px !important;
  overflow: hidden !important;
}
/* 折叠左列表后，会话面板成为最左块：补左上/左下圆角（右侧栏开着时右边保持直角拼接） */
body[data-cherry-collapsed] [class*="centerCol"] {
  border-radius: var(--cherry-radius) 0 0 var(--cherry-radius) !important;
  border-left: 1px solid var(--cherry-divider) !important;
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
  border-radius: 8px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: transform 120ms ease-out, opacity 120ms ease-out;
}
.cherry-rail__btn:hover {
  background: color-mix(in srgb, var(--cherry-icon) 16%, transparent);
  color: var(--dsw-alias-label-primary);
}
.cherry-rail__btn.is-active {
  background: color-mix(in srgb, var(--cherry-icon) 16%, transparent);
  color: var(--dsw-alias-label-primary);
}
.cherry-rail__btn svg, .cherry-rail__btn img { width: 18px; height: 18px; display: block; }
.cherry-rail__btn > span { display: inline-flex; align-items: center; justify-content: center; }
.cherry-rail__btn > span > svg { width: 18px; height: 18px; }
.cherry-rail__btn--new { color: var(--cherry-icon); }
.cherry-rail__btn--new:hover { color: var(--cherry-accent); }
.cherry-rail__sep {
  width: 22px; height: 0.5px; margin: 3px 0 5px; flex: 0 0 auto;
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
  transition: transform 120ms ease-out;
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
  gap: 0 !important;
}
body[data-cherry-skin] [class*="titleCluster"] [class*="crumbs"] {
  margin: 0 0 0 -2px !important;
  padding: 0 !important;
  gap: 0 !important;
}
body[data-cherry-skin] [class*="crumbCurrent"] {
  display: inline-block !important;
  font-weight: 600 !important;
  font-size: 14px !important;
  color: var(--dsw-alias-label-primary) !important;
  letter-spacing: 0.2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 62vw;
}
body[data-cherry-skin] [class*="titleCluster"]::before {
  content: "🍑";
  font-size: 15px !important;
  line-height: 1 !important;
}
/* 只隐藏 DSH 自带的 Agent 预设小标签（创造模式/标准模式等），保留其它插件在头部右侧的功能按钮 */
body[data-cherry-skin] header[data-window-drag] [class*="headerActions"] [class*="nIjNjW_label"] {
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
  border-radius: 12px !important;
  padding: 9px 14px !important;
  box-shadow: none !important;
}

body[data-cherry-skin] [class*="actions"][data-clock] { color: var(--dsw-alias-label-secondary) !important; }

/* ================= 7b. 助手消息：头像 + 名字 ================= */
body[data-cherry-skin] [data-chat-flow-kind="assistant-step"][data-cherry-head]::before {
  content: "🍑   小桃子";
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

/* ================= 7d. 消息气泡操作按钮（复制 / 朗读 / 分支） ================= */
body[data-cherry-skin] .cherry-act {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 6px;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  cursor: pointer;
}
body[data-cherry-skin] .cherry-act:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--cherry-accent);
}
body[data-cherry-skin] .cherry-act svg { width: 16px; height: 16px; }
body[data-cherry-skin] .cherry-act.is-on { color: var(--cherry-accent); }
body[data-cherry-skin] [class*="actions"][data-clock] > button[class*="_action"] { display: none !important; }

/* ================= 8. 设置面板介绍卡 ================= */
/* 会话列表里的文件夹图标：展开的项目用强调色 */
body[data-cherry-skin] [class*="folderActive"],
body[data-cherry-skin] [role="treeitem"][aria-expanded="true"] [class*="folder"] { color: var(--cherry-accent) !important; }
.cherry-sec { display: flex; flex-direction: column; gap: 14px; padding: 2px 0; }
.cherry-sec__head { display: flex; flex-direction: column; gap: 6px; }
.cherry-sec__title { margin: 0; font-size: 15px; line-height: 22px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.cherry-sec__desc { margin: 0; font-size: 13px; line-height: 20px; color: var(--dsw-alias-label-secondary); }
.cherry-swatches { display: flex; gap: 12px; }
.cherry-swatch { position: relative; flex: 1; min-width: 0; height: 86px; border-radius: 8px; border: 0.5px solid var(--dsw-alias-border-l2); overflow: hidden; display: block; }
.cherry-swatch__canvas { position: absolute; inset: 0; }
.cherry-swatch__rail { position: absolute; left: 0; top: 0; bottom: 0; width: 16px; }
.cherry-swatch__surface { position: absolute; left: 24px; top: 12px; right: 12px; bottom: 12px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.10); }
.cherry-swatch__label { position: absolute; left: 24px; bottom: 6px; font-size: 12px; line-height: 16px; color: #6b6b73; }
.cherry-swatch--light .cherry-swatch__rail { background: #f1f1f1; }
.cherry-swatch--light .cherry-swatch__surface { background: #ffffff; }
.cherry-swatch--light .cherry-swatch__canvas { background: #e7e7e7; }
.cherry-swatch--dark .cherry-swatch__rail { background: #373639; }
.cherry-swatch--dark .cherry-swatch__surface { background: #171717; }
.cherry-set { display: flex; flex-direction: column; gap: 8px; margin-top: 6px; }
.cherry-set__row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 34px; }
.cherry-set__label { font-size: 13px; color: var(--dsw-alias-label-primary, #111); }
.cherry-set__seg { display: inline-flex; gap: 2px; background: rgba(120,120,128,0.14); border-radius: 8px; padding: 2px; }
.cherry-set__opt { font-size: 12px; line-height: 24px; padding: 0 12px; border: 0; border-radius: 6px; background: transparent; color: var(--dsw-alias-label-secondary, #666); cursor: pointer; transition: background-color 160ms ease-out, color 160ms ease-out; }
.cherry-set__opt.is-on { background: var(--dsw-alias-bg-base, #fff); color: var(--dsw-alias-label-primary, #111); box-shadow: 0 1px 3px rgba(0,0,0,0.12); }
.cherry-set__switch { position: relative; width: 40px; height: 22px; border-radius: 11px; border: 0; background: rgba(120,120,128,0.30); cursor: pointer; transition: background-color 160ms ease-out; padding: 0; flex: 0 0 auto; }
.cherry-set__switch.is-on { background: var(--cherry-accent, #ee5a4d); }
.cherry-set__knob { position: absolute; top: 2px; left: 2px; width: 18px; height: 18px; border-radius: 50%; background: #fff; transition: transform 160ms ease-out; }
.cherry-set__switch.is-on .cherry-set__knob { transform: translateX(18px); }
body[data-cherry-skin][data-cherry-tabs="off"] .cherry-viewtabs { display: none !important; }
body[data-cherry-skin][data-cherry-actions="off"] .cherry-act { display: none !important; }
body[data-cherry-skin][data-cherry-tick="off"] [class*="_4if9eW_frame"] { display: none !important; }
.cherry-swatch--dark .cherry-swatch__canvas { background: #101010; }
.cherry-sec__foot { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }

/* ===================== 9. 交互质感：过渡 / 按压 / 聚焦 / 完整显示 ===================== */
.cherry-tabbar__btn, .cherry-tab__add, .cherry-rail__btn, .cherry-rail__avatar {
  transition: transform 160ms ease-out, opacity 160ms ease-out;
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
.cherry-viewtab.is-active { box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06); }
body[data-cherry-skin] [data-rightbar-col] { min-width: 0 !important; }
body[data-cherry-skin] [data-rightbar-col] * { min-width: 0; }
body[data-cherry-skin] [data-composer-seat] [contenteditable="true"]:focus,
body[data-cherry-skin] [data-composer-seat] textarea:focus { outline: none; }
.cherry-resizer:focus-visible {
  outline: 2px solid color-mix(in srgb, var(--cherry-accent) 65%, transparent);
  outline-offset: 2px;
}
.cherry-sr-live { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* 会话历史导航刻度条（TurnNavigator）从内容区左侧移到右侧 */
body[data-cherry-skin] ._4if9eW_frame { left: auto !important; right: 12px !important; }
body[data-cherry-skin] ._4if9eW_mark::before {
  left: auto !important;
  right: 0 !important;
  transform-origin: right center !important;
}
body[data-cherry-skin] ._4if9eW_mark:focus-visible::after { inset: 0 0 0 auto !important; }
body[data-cherry-skin] ._4if9eW_preview {
  left: auto !important;
  right: calc(100% + 10px) !important;
}
@media (prefers-reduced-motion: reduce) {
  .cherry-tabbar__btn, .cherry-tab__add, .cherry-rail__btn, .cherry-rail__avatar { transition: none; }
  .cherry-tabbar__btn:active, .cherry-tab__add:active, .cherry-rail__btn:active { transform: none; }
}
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

    const CHERRY_SETTINGS_KEY = "cherrySettings";
    const CHERRY_RADIUS = { sm: "8px", md: "12px", lg: "16px" };
    const CHERRY_RADIUS_LABEL = { sm: "小", md: "中", lg: "大" };
    const CHERRY_ACCENTS = { cherry: "#ee5a4d", coral: "#ff7a59", rose: "#e0457b", indigo: "#4f7cff" };
    const CHERRY_ACCENT_LABEL = { cherry: "樱桃红", coral: "珊瑚", rose: "玫红", indigo: "靛蓝" };
    function loadCherrySettings() {
      const def = { radius: "md", accent: "cherry", tabs: true, actions: true, tick: true };
      try {
        const raw = localStorage.getItem(CHERRY_SETTINGS_KEY);
        if (!raw) return def;
        const o = JSON.parse(raw) || {};
        return {
          radius: CHERRY_RADIUS[o.radius] ? o.radius : def.radius,
          accent: CHERRY_ACCENTS[o.accent] ? o.accent : def.accent,
          tabs: o.tabs !== false,
          actions: o.actions !== false,
          tick: o.tick !== false
        };
      } catch (e) { return def; }
    }
    function saveCherrySettings(s) { try { localStorage.setItem(CHERRY_SETTINGS_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ } }
    function applyCherrySettings(s) {
      try {
        const b = document.body;
        if (!b) return;
        b.setAttribute("data-cherry-tabs", s.tabs ? "on" : "off");
        b.setAttribute("data-cherry-actions", s.actions ? "on" : "off");
        b.setAttribute("data-cherry-tick", s.tick ? "on" : "off");
        b.style.setProperty("--cherry-radius", CHERRY_RADIUS[s.radius] || CHERRY_RADIUS.md);
        b.style.setProperty("--cherry-accent", CHERRY_ACCENTS[s.accent] || CHERRY_ACCENTS.cherry);
      } catch (e) { /* ignore */ }
    }
    function SkinSection(props) {
      const t = props.t;
      const [s, setS] = React.useState(loadCherrySettings());
      const update = function (patch) {
        setS(function (prev) {
          const next = Object.assign({}, prev, patch);
          saveCherrySettings(next);
          applyCherrySettings(next);
          return next;
        });
      };
      const seg = function (label, field, options, fmt) {
        return React.createElement("div", { className: "cherry-set__row" },
          React.createElement("span", { className: "cherry-set__label" }, label),
          React.createElement("div", { className: "cherry-set__seg" },
            options.map(function (opt) {
              const p = {}; p[field] = opt;
              return React.createElement("button", {
                key: opt,
                className: "cherry-set__opt" + (s[field] === opt ? " is-on" : ""),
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
            role: "switch", "aria-checked": s[field] ? "true" : "false",
            onClick: function () { const p = {}; p[field] = !s[field]; update(p); }
          }, React.createElement("span", { className: "cherry-set__knob" }))
        );
      };
      return React.createElement("div", { className: "cherry-sec" },
        React.createElement("div", { className: "cherry-sec__head" },
          React.createElement("h2", { className: "cherry-sec__title" }, t("title")),
          React.createElement("p", { className: "cherry-sec__desc" }, t("desc"))
        ),
        React.createElement("div", { className: "cherry-set" },
          seg("圆角", "radius", ["sm", "md", "lg"], function (o) { return CHERRY_RADIUS_LABEL[o]; }),
          seg("强调色", "accent", ["cherry", "coral", "rose", "indigo"], function (o) { return CHERRY_ACCENT_LABEL[o]; }),
          sw("顶栏视图标签", "tabs"),
          sw("消息操作按钮", "actions"),
          sw("会话导航条", "tick")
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

    const RAIL_MENU_SEL = '[data-radix-popper-content-wrapper],[role="menu"],[role="listbox"],[class*="menu"],[class*="popover"],[class*="dropdown"],[class*="Menu"]';
    function railMenuCandidates() {
      const arr = [];
      let nodes = [];
      try { nodes = document.querySelectorAll(RAIL_MENU_SEL); } catch (e) { return arr; }
      for (let i = 0; i < nodes.length; i++) {
        const el = nodes[i];
        const cs = getComputedStyle(el);
        if (cs.position !== "fixed" && cs.position !== "absolute") continue;
        if (cs.visibility === "hidden" || cs.display === "none" || cs.opacity === "0") continue;
        arr.push(el);
      }
      return arr;
    }
    function repositionRailMenu(anchor, beforeSet) {
      try {
        const r = anchor.getBoundingClientRect();
        const all = railMenuCandidates();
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
      } catch (e) { /* ignore */ }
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
          let beforeSet = null;
          try { beforeSet = new Set(railMenuCandidates()); } catch (err) { beforeSet = null; }
          if (srcBtn && typeof srcBtn.click === "function") srcBtn.click();
          setTimeout(function () { repositionRailMenu(b, beforeSet); }, 90);
          setTimeout(function () { repositionRailMenu(b, beforeSet); }, 260);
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
    let tabLabelClick = null;
    let enumFocusHandler = null;
    let enumVisHandler = null;
    let enumTimer = null;
    let allowRemoveViews = false;
    let memBadgeCount = 0;
    let memBadgeTimer = null;
    function applyMemBadge() {
      const n = memBadgeCount;
      const els = document.querySelectorAll('.cherry-viewtab .cherry-badge');
      for (let i = 0; i < els.length; i++) {
        els[i].textContent = n > 99 ? "99+" : String(n);
        els[i].style.display = n > 0 ? "" : "none";
      }
    }
    function pollMemBadge() {
      try {
        fetch("/memory-evolve/api/badge", { headers: { accept: "application/json" }, credentials: "same-origin" })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) { if (d && typeof d.suggestions !== "undefined") { memBadgeCount = Number(d.suggestions) || 0; applyMemBadge(); } })
          .catch(function () { /* ignore */ });
      } catch (e) { /* ignore */ }
    }
    function mountMemBadge() {
      pollMemBadge();
      if (memBadgeTimer) { try { clearInterval(memBadgeTimer); } catch (e) {} }
      memBadgeTimer = setInterval(pollMemBadge, 15000);
      try { window.addEventListener("dsh-memory-evolve:badge-change", pollMemBadge); window.addEventListener("focus", pollMemBadge); } catch (e) {}
    }
    function unmountMemBadge() {
      if (memBadgeTimer) { try { clearInterval(memBadgeTimer); } catch (e) {} memBadgeTimer = null; }
      try { window.removeEventListener("dsh-memory-evolve:badge-change", pollMemBadge); window.removeEventListener("focus", pollMemBadge); } catch (e) {}
    }
    let resizerEl = null;
    let resizerPlaceTimer = null;

    function workspaceName() {
      try {
        const sel = document.querySelector('[class*="sessionRow"][class*="selected"]');
        if (!sel) return "";
        const grp = sel.closest('[class*="groupSection"]');
        const proj = grp
          ? grp.querySelector('[data-row-key^="workspace:"]')
          : (sel.parentElement && sel.parentElement.querySelector('[data-row-key^="workspace:"]'));
        if (!proj) return "";
        const t = proj.querySelector('[class*="projectText"] [class*="title"]') || proj.querySelector('[class*="title"]');
        const txt = t && t.textContent ? t.textContent.trim() : "";
        return txt;
      } catch (e) {
        return "";
      }
    }

    function currentTitle() {
      const ws = workspaceName();
      if (ws) return ws;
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
            '<span class="cherry-tab__emoji" aria-hidden="true"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.9 4.3a1 1 0 0 1 1-1h3.05a1 1 0 0 1 .78.37l.72.9a1 1 0 0 0 .78.37h5.07a1 1 0 0 1 1 1v6.05a1 1 0 0 1-1 1H2.9a1 1 0 0 1-1-1z"/></svg></span>' +
            '<span class="cherry-tab__label"></span>' +
          '</div>' +
          '<div class="cherry-tabbar__drag"></div>' +
          '<div class="cherry-viewtabs"></div>' +
        '</div>';
      document.body.appendChild(bar);
      tabEl = bar;
      const label = bar.querySelector(".cherry-tab__label");
      const setLabel = function () {
        if (label) label.textContent = currentTitle();
      };
      setLabel();
      viewTabTimers.push(setInterval(setLabel, 250));
      const fastLabel = function () {
        setLabel();
        viewTabTimers.push(setTimeout(setLabel, 60));
        viewTabTimers.push(setTimeout(setLabel, 180));
      };
      tabLabelClick = function (ev) {
        const t = ev.target;
        if (!t || !t.closest) return;
        if (t.closest('[class*="sessionRow"], [class*="projectRow"], [data-row-key], [class*="groupSection"]')) fastLabel();
      };
      try { document.addEventListener("click", tabLabelClick, true); } catch (e) { /* ignore */ }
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
      if (viewWrap) { viewWrap.setAttribute("role", "tablist"); viewWrap.setAttribute("aria-label", "\u4F1A\u8BDD\u89C6\u56FE"); }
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
            if ((items[i].textContent || "").trim().indexOf(label) >= 0) {
              try {
                const el = items[i];
                const r = el.getBoundingClientRect();
                const o = { bubbles: true, cancelable: true, view: window, button: 0, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 };
                el.dispatchEvent(new PointerEvent("pointerdown", o));
                el.dispatchEvent(new MouseEvent("mousedown", o));
                el.dispatchEvent(new PointerEvent("pointerup", o));
                el.dispatchEvent(new MouseEvent("mouseup", o));
                el.dispatchEvent(new MouseEvent("click", o));
              } catch (e) { try { items[i].click(); } catch (e2) { /* ignore */ } }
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
      let PRIMARY_TABS = ["\u5BF9\u8BDD", "\u8BB0\u5FC6", "\u6280\u80FD"];
      let REST_TABS = ["\u4E0A\u4E0B\u6587", "\u5F85\u529E", "Memory Evolve"];
      let ALL_TABS = PRIMARY_TABS.concat(REST_TABS);
      /* 动态发现宿主注册的会话视图（含插件注册的 conversation.view，如「工作流」），自动并入顶栏 */
      const cleanView = function (t) {
        return (t || "")
          .replace(/^\s*[^\p{L}\p{N}]+/u, "")
          .replace(/\s*[（(]\s*\d+\s*[)）]\s*$/u, "")
          .replace(/\s+/g, " ")
          .trim();
      };
      let viewsEnumerated = false;
      const applyDynamicViews = function (list) {
        if (!list || !list.length) return;
        const norm = [];
        for (let i = 0; i < list.length; i++) {
          let l = list[i];
          if (l.indexOf("Memory Evolve") === 0) l = "Memory Evolve";
          if (l && norm.indexOf(l) < 0) norm.push(l);
        }
        const core = ["\u5BF9\u8BDD", "\u8BB0\u5FC6", "\u6280\u80FD"];
        const secondary = ["\u4E0A\u4E0B\u6587", "\u5F85\u529E", "Memory Evolve"];
        const mustHaveCore = core.every(function (c) { return norm.indexOf(c) >= 0; });
        if (!mustHaveCore) return;
        let base;
        if (allowRemoveViews) {
          base = norm.slice();
        } else {
          base = ALL_TABS.slice();
          for (let i = 0; i < norm.length; i++) { if (base.indexOf(norm[i]) < 0) base.push(norm[i]); }
        }
        const primary = [];
        const rest = [];
        for (let i = 0; i < core.length; i++) { if (base.indexOf(core[i]) >= 0) primary.push(core[i]); }
        for (let i = 0; i < base.length; i++) {
          const l = base[i];
          if (primary.indexOf(l) >= 0) continue;
          if (secondary.indexOf(l) >= 0) { rest.push(l); } else { primary.push(l); }
        }
        if (primary.indexOf(currentView) < 0 && rest.indexOf(currentView) < 0) currentView = "\u5BF9\u8BDD";
        PRIMARY_TABS = primary;
        REST_TABS = rest;
        ALL_TABS = primary.concat(rest);
        try { renderViewTabs(); } catch (e) { /* ignore */ }
      };
      const enumerateViews = function () {
        if (viewsEnumerated) return;
        if (document.querySelector('[role="menu"]') && !document.body.hasAttribute("data-cherry-enum")) return;
        const more = getMoreBtn();
        if (!more) { viewsEnumerated = true; return; }
        try { document.body.setAttribute("data-cherry-enum", ""); } catch (e) { /* ignore */ }
        try { more.click(); } catch (e) { try { document.body.removeAttribute("data-cherry-enum"); } catch (e2) { /* ignore */ } viewsEnumerated = true; return; }
        setTimeout(function () {
          const labels = [];
          try {
            const items = document.querySelectorAll('[role="menu"] [role="menuitem"], [role="menuitem"]');
            for (let i = 0; i < items.length; i++) {
              const l = cleanView(items[i].textContent || "");
              if (l && !/\u6D4F\u89C8\u66F4\u591A\u63D2\u4EF6|\u521B\u5EFA\u4F60\u7684\u63D2\u4EF6/.test(l)) labels.push(l);
            }
          } catch (e) { /* ignore */ }
          try {
            const nb = document.querySelectorAll('[data-conversation-tabs] [role="tab"]');
            for (let i = nb.length - 1; i >= 0; i--) { const l = cleanView(nb[i].textContent || ""); if (l && labels.indexOf(l) < 0) labels.unshift(l); }
          } catch (e) { /* ignore */ }
          try { document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true })); } catch (e) { /* ignore */ }
          setTimeout(function () { try { document.body.removeAttribute("data-cherry-enum"); } catch (e) { /* ignore */ } }, 60);
          viewsEnumerated = true;
          if (labels.length) applyDynamicViews(labels);
        }, 220);
      };
      const scheduleEnumerate = function () {
        if (enumTimer) return;
        enumTimer = setTimeout(function () { enumTimer = null; viewsEnumerated = false; try { enumerateViews(); } catch (e) { /* ignore */ } }, 400);
      };
      const openMoreMenu = function (anchor) {
        const existing = document.getElementById("cherry-more-menu");
        if (existing) { existing.remove(); return; }
        const box = document.createElement("div");
        box.id = "cherry-more-menu";
        box.className = "cherry-menu";
        REST_TABS.forEach(function (lb) {
          const it = document.createElement("button");
          it.type = "button"; it.className = "cherry-menu__item"; it.textContent = lb;
          if (lb === currentView) it.classList.add("is-active");
          it.addEventListener("click", function (ev) {
            ev.stopPropagation();
            box.remove();
            currentView = lb;
            try { renderViewTabs(); } catch (er) { /* ignore */ }
            openMoreAndClick(lb);
          });
          box.appendChild(it);
        });
        document.body.appendChild(box);
        const r = anchor.getBoundingClientRect();
        box.style.position = "fixed";
        box.style.top = (r.bottom + 6) + "px";
        box.style.left = Math.max(8, Math.min(r.left, window.innerWidth - 200)) + "px";
        box.style.zIndex = "9999";
        setTimeout(function () {
          const close = function (e) {
            if (!box.contains(e.target)) { box.remove(); document.removeEventListener("mousedown", close, true); }
          };
          document.addEventListener("mousedown", close, true);
        }, 0);
      };
      document.addEventListener("click", function (e) {
        const t = e.target && e.target.closest ? e.target.closest('[role="menuitem"]') : null;
        if (!t) return;
        const txt = (t.textContent || "").trim();
        for (let i = 0; i < ALL_TABS.length; i++) {
          if (txt.indexOf(ALL_TABS[i]) >= 0) { currentView = ALL_TABS[i]; try { renderViewTabs(); } catch (er) { /* ignore */ } break; }
        }
      }, true);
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
        const sig = ALL_TABS.join("/") + "#" + currentView;
        if (sig === viewSig && viewWrap.childNodes.length) return;
        viewSig = sig;
        const frag = document.createDocumentFragment();
        for (let i = 0; i < PRIMARY_TABS.length; i++) {
          const label = PRIMARY_TABS[i];
          const m = document.createElement("button");
          m.type = "button"; m.className = "cherry-viewtab"; m.textContent = label; m.title = label;
          m.dataset.view = label;
          if (label === "\u8BB0\u5FC6") { const bd = document.createElement("span"); bd.className = "cherry-badge"; bd.style.display = "none"; m.appendChild(bd); }
          m.setAttribute("role", "tab");
          m.setAttribute("aria-selected", label === currentView ? "true" : "false");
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
        const moreBtn = document.createElement("button");
        moreBtn.type = "button";
        moreBtn.className = "cherry-viewtab cherry-viewtab--more";
        moreBtn.textContent = "\u66F4\u591A";
        moreBtn.title = "\u66F4\u591A\u89C6\u56FE";
        moreBtn.setAttribute("aria-haspopup", "menu");
        if (REST_TABS.indexOf(currentView) >= 0) moreBtn.classList.add("is-active");
        moreBtn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          openMoreMenu(moreBtn);
        });
        if (REST_TABS.length) frag.appendChild(moreBtn);
        viewWrap.innerHTML = "";
        viewWrap.appendChild(frag);
        applyMemBadge();
      };

      renderViewTabs();
      try { enumerateViews(); } catch (e) { /* ignore */ }
      viewTabTimers.push(setTimeout(function () { viewsEnumerated = false; try { enumerateViews(); } catch (e) { /* ignore */ } }, 1500));
      viewTabTimers.push(setTimeout(function () { viewsEnumerated = false; try { enumerateViews(); } catch (e) { /* ignore */ } }, 3200));
      viewTabTimers.push(setTimeout(function () { viewsEnumerated = false; try { enumerateViews(); } catch (e) { /* ignore */ } }, 5000));
      viewTabTimers.push(setTimeout(function () { viewsEnumerated = false; try { enumerateViews(); } catch (e) { /* ignore */ } }, 8000));
      viewTabTimers.push(setTimeout(function () { allowRemoveViews = true; try { scheduleEnumerate(); } catch (e) { /* ignore */ } }, 1500));
      enumFocusHandler = function () { scheduleEnumerate(); };
      enumVisHandler = function () { if (document.visibilityState === "visible") scheduleEnumerate(); };
      try { window.addEventListener("focus", enumFocusHandler); } catch (e) { /* ignore */ }
      try { document.addEventListener("visibilitychange", enumVisHandler); } catch (e) { /* ignore */ }
      viewTabTimers.push(setTimeout(renderViewTabs, 120));
      viewTabTimers.push(setTimeout(renderViewTabs, 500));
      viewTabTimers.push(setTimeout(renderViewTabs, 1200));
      let __enumTick = 0;
      viewTabPoll = setInterval(function () {
        try { renderViewTabs(); } catch (e) { /* ignore */ }
        try {
          __enumTick++;
          if (__enumTick % 4 === 0 && document.visibilityState === "visible" && !viewsEnumerated) {
            viewsEnumerated = false;
            enumerateViews();
          }
        } catch (e) { /* ignore */ }
      }, 800);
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
      if (tabLabelClick) { try { document.removeEventListener("click", tabLabelClick, true); } catch (e) { /* ignore */ } tabLabelClick = null; }
      if (enumFocusHandler) { try { window.removeEventListener("focus", enumFocusHandler); } catch (e) { /* ignore */ } enumFocusHandler = null; }
      if (enumVisHandler) { try { document.removeEventListener("visibilitychange", enumVisHandler); } catch (e) { /* ignore */ } enumVisHandler = null; }
      if (enumTimer) { try { clearTimeout(enumTimer); } catch (e) { /* ignore */ } enumTimer = null; }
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
      enhanceActions();
    }

    let speakUtter = null;
    const COPY_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.7"/><path d="M10.5 3.6V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v6.6a1 1 0 0 0 1 1h.6"/></svg>';
    const SPK_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.4h2.3L8.8 4v8L5.3 9.6H3z"/><path d="M11 5.7a3.4 3.4 0 0 1 0 4.6"/><path d="M12.8 3.9a6 6 0 0 1 0 8.2"/></svg>';
    const BR_SVG = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"><circle cx="4" cy="3.6" r="1.5"/><circle cx="4" cy="12.4" r="1.5"/><circle cx="12" cy="6" r="1.5"/><path d="M4 5.1v5.8M5.5 3.6h3.4A1.6 1.6 0 0 1 10.5 5.2v.6"/></svg>';

    function rowText(row) {
      const p = row.parentElement;
      if (!p) return "";
      const b = p.querySelector("[data-message-bubble]");
      if (b && (b.innerText || "").trim()) return b.innerText.trim();
      const bodies = p.querySelectorAll('[class*="body"]');
      for (let i = bodies.length - 1; i >= 0; i--) { const tx = (bodies[i].innerText || "").trim(); if (tx) return tx; }
      return (p.innerText || "").trim();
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
    function copyTextToClipboard(txt, btn) {
      const flash = function () {
        btn.classList.add("is-on");
        setTimeout(function () { btn.classList.remove("is-on"); }, 900);
        try { const lr = ensureLiveRegion(); lr.textContent = "\u5DF2\u590D\u5236"; setTimeout(function () { if (lr.textContent === "\u5DF2\u590D\u5236") lr.textContent = ""; }, 1200); } catch (e) { /* ignore */ }
      };
      const fallback = function () {
        try { const ta = document.createElement("textarea"); ta.value = txt; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta); flash(); } catch (e) { }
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
        const u = new SpeechSynthesisUtterance(txt); u.lang = "zh-CN";
        u.onend = function () { btn.classList.remove("is-on"); speakUtter = null; };
        u.onerror = function () { btn.classList.remove("is-on"); speakUtter = null; };
        speakUtter = u; btn.classList.add("is-on"); synth.speak(u);
      } catch (e) { }
    }
    function enhanceActions() {
      const rows = document.querySelectorAll('[class*="actions"][data-clock]');
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        if (row.getAttribute("data-cherry-act") === "1") continue;
        row.setAttribute("data-cherry-act", "1");
        const txt = rowText(row);
        const mk = function (title, svg, handler) {
          const b = document.createElement("button");
          b.type = "button"; b.className = "cherry-act"; b.title = title; b.setAttribute("aria-label", title); b.innerHTML = svg;
          b.addEventListener("click", function (ev) { ev.preventDefault(); ev.stopPropagation(); handler(b); });
          return b;
        };
        const natives = row.querySelectorAll('button[class*="_action"]');
        const nativeBranch = natives.length >= 2 ? natives[1] : null;
        const copyB = mk("复制", COPY_SVG, function (b) { copyTextToClipboard(txt, b); });
        const spkB = mk("朗读", SPK_SVG, function (b) { speakText(txt, b); });
        row.appendChild(copyB);
        row.appendChild(spkB);
        if (nativeBranch) {
          const brB = mk("在新对话中分支", BR_SVG, function () { try { nativeBranch.click(); } catch (e) { } });
          row.appendChild(brB);
        }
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
      if (val <= 0) rbUserAdjusted = false;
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
      el.tabIndex = 0;
      el.setAttribute("role", "separator");
      el.setAttribute("aria-orientation", "vertical");
      el.setAttribute("aria-label", "\u8C03\u6574\u4F1A\u8BDD\u5217\u8868\u5BBD\u5EA6");
      el.addEventListener("keydown", function (e) {
        let cur = sidebarWidthPx(); let nw = cur;
        if (e.key === "ArrowLeft") nw = cur - 16;
        else if (e.key === "ArrowRight") nw = cur + 16;
        else return;
        e.preventDefault();
        if (nw < 200) nw = 200; if (nw > 480) nw = 480;
        document.body.style.setProperty("--cherry-sidebar-w", Math.round(nw) + "px");
        try { localStorage.setItem("cherrySidebarW", String(Math.round(nw))); } catch (err) { /* ignore */ }
        placeResizer();
      });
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

    // 窗口变宽自动展开右侧栏、变窄自动折叠（只在跨过阈值时动作，避免打扰手动开关）
    const AUTO_RB_EXPAND = 1180;
    const AUTO_RB_COLLAPSE = 1000;
    let autoRbLastW = 0;
    let autoRbRaf = 0;
    let rbUserAdjusted = false;
    let rbOpenObserver = null;
    function findRightPanelToggle() {
      try {
        const cand = document.querySelector('button[aria-label*="右侧边栏"], button[aria-label*="右侧栏"]');
        if (cand) return cand;
        const btns = document.querySelectorAll("button");
        for (let i = 0; i < btns.length; i++) {
          const b = btns[i];
          const lab = (b.getAttribute("aria-label") || "") + " " + (b.getAttribute("title") || "");
          if (/右侧|右栏|分栏/.test(lab)) return b;
        }
        const corner = document.querySelector('[data-conversation-header-corner] button');
        if (corner) return corner;
      } catch (e) { /* ignore */ }
      return null;
    }
    function rightPanelIsOpen() {
      return !!(document.body && document.body.hasAttribute("data-cherry-rb-open"));
    }
    function toggleRightPanel(open) {
      if (rightPanelIsOpen() === open) return;
      const b = findRightPanelToggle();
      if (b) { try { b.click(); } catch (e) { /* ignore */ } }
    }
    function autoRightByWidth() {
      try {
        const w = window.innerWidth;
        const prev = autoRbLastW;
        autoRbLastW = w;
        if (!prev || w === prev) return;
        if (w >= AUTO_RB_EXPAND && prev < AUTO_RB_EXPAND) toggleRightPanel(true);
        else if (w <= AUTO_RB_COLLAPSE && prev > AUTO_RB_COLLAPSE) toggleRightPanel(false);
      } catch (e) { /* ignore */ }
    }
    function onWinResizeForRight() {
      if (autoRbRaf) return;
      autoRbRaf = requestAnimationFrame(function () {
        autoRbRaf = 0;
        autoRightByWidth();
      });
    }
    function layoutActions() {
      try {
        const el = document.querySelector('[class*="frame"]');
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
    function applyDefaultRightWidth() {
      if (rbUserAdjusted) return;
      const a = layoutActions();
      if (!a) return;
      try { a.setRightbar(300); } catch (e) { /* ignore */ }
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
    function mountAutoRight() {
      if (typeof window === "undefined") return;
      autoRbLastW = window.innerWidth;
      /* 按用户要求：去掉「窗口宽度变化自动展开/折叠右侧栏」的行为，不再监听 resize 自动开合 */
      try { document.addEventListener("pointerdown", onRbHandlePointerDown, true); } catch (e) { /* ignore */ }
      try {
        const mo = new MutationObserver(function () {
          if (document.body.hasAttribute("data-cherry-rb-open")) {
            setTimeout(applyDefaultRightWidth, 80);
          }
        });
        mo.observe(document.body, { attributes: true, attributeFilter: ["data-cherry-rb-open"] });
        if (document.body.hasAttribute("data-cherry-rb-open")) setTimeout(applyDefaultRightWidth, 400);
        rbOpenObserver = mo;
      } catch (e) { /* ignore */ }

    }
    function unmountAutoRight() {

      try { document.removeEventListener("pointerdown", onRbHandlePointerDown, true); } catch (e) { /* ignore */ }
      try { if (rbOpenObserver) { rbOpenObserver.disconnect(); rbOpenObserver = null; } } catch (e) { /* ignore */ }
      if (autoRbRaf) { try { cancelAnimationFrame(autoRbRaf); } catch (e) { /* ignore */ } autoRbRaf = 0; }
      autoRbLastW = 0;
    }

    let __cherryFetchPatched = false;
    let __cherryOrigFetch = null;
    let __cherryReloadTimer = null;
    let __cherryHotPoll = null;
    let __cherryHotInit = null;
    let __cherryHotLastSig = null;
    function cherryMaybeReloadFromUrl(u, init) {
      try {
        const url = String(u || "");
        let method = (init && init.method) ? String(init.method).toUpperCase() : "GET";
        let body = "";
        try { body = (init && typeof init.body === "string") ? init.body : ""; } catch (e) { body = ""; }
        const blob = (url + " " + body).toLowerCase();
        const isPlugin = /plugin|bundle/.test(blob);
        if (isPlugin && method !== "GET") {
          if (__cherryReloadTimer) return;
          __cherryReloadTimer = setTimeout(function () {
            __cherryReloadTimer = null;
            try { location.reload(); } catch (e) { /* ignore */ }
          }, 800);
        }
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
                try { location.reload(); } catch (e) { /* ignore */ }
                return;
              }
              __cherryHotLastSig = sig;
            }).catch(function () { /* ignore */ });
          } catch (e) { /* ignore */ }
        };
        __cherryHotInit = setTimeout(tick, 1200);
        __cherryHotPoll = setInterval(tick, 2500);
      } catch (e) { /* ignore */ }
    }
    function unmountPluginHotReload() {
      if (__cherryHotPoll) { try { clearInterval(__cherryHotPoll); } catch (e) { /* ignore */ } __cherryHotPoll = null; }
      if (__cherryHotInit) { try { clearTimeout(__cherryHotInit); } catch (e) { /* ignore */ } __cherryHotInit = null; }
      if (__cherryFetchPatched && __cherryOrigFetch) { try { window.fetch = __cherryOrigFetch; } catch (e) { /* ignore */ } }
      __cherryFetchPatched = false;
      __cherryOrigFetch = null;
      if (__cherryReloadTimer) { try { clearTimeout(__cherryReloadTimer); } catch (e) { /* ignore */ } __cherryReloadTimer = null; }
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
      eff(function () { applyCherrySettings(loadCherrySettings()); return function () {}; });

      eff(function () { mountRail(); return function () { unmountRail(); }; });
      eff(function () { mountTabBar(); return function () { unmountTabBar(); }; });
      eff(function () { mountContentHooks(); return function () { unmountContentHooks(); }; });
      eff(function () { mountResizer(); return function () { unmountResizer(); }; });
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


    return { inject: ["slots", "locale"], apply };
  }
});
