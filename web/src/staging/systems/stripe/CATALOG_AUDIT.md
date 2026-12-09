# Stripe Elements / Dashboard · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 未取得公开 Dashboard 通用组件目录；Elements 有公开可枚举的嵌入式表单产品。
- condensed 与 spaced 输入结构不同；字段校验与分组边界需保持。

## 完整目录 / 公开证据范围
已观测条目：0。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|

## 实际注册入口
- `checkout-workspace` — 业务收入与 Checkout 表单 Showcase（保留原实现）
- `button` → `components/StripeComponents.tsx#StripeButton`
- `form` → `components/StripeComponents.tsx#StripeForm`
- `input-number` → `components/StripeComponents.tsx#StripeInputNumber`
- `select` → `components/StripeComponents.tsx#StripeSelect`
- `date-picker` → `components/StripeComponents.tsx#StripeDatePicker`
- `table` → `components/StripeComponents.tsx#StripeTable`
- `filter` → `components/StripeComponents.tsx#StripeFilter`
- `tabs-segmented` → `components/StripeComponents.tsx#StripeTabsSegmented`
- `modal` → `components/StripeComponents.tsx#StripeModal`
- `sidebar-nav` → `components/StripeComponents.tsx#StripeSidebarNav`
- `toast-message` → `components/StripeComponents.tsx#StripeToastMessage`
- `ai-command-search` → `components/StripeComponents.tsx#StripeAICommandSearch`

## 分段任务 2 的结构边界
- 本段总计 13 个注册入口：原 Showcase + 12 个标准组件；Elements 表单与 Dashboard 运营界面不是同一套官方通用组件目录。
- 贴合分组输入、账单格式校验、前周期日期对比、等宽右对齐金额和 KPI 对账条属于本地 UI 研究，不是接入真实 Stripe Elements。
- 无支付、退款、对账、税务认证或真实 AI 请求；所有状态变动只作用于本地演示数据。

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：13。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `checkout-workspace` | `registry.ts#C0` | 业务收入与 Checkout 表单 Showcase |
| `button` | `registry.ts#StripeButton` | 付款操作按钮 |
| `form` | `registry.ts#StripeForm` | Checkout 账单表单 |
| `input-number` | `registry.ts#StripeInputNumber` | 退款笔数步进器 |
| `select` | `registry.ts#StripeSelect` | 报表周期选择 |
| `date-picker` | `registry.ts#StripeDatePicker` | 金融报表区间对比 |
| `table` | `registry.ts#StripeTable` | 交易流水对账表 |
| `filter` | `registry.ts#StripeFilter` | 交易条件筛选 |
| `tabs-segmented` | `registry.ts#StripeTabsSegmented` | 收入分析分段页签 |
| `modal` | `registry.ts#StripeModal` | 争议处理弹窗 |
| `sidebar-nav` | `registry.ts#StripeSidebarNav` | 商户工作区侧栏 |
| `toast-message` | `registry.ts#StripeToastMessage` | 导出任务 Toast |
| `ai-command-search` | `registry.ts#StripeAICommandSearch` | AI 财务命令搜索 |
