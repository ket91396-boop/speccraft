# Shopify Polaris App Home Web Components · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 当前官网 App Home Web Components 与旧 React Polaris 的 IndexTable / Annotated Layout 并非同一代 API。
- Money/Email/URL/Password 等语义字段需单独格式化与校验，不是简单换 input type。
- 现存 ResourceTable 仅是旧式交互移植，不能抵扣当前 web-component Table 的 1:1 验证。

## 完整目录 / 公开证据范围
已观测条目：50。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|
| Button | button | false | https://shopify.dev/docs/api/app-home/latest/web-components/actions/button | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Button Group | button-group | true | https://shopify.dev/docs/api/app-home/latest/web-components/actions/button-group | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Clickable | clickable | true | https://shopify.dev/docs/api/app-home/latest/web-components/actions/clickable | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Clickable Chip | clickable-chip | true | https://shopify.dev/docs/api/app-home/latest/web-components/actions/clickable-chip | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Link | link | true | https://shopify.dev/docs/api/app-home/latest/web-components/actions/link | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Menu | dropdown-menu | false | https://shopify.dev/docs/api/app-home/latest/web-components/actions/menu | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Badge | icon-badge | false | https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/badge | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Banner | alert | false | https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/banner | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Empty State | empty-result | false | https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/empty-state | empty-result | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Progress | progress | false | https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/progress | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Spinner | skeleton-spin | false | https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/spinner | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Number Field | input-number | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/number-field | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Checkbox | choice-controls | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/checkbox | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Choice List | choice-list | true | https://shopify.dev/docs/api/app-home/latest/web-components/forms/choice-list | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Color Field | color-picker | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/color-field | color-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Color Picker | color-picker | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/color-picker | color-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Date Field | date-picker | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/date-field | date-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Date Picker | date-picker | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/date-picker | date-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Drop Zone | upload | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/drop-zone | upload | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Email Field | email-field | true | https://shopify.dev/docs/api/app-home/latest/web-components/forms/email-field | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Money Field | money-field | true | https://shopify.dev/docs/api/app-home/latest/web-components/forms/money-field | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Password Field | password-field | true | https://shopify.dev/docs/api/app-home/latest/web-components/forms/password-field | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Search Field | search-bar | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/search-field | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Select | select | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/select | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Switch | choice-controls | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/switch | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Text Area | form | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/text-area | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Text Field | form | false | https://shopify.dev/docs/api/app-home/latest/web-components/forms/text-field | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Url Field | url-field | true | https://shopify.dev/docs/api/app-home/latest/web-components/forms/url-field | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Box | box | true | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/box | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Divider | divider-space | false | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/divider | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Grid | grid | true | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/grid | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ordered List | ordered-list | true | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/ordered-list | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Page | page | true | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/page | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Query Container | query-container | true | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/query-container | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Section | section | true | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/section | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Stack | stack | true | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/stack | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Table | table | false | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/table | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Unordered List | unordered-list | true | https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/unordered-list | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Avatar | icon-badge | false | https://shopify.dev/docs/api/app-home/latest/web-components/media-and-visuals/avatar | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Icon | icon-badge | false | https://shopify.dev/docs/api/app-home/latest/web-components/media-and-visuals/icon | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Image | image | true | https://shopify.dev/docs/api/app-home/latest/web-components/media-and-visuals/image | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Thumbnail | thumbnail | true | https://shopify.dev/docs/api/app-home/latest/web-components/media-and-visuals/thumbnail | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Modal | modal | false | https://shopify.dev/docs/api/app-home/latest/web-components/overlays/modal | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Popover | tooltip-popover | false | https://shopify.dev/docs/api/app-home/latest/web-components/overlays/popover | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Chip | tag-chip | false | https://shopify.dev/docs/api/app-home/latest/web-components/typography-and-content/chip | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Heading | heading | true | https://shopify.dev/docs/api/app-home/latest/web-components/typography-and-content/heading | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Number | qrcode-statistic | false | https://shopify.dev/docs/api/app-home/latest/web-components/typography-and-content/number | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Paragraph | paragraph | true | https://shopify.dev/docs/api/app-home/latest/web-components/typography-and-content/paragraph | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Text | text | true | https://shopify.dev/docs/api/app-home/latest/web-components/typography-and-content/text | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tooltip | tooltip-popover | false | https://shopify.dev/docs/api/app-home/latest/web-components/typography-and-content/tooltip | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |

