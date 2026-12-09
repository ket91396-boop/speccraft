# Vercel Geist · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 高密度开发信息、Mono 数字与命令条；官网要求每条边框只绘制一次。
- 命令菜单、破坏性确认输入、过滤参数等在官方导航中独立列出。
- 浏览器导航可枚举；不采用搜索摘要中“没有目录”的不完整结论。

## 完整目录 / 公开证据范围
已观测条目：75。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|
| Avatar | icon-badge | false | https://vercel.com/geist/avatar | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Terminal | terminal | true | https://vercel.com/geist/terminal | ai-code-block | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Address Input | address-input | true | https://vercel.com/geist/address-input | address-phone | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Pill | icon-badge | false | https://vercel.com/geist/badge | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Banner | alert | false | https://vercel.com/geist/banner | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Book | book | true | https://vercel.com/geist/book | developer-media | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Breadcrumbs | breadcrumb | false | https://vercel.com/geist/breadcrumbs | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Browser | browser | true | https://vercel.com/geist/browser | developer-media | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Button | button | false | https://vercel.com/geist/button | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Calendar | calendar | false | https://vercel.com/geist/calendar | calendar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Checkbox | choice-controls | false | https://vercel.com/geist/checkbox | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Choicebox | choicebox | true | https://vercel.com/geist/choicebox | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Clearable Input | clearable-input | true | https://vercel.com/geist/clearable-input | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Code | code | true | https://vercel.com/geist/code | ai-code-block | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Code Block | code-block | true | https://vercel.com/geist/code-block | ai-code-block | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Collapse | accordion | false | https://vercel.com/geist/collapse | accordion | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Combobox | select | false | https://vercel.com/geist/combobox | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Command Menu | command-menu | true | https://vercel.com/geist/command-menu | ai-command-search | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Context Card | context-card | true | https://vercel.com/geist/context-card | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Context Menu | context-menu | true | https://vercel.com/geist/context-menu | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Copy Button | copy-button | true | https://vercel.com/geist/copy-button | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Description | descriptions | false | https://vercel.com/geist/description | accordion | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Destructive Action Modal | destructive-action-modal | true | https://vercel.com/geist/destructive-action-modal | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Destructive Confirmation Input | destructive-confirmation-input | true | https://vercel.com/geist/destructive-confirmation-input | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Dots Menu | dots-menu | true | https://vercel.com/geist/dots-menu | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Drawer | drawer | false | https://vercel.com/geist/drawer | drawer | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Empty State | empty-result | false | https://vercel.com/geist/empty-state | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Entity | entity | true | https://vercel.com/geist/entity | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Error | error | true | https://vercel.com/geist/error | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Error Card | error-card | true | https://vercel.com/geist/error-card | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Feedback | feedback | true | https://vercel.com/geist/feedback | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Fieldset | form | false | https://vercel.com/geist/fieldset | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| File Tree | tree | false | https://vercel.com/geist/file-tree | tree | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Filter Params | filter | false | https://vercel.com/geist/filter-params | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Gauge | gauge | true | https://vercel.com/geist/gauge | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Input | form | false | https://vercel.com/geist/input | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| JSON View | json-view | true | https://vercel.com/geist/json-view | tree | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Keyboard Input | ai-command-search | false | https://vercel.com/geist/keyboard-input | ai-command-search | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Label | label | true | https://vercel.com/geist/label | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Load More Button | load-more-button | true | https://vercel.com/geist/load-more-button | developer-media | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Loading Dots | skeleton-spin | false | https://vercel.com/geist/loading-dots | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Menu | dropdown-menu | false | https://vercel.com/geist/menu | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| MiddleTruncate | middle-truncate | true | https://vercel.com/geist/middle-truncate | developer-media | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Modal | modal | false | https://vercel.com/geist/modal | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Multi Select | select | false | https://vercel.com/geist/multi-select | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Note | alert | false | https://vercel.com/geist/note | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Pagination | pagination | false | https://vercel.com/geist/pagination | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Phone | phone | true | https://vercel.com/geist/phone | address-phone | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Pie Gauge | pie-gauge | true | https://vercel.com/geist/pie-gauge | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Progress | progress | false | https://vercel.com/geist/progress | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Project Banner | project-banner | true | https://vercel.com/geist/project-banner | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Radio | choice-controls | false | https://vercel.com/geist/radio | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Relative Time Card | relative-time-card | true | https://vercel.com/geist/relative-time-card | relative-time-card | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Scroller | scroller | true | https://vercel.com/geist/scroller | developer-media | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Search Input | search-bar | false | https://vercel.com/geist/search-input | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Select | select | false | https://vercel.com/geist/select | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Separator | divider-space | false | https://vercel.com/geist/separator | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Sheet | sheet | true | https://vercel.com/geist/sheet | drawer | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Show more | show-more | true | https://vercel.com/geist/show-more | accordion | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Skeleton | skeleton-spin | false | https://vercel.com/geist/skeleton | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Slider | slider-rate | false | https://vercel.com/geist/slider | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Snippet | snippet | true | https://vercel.com/geist/snippet | ai-code-block | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Spinner | skeleton-spin | false | https://vercel.com/geist/spinner | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Split Button | split-button | true | https://vercel.com/geist/split-button | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Status Dot | status-dot | true | https://vercel.com/geist/status-dot | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Switch | choice-controls | false | https://vercel.com/geist/switch | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Table | table | false | https://vercel.com/geist/table | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tabs | tabs-segmented | false | https://vercel.com/geist/tabs | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Text With Copy Button | text-with-copy-button | true | https://vercel.com/geist/text-with-copy-button | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Textarea | form | false | https://vercel.com/geist/textarea | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Theme Switcher | theme-switcher | true | https://vercel.com/geist/theme-switcher | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Toast | toast-message | false | https://vercel.com/geist/toast | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Toggle | choice-controls | false | https://vercel.com/geist/toggle | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tooltip | tooltip-popover | false | https://vercel.com/geist/tooltip | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Video | video | true | https://vercel.com/geist/video | video | 相关交互演示已实现；官网完整变体与 1:1 未验收 |

