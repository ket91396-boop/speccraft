# Ant Design + Ant Design X · 官网目录审计

## 范围与证据
- 审计日：2026-12-03。
- 原始导航链接与计算样式：同目录 catalog-evidence.json（有公开目录时）。
- 目录已盘点不等于已复刻；只有实际实现且验证的组件进入 registry.ts。
- 不以搜索摘要的总数为准，按去重后的实际官网链接计数。

## 结构与交互差异
- 24 栅格与水平/垂直标签表单；红色必填星号和字段帮助文案属于表单结构。
- RangePicker 为双面板联动与预设区域；高阶 ProTable 与基础 Table 不等同。
- Ant Design X 依据会话输入、思考、产出和引用拆分组件。

## 完整目录 / 公开证据范围
已观测条目：96。


| 官网组件 | componentKey | exclusive | 官网文档 | 相关实现入口 | 验收状态 |
|---|---|---|---|---|---|
| Button 按钮 | button | false | https://ant.design/components/button-cn | button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| FloatButton 悬浮按钮 | float-button | false | https://ant.design/components/float-button-cn | float-button | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Icon 图标 | icon-badge | false | https://ant.design/components/icon-cn | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Typography 排版 | typography | false | https://ant.design/components/typography-cn | typography | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Divider 分割线 | divider-space | false | https://ant.design/components/divider-cn | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Flex 弹性布局 | flex | true | https://ant.design/components/flex-cn | layout-savebar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Grid 栅格 | grid | true | https://ant.design/components/grid-cn | layout-savebar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Layout 布局 | layout-savebar | false | https://ant.design/components/layout-cn | layout-savebar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Masonry 瀑布流6.0.0 | masonry | true | https://ant.design/components/masonry-cn | masonry | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Space 间距 | divider-space | false | https://ant.design/components/space-cn | divider-space | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Splitter 分隔面板 | splitter | true | https://ant.design/components/splitter-cn | layout-savebar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Anchor 锚点 | anchor | false | https://ant.design/components/anchor-cn | anchor | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Breadcrumb 面包屑 | breadcrumb | false | https://ant.design/components/breadcrumb-cn | breadcrumb | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Dropdown 下拉菜单 | dropdown-menu | false | https://ant.design/components/dropdown-cn | dropdown-menu | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Menu 导航菜单 | dropdown-menu | false | https://ant.design/components/menu-cn | sidebar-nav | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Pagination 分页 | pagination | false | https://ant.design/components/pagination-cn | pagination | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Steps 步骤条 | steps | false | https://ant.design/components/steps-cn | steps | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tabs 标签页 | tabs-segmented | false | https://ant.design/components/tabs-cn | tabs-segmented | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| AutoComplete 自动完成 | select | false | https://ant.design/components/auto-complete-cn | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Cascader 级联选择 | cascader | false | https://ant.design/components/cascader-cn | cascader | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Checkbox 多选框 | choice-controls | false | https://ant.design/components/checkbox-cn | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ColorPicker 颜色选择器 | color-picker | false | https://ant.design/components/color-picker-cn | color-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| DatePicker 日期选择框 | date-picker | false | https://ant.design/components/date-picker-cn | date-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Form 表单 | form | false | https://ant.design/components/form-cn | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Input 输入框 | form | false | https://ant.design/components/input-cn | antd-input | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| InputNumber 数字输入框 | input-number | false | https://ant.design/components/input-number-cn | input-number | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Mentions 提及 | mention-tags | false | https://ant.design/components/mentions-cn | mention-tags | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Radio 单选框 | choice-controls | false | https://ant.design/components/radio-cn | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Rate 评分 | slider-rate | false | https://ant.design/components/rate-cn | slider-rate | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Select 选择器 | select | false | https://ant.design/components/select-cn | select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Slider 滑动输入条 | slider-rate | false | https://ant.design/components/slider-cn | slider-rate | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Switch 开关 | choice-controls | false | https://ant.design/components/switch-cn | choice-controls | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| TimePicker 时间选择框 | time-picker | false | https://ant.design/components/time-picker-cn | time-picker | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Transfer 穿梭框 | transfer | false | https://ant.design/components/transfer-cn | transfer | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| TreeSelect 树选择 | tree-select | true | https://ant.design/components/tree-select-cn | tree-select | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Upload 上传 | upload | false | https://ant.design/components/upload-cn | upload | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Avatar 头像 | icon-badge | false | https://ant.design/components/avatar-cn | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Badge 徽标数 | icon-badge | false | https://ant.design/components/badge-cn | icon-badge | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Calendar 日历 | calendar | false | https://ant.design/components/calendar-cn | calendar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Card 卡片 | card-list | false | https://ant.design/components/card-cn | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Carousel 走马灯 | carousel | false | https://ant.design/components/carousel-cn | carousel | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Collapse 折叠面板 | accordion | false | https://ant.design/components/collapse-cn | accordion | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Descriptions 描述列表 | descriptions | false | https://ant.design/components/descriptions-cn | descriptions | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Empty 空状态 | empty-result | false | https://ant.design/components/empty-cn | empty-result | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Image 图片 | image | true | https://ant.design/components/image-cn | image-preview | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| List 列表已废弃 | card-list | false | https://ant.design/components/list-cn | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Listy 虚拟列表6.6.0 | listy | true | https://ant.design/components/listy-cn | virtual-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Popover 气泡卡片 | tooltip-popover | false | https://ant.design/components/popover-cn | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| QRCode 二维码 | qrcode-statistic | false | https://ant.design/components/qr-code-cn | qrcode-statistic | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Segmented 分段控制器 | tabs-segmented | false | https://ant.design/components/segmented-cn | tabs-segmented | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Statistic 统计数值 | qrcode-statistic | false | https://ant.design/components/statistic-cn | statistic | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Table 表格 | table | false | https://ant.design/components/table-cn | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tag 标签 | tag-chip | false | https://ant.design/components/tag-cn | tag-chip | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Timeline 时间轴 | timeline | false | https://ant.design/components/timeline-cn | timeline | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tooltip 文字提示 | tooltip-popover | false | https://ant.design/components/tooltip-cn | tooltip-popover | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tour 漫游式引导 | tour | false | https://ant.design/components/tour-cn | tour | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Tree 树形控件 | tree | false | https://ant.design/components/tree-cn | tree | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Alert 警告提示 | alert | false | https://ant.design/components/alert-cn | alert | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Drawer 抽屉 | drawer | false | https://ant.design/components/drawer-cn | drawer | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Message 全局提示 | toast-message | false | https://ant.design/components/message-cn | toast-message | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Modal 对话框 | modal | false | https://ant.design/components/modal-cn | modal | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Notification 通知提醒框 | notification | false | https://ant.design/components/notification-cn | notification | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Popconfirm 气泡确认框 | popconfirm | false | https://ant.design/components/popconfirm-cn | popconfirm | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Progress 进度条 | progress | false | https://ant.design/components/progress-cn | progress | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Result 结果 | empty-result | false | https://ant.design/components/result-cn | empty-result | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Skeleton 骨架屏 | skeleton-spin | false | https://ant.design/components/skeleton-cn | skeleton-spin | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Spin 加载中 | skeleton-spin | false | https://ant.design/components/spin-cn | skeleton-spin | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Watermark 水印 | watermark | false | https://ant.design/components/watermark-cn | watermark | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Affix 固钉 | affix | true | https://ant.design/components/affix-cn | watermark | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| App 包裹组件 | app | true | https://ant.design/components/app-cn | config-provider | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| BorderBeam 边框流光6.4.0 | border-beam | true | https://ant.design/components/border-beam-cn | border-beam | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ConfigProvider 全局化配置 | config-provider | true | https://ant.design/components/config-provider-cn | config-provider | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Util 工具类 | _util | true | https://ant.design/components/_util-cn | config-provider | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ProLayout 高级布局 | layout-savebar | false | https://procomponents.ant.design/components/layout | layout-savebar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ProForm 高级表单 | form | false | https://procomponents.ant.design/components/form | form | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ProTable 高级表格 | table | false | https://procomponents.ant.design/components/table | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ProDescriptions 高级定义列表 | descriptions | false | https://procomponents.ant.design/components/descriptions | descriptions | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| ProList 高级列表 | card-list | false | https://procomponents.ant.design/components/list | card-list | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| EditableProTable 可编辑表格 | editable-table | true | https://procomponents.ant.design/components/editable-table | table | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Bubble 对话气泡 | ai-chat | false | https://x.ant.design/components/bubble-cn | ai-chat | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Conversations 管理对话 | ai-conversations | false | https://x.ant.design/components/conversations-cn | ai-conversations | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Notification 系统通知 | notification | false | https://x.ant.design/components/notification-cn | notification | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Welcome 欢迎 | welcome | true | https://x.ant.design/components/welcome-cn | ai-prompts | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Prompts 提示集 | ai-prompts | false | https://x.ant.design/components/prompts-cn | ai-prompts | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Think 思考过程 | ai-thought | false | https://x.ant.design/components/think-cn | ai-thought | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · ThoughtChain 思维链 | ai-thought | false | https://x.ant.design/components/thought-chain-cn | ai-thought | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Attachments 输入附件 | ai-attachments | false | https://x.ant.design/components/attachments-cn | ai-attachments | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Sender 输入框 | ai-prompt-bar | false | https://x.ant.design/components/sender-cn | ai-prompt-bar | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Suggestion 快捷指令 | ai-command-search | false | https://x.ant.design/components/suggestion-cn | ai-command-search | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Actions 操作列表 | actions | true | https://x.ant.design/components/actions-cn | ai-actions | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · CodeHighlighter 代码高亮 | ai-code-block | false | https://x.ant.design/components/code-highlighter-cn | ai-code-block | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · FileCard 文件卡片 | file-card | true | https://x.ant.design/components/file-card-cn | ai-file-folder | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Folder 文件夹 | folder | true | https://x.ant.design/components/folder-cn | ai-file-folder | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Mermaid 图表工具 | mermaid | true | https://x.ant.design/components/mermaid-cn | ai-flowchart | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · Sources 来源引用 | ai-context-cards | false | https://x.ant.design/components/sources-cn | ai-context-cards | 相关交互演示已实现；官网完整变体与 1:1 未验收 |
| Ant Design X · XProvider 全局化配置 | x-provider | true | https://x.ant.design/components/x-provider-cn | x-provider | 相关交互演示已实现；官网完整变体与 1:1 未验收 |