## 实际注册入口
- `date-picker` — Date field / Date picker
- `color-picker` — Color field / Color picker
- `icon-badge` — Avatar / Icon / Image / Thumbnail / Typography
- `form` — Text / Email / URL / Money / Password / Text area fields
- `choice-controls` — Checkbox / Choice list / Switch
- `select` — Select / Search field
- `upload` — Drop zone
- `button` — Button / Button group / Clickable / Link / Menu
- `alert` — Badge / Banner / Progress / Spinner
- `empty-result` — Empty state
- `modal` — Modal / Popover
- `typography` — Page / Section / Stack / Grid / Typography
- `table` — IndexTable（多视图 / 筛选器 / 批量操作）
- `drawer` — Sheet / Drawer
- `tabs-segmented` — Tabs / Segmented control
- `pagination` — Pagination
- `tag-chip` — Badge / Tag chip
- `resource-table` — Resource list / Resource table
- `semantic-fields` — Semantic fields
- `card` — Card
- `breadcrumb` — Breadcrumbs
- `tooltip-popover` — Tooltip
- `progress` — Progress indicator
- `skeleton` — Skeleton loading
- `popover` — Popover
- `spinner` — Spinner

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：26。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `date-picker` | `registry.ts#DateRangeStandardDemo` | Date field / Date picker（双月区间） |
| `color-picker` | `registry.ts#ColorPickerDemo` | Color field / Color picker |
| `icon-badge` | `registry.ts#MediaTypographyDemo` | Avatar / Icon / Image / Thumbnail / Typography |
| `form` | `registry.ts#FormAnnotatedDemo` | Annotated Layout / Form / Save Bar |
| `choice-controls` | `registry.ts#ChoiceFieldsDemo` | Checkbox / Choice list / Switch |
| `select` | `registry.ts#SearchSelectDemo` | Select / Search field |
| `upload` | `registry.ts#DropZoneDemo` | Drop zone |
| `button` | `registry.ts#ButtonStandardDemo` | Button / Button group（3D 倒角） |
| `alert` | `registry.ts#AlertBannerStandardDemo` | Banner（四语义） |
| `empty-result` | `registry.ts#EmptyStateDemo` | Empty state |
| `modal` | `registry.ts#ModalPopoverDemo` | Modal / Popover |
| `typography` | `registry.ts#TypographyLayoutDemo` | Page / Section / Stack / Grid / Typography |
| `table` | `registry.ts#TableIndexDemo` | IndexTable（多视图 / 筛选器 / 批量操作） |
| `drawer` | `registry.ts#DrawerSheetDemo` | Sheet / Drawer |
| `tabs-segmented` | `registry.ts#TabsSegmentedDemo` | Tabs / Segmented control |
| `pagination` | `registry.ts#PaginationDemo` | Pagination |
| `tag-chip` | `registry.ts#TagChipDemo` | Badge / Tag chip（进度圆点状态） |
| `resource-table` | `registry.ts#ResourceTableStandardDemo` | Resource list / Resource table |
| `semantic-fields` | `registry.ts#SemanticFieldsStandardDemo` | Semantic fields |
| `card` | `registry.ts#CardStandardDemo` | Card |
| `breadcrumb` | `registry.ts#BreadcrumbStandardDemo` | Breadcrumbs |
| `tooltip-popover` | `registry.ts#TooltipStandardDemo` | Tooltip |
| `progress` | `registry.ts#ProgressStandardDemo` | Progress indicator |
| `skeleton` | `registry.ts#SkeletonStandardDemo` | Skeleton loading |
| `popover` | `registry.ts#PopoverStandardDemo` | Popover |
| `spinner` | `registry.ts#SpinnerStandardDemo` | Spinner |
