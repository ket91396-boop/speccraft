# Apple HIG · macOS · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 范围为 macOS 网页仿真；系统原生 SwiftUI / AppKit 不可能拥有可复制的官方 React DOM。
- Source List、Inspector、Inset Settings、Context Menu 分属不同职责，不能用统一侧栏表单代替。
- 已读取 8 个分组的官方 DocC JSON，记录 64 个主题；每个主题仍需筛选平台适用性与逐项实现。

## 完整目录 / 公开证据范围
已观测条目：64。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|
| Charts | charts | true | https://developer.apple.com/design/human-interface-guidelines/charts | chart | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Image views | image-views | true | https://developer.apple.com/design/human-interface-guidelines/image-views | 未实现 | 尚无相应实现；未验收 |
| Text views | text-views | true | https://developer.apple.com/design/human-interface-guidelines/text-views | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Web views | web-views | true | https://developer.apple.com/design/human-interface-guidelines/web-views | 未实现 | 尚无相应实现；未验收 |
| Boxes | boxes | true | https://developer.apple.com/design/human-interface-guidelines/boxes | 未实现 | 尚无相应实现；未验收 |
| Collections | collections | true | https://developer.apple.com/design/human-interface-guidelines/collections | 未实现 | 尚无相应实现；未验收 |
| Column views | column-views | true | https://developer.apple.com/design/human-interface-guidelines/column-views | tree | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Disclosure controls | disclosure-controls | true | https://developer.apple.com/design/human-interface-guidelines/disclosure-controls | accordion | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Labels | labels | true | https://developer.apple.com/design/human-interface-guidelines/labels | 未实现 | 尚无相应实现；未验收 |
| Lists and tables | lists-and-tables | true | https://developer.apple.com/design/human-interface-guidelines/lists-and-tables | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Lockups | lockups | true | https://developer.apple.com/design/human-interface-guidelines/lockups | 未实现 | 尚无相应实现；未验收 |
| Outline views | outline-views | true | https://developer.apple.com/design/human-interface-guidelines/outline-views | 未实现 | 尚无相应实现；未验收 |
| Split views | split-views | true | https://developer.apple.com/design/human-interface-guidelines/split-views | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tab views | tab-views | true | https://developer.apple.com/design/human-interface-guidelines/tab-views | accordion | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Activity views | activity-views | true | https://developer.apple.com/design/human-interface-guidelines/activity-views | 未实现 | 尚无相应实现；未验收 |
| Buttons | button | false | https://developer.apple.com/design/human-interface-guidelines/buttons | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Context menus | context-menus | true | https://developer.apple.com/design/human-interface-guidelines/context-menus | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Dock menus | dock-menus | true | https://developer.apple.com/design/human-interface-guidelines/dock-menus | 未实现 | 尚无相应实现；未验收 |
| Edit menus | edit-menus | true | https://developer.apple.com/design/human-interface-guidelines/edit-menus | 未实现 | 尚无相应实现；未验收 |
| Home Screen quick actions | home-screen-quick-actions | true | https://developer.apple.com/design/human-interface-guidelines/home-screen-quick-actions | 未实现 | 尚无相应实现；未验收 |
| Menus | dropdown-menu | false | https://developer.apple.com/design/human-interface-guidelines/menus | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ornaments | ornaments | true | https://developer.apple.com/design/human-interface-guidelines/ornaments | 未实现 | 尚无相应实现；未验收 |
| Pop-up buttons | pop-up-buttons | true | https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Pull-down buttons | pull-down-buttons | true | https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| The menu bar | the-menu-bar | true | https://developer.apple.com/design/human-interface-guidelines/the-menu-bar | 未实现 | 尚无相应实现；未验收 |
| Toolbars | toolbars | true | https://developer.apple.com/design/human-interface-guidelines/toolbars | apple-window-toolbar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Path controls | path-controls | true | https://developer.apple.com/design/human-interface-guidelines/path-controls | 未实现 | 尚无相应实现；未验收 |
| Search fields | search-fields | true | https://developer.apple.com/design/human-interface-guidelines/search-fields | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Sidebars | sidebars | true | https://developer.apple.com/design/human-interface-guidelines/sidebars | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tab bars | tab-bars | true | https://developer.apple.com/design/human-interface-guidelines/tab-bars | 未实现 | 尚无相应实现；未验收 |
| Token fields | token-fields | true | https://developer.apple.com/design/human-interface-guidelines/token-fields | 未实现 | 尚无相应实现；未验收 |
| Action sheets | action-sheets | true | https://developer.apple.com/design/human-interface-guidelines/action-sheets | 未实现 | 尚无相应实现；未验收 |
| Alerts | alerts | true | https://developer.apple.com/design/human-interface-guidelines/alerts | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Page controls | page-controls | true | https://developer.apple.com/design/human-interface-guidelines/page-controls | 未实现 | 尚无相应实现；未验收 |
| Panels | panels | true | https://developer.apple.com/design/human-interface-guidelines/panels | 未实现 | 尚无相应实现；未验收 |
| Popovers | popovers | true | https://developer.apple.com/design/human-interface-guidelines/popovers | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Scroll views | scroll-views | true | https://developer.apple.com/design/human-interface-guidelines/scroll-views | 未实现 | 尚无相应实现；未验收 |
| Sheets | sheets | true | https://developer.apple.com/design/human-interface-guidelines/sheets | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Windows | windows | true | https://developer.apple.com/design/human-interface-guidelines/windows | 未实现 | 尚无相应实现；未验收 |
| Color wells | color-wells | true | https://developer.apple.com/design/human-interface-guidelines/color-wells | color-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Combo boxes | combo-boxes | true | https://developer.apple.com/design/human-interface-guidelines/combo-boxes | 未实现 | 尚无相应实现；未验收 |
| Digit entry views | digit-entry-views | true | https://developer.apple.com/design/human-interface-guidelines/digit-entry-views | 未实现 | 尚无相应实现；未验收 |
| Image wells | image-wells | true | https://developer.apple.com/design/human-interface-guidelines/image-wells | 未实现 | 尚无相应实现；未验收 |
| Pickers | pickers | true | https://developer.apple.com/design/human-interface-guidelines/pickers | date-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Segmented controls | segmented-controls | true | https://developer.apple.com/design/human-interface-guidelines/segmented-controls | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Sliders | slider-rate | false | https://developer.apple.com/design/human-interface-guidelines/sliders | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Steppers | steppers | true | https://developer.apple.com/design/human-interface-guidelines/steppers | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Text fields | form | false | https://developer.apple.com/design/human-interface-guidelines/text-fields | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Toggles | toggles | true | https://developer.apple.com/design/human-interface-guidelines/toggles | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Virtual keyboards | virtual-keyboards | true | https://developer.apple.com/design/human-interface-guidelines/virtual-keyboards | 未实现 | 尚无相应实现；未验收 |
| Activity rings | activity-rings | true | https://developer.apple.com/design/human-interface-guidelines/activity-rings | 未实现 | 尚无相应实现；未验收 |
| Gauges | gauges | true | https://developer.apple.com/design/human-interface-guidelines/gauges | 未实现 | 尚无相应实现；未验收 |
| Progress indicators | progress | false | https://developer.apple.com/design/human-interface-guidelines/progress-indicators | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Rating indicators | rating-indicators | true | https://developer.apple.com/design/human-interface-guidelines/rating-indicators | 未实现 | 尚无相应实现；未验收 |
| App Shortcuts | app-shortcuts | true | https://developer.apple.com/design/human-interface-guidelines/app-shortcuts | 未实现 | 尚无相应实现；未验收 |
| Complications | complications | true | https://developer.apple.com/design/human-interface-guidelines/complications | 未实现 | 尚无相应实现；未验收 |
| Controls | controls | true | https://developer.apple.com/design/human-interface-guidelines/controls | 未实现 | 尚无相应实现；未验收 |
| Live Activities | live-activities | true | https://developer.apple.com/design/human-interface-guidelines/live-activities | 未实现 | 尚无相应实现；未验收 |
| Notifications | notifications | true | https://developer.apple.com/design/human-interface-guidelines/notifications | 未实现 | 尚无相应实现；未验收 |
| Snippets | snippets | true | https://developer.apple.com/design/human-interface-guidelines/snippets | 未实现 | 尚无相应实现；未验收 |
| Status bars | status-bars | true | https://developer.apple.com/design/human-interface-guidelines/status-bars | 未实现 | 尚无相应实现；未验收 |
| Top Shelf | top-shelf | true | https://developer.apple.com/design/human-interface-guidelines/top-shelf | 未实现 | 尚无相应实现；未验收 |
| Watch faces | watch-faces | true | https://developer.apple.com/design/human-interface-guidelines/watch-faces | 未实现 | 尚无相应实现；未验收 |
| Widgets | widgets | true | https://developer.apple.com/design/human-interface-guidelines/widgets | 未实现 | 尚无相应实现；未验收 |

