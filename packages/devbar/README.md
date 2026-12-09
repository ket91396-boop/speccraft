# @speccraft/devbar (W5)

- **职责**：提供可嵌入原型的零依赖 Shadow DOM 评审悬浮条（`dist/sc-devbar.js`），支持 15 套风格与主题色 1 秒原地切换、页面规则走查高亮与一键复制修复提示词、`data-sc-*` 与 CSS Token 元素属性检查，以及与 Axhub 等外部批注工具和平共处（`z-index: 9000–9099`、`data-sc-ignore-audit="true"`、`Ctrl + Shift + D` 显隐开关）。
- **引用契约**：
  - `../../contracts/dom-contract.md`
  - `../../contracts/audit-report.schema.json`
  - `../../contracts/speccraft.config.schema.json`
  - `../../contracts/catalog-alignment.json`

## 构建与自检

```bash
npm run build --workspace=@speccraft/devbar
npm test --workspace=@speccraft/devbar
```

## 在 HTML 原型中引入

```html
<!-- SPECCRAFT:DEVBAR:START -->
<div id="speccraft-devbar" data-sc-devbar data-sc-ignore-audit="true"></div>
<script src="path/to/sc-devbar.js"></script>
<!-- SPECCRAFT:DEVBAR:END -->
```

## 编程式 API (`src/index.mjs`)

- `getDevBarScript()`：读取独立单文件 `dist/sc-devbar.js`
- `buildDevBarInjectionBlock(config)`：生成包含 `<!-- SPECCRAFT:DEVBAR:START -->...<!-- SPECCRAFT:DEVBAR:END -->` 占位标记的注入代码块
- `stripDevBarBlock(html)`：在 `speccraft build --clean` 时彻底剥离 DevBar 区块与 `[data-sc-devbar]` 节点
- `createDevBarState(options)`：纯状态机（支持 15 套风格/Accent 切换、折叠/显隐、`Ctrl + Shift + D` 快捷键判定）
