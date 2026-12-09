# @speccraft/runtime (W2)

- **职责**：提供主线 A 零外部依赖原生浏览器运行时（`src/sc-runtime.js`）、6 套开箱即用的整页 HTML 样板骨架（`templates/*/index.html`）以及主线 B React + Tailwind v4 交互契约参考实现（`src/react-contracts/`）。
- **引用契约**：
  - `../../contracts/dom-contract.md`
  - `../../contracts/catalog-alignment.json`

## 构建与自检

```bash
npm run build --workspace=@speccraft/runtime
npm test --workspace=@speccraft/runtime
```

## 核心目录结构

- `src/sc-runtime.js`：零依赖浏览器运行时（挂载 `window.SpecCraftRuntime` / `window.SC`）
  - `EscStack`（`select` → `popover` → `modal` → `fullscreen` → `drawer` 逐层关闭）
  - `CustomSelect`（Portal 挂载 `document.body`、视口底部翻转、忽略空 `resize`、键盘导航）
  - 表格整行点击与 `[data-sc-no-row-click]` 过滤 + 互斥行操作溢出菜单
  - `FloatingDrawer`（严格使用 `is-top`，禁用 `.top`）与 `ConfirmModal` 危险操作二次确认
  - `FilterBar`（0 条件零高度隐藏 `[data-sc-active-filters]`）
  - `ChartTooltip`（`clampTooltipCoords` 边界钳制）
  - `showToast` / `copyText` / `safeStorage`
- `templates/`：6 套整页样板（`list-detail-workbench`、`ops-monitoring-dashboard`、`ai-copilot-workspace`、`rule-config-form`、`settings-rbac-center`、`workflow-approval-kanban`）
- `src/react-contracts/`：`useEscStack.ts`、`CustomSelect.tsx`、`RowActions.tsx`