## 实际注册入口
- `apple-window-toolbar` — Toolbars / Menu bar / Windows / Boxes / Tab bars
- `tooltip-popover` — Activity views / Popovers / Action sheets / Panels
- `date-picker` — Pickers / Page controls / Digit entry views
- `chart` — Charts / Image views / Activity rings
- `apple-system-experiences` — System experiences · Web study
- `table` — Lists and tables / Collections
- `tree` — Column views / Outline views / Path controls
- `color-picker` — Color wells / Combo boxes / Token fields / Image wells
- `progress` — Progress indicators / Gauges / Rating indicators
- `typography` — Text views / Web views / Scroll views
- `button` — Buttons / Segmented controls / Steppers
- `choice-controls` — Selection controls
- `form` — Text fields / Search fields / Pop-up buttons
- `dropdown-menu` — Context menus / Pull-down buttons
- `accordion` — Disclosure controls / Tab views
- `modal` — Alerts / Sheets
- `sidebar-nav` — Source list / Inspector
- `time-picker` — Time Picker / Numeric stepper
- `select` — Pop-up Button / Pull-down Button
- `tabs-segmented` — Tab bars / Segmented controls
- `toolbar` — Window Toolbars（exclusive）
- `breadcrumb` — Path Control / Breadcrumb
- `mention-tags` — Token Field / Mention tags
- `slider-rate` — Tick-marked sliders / Rating indicators
- `notification` — Notification Center / Banners

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。
- 64 个官方主题已取 DocC JSON，56 个内容中提及 macOS、8 个无法据此判断；这不是严格的平台适用性结论。
- Widgets / Live Activities / Complications / Top Shelf / Watch faces / 系统键盘等仅为网页结构研究，不能冒充原生系统能力。

