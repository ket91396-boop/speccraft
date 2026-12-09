# Beautiful UI · 全部 21 项目录审计

## 来源与移植边界
- 官网 https://www.beautifului.dev/ 的 View code 和公开 registry。
- official-source.json 保留原始证据，AgentScreen 注册表 404，因此使用官网 View code 内容。
- 原本 Tailwind 样式已采集为静态 scoped CSS，不新增依赖。
- 图标用现有 lucide-react，glimm/liveline 用原生 Canvas/SVG 替代；因此这些部分不能称像素级相同。
- 目前部分官网演示缺少用户额外要求的状态机，仍需逐项增强和验收。

| 组件 | componentKey | 官网公开源码 | 状态 |
|---|---|---|---|
| LoadingState | ai-loading | https://www.beautifului.dev/r/loading-state.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| Thinking | ai-thought | https://www.beautifului.dev/r/thinking-state.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| StreamingText | ai-chat | https://www.beautifului.dev/r/streaming-text.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| ApprovalCard | ai-approval | https://www.beautifului.dev/r/approval-card.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| ToolChips | ai-tool-calls | https://www.beautifului.dev/r/tool-chips.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| TaskRows | ai-tasks | https://www.beautifului.dev/r/task-rows.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| Chat | ai-conversations | https://www.beautifului.dev/r/chat-composer.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| PromptBar | ai-prompt-bar | https://www.beautifului.dev/r/prompt-bar.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| RecommendationCard | ai-recommendation | https://www.beautifului.dev/r/recommendation-card.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| ContextCards | ai-context-cards | https://www.beautifului.dev/r/context-cards.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| DiffTable | ai-diff-table | https://www.beautifului.dev/r/diff-table.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| RecordsTable | table | https://www.beautifului.dev/r/records-table.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| FilterTable | filter | https://www.beautifului.dev/r/filter-table.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| SidebarNav | sidebar-nav | https://www.beautifului.dev/r/sidebar-nav.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| Search | ai-command-search | https://www.beautifului.dev/r/search.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| Flowchart | ai-flowchart | https://www.beautifului.dev/r/flowchart.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| InsightCards | ai-insight-cards | https://www.beautifului.dev/r/insight-cards.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| CodeBlock | ai-code-block | https://www.beautifului.dev/r/code-block.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| FineTuneCard | layout-inspector | https://www.beautifului.dev/r/fine-tune-card.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| SelectionActions | selection-actions | https://www.beautifului.dev/r/selection-actions.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |
| AgentScreen | ai-agent-screen | https://www.beautifului.dev/r/agent-screen.json | 公开源码移植已落盘；完整增强与 1:1 验收未完成 |

## 主要未结项
- 所有 21 项逐状态截图对照与像素差分尚未完成。
- 部分原始英文数据尚未全部改为中文；部分静态演示按钮需接入明确业务状态。
- Portal 样式隔离、Flowchart 动态分支、FineTune 预览联动、TaskRows 重试、DiffTable 撤销等需要进一步核验和补齐。

