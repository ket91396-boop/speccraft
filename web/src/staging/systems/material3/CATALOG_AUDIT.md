# Google Material 3 · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- Tonal Surface 与形状层级不是通用后台卡片替色；Filled / Outlined 标签在输入状态中移动。
- 日期选择器含日历与键盘两种模式；导航 Rail、Bar、Drawer 依据屏幕与任务结构区分。
- M3 是设计规范，不存在可直接从网页复制的统一 React DOM。Web 移植需要记录行为与平台差异。

## 完整目录 / 公开证据范围
已观测条目：36。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|
| Button Groups | button-groups | true | https://m3.material.io/components/button-groups/overview | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Buttons | button | false | https://m3.material.io/components/buttons/overview | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Extended Fab | extended-fab | true | https://m3.material.io/components/extended-fab/overview | extended-fab | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Fab Menu | fab-menu | true | https://m3.material.io/components/fab-menu/overview | fab-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Floating Action Button | floating-action-button | true | https://m3.material.io/components/floating-action-button/overview | float-button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Icon Buttons | icon-buttons | true | https://m3.material.io/components/icon-buttons/overview | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Segmented Buttons | tabs-segmented | false | https://m3.material.io/components/segmented-buttons/overview | tabs-segmented | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Split Button | split-button | true | https://m3.material.io/components/split-button | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Date Pickers | date-picker | false | https://m3.material.io/components/date-pickers/overview | date-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Time Pickers | time-picker | false | https://m3.material.io/components/time-pickers/overview | time-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Loading Indicator | skeleton-spin | false | https://m3.material.io/components/loading-indicator/overview | skeleton-spin | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Progress Indicators | progress | false | https://m3.material.io/components/progress-indicators/overview | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Navigation Bar | bottom-bar | false | https://m3.material.io/components/navigation-bar/overview | bottom-bar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Navigation Drawer | sidebar-nav | false | https://m3.material.io/components/navigation-drawer/overview | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Navigation Rail | navigation-rail | true | https://m3.material.io/components/navigation-rail/overview | navigation-rail | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Bottom Sheets | bottom-sheets | true | https://m3.material.io/components/bottom-sheets/overview | bottom-sheet | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Side Sheets | drawer | false | https://m3.material.io/components/side-sheets/overview | drawer | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| App Bars | app-bars | true | https://m3.material.io/components/app-bars/overview | app-bars | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Badges | icon-badge | false | https://m3.material.io/components/badges/overview | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Cards | card-list | false | https://m3.material.io/components/cards/overview | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Carousel | carousel | false | https://m3.material.io/components/carousel/overview | carousel | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Checkbox | choice-controls | false | https://m3.material.io/components/checkbox/overview | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Chips | tag-chip | false | https://m3.material.io/components/chips/overview | tag-chip | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Dialogs | modal | false | https://m3.material.io/components/dialogs/overview | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Divider | divider-space | false | https://m3.material.io/components/divider/overview | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Lists | card-list | false | https://m3.material.io/components/lists/overview | m3-lists | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Menus | dropdown-menu | false | https://m3.material.io/components/menus/overview | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Radio Button | choice-controls | false | https://m3.material.io/components/radio-button/overview | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Search | search-bar | false | https://m3.material.io/components/search/overview | search-bar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Sliders | slider-rate | false | https://m3.material.io/components/sliders/overview | slider-rate | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Snackbar | toast-message | false | https://m3.material.io/components/snackbar/overview | toast-message | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Switch | choice-controls | false | https://m3.material.io/components/switch/overview | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tabs | tabs-segmented | false | https://m3.material.io/components/tabs/overview | tabs-segmented | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Text Fields | form | false | https://m3.material.io/components/text-fields/overview | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Toolbars | toolbars | true | https://m3.material.io/components/toolbars/overview | toolbar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tooltips | tooltip-popover | false | https://m3.material.io/components/tooltips/overview | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |

## 实际注册入口
- `button` — Buttons / Button groups / Icon buttons / Split button
- `choice-controls` — Checkbox / Radio button / Switch
- `tabs-segmented` — Tabs / Segmented buttons
- `float-button` — Floating action button
- `extended-fab` — Extended FAB
- `fab-menu` — FAB menu
- `slider-rate` — Sliders
- `tag-chip` — Chips
- `toolbar` — Toolbars
- `icon-badge` — Badges
- `card-list` — Cards / Lists
- `m3-lists` — Lists
- `carousel` — Carousel
- `divider-space` — Divider
- `search-bar` — Search
- `dropdown-menu` — Menus
- `bottom-bar` — Navigation bar
- `sidebar-nav` — Navigation drawer
- `app-bars` — App bars
- `tooltip-popover` — Tooltips
- `modal` — Dialogs
- `toast-message` — Snackbar
- `progress` — Progress indicators
- `skeleton-spin` — Loading indicator
- `drawer` — Side sheets
- `bottom-sheet` — Bottom sheets
- `time-picker` — Time pickers
- `form` — material3 Form
- `date-picker` — material3 DatePicker
- `navigation-rail` — Navigation rail / Filled fields / Bottom sheet

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：30。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `button` | `registry.ts#ButtonFamily` | Buttons / Button groups / Icon buttons / Split button |
| `choice-controls` | `registry.ts#ChoiceControls` | Checkbox / Radio button / Switch |
| `tabs-segmented` | `registry.ts#TabsAndSegments` | Tabs / Segmented buttons |
| `float-button` | `registry.ts#FloatingActionButton` | Floating action button |
| `extended-fab` | `registry.ts#ExtendedFab` | Extended FAB |
| `fab-menu` | `registry.ts#FabMenu` | FAB menu |
| `slider-rate` | `registry.ts#Sliders` | Sliders |
| `tag-chip` | `registry.ts#Chips` | Chips |
| `toolbar` | `registry.ts#Toolbars` | Toolbars |
| `icon-badge` | `registry.ts#Badges` | Badges |
| `card-list` | `registry.ts#Cards` | Cards / Lists |
| `m3-lists` | `registry.ts#Lists` | Lists |
| `carousel` | `registry.ts#Carousel` | Carousel |
| `divider-space` | `registry.ts#Divider` | Divider |
| `search-bar` | `registry.ts#SearchBar` | Search |
| `dropdown-menu` | `registry.ts#Menus` | Menus |
| `bottom-bar` | `registry.ts#NavigationBar` | Navigation bar |
| `sidebar-nav` | `registry.ts#NavigationDrawer` | Navigation drawer |
| `app-bars` | `registry.ts#AppBars` | App bars |
| `tooltip-popover` | `registry.ts#Tooltips` | Tooltips |
| `modal` | `registry.ts#Dialogs` | Dialogs |
| `toast-message` | `registry.ts#Snackbar` | Snackbar |
| `progress` | `registry.ts#ProgressIndicators` | Progress indicators |
| `skeleton-spin` | `registry.ts#LoadingIndicator` | Loading indicator |
| `drawer` | `registry.ts#SideSheets` | Side sheets |
| `bottom-sheet` | `registry.ts#BottomSheets` | Bottom sheets |
| `time-picker` | `registry.ts#TimePicker` | Time pickers |
| `form` | `registry.ts#Form` | material3 Form |
| `date-picker` | `registry.ts#DatePicker` | material3 DatePicker |
| `navigation-rail` | `registry.ts#C0` | Navigation rail / Filled fields / Bottom sheet |
