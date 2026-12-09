# Neo-Brutalism 风格 · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 设计风格而非单一官方组件标准，不能冒称全量官方组件库。
- 2px 黑边、4px 硬阴影与按压位移，行为和材质同时表达结构。

## 完整目录 / 公开证据范围
已观测条目：0。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|

## 实际注册入口
- `action-workspace` — 行动工作区 Showcase（保留原实现）
- `button` → `components/BrutalComponents.tsx#BrutalButton`
- `form` → `components/BrutalComponents.tsx#BrutalForm`
- `input-number` → `components/BrutalComponents.tsx#BrutalInputNumber`
- `select` → `components/BrutalComponents.tsx#BrutalSelect`
- `date-picker` → `components/BrutalComponents.tsx#BrutalDatePicker`
- `table` → `components/BrutalComponents.tsx#BrutalTable`
- `filter` → `components/BrutalComponents.tsx#BrutalFilter`
- `tabs-segmented` → `components/BrutalComponents.tsx#BrutalTabsSegmented`
- `modal` → `components/BrutalComponents.tsx#BrutalModal`
- `sidebar-nav` → `components/BrutalComponents.tsx#BrutalSidebarNav`
- `toast-message` → `components/BrutalComponents.tsx#BrutalToastMessage`
- `ai-command-search` → `components/BrutalComponents.tsx#BrutalAICommandSearch`

## 分段任务 2 的结构边界
- 本段总计 13 个注册入口：原 Showcase + 12 个标准组件；Neo-Brutalism 是设计风格，不存在可据此宣称完成的唯一官方全量目录。
- 2px 纯黑描边、4px 实心硬偏移投影、按压抵消阴影和撞色选中块贯穿各个独立结构。
- 表单、月历、过滤、删除确认、命令等都只作用于本地演示；不改主站或正式风格包。

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：13。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `action-workspace` | `registry.ts#C0` | 行动工作区 Showcase |
| `button` | `registry.ts#BrutalButton` | 按钮 |
| `form` | `registry.ts#BrutalForm` | 表单 |
| `input-number` | `registry.ts#BrutalInputNumber` | 数字输入 |
| `select` | `registry.ts#BrutalSelect` | 选择器 |
| `date-picker` | `registry.ts#BrutalDatePicker` | 日期选择 |
| `table` | `registry.ts#BrutalTable` | 数据表格 |
| `filter` | `registry.ts#BrutalFilter` | 筛选器 |
| `tabs-segmented` | `registry.ts#BrutalTabsSegmented` | 分段标签 |
| `modal` | `registry.ts#BrutalModal` | 模态框 |
| `sidebar-nav` | `registry.ts#BrutalSidebarNav` | 侧边导航 |
| `toast-message` | `registry.ts#BrutalToastMessage` | 通知消息 |
| `ai-command-search` | `registry.ts#BrutalAICommandSearch` | AI 指令搜索 |