## 实际注册入口
- `upload` — Upload
- `watermark` — Watermark / Affix
- `masonry` — Masonry
- `virtual-list` — Listy
- `config-provider` — ConfigProvider / App / Util
- `qrcode-statistic` — QRCode
- `color-picker` — ColorPicker
- `time-picker` — TimePicker
- `ai-chat` — Bubble 对话气泡
- `ai-conversations` — Conversations 管理对话
- `ai-prompts` — Welcome / Prompts
- `ai-thought` — Think / ThoughtChain
- `ai-command-search` — Suggestion 快捷指令
- `ai-actions` — Actions 操作列表
- `ai-file-folder` — FileCard / Folder
- `ai-context-cards` — Sources 来源引用
- `ai-code-block` — CodeHighlighter
- `ai-flowchart` — Mermaid 已解析流程演示
- `x-provider` — XProvider 配置演示
- `accordion` — Collapse
- `card-list` — Card / List
- `descriptions` — Descriptions
- `timeline` — Timeline
- `carousel` — Carousel
- `tree` — Tree
- `image-preview` — Image
- `statistic` — Statistic
- `calendar` — Calendar
- `button` — Button 按钮
- `typography` — Typography 排版
- `icon-badge` — Icon / Avatar / Badge
- `tag-chip` — Tag 标签
- `divider-space` — Divider / Space
- `float-button` — FloatButton 悬浮按钮
- `border-beam` — BorderBeam 边框流光
- `breadcrumb` — Breadcrumb 面包屑
- `dropdown-menu` — Dropdown 下拉菜单
- `sidebar-nav` — Menu 导航菜单
- `tabs-segmented` — Tabs / Segmented
- `pagination` — Pagination 分页
- `steps` — Steps 步骤条
- `layout-savebar` — Layout / Grid / Flex / Splitter
- `antd-input` — Input 输入框
- `input-number` — InputNumber 数字输入框
- `select` — Select / AutoComplete
- `cascader` — Cascader 级联选择
- `choice-controls` — Checkbox / Radio / Switch
- `slider-rate` — Slider / Rate
- `transfer` — Transfer 穿梭框
- `tree-select` — TreeSelect 树选择
- `modal` — Modal 对话框
- `drawer` — Drawer 抽屉
- `alert` — Alert 警告提示
- `toast-message` — Message 全局提示
- `notification` — Notification 通知提醒
- `tooltip-popover` — Tooltip / Popover
- `popconfirm` — Popconfirm 气泡确认
- `progress` — Progress 进度条
- `skeleton-spin` — Skeleton / Spin
- `empty-result` — Empty / Result
- `form` — antd Form
- `date-picker` — antd DatePicker
- `table` — 可编辑 ProTable
- `ai-attachments` — Attachments 附件横轨
- `ai-prompt-bar` — Sender 高级输入栏
- `tour` — Tour 漫游引导
- `mention-tags` — Mentions 多触发提及
- `anchor` — Anchor / Watermark / FloatButton 组合

