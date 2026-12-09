# 腾讯 TDesign React Web · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- React Web 桌面端目录，不混入移动端、小程序或 AIGC 独立产品。
- InputAdornment、RangeInput、SelectInput、TagInput 为明确独立组合输入。
- DatePicker 的预设区、时间列和底部确认流程必须保留；弹出层 Popup 与 Dialog 分开。

## 完整目录 / 公开证据范围
已观测条目：71。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|
| Button 按钮 | button | false | https://tdesign.tencent.com/react/components/button | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Icon 图标 | icon-badge | false | https://tdesign.tencent.com/react/components/icon | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Link 链接 | link | true | https://tdesign.tencent.com/react/components/link | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Typography 排版 | typography | false | https://tdesign.tencent.com/react/components/typography | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Divider 分割线 | divider-space | false | https://tdesign.tencent.com/react/components/divider | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Grid 栅格 | grid | true | https://tdesign.tencent.com/react/components/grid | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Layout 布局 | layout-savebar | false | https://tdesign.tencent.com/react/components/layout | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Space 间距 | divider-space | false | https://tdesign.tencent.com/react/components/space | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Affix 固钉 | affix | true | https://tdesign.tencent.com/react/components/affix | anchor | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Anchor 锚点 | anchor | false | https://tdesign.tencent.com/react/components/anchor | anchor | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| BackTop 回到顶部 | back-top | true | https://tdesign.tencent.com/react/components/back-top | tour | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Breadcrumb 面包屑 | breadcrumb | false | https://tdesign.tencent.com/react/components/breadcrumb | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Dropdown 下拉菜单 | dropdown-menu | false | https://tdesign.tencent.com/react/components/dropdown | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Menu 导航 | dropdown-menu | false | https://tdesign.tencent.com/react/components/menu | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Pagination 分页 | pagination | false | https://tdesign.tencent.com/react/components/pagination | pagination | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Steps 步骤条 | steps | false | https://tdesign.tencent.com/react/components/steps | steps | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| StickyTool 侧边栏 | sticky-tool | true | https://tdesign.tencent.com/react/components/sticky-tool | tour | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tabs 选项卡 | tabs-segmented | false | https://tdesign.tencent.com/react/components/tabs | tabs-segmented | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| AutoComplete 自动填充 | select | false | https://tdesign.tencent.com/react/components/auto-complete | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Cascader 级联选择器 | cascader | false | https://tdesign.tencent.com/react/components/cascader | cascader | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Checkbox 多选框 | choice-controls | false | https://tdesign.tencent.com/react/components/checkbox | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ColorPicker 颜色选择器 | color-picker | false | https://tdesign.tencent.com/react/components/color-picker | color-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| DatePicker 日期选择器 | date-picker | false | https://tdesign.tencent.com/react/components/date-picker | date-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Form 表单 | form | false | https://tdesign.tencent.com/react/components/form | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Input 输入框 | form | false | https://tdesign.tencent.com/react/components/input | tdesign-input-family | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| InputAdornment 输入装饰器 | input-adornment | true | https://tdesign.tencent.com/react/components/input-adornment | tdesign-input-family | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| InputNumber 数字输入框 | input-number | false | https://tdesign.tencent.com/react/components/input-number | input-number | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| TagInput 标签输入框 | mention-tags | false | https://tdesign.tencent.com/react/components/tag-input | tdesign-input-family | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Radio 单选框 | choice-controls | false | https://tdesign.tencent.com/react/components/radio | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| RangeInput 范围输入框 | range-input | true | https://tdesign.tencent.com/react/components/range-input | tdesign-input-family | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Select 选择器 | select | false | https://tdesign.tencent.com/react/components/select | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| SelectInput 筛选器输入框 | select-input | true | https://tdesign.tencent.com/react/components/select-input | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Slider 滑块 | slider-rate | false | https://tdesign.tencent.com/react/components/slider | slider-rate | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Switch 开关 | choice-controls | false | https://tdesign.tencent.com/react/components/switch | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Textarea 多行文本框 | form | false | https://tdesign.tencent.com/react/components/textarea | tdesign-input-family | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Transfer 穿梭框 | transfer | false | https://tdesign.tencent.com/react/components/transfer | transfer | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| TimePicker 时间选择器 | time-picker | false | https://tdesign.tencent.com/react/components/time-picker | time-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| TreeSelect 树选择 | tree-select | true | https://tdesign.tencent.com/react/components/tree-select | tree-select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Upload 上传 | upload | false | https://tdesign.tencent.com/react/components/upload | upload | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Avatar 头像 | icon-badge | false | https://tdesign.tencent.com/react/components/avatar | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Badge 徽标 | icon-badge | false | https://tdesign.tencent.com/react/components/badge | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Calendar 日历 | calendar | false | https://tdesign.tencent.com/react/components/calendar | calendar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Card 卡片 | card-list | false | https://tdesign.tencent.com/react/components/card | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Collapse 折叠面板 | accordion | false | https://tdesign.tencent.com/react/components/collapse | accordion | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Comment 评论 | comment | true | https://tdesign.tencent.com/react/components/comment | comment | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Descriptions 描述 | descriptions | false | https://tdesign.tencent.com/react/components/descriptions | descriptions | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Empty 空状态 | empty-result | false | https://tdesign.tencent.com/react/components/empty | empty-result | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Image 图片 | image | true | https://tdesign.tencent.com/react/components/image | image-preview | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ImageViewer 图片预览 | image-viewer | true | https://tdesign.tencent.com/react/components/image-viewer | image-preview | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| List 列表 | card-list | false | https://tdesign.tencent.com/react/components/list | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Loading 加载 | skeleton-spin | false | https://tdesign.tencent.com/react/components/loading | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Progress 进度条 | progress | false | https://tdesign.tencent.com/react/components/progress | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| QRCode 二维码 | qrcode-statistic | false | https://tdesign.tencent.com/react/components/qrcode | qrcode-statistic | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Skeleton 骨架屏 | skeleton-spin | false | https://tdesign.tencent.com/react/components/skeleton | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Statistic 统计数值 | qrcode-statistic | false | https://tdesign.tencent.com/react/components/statistic | empty-result | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Swiper 轮播框 | carousel | false | https://tdesign.tencent.com/react/components/swiper | carousel | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Table 表格 | table | false | https://tdesign.tencent.com/react/components/table | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tag 标签 | tag-chip | false | https://tdesign.tencent.com/react/components/tag | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Timeline 时间轴 | timeline | false | https://tdesign.tencent.com/react/components/timeline | timeline | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tooltip 文字提示 | tooltip-popover | false | https://tdesign.tencent.com/react/components/tooltip | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tree 树 | tree | false | https://tdesign.tencent.com/react/components/tree | tree | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Watermark 水印 | watermark | false | https://tdesign.tencent.com/react/components/watermark | watermark | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Rate 评分 | slider-rate | false | https://tdesign.tencent.com/react/components/rate | slider-rate | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Alert 警告提醒 | alert | false | https://tdesign.tencent.com/react/components/alert | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Dialog 对话框 | modal | false | https://tdesign.tencent.com/react/components/dialog | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Drawer 抽屉 | drawer | false | https://tdesign.tencent.com/react/components/drawer | drawer | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Guide 引导 | tour | false | https://tdesign.tencent.com/react/components/guide | tour | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Message 全局提示 | toast-message | false | https://tdesign.tencent.com/react/components/message | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Notification 消息通知 | notification | false | https://tdesign.tencent.com/react/components/notification | notification | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Popconfirm 气泡提示框 | popconfirm | false | https://tdesign.tencent.com/react/components/popconfirm | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Popup 弹出层 | popup | true | https://tdesign.tencent.com/react/components/popup | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |

