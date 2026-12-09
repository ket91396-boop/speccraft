# Linear 产品界面 · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 未取得公开通用设计系统组件目录，不编造“官方全量组件”数量。
- 产品 Issue 是单行密集结构；状态环、优先级图形和 C/L/S 快捷键共同构成交互。

## 完整目录 / 公开证据范围
已观测条目：0。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|

## 实际注册入口
- `issue-workspace` — Issue 工作区 Showcase（保留原实现）
- `button` → `components/LinearComponents.tsx#LinearButton`
- `form` → `components/LinearComponents.tsx#LinearForm`
- `input-number` → `components/LinearComponents.tsx#LinearInputNumber`
- `select` → `components/LinearComponents.tsx#LinearSelect`
- `date-picker` → `components/LinearComponents.tsx#LinearDatePicker`
- `table` → `components/LinearComponents.tsx#LinearTable`
- `filter` → `components/LinearComponents.tsx#LinearFilter`
- `tabs-segmented` → `components/LinearComponents.tsx#LinearTabsSegmented`
- `modal` → `components/LinearComponents.tsx#LinearModal`
- `sidebar-nav` → `components/LinearComponents.tsx#LinearSidebarNav`
- `toast-message` → `components/LinearComponents.tsx#LinearToastMessage`
- `ai-command-search` → `components/LinearComponents.tsx#LinearAICommandSearch`

## 分段任务 2 的结构边界
- 本段总计 13 个注册入口：原 Showcase + 12 个标准组件；不是 13 个已逐像素核验的官方组件。
- 微紫暗夜表面和顶部细高光；Issue 密集单行、行上下文快捷层、自然语言日期与工作区团队树为产品结构研究。
- 仅本地数据和操作，不连接 Linear 账户或任务服务；不将这些入口写回主站目录。

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：13。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `issue-workspace` | `registry.ts#C0` | Issue 工作区 Showcase |
| `button` | `registry.ts#LinearButton` | Button 按钮 |
| `form` | `registry.ts#LinearForm` | Form 表单 |
| `input-number` | `registry.ts#LinearInputNumber` | Input number 数字输入 |
| `select` | `registry.ts#LinearSelect` | Select 选择器 |
| `date-picker` | `registry.ts#LinearDatePicker` | Date picker 日期 |
| `table` | `registry.ts#LinearTable` | Issue Table 表格 |
| `filter` | `registry.ts#LinearFilter` | Filter 条件筛选 |
| `tabs-segmented` | `registry.ts#LinearTabsSegmented` | Tabs / Segmented 标签 |
| `modal` | `registry.ts#LinearModal` | Quick create Issue 弹窗 |
| `sidebar-nav` | `registry.ts#LinearSidebarNav` | Workspace Sidebar 导航 |
| `toast-message` | `registry.ts#LinearToastMessage` | Toast message 消息 |
| `ai-command-search` | `registry.ts#LinearAICommandSearch` | AI Command Search 命令搜索 |
