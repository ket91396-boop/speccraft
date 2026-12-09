# IBM Carbon Core · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 零圆角、2x 网格和 24/32/40/48/64px 行高；本地已实现表格使用 48px。
- 选择批量项后工具栏被品牌蓝 Batch Action Bar 覆盖，展开图标位于选择框左侧。
- Contained list、Structured list、Tile 和 UI shell 是独立结构，不以一张通用列表替代。

## 完整目录 / 公开证据范围
已观测条目：42。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|
| Accordion | accordion | false | https://www.carbondesignsystem.com/building-blocks/core/components/accordion | accordion | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| AI label | ai-label | true | https://www.carbondesignsystem.com/building-blocks/core/components/ai-label | ai-label | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Breadcrumb | breadcrumb | false | https://www.carbondesignsystem.com/building-blocks/core/components/breadcrumb | breadcrumb | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Button | button | false | https://www.carbondesignsystem.com/building-blocks/core/components/button | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Checkbox | choice-controls | false | https://www.carbondesignsystem.com/building-blocks/core/components/checkbox | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Code snippet | code-snippet | true | https://www.carbondesignsystem.com/building-blocks/core/components/code-snippet | ai-code-block | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Contained list | contained-list | true | https://www.carbondesignsystem.com/building-blocks/core/components/contained-list | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Content switcher | tabs-segmented | false | https://www.carbondesignsystem.com/building-blocks/core/components/content-switcher | tabs-segmented | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Data table | table | false | https://www.carbondesignsystem.com/building-blocks/core/components/data-table | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Date picker | date-picker | false | https://www.carbondesignsystem.com/building-blocks/core/components/date-picker | date-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Dropdown | dropdown-menu | false | https://www.carbondesignsystem.com/building-blocks/core/components/dropdown | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| File uploader | upload | false | https://www.carbondesignsystem.com/building-blocks/core/components/file-uploader | upload | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Form | form | false | https://www.carbondesignsystem.com/building-blocks/core/components/form | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Inline loading | skeleton-spin | false | https://www.carbondesignsystem.com/building-blocks/core/components/inline-loading | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Link | link | true | https://www.carbondesignsystem.com/building-blocks/core/components/link | link | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| List | card-list | false | https://www.carbondesignsystem.com/building-blocks/core/components/list | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Loading | skeleton-spin | false | https://www.carbondesignsystem.com/building-blocks/core/components/loading | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Menu | dropdown-menu | false | https://www.carbondesignsystem.com/building-blocks/core/components/menu | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Menu buttons | dropdown-menu | false | https://www.carbondesignsystem.com/building-blocks/core/components/menu-buttons | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Modal | modal | false | https://www.carbondesignsystem.com/building-blocks/core/components/modal | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Notification | notification | false | https://www.carbondesignsystem.com/building-blocks/core/components/notification | notification | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Number input | input-number | false | https://www.carbondesignsystem.com/building-blocks/core/components/number-input | input-number | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Pagination | pagination | false | https://www.carbondesignsystem.com/building-blocks/core/components/pagination | pagination | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Popover | tooltip-popover | false | https://www.carbondesignsystem.com/building-blocks/core/components/popover | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Progress bar | progress | false | https://www.carbondesignsystem.com/building-blocks/core/components/progress-bar | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Progress indicator | steps | false | https://www.carbondesignsystem.com/building-blocks/core/components/progress-indicator | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Radio button | choice-controls | false | https://www.carbondesignsystem.com/building-blocks/core/components/radio-button | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Search | search-bar | false | https://www.carbondesignsystem.com/building-blocks/core/components/search | search-bar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Select | select | false | https://www.carbondesignsystem.com/building-blocks/core/components/select | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Slider | slider-rate | false | https://www.carbondesignsystem.com/building-blocks/core/components/slider | input-number | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Structured list | structured-list | true | https://www.carbondesignsystem.com/building-blocks/core/components/structured-list | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tabs | tabs-segmented | false | https://www.carbondesignsystem.com/building-blocks/core/components/tabs | tabs-segmented | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tag | tag-chip | false | https://www.carbondesignsystem.com/building-blocks/core/components/tag | tag-chip | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Text input | form | false | https://www.carbondesignsystem.com/building-blocks/core/components/text-input | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tile | tile | true | https://www.carbondesignsystem.com/building-blocks/core/components/tile | tag-chip | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Toggle | choice-controls | false | https://www.carbondesignsystem.com/building-blocks/core/components/toggle | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Toggletip | toggletip | true | https://www.carbondesignsystem.com/building-blocks/core/components/toggletip | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tooltip | tooltip-popover | false | https://www.carbondesignsystem.com/building-blocks/core/components/tooltip | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tree view | tree | false | https://www.carbondesignsystem.com/building-blocks/core/components/tree-view | tree | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| UI shell | ui-shell-header | true | https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-header | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| UI shell left panel | sidebar-nav | false | https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-left-panel | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| UI shell right panel | ui-shell-right-panel | true | https://www.carbondesignsystem.com/building-blocks/core/components/ui-shell-right-panel | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |

