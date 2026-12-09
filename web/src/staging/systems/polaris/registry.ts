import './components/SemanticFields.css';
import './components/StandardSlots.css';
import { ColorPickerDemo, MediaTypographyDemo } from './components/DateColorMedia';
import { ChoiceFieldsDemo, SearchSelectDemo, DropZoneDemo } from './components/SemanticFields';
import { EmptyStateDemo, ModalPopoverDemo, TypographyLayoutDemo } from './components/ActionsAndFeedback';
import type { StagedComponentEntry } from '../types';
import './tokens.css';
import {
  AlertBannerStandardDemo, BreadcrumbStandardDemo, ButtonStandardDemo, CardStandardDemo,
  DateRangeStandardDemo, DrawerSheetDemo, FormAnnotatedDemo, PaginationDemo, PopoverStandardDemo,
  ProgressStandardDemo, ResourceTableStandardDemo, SemanticFieldsStandardDemo, SkeletonStandardDemo,
  SpinnerStandardDemo, TableIndexDemo, TabsSegmentedDemo, TagChipDemo, TooltipStandardDemo,
} from './components/StandardSlots';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = {
  systemId: 'polaris', name: 'Shopify Polaris', officialHome: 'https://shopify.dev/docs/api/polaris', isDarkDefault: false,
};
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
  { componentKey: 'date-picker', title: 'Date field / Date picker（双月区间）', category: '表单录入', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/forms/date-picker', anatomyDiff: ['双月日历、区间底色与快捷预设组成商家日期工具，而非 M3 单月圆形选择器。', '日期头、开始/结束边界与应用状态独立，选择过程可回退。'], Component: DateRangeStandardDemo },
  { componentKey: 'color-picker', title: 'Color field / Color picker', category: '表单录入', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/forms/color-picker', anatomyDiff: ['饱和度面板和独立色相/透明度字段组成商店品牌编辑区。', 'HEX 编辑与右侧商店预览真实联动，不复用其他系统的颜色 UI。'], Component: ColorPickerDemo },
  { componentKey: 'icon-badge', title: 'Avatar / Icon / Image / Thumbnail / Typography', category: '数据展示', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/media-and-visuals/avatar', anatomyDiff: ['商家头像、商品媒体容器和内容排版明确分层。', '本地图片可选、失败与移除，object URL 卸载清理；短文提示使用独立浮层。'], Component: MediaTypographyDemo },
  { componentKey: 'form', title: 'Annotated Layout / Form / Save Bar', category: '表单录入', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/forms/text-field', anatomyDiff: ['左侧说明列与右侧字段列组成 Polaris Annotated Layout，区别于 AntD FormItem 垂直堆叠。', '底部炭黑 Save Bar 承载放弃/保存，形成 Shopify 管理台持续编辑交互。'], Component: FormAnnotatedDemo },
  { componentKey: 'choice-controls', title: 'Checkbox / Choice list / Switch', category: '表单录入', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/forms/choice-list', anatomyDiff: ['多选渠道、互斥配送与紧凑 Switch 采用不同原生语义。', 'Switch 辅助文案不内嵌于控件，黑色选中符合 Admin 状态语言。'], Component: ChoiceFieldsDemo },
  { componentKey: 'select', title: 'Select / Search field', category: '表单录入', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/forms/select', anatomyDiff: ['搜索与有标签的 Select 并列工具区。', '筛选真实商品列表，空态清除后恢复所有商品。'], Component: SearchSelectDemo },
  { componentKey: 'upload', title: 'Drop zone', category: '表单录入', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/forms/drop-zone', anatomyDiff: ['虚线拖放区集中 Add files 主动作与支持文案。', '本地文件大小校验和已选文件列表分开，不调用服务端。'], Component: DropZoneDemo },
  { componentKey: 'button', title: 'Button / Button group（3D 倒角）', category: '通用基础', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/actions/button', anatomyDiff: ['绿色 3D 倒角主钮、低海拔次按钮与纯文字链接保留 Polaris 层级，区别于 M3 Filled Button。', 'Button group 将上架/草稿/更多收束为同一动作簇，点击反馈写入真实本地状态。'], Component: ButtonStandardDemo },
  { componentKey: 'alert', title: 'Banner（四语义）', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/banner', anatomyDiff: ['Banner 的语义色边与白色内容区分离，success/info/warning/critical 由同一业务上下文切换。', '关闭按钮只隐藏当前提示，重新选择语义会恢复，不使用 AntD message 顶部漂浮模式。'], Component: AlertBannerStandardDemo },
  { componentKey: 'empty-result', title: 'Empty state', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/empty-state', anatomyDiff: ['商家空态包含插图、说明、主次动作和下一步引导。', '创建示例会真实替换空态内容，不是空按钮。'], Component: EmptyStateDemo },
  { componentKey: 'modal', title: 'Modal / Popover', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/overlays/modal', anatomyDiff: ['Modal 顶部标题带与 footer 操作独立，Popover 锚定局部触发器。', '商品系列创建与渠道勾选分别管理，Escape 关闭而不提交。'], Component: ModalPopoverDemo },
  { componentKey: 'typography', title: 'Page / Section / Stack / Grid / Typography', category: '导航与布局', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/page', anatomyDiff: ['Page 最大宽度、Section 内容分组和 Stack 方向共同控制页面骨架。', '容器查询根据内容宽度切换网格，不依赖全站 viewport。'], Component: TypographyLayoutDemo },
  { componentKey: 'table', title: 'IndexTable（多视图 / 筛选器 / 批量操作）', category: '数据展示', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/layout-and-structure/table', anatomyDiff: ['IndexTable 用视图 Tab、筛选器和搜索工具条形成资源管理上下文，区别于 M3 DataTable 仅表头筛选。', '勾选后出现批量操作条，状态 Dot 与业务行绑定而非独立装饰。'], Component: TableIndexDemo },
  { componentKey: 'drawer', title: 'Sheet / Drawer', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/overlays/sheet', anatomyDiff: ['Sheet 从右侧承载商品编辑上下文，背景遮罩和底部操作共同构成 Polaris 侧面工作流。', 'Escape 与点击遮罩关闭但不保存，区别于 AntD Drawer 的默认 footer 约定。'], Component: DrawerSheetDemo },
  { componentKey: 'tabs-segmented', title: 'Tabs / Segmented control', category: '导航与布局', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/actions/tabs', anatomyDiff: ['选中态采用炭黑块与平直边界，Tab panel 紧邻内容，区别于 M3 胶囊式 SegmentedButton。', '每次切换独立更新概览/库存/活动业务文案。'], Component: TabsSegmentedDemo },
  { componentKey: 'pagination', title: 'Pagination', category: '导航与布局', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/navigation/pagination', anatomyDiff: ['页码与前后箭头并列且当前页使用炭黑反差，遵循 Admin 密度。', '页码按钮真实更新区间摘要并在首尾禁用，不依赖路由跳转。'], Component: PaginationDemo },
  { componentKey: 'tag-chip', title: 'Badge / Tag chip（进度圆点状态）', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/app-home/latest/web-components/feedback-and-status-indicators/badge', anatomyDiff: ['Badge 将状态圆点置于短标签前，区别于 AntD Tag 的纯色块语义。', '状态标签可移除并由新增动作恢复，展示真实本地集合变化。'], Component: TagChipDemo },
  { componentKey: 'resource-table', title: 'Resource list / Resource table', category: '数据展示', officialUrl: 'https://shopify.dev/docs/api/polaris/components/tables/resource-list', anatomyDiff: ['资源行强调媒体、名称、状态与行级查看动作，区别于通用表格的均匀单元格。', '搜索只更新本地资源集合，导出反馈不触发网络请求。'], Component: ResourceTableStandardDemo },
  { componentKey: 'semantic-fields', title: 'Semantic fields', category: '表单录入', officialUrl: 'https://shopify.dev/docs/api/polaris/components/forms', anatomyDiff: ['字段按业务语义展示备注与建议动作，不把说明塞入通用 FormItem。', '填入建议和保存备注各自更新本地状态，便于检查语义字段的提交边界。'], Component: SemanticFieldsStandardDemo },
  { componentKey: 'card', title: 'Card', category: '数据展示', officialUrl: 'https://shopify.dev/docs/api/polaris/components/layout-and-structure/card', anatomyDiff: ['卡片媒体、文本和单一精选动作分层，使用低对比边框而非 M3 高阴影。', '精选按钮直接切换本地状态，保持商家工作台可操作。'], Component: CardStandardDemo },
  { componentKey: 'breadcrumb', title: 'Breadcrumbs', category: '导航与布局', officialUrl: 'https://shopify.dev/docs/api/polaris/components/navigation/breadcrumbs', anatomyDiff: ['路径使用轻量文字链与当前页标记，区别于 AntD 面包屑的斜杠装饰。', '点击任意层级真实更新当前页面状态。'], Component: BreadcrumbStandardDemo },
  { componentKey: 'tooltip-popover', title: 'Tooltip', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/polaris/components/feedback/tooltip', anatomyDiff: ['说明浮层紧贴触发器且仅承载短文，不使用全局 Toast。', '键盘 focus 与鼠标 hover 同时控制可见性并保持作用域。'], Component: TooltipStandardDemo },
  { componentKey: 'progress', title: 'Progress indicator', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/polaris/components/feedback/progress-bar', anatomyDiff: ['细长绿色进度轨道用于导入任务，区别于 M3 LinearProgress 的强调色体系。', '继续导入每次推进 10%，达到 100% 后可重新开始。'], Component: ProgressStandardDemo },
  { componentKey: 'skeleton', title: 'Skeleton loading', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/polaris/components/feedback/skeleton-body-text', anatomyDiff: ['不同宽度灰色条表达资源内容结构，而不是 Spinner 替代品。', '本地按钮切换加载与完整内容两种状态。'], Component: SkeletonStandardDemo },
  { componentKey: 'popover', title: 'Popover', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/polaris/components/overlays/popover', anatomyDiff: ['菜单锚定触发器并在小范围内承载商品动作，区别于全屏 Modal。', '菜单项点击关闭当前作用域，不改变页面路由。'], Component: PopoverStandardDemo },
  { componentKey: 'spinner', title: 'Spinner', category: '反馈与可视化', officialUrl: 'https://shopify.dev/docs/api/polaris/components/feedback/spinner', anatomyDiff: ['Spinner 作为按钮内联状态，配合同步文案而非独立占位。', '定时器在组件卸载时清理，完成后自动恢复可操作按钮。'], Component: SpinnerStandardDemo },
];
