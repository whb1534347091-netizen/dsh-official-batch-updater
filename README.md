# dsh-official-batch-updater

在 **DeepSeek Harness (DSH)** 官方「插件」页面的 **「刷新」** 按钮旁直接增加一个 **「一键更新」** 按钮，复用官方刷新检查出的可更新插件列表，支持勾选多选、选择目标版本，并通过官方插件管理器一键顺序批量更新。

> Adds a native-styled **Update all** button right next to **Refresh** in DeepSeek Harness's official **Plugins** page toolbar, reusing official version check results with selectable checkboxes and sequential updates.

## 功能特性 / Features

- **原生入口无缝融合**：直接在官方「插件」页顶部工具栏「刷新」按钮右侧添加 **「一键更新」 / 「一键更新 (N)」**，自适应吸顶滚动与窄屏图标模式，并跟随 DSH 原生 `--dsw-*` 主题与中/英文界面切换。
- **直接复用官方检查结果**：直接读取官方插件页的状态（`face.hooks.pluginManager`），不重复发包源查询请求；若打开弹窗时仍有未检查的插件，会自动触发一次官方「刷新」并实时流式显示结果。
- **可控的多选与版本切换**：默认勾选可用更新，支持「全选 / 取消全选」（支持半选态）、逐个勾选或取消勾选，以及在存在多个兼容版本时通过下拉框自选目标版本。
- **官方通道顺序更新与实时进度**：依次调用官方 `remote.pluginManager.updateBundle` 执行更新，实时显示 Host 步骤（检查版本 / 停止并移除旧版本 / 安装新版本 / 恢复旧版本）。
- **容错、中止与构建脚本重试**：支持随时点击「停止剩余」安全中止后续队列；单个插件失败不影响其余插件继续执行；遇到需要审批 pnpm 构建脚本的插件时，支持在结束后直接点击 **「允许构建脚本并重试」**（`approvedBuilds`）。
- **自动过滤安全边界**：自动排除与当前 DSH 版本不兼容的新版、本地 `link:` / Git / 内置官方插件以及本插件自身；更新完成后会自动触发对应插件的版本状态复查，同步刷新官方页的「X 个插件可更新」计数。
- **零依赖、免构建**：纯 ESM 源码，无需安装第三方依赖或额外构建步骤。

### English Summary

- Places **Update all / Update all (N)** next to the official **Refresh** button on the Plugins page (`shell.overlay` + portal into `[data-plugin-toolbar]`).
- Reuses `face.hooks.pluginManager` version check results directly (and triggers `face.refresh()` automatically if packages have not been checked yet).
- Lets you check/uncheck plugins, pick compatible target versions, run sequential updates via `remote.pluginManager.updateBundle` with live step progress, stop remaining items safely, and retry failed items with `approvedBuilds` when pnpm build scripts require approval.
- Automatically excludes incompatible versions, local/git/built-in bundles, and itself, and re-checks updated packages so the official toolbar badge stays up to date.

## 安装方法 / Installation

### 方式一：在 DSH 界面内安装（推荐，桌面端 / Web 端通用）

1. 打开 DSH 左侧导航栏 **插件** 页面，点击 **添加插件**。
2. 输入以下任意地址并安装启用：

```text
github:whb1534347091-netizen/dsh-official-batch-updater
```

或完整仓库地址：

```text
https://github.com/whb1534347091-netizen/dsh-official-batch-updater
```

### 方式二：命令行安装（Web / TUI Profile）

```sh
dsh plugin --profile web add github:whb1534347091-netizen/dsh-official-batch-updater
```

安装并启用后刷新页面（若 Host 尚未加载请重启一次 DSH），进入左侧 **插件** 页即可在「刷新」旁看到 **「一键更新」** 按钮。

## 兼容要求 / Compatibility

- **DeepSeek Harness (DSH)**：`>=0.2.2-rc.1 <0.4.0`（Web / Desktop）
- 仅对从 npm registry 安装且可移除的第三方插件提供更新；本地路径、Git、内置插件会自动跳过。

## 许可证 / License

[MIT](./LICENSE)