## 实际注册入口
- `relative-time-card` — Relative Time Card
- `video` — Video
- `icon-badge` — Avatar / Badge / Entity / Status Dot
- `address-phone` — Address Input / Phone
- `calendar` — Calendar
- `developer-media` — Browser / Book / Scroller / MiddleTruncate
- `dropdown-menu` — Context Menu / Dots Menu
- `divider-space` — Theme Switcher / Separator / Slider / Label
- `table` — Breadcrumbs / Tabs / Filter Params / Pagination
- `accordion` — Collapse / Description / Show more
- `modal` — Modal / Destructive Confirmation Input
- `drawer` — Drawer / Sheet
- `alert` — Note / Banner / Error Card / Empty State
- `progress` — Progress / Gauge / Loading Dots / Skeleton
- `tooltip-popover` — Context Card / Tooltip / Feedback / Toast
- `button` — Button / Split Button / Copy Button
- `form` — Input / Textarea / Fieldset
- `choice-controls` — Checkbox / Radio / Toggle / Choicebox
- `select` — Combobox / Multi Select / Search Input
- `ai-command-search` — Command Menu / Keyboard Input
- `ai-code-block` — Snippet / Code Block / Terminal
- `tree` — File Tree / JSON View
- `deployment-workspace` — 部署工作区 Showcase

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：23。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `relative-time-card` | `registry.ts#RelativeTimeDemo` | Relative Time Card |
| `video` | `registry.ts#VideoDemo` | Video |
| `icon-badge` | `registry.ts#AvatarBadgeDemo` | Avatar / Badge / Entity / Status Dot |
| `address-phone` | `registry.ts#AddressPhoneDemo` | Address Input / Phone |
| `calendar` | `registry.ts#CalendarDemo` | Calendar |
| `developer-media` | `registry.ts#ColorlessMediaDemo` | Browser / Book / Scroller / MiddleTruncate |
| `dropdown-menu` | `registry.ts#ContextMenuDemo` | Context Menu / Dots Menu |
| `divider-space` | `registry.ts#ThemeSeparatorDemo` | Theme Switcher / Separator / Slider / Label |
| `table` | `registry.ts#NavigationDemo` | Breadcrumbs / Tabs / Filter Params / Pagination |
| `accordion` | `registry.ts#CollapseDescriptionDemo` | Collapse / Description / Show more |
| `modal` | `registry.ts#ModalDemo` | Modal / Destructive Confirmation Input |
| `drawer` | `registry.ts#DrawerSheetDemo` | Drawer / Sheet |
| `alert` | `registry.ts#NoteErrorDemo` | Note / Banner / Error Card / Empty State |
| `progress` | `registry.ts#ProgressGaugeDemo` | Progress / Gauge / Loading Dots / Skeleton |
| `tooltip-popover` | `registry.ts#PopoverTooltipDemo` | Context Card / Tooltip / Feedback / Toast |
| `button` | `registry.ts#ButtonDemo` | Button / Split Button / Copy Button |
| `form` | `registry.ts#InputFormDemo` | Input / Textarea / Fieldset |
| `choice-controls` | `registry.ts#ChoicesDemo` | Checkbox / Radio / Toggle / Choicebox |
| `select` | `registry.ts#SelectSearchDemo` | Combobox / Multi Select / Search Input |
| `ai-command-search` | `registry.ts#CommandMenuDemo` | Command Menu / Keyboard Input |
| `ai-code-block` | `registry.ts#CodeTerminalDemo` | Snippet / Code Block / Terminal |
| `tree` | `registry.ts#FileTreeJsonDemo` | File Tree / JSON View |
| `deployment-workspace` | `registry.ts#C0` | 部署工作区 Showcase |