## 最终注册快照（2026-12-04）
注册数：25。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `apple-window-toolbar` | `registry.ts#ToolbarMenuDemo` | Toolbars / Menu bar / Windows / Boxes / Tab bars |
| `tooltip-popover` | `registry.ts#SharePopoverDemo` | Activity views / Popovers / Action sheets / Panels |
| `date-picker` | `registry.ts#PickerPageDemo` | Pickers / Page controls / Digit entry views |
| `chart` | `registry.ts#ChartsImageDemo` | Charts / Image views / Activity rings |
| `apple-system-experiences` | `registry.ts#SystemExperienceStudyDemo` | System experiences · Web study |
| `table` | `registry.ts#TableCollectionDemo` | Lists and tables / Collections |
| `tree` | `registry.ts#ColumnOutlineDemo` | Column views / Outline views / Path controls |
| `color-picker` | `registry.ts#ColorComboTokenDemo` | Color wells / Combo boxes / Token fields / Image wells |
| `progress` | `registry.ts#ProgressRatingDemo` | Progress indicators / Gauges / Rating indicators |
| `typography` | `registry.ts#TextWebViewDemo` | Text views / Web views / Scroll views |
| `button` | `registry.ts#ButtonsDemo` | Buttons / Segmented controls / Steppers |
| `choice-controls` | `registry.ts#ChoiceDemo` | Selection controls |
| `form` | `registry.ts#FieldsDemo` | Text fields / Search fields / Pop-up buttons |
| `dropdown-menu` | `registry.ts#ContextMenuDemo` | Context menus / Pull-down buttons |
| `accordion` | `registry.ts#DisclosureDemo` | Disclosure controls / Tab views |
| `modal` | `registry.ts#AlertSheetDemo` | Alerts / Sheets |
| `sidebar-nav` | `registry.ts#C0` | Source list / Inspector |
| `time-picker` | `registry.ts#TimePickerDemo` | Time Picker / Numeric stepper |
| `select` | `registry.ts#SelectDemo` | Pop-up Button / Pull-down Button |
| `tabs-segmented` | `registry.ts#TabsSegmentedDemo` | Tab bars / Segmented controls |
| `toolbar` | `registry.ts#ToolbarDemo` | Window Toolbars |
| `breadcrumb` | `registry.ts#BreadcrumbDemo` | Path Control / Breadcrumb |
| `mention-tags` | `registry.ts#MentionTagsDemo` | Token Field / Mention tags |
| `slider-rate` | `registry.ts#SliderRateDemo` | Tick-marked sliders / Rating indicators |
| `notification` | `registry.ts#NotificationDemo` | Notification Center / Banners |
