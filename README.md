# 樱桃皮肤 · dsh-cherry-theme

给 DeepSeek Harness 桌面端做的浅色 / 深色皮肤插件。把界面整理成「浏览器式顶部标签 + 左侧图标栏 + 卡片式内容区」的样子：干净、克制、强调色统一，浅深两套都调过。

<p>
  <img src="assets/hero-light.png" alt="浅色" width="49%">
  <img src="assets/hero-dark.png" alt="深色" width="49%">
</p>

## 特性

- **浏览器式顶部标签**：会话页签 + 视图标签（对话 / 记忆 / 技能 / 更多）。切换直接走宿主原生视图，不重造轮子；「记忆」带未读角标。
- **左侧图标栏**：镜像宿主的一级导航图标。支持拖拽排序、悬停显示名称、右键菜单（置顶排序 / 隐藏图标）。
- **会话置顶区**：把各会话的置顶集中显示在工作区最上方，数据直接取自宿主的置顶名单，点一下即切换会话。
- **会话区头像**：你发的消息右侧显示正圆形的强调色头像，可在设置里关闭。
- **输入框**：白色填充 + 细边框，聚焦时强调色柔和扩散。
- **浅色 / 深色**：两套独立配色，跟随系统或手动切换。
- **自适应**：窄窗自动收起侧栏且不留空档；尊重系统「减少动效」偏好。
- **设置总开关**：视图标签、消息操作按钮、我的头像、置顶区，都可单独开关。

## 更多截图

| 顶部视图标签 | 图标右键菜单 | 窄窗 |
| --- | --- | --- |
| ![顶部标签](assets/top-tabs.png) | ![右键菜单](assets/rail-menu.png) | ![窄窗](assets/narrow.png) |

## 安装

这是 DSH 桌面端的 bundle 插件。把本目录接入桌面端 profile 即可：

1. 在 profile 的 `package.json` 的 `dependencies` 里加一行 `"dsh-cherry-theme": "link:<本目录绝对路径>"`；
2. 在 `bundles` 列表里加入 `"dsh-cherry-theme"`；
3. 保存后刷新窗口（或重启桌面端）即可生效。

## 目录结构

```
index.js            宿主入口（空实现，仅为让 Loader 能解析）
client.js           皮肤的全部逻辑（单文件浏览器模块，注入样式并挂载交互）
cordis.patch.yml    bundle 声明
locale/             中英文案
icon.svg            插件图标
test/               冒烟测试与单元测试
assets/             README 截图
```

## 开发与测试

```bash
node --check client.js      # 语法检查
node test/smoke.mjs         # 冒烟测试
node test/pins.test.mjs     # 置顶区单元测试
```

## 说明

纯前端皮肤，不改宿主源码。对宿主的接入尽量使用稳定的锚点（`data-slot`、`role`、`aria-*`、语义类名），并对宿主结构变化保留兜底与容错；置顶、打开会话等动作都调用宿主自身的服务，不另造数据。

## License

MIT