## 逐组件实际映射与验收状态


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|
| LoadingState | ai-loading | false | https://www.beautifului.dev/r/loading-state.json | ai-loading | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Thinking | ai-thought | false | https://www.beautifului.dev/r/thinking-state.json | ai-thought | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| StreamingText | ai-chat | false | https://www.beautifului.dev/r/streaming-text.json | ai-chat | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ApprovalCard | ai-approval | false | https://www.beautifului.dev/r/approval-card.json | ai-approval | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ToolChips | ai-tool-calls | true | https://www.beautifului.dev/r/tool-chips.json | ai-tool-calls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| TaskRows | ai-tasks | false | https://www.beautifului.dev/r/task-rows.json | ai-tasks | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Chat | ai-conversations | false | https://www.beautifului.dev/r/chat-composer.json | ai-conversations | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| PromptBar | ai-prompt-bar | false | https://www.beautifului.dev/r/prompt-bar.json | ai-prompt-bar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| RecommendationCard | ai-recommendation | false | https://www.beautifului.dev/r/recommendation-card.json | ai-recommendation | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ContextCards | ai-context-cards | false | https://www.beautifului.dev/r/context-cards.json | ai-context-cards | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| DiffTable | ai-diff-table | false | https://www.beautifului.dev/r/diff-table.json | ai-diff-table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| RecordsTable | table | false | https://www.beautifului.dev/r/records-table.json | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| FilterTable | filter | false | https://www.beautifului.dev/r/filter-table.json | filter | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| SidebarNav | sidebar-nav | false | https://www.beautifului.dev/r/sidebar-nav.json | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Search | ai-command-search | false | https://www.beautifului.dev/r/search.json | ai-command-search | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Flowchart | ai-flowchart | false | https://www.beautifului.dev/r/flowchart.json | ai-flowchart | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| InsightCards | ai-insight-cards | false | https://www.beautifului.dev/r/insight-cards.json | ai-insight-cards | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| CodeBlock | ai-code-block | false | https://www.beautifului.dev/r/code-block.json | ai-code-block | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| FineTuneCard | layout-inspector | true | https://www.beautifului.dev/r/fine-tune-card.json | layout-inspector | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| SelectionActions | selection-actions | true | https://www.beautifului.dev/r/selection-actions.json | selection-actions | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| AgentScreen | ai-agent-screen | false | https://www.beautifului.dev/r/agent-screen.json | ai-agent-screen | 相关交互演示已实现；官网完整变体与 1:1 未验收 |

## 实际注册入口
- `ai-loading` — LoadingState
- `ai-thought` — Thinking
- `ai-chat` — StreamingText
- `ai-approval` — ApprovalCard
- `ai-tool-calls` — ToolChips
- `ai-tasks` — TaskRows
- `ai-conversations` — Chat
- `ai-prompt-bar` — PromptBar
- `ai-recommendation` — RecommendationCard
- `ai-context-cards` — ContextCards
- `ai-diff-table` — DiffTable
- `table` — RecordsTable
- `filter` — FilterTable
- `sidebar-nav` — SidebarNav
- `ai-command-search` — Search
- `ai-flowchart` — Flowchart
- `ai-insight-cards` — InsightCards
- `ai-code-block` — CodeBlock
- `layout-inspector` — FineTuneCard
- `selection-actions` — SelectionActions
- `ai-agent-screen` — AgentScreen

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。
- 官方 Inter/JetBrains Mono 与 Surfer 视频已本地化至 components/assets，来源见 asset-sources.json。
- 已补齐部分原站演示的操作接线、重试、统计、Canvas 波形和实时预览。图标与图表依赖替代仍须视觉核验。
- 中文业务数据和中国涨红跌绿、人民币读数属于本地演示适配，不是官网逐字拷贝。

## 最终注册快照（2026-12-04）
注册数：21。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `ai-loading` | `registry.ts#C0` | LoadingState |
| `ai-thought` | `registry.ts#C1` | Thinking |
| `ai-chat` | `registry.ts#C2` | StreamingText |
| `ai-approval` | `registry.ts#C3` | ApprovalCard |
| `ai-tool-calls` | `registry.ts#C4` | ToolChips |
| `ai-tasks` | `registry.ts#C5` | TaskRows |
| `ai-conversations` | `registry.ts#C6` | Chat |
| `ai-prompt-bar` | `registry.ts#C7` | PromptBar |
| `ai-recommendation` | `registry.ts#C8` | RecommendationCard |
| `ai-context-cards` | `registry.ts#C9` | ContextCards |
| `ai-diff-table` | `registry.ts#C10` | DiffTable |
| `table` | `registry.ts#C11` | RecordsTable |
| `filter` | `registry.ts#C12` | FilterTable |
| `sidebar-nav` | `registry.ts#C13` | SidebarNav |
| `ai-command-search` | `registry.ts#C14` | Search |
| `ai-flowchart` | `registry.ts#C15` | Flowchart |
| `ai-insight-cards` | `registry.ts#C16` | InsightCards |
| `ai-code-block` | `registry.ts#C17` | CodeBlock |
| `layout-inspector` | `registry.ts#C18` | FineTuneCard |
| `selection-actions` | `registry.ts#C19` | SelectionActions |
| `ai-agent-screen` | `registry.ts#C20` | AgentScreen |