## 状态解释与剩余差距
- “相关实现”只表示有对应交互演示，不能等同官网核心组件、全部 API、DOM 或所有变体已复刻。
- 当前没有任何系统完成所有状态的官网截图差分与逐像素验收，`complete` 始终为 false。
- 合并前按 catalog.json 的 verifiedOneToOne 与 implementationStatus 继续逐条核验。

## 最终注册快照（2026-12-04）
注册数：68。本表优先于上方历史阶段映射；不代表官网逐像素验收。

| componentKey | 本地入口 | 标题 |
|---|---|---|
| `upload` | `registry.ts#UploadDemo` | Upload |
| `watermark` | `registry.ts#WatermarkAffixDemo` | Watermark / Affix |
| `masonry` | `registry.ts#MasonryDemo` | Masonry |
| `virtual-list` | `registry.ts#VirtualListDemo` | Listy |
| `config-provider` | `registry.ts#ConfigProviderDemo` | ConfigProvider / App / Util |
| `qrcode-statistic` | `registry.ts#QRCode` | QRCode |
| `color-picker` | `registry.ts#ColorPickerDemo` | ColorPicker |
| `time-picker` | `registry.ts#TimePickerDemo` | TimePicker |
| `ai-chat` | `registry.ts#BubbleDemo` | Bubble 对话气泡 |
| `ai-conversations` | `registry.ts#ConversationsDemo` | Conversations 管理对话 |
| `ai-prompts` | `registry.ts#WelcomePromptsDemo` | Welcome / Prompts |
| `ai-thought` | `registry.ts#ThoughtChainDemo` | Think / ThoughtChain |
| `ai-command-search` | `registry.ts#SuggestionDemo` | Suggestion 快捷指令 |
| `ai-actions` | `registry.ts#ActionsDemo` | Actions 操作列表 |
| `ai-file-folder` | `registry.ts#FileFolderDemo` | FileCard / Folder |
| `ai-context-cards` | `registry.ts#SourcesDemo` | Sources 来源引用 |
| `ai-code-block` | `registry.ts#CodeHighlighterDemo` | CodeHighlighter |
| `ai-flowchart` | `registry.ts#MermaidDemo` | Mermaid 已解析流程演示 |
| `x-provider` | `registry.ts#XProviderDemo` | XProvider 配置演示 |
| `accordion` | `registry.ts#CollapseDemo` | Collapse |
| `card-list` | `registry.ts#CardListDemo` | Card / List |
| `descriptions` | `registry.ts#DescriptionsDemo` | Descriptions |
| `timeline` | `registry.ts#TimelineDemo` | Timeline |
| `carousel` | `registry.ts#CarouselDemo` | Carousel |
| `tree` | `registry.ts#TreeDemo` | Tree |
| `image-preview` | `registry.ts#ImageDemo` | Image |
| `statistic` | `registry.ts#StatisticDemo` | Statistic |
| `calendar` | `registry.ts#CalendarDemo` | Calendar |
| `button` | `registry.ts#ButtonDemo` | Button 按钮 |
| `typography` | `registry.ts#TypographyDemo` | Typography 排版 |
| `icon-badge` | `registry.ts#IconBadgeDemo` | Icon / Avatar / Badge |
| `tag-chip` | `registry.ts#TagDemo` | Tag 标签 |
| `divider-space` | `registry.ts#DividerSpaceDemo` | Divider / Space |
| `float-button` | `registry.ts#FloatButtonDemo` | FloatButton 悬浮按钮 |
| `border-beam` | `registry.ts#BorderBeamDemo` | BorderBeam 边框流光 |
| `breadcrumb` | `registry.ts#BreadcrumbDemo` | Breadcrumb 面包屑 |
| `dropdown-menu` | `registry.ts#DropdownDemo` | Dropdown 下拉菜单 |
| `sidebar-nav` | `registry.ts#MenuDemo` | Menu 导航菜单 |
| `tabs-segmented` | `registry.ts#TabsDemo` | Tabs / Segmented |
| `pagination` | `registry.ts#PaginationDemo` | Pagination 分页 |
| `steps` | `registry.ts#StepsDemo` | Steps 步骤条 |
| `layout-savebar` | `registry.ts#LayoutGridDemo` | Layout / Grid / Flex / Splitter |
| `antd-input` | `registry.ts#InputDemo` | Input 输入框 |
| `input-number` | `registry.ts#InputNumberDemo` | InputNumber 数字输入框 |
| `select` | `registry.ts#SelectDemo` | Select / AutoComplete |
| `cascader` | `registry.ts#CascaderDemo` | Cascader 级联选择 |
| `choice-controls` | `registry.ts#ChoiceDemo` | Checkbox / Radio / Switch |
| `slider-rate` | `registry.ts#SliderRateDemo` | Slider / Rate |
| `transfer` | `registry.ts#TransferDemo` | Transfer 穿梭框 |
| `tree-select` | `registry.ts#TreeSelectDemo` | TreeSelect 树选择 |
| `modal` | `registry.ts#ModalDemo` | Modal 对话框 |
| `drawer` | `registry.ts#DrawerDemo` | Drawer 抽屉 |
| `alert` | `registry.ts#AlertDemo` | Alert 警告提示 |
| `toast-message` | `registry.ts#MessageDemo` | Message 全局提示 |
| `notification` | `registry.ts#NotificationDemo` | Notification 通知提醒 |
| `tooltip-popover` | `registry.ts#TooltipPopoverDemo` | Tooltip / Popover |
| `popconfirm` | `registry.ts#PopconfirmDemo` | Popconfirm 气泡确认 |
| `progress` | `registry.ts#ProgressDemo` | Progress 进度条 |
| `skeleton-spin` | `registry.ts#SkeletonSpinDemo` | Skeleton / Spin |
| `empty-result` | `registry.ts#EmptyResultDemo` | Empty / Result |
| `form` | `registry.ts#Form` | antd Form |
| `date-picker` | `registry.ts#DatePicker` | antd DatePicker |
| `table` | `registry.ts#C0` | 可编辑 ProTable |
| `ai-attachments` | `registry.ts#C1` | Attachments 附件横轨 |
| `ai-prompt-bar` | `registry.ts#C2` | Sender 高级输入栏 |
| `tour` | `registry.ts#C3` | Tour 漫游引导 |
| `mention-tags` | `registry.ts#C4` | Mentions 多触发提及 |
| `anchor` | `registry.ts#C5` | Anchor / Watermark / FloatButton 组合 |