## 实际注册入口
- `link` — Link
- `button` — Button
- `form` — Form / Text input
- `choice-controls` — Checkbox / Radio / Toggle
- `input-number` — Number input / Slider
- `select` — Select / Dropdown / Multiselect
- `upload` — File uploader
- `search-bar` — Search
- `ai-code-block` — Code snippet
- `accordion` — Accordion
- `breadcrumb` — Breadcrumb
- `tabs-segmented` — Tabs / Content switcher
- `pagination` — Pagination
- `dropdown-menu` — Menu / Menu buttons
- `tag-chip` — Tag / Tile
- `card-list` — Contained / Structured / Plain list
- `tree` — Tree view
- `sidebar-nav` — UI shell Header / Left / Right
- `modal` — Modal
- `notification` — Notification
- `progress` — Progress bar / Progress indicator / Loading
- `tooltip-popover` — Tooltip / Toggletip / Popover
- `ai-label` — AI label
- `date-picker` — Date picker
- `table` — Data table / Batch actions

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：25。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `link` | `registry.ts#LinkDemo` | Link |
| `button` | `registry.ts#ButtonDemo` | Button |
| `form` | `registry.ts#FormDemo` | Form / Text input |
| `choice-controls` | `registry.ts#ChoiceDemo` | Checkbox / Radio / Toggle |
| `input-number` | `registry.ts#NumberSliderDemo` | Number input / Slider |
| `select` | `registry.ts#SelectDropdownDemo` | Select / Dropdown / Multiselect |
| `upload` | `registry.ts#UploadDemo` | File uploader |
| `search-bar` | `registry.ts#SearchDemo` | Search |
| `ai-code-block` | `registry.ts#CodeSnippetDemo` | Code snippet |
| `accordion` | `registry.ts#AccordionDemo` | Accordion |
| `breadcrumb` | `registry.ts#BreadcrumbDemo` | Breadcrumb |
| `tabs-segmented` | `registry.ts#TabsSwitchDemo` | Tabs / Content switcher |
| `pagination` | `registry.ts#PaginationDemo` | Pagination |
| `dropdown-menu` | `registry.ts#MenuDemo` | Menu / Menu buttons |
| `tag-chip` | `registry.ts#TagTileDemo` | Tag / Tile |
| `card-list` | `registry.ts#ListsDemo` | Contained / Structured / Plain list |
| `tree` | `registry.ts#TreeDemo` | Tree view |
| `sidebar-nav` | `registry.ts#UiShellDemo` | UI shell Header / Left / Right |
| `modal` | `registry.ts#ModalDemo` | Modal |
| `notification` | `registry.ts#NotificationDemo` | Notification |
| `progress` | `registry.ts#ProgressLoadingDemo` | Progress bar / Progress indicator / Loading |
| `tooltip-popover` | `registry.ts#TooltipDemo` | Tooltip / Toggletip / Popover |
| `ai-label` | `registry.ts#AiLabelDemo` | AI label |
| `date-picker` | `registry.ts#DatePickerDemo` | Date picker |
| `table` | `registry.ts#C0` | Data table / Batch actions |
