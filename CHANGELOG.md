# Changelog

## 1.3.1 - 2025-11-16

- build: 启用 electron-builder 最大压缩、排除 sourcemaps。
- build: afterPack 裁剪 Chromium 语言包，仅保留 `zh-CN` 与 `en-US`。
- perf: 语法高亮改为 `PrismLight` 并按需注册 `json`。
- perf: `CodeViewer` 懒加载，仅在显示 JSON 时加载。
- docs: 更新打包与体积优化实践（见提交信息）。

备注：portable 体积仍主要由 Electron 运行时决定。若需进一步缩小，可替换大图标、移除未使用依赖（如 `@arco-design/web-react`），或考虑安装包（NSIS）形式。