## 实际注册入口
- `image-preview` — Image / ImageViewer
- `tour` — Guide / StickyTool / BackTop
- `time-picker` — TimePicker
- `qrcode-statistic` — QRCode
- `table` — Table
- `card-list` — Card / List
- `accordion` — Collapse
- `descriptions` — Descriptions
- `comment` — Comment
- `timeline` — Timeline
- `tree` — Tree
- `empty-result` — Empty / Statistic
- `carousel` — Swiper
- `modal` — Dialog
- `drawer` — Drawer
- `alert` — Alert / Message
- `tooltip-popover` — Popup / Tooltip / Popconfirm
- `progress` — Progress / Loading / Skeleton
- `watermark` — Watermark
- `button` — Button
- `typography` — Typography / Link
- `icon-badge` — Avatar / Badge / Tag
- `divider-space` — Grid / Layout / Divider / Space
- `sidebar-nav` — Menu / Breadcrumb / Dropdown
- `tabs-segmented` — Tabs
- `pagination` — Pagination
- `steps` — Steps
- `anchor` — Affix / Anchor
- `tdesign-input-family` — Input / Textarea / InputAdornment / RangeInput / TagInput
- `input-number` — InputNumber
- `select` — Select / SelectInput
- `cascader` — Cascader
- `choice-controls` — Checkbox / Radio / Switch
- `slider-rate` — Slider / Rate
- `upload` — Upload
- `tree-select` — TreeSelect
- `form` — tdesign Form
- `date-picker` — tdesign DatePicker
- `condition-builder` — 嵌套条件构建器
- `transfer` — Tree Transfer 树穿梭
- `color-picker` — ColorPicker 面板
- `calendar` — 日程排期 Calendar
- `notification` — 通知中心（组合演示）

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：43。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `image-preview` | `registry.ts#ImageViewerDemo` | Image / ImageViewer |
| `tour` | `registry.ts#GuideDemo` | Guide / StickyTool / BackTop |
| `time-picker` | `registry.ts#TimePicker` | TimePicker |
| `qrcode-statistic` | `registry.ts#QRCode` | QRCode |
| `table` | `registry.ts#TableDemo` | Table |
| `card-list` | `registry.ts#CardListDemo` | Card / List |
| `accordion` | `registry.ts#CollapseDemo` | Collapse |
| `descriptions` | `registry.ts#DescriptionsDemo` | Descriptions |
| `comment` | `registry.ts#CommentDemo` | Comment |
| `timeline` | `registry.ts#TimelineDemo` | Timeline |
| `tree` | `registry.ts#TreeDemo` | Tree |
| `empty-result` | `registry.ts#StatisticEmptyDemo` | Empty / Statistic |
| `carousel` | `registry.ts#SwiperDemo` | Swiper |
| `modal` | `registry.ts#DialogDemo` | Dialog |
| `drawer` | `registry.ts#DrawerDemo` | Drawer |
| `alert` | `registry.ts#AlertMessageDemo` | Alert / Message |
| `tooltip-popover` | `registry.ts#PopupConfirmDemo` | Popup / Tooltip / Popconfirm |
| `progress` | `registry.ts#ProgressLoadingDemo` | Progress / Loading / Skeleton |
| `watermark` | `registry.ts#WatermarkDemo` | Watermark |
| `button` | `registry.ts#ButtonDemo` | Button |
| `typography` | `registry.ts#TypographyDemo` | Typography / Link |
| `icon-badge` | `registry.ts#BadgeTagDemo` | Avatar / Badge / Tag |
| `divider-space` | `registry.ts#DividerLayoutDemo` | Grid / Layout / Divider / Space |
| `sidebar-nav` | `registry.ts#NavigationDemo` | Menu / Breadcrumb / Dropdown |
| `tabs-segmented` | `registry.ts#TabsDemo` | Tabs |
| `pagination` | `registry.ts#PaginationDemo` | Pagination |
| `steps` | `registry.ts#StepsDemo` | Steps |
| `anchor` | `registry.ts#AffixAnchorDemo` | Affix / Anchor |
| `tdesign-input-family` | `registry.ts#InputDemo` | Input / Textarea / InputAdornment / RangeInput / TagInput |
| `input-number` | `registry.ts#NumberDemo` | InputNumber |
| `select` | `registry.ts#SelectDemo` | Select / SelectInput |
| `cascader` | `registry.ts#CascaderDemo` | Cascader |
| `choice-controls` | `registry.ts#ChoiceDemo` | Checkbox / Radio / Switch |
| `slider-rate` | `registry.ts#SliderRateDemo` | Slider / Rate |
| `upload` | `registry.ts#UploadDemo` | Upload |
| `tree-select` | `registry.ts#TreeSelectDemo` | TreeSelect |
| `form` | `registry.ts#Form` | tdesign Form |
| `date-picker` | `registry.ts#DatePicker` | tdesign DatePicker |
| `condition-builder` | `registry.ts#C0` | 嵌套条件构建器 |
| `transfer` | `registry.ts#C1` | Tree Transfer 树穿梭 |
| `color-picker` | `registry.ts#C2` | ColorPicker 面板 |
| `calendar` | `registry.ts#C3` | 日程排期 Calendar |
| `notification` | `registry.ts#C4` | 通知中心（组合演示） |
