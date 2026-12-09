# Notion 产品块编辑器 · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 未取得公开通用 UI 库目录；按产品帮助文档记录可观察的块编辑行为。
- 块级六点句柄、插入按钮、斜杠菜单与 Table/Board/List 是结构差异，不是主题色。

## 完整目录 / 公开证据范围
已观测条目：0。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|

## 实际注册入口
- `block-editor` — 块编辑与数据库 Showcase（保留原实现）
- `button` → `components/StandardComponents.tsx#NotionButton`
- `form` → `components/StandardComponents.tsx#NotionForm`
- `input-number` → `components/StandardComponents.tsx#NotionInputNumber`
- `select` → `components/StandardComponents.tsx#NotionSelect`
- `date-picker` → `components/StandardComponents.tsx#NotionDatePicker`
- `table` → `components/StandardComponents.tsx#NotionTable`
- `filter` → `components/StandardComponents.tsx#NotionFilter`
- `tabs-segmented` → `components/StandardComponents.tsx#NotionTabsSegmented`
- `modal` → `components/StandardComponents.tsx#NotionModal`
- `sidebar-nav` → `components/StandardComponents.tsx#NotionSidebarNav`
- `toast-message` → `components/StandardComponents.tsx#NotionToastMessage`
- `ai-command-search` → `components/StandardComponents.tsx#NotionAICommandSearch`

## 分段任务 2 的结构边界
- 本段总计 13 个注册入口：原 Showcase + 12 个标准组件；不是 13 个已逐像素核验的官方组件。
- 无卡片边框的文档流、Property rows 原地编辑、Database 多视图、日期提醒与 Peek 页面预览构成主要结构差异。
- 只编辑本地演示内容，不访问 Notion 工作区或执行真实 AI 请求；标准组件入口与原块编辑 Showcase 分离。

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：13。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `block-editor` | `registry.ts#C0` | 块编辑与数据库 Showcase |
| `button` | `registry.ts#NotionButton` | 按钮状态 |
| `form` | `registry.ts#NotionForm` | 页面属性表单 |
| `input-number` | `registry.ts#NotionInputNumber` | 数字步进 |
| `select` | `registry.ts#NotionSelect` | 搜索选择 |
| `date-picker` | `registry.ts#NotionDatePicker` | 日期与提醒 |
| `table` | `registry.ts#NotionTable` | Notion Database 表格 |
| `filter` | `registry.ts#NotionFilter` | 数据库筛选 |
| `tabs-segmented` | `registry.ts#NotionTabsSegmented` | 视图标签 |
| `modal` | `registry.ts#NotionModal` | Peek 页面预览 |
| `sidebar-nav` | `registry.ts#NotionSidebarNav` | 工作区侧栏 |
| `toast-message` | `registry.ts#NotionToastMessage` | 保存提示 |
| `ai-command-search` | `registry.ts#NotionAICommandSearch` | AI 命令搜索 |
