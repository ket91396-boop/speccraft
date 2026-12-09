import './components/Inputs.css';
import { ButtonDemo, FormDemo, ChoiceDemo, NumberSliderDemo, SelectDropdownDemo, UploadDemo, SearchDemo, CodeSnippetDemo } from './components/Inputs';
import { AccordionDemo, BreadcrumbDemo, TabsSwitchDemo, PaginationDemo, MenuDemo, TagTileDemo, ListsDemo, TreeDemo, UiShellDemo } from './components/NavigationAndContent';
import { ModalDemo, NotificationDemo, ProgressLoadingDemo, TooltipDemo, AiLabelDemo, DatePickerDemo } from './components/Feedback';
import { LinkDemo } from './components/NavigationAndContent';
import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/CarbonDataTableBatch';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = {
    "systemId": "carbon",
    "name": "IBM Carbon",
    "officialHome": "https://carbondesignsystem.com/",
    "isDarkDefault": false
};
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
    { componentKey: 'link', title: 'Link', category: '通用基础', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/link', anatomyDiff: ['文本链接有明确下划线与内联语义，不用按钮的背景容器。', '独立链接、内联链接、禁用链接分别处理导航和权限状态。'], Component: LinkDemo, exclusive: true },
    { componentKey: 'button', title: 'Button', category: '通用基础', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/button', anatomyDiff: ["48px 锐角按钮含右侧尾图标，Primary/Secondary/Tertiary/Ghost/Danger 分层。", "Loading 阻止重复提交，完成后写入明确业务结果。"], Component: ButtonDemo },
    { componentKey: 'form', title: 'Form / Text input', category: '表单录入', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/form', anatomyDiff: ["标签/帮助文案位于底线上方，字段默认无四周描边。", "密码尾钮与错误信息分离，提交校验与同意条款共同约束。"], Component: FormDemo },
    { componentKey: 'choice-controls', title: 'Checkbox / Radio / Toggle', category: '表单录入', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/checkbox', anatomyDiff: ["Checkbox/Radio 以黑色高对比选择标记，Toggle 用短轨与圆手柄。", "选择组、规格互斥组和启停开关分别使用原生语义。"], Component: ChoiceDemo },
    { componentKey: 'input-number', title: 'Number input / Slider', category: '表单录入', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/number-input', anatomyDiff: ["减号/加号与数字区在同一锐角底线容器中。", "Slider 同时提供数字输入和边界标注，修改共享约束。"], Component: NumberSliderDemo },
    { componentKey: 'select', title: 'Select / Dropdown / Multiselect', category: '表单录入', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/dropdown', anatomyDiff: ["原生 Select 与自绘 Dropdown 分为两类结构。", "Multiselect 在触发区显示选中数，弹层带过滤输入与多选标记。"], Component: SelectDropdownDemo },
    { componentKey: 'upload', title: 'File uploader', category: '表单录入', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/file-uploader', anatomyDiff: ["主按钮、虚线 dropzone 与上传文件列表分离。", "真实本地文件选择、大小限制、错误和单条移除。"], Component: UploadDemo },
    { componentKey: 'search-bar', title: 'Search', category: '表单录入', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/search', anatomyDiff: ["leading 搜索图标与清除尾钮包裹底线输入。", "过滤真实资源集合，空态可恢复，点击打开本地详情。"], Component: SearchDemo },
    { componentKey: 'ai-code-block', title: 'Code snippet', category: '数据展示', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/code-snippet', anatomyDiff: ["浅灰锐角代码区域右上角复制，底部显示更多。", "展开改变真实代码可视高度，复制实际代码文本。"], Component: CodeSnippetDemo },
    { componentKey: 'accordion', title: 'Accordion', category: '数据展示', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/accordion', anatomyDiff: ["单条顶底分割线而非圆角卡片，右侧 chevron。", "多个条目可独立展开，正文包含可执行收起动作。"], Component: AccordionDemo },
    { componentKey: 'breadcrumb', title: 'Breadcrumb', category: '导航与布局', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/breadcrumb', anatomyDiff: ["蓝色祖先链接与黑色当前级以 slash 分隔。", "点击祖先截断路径，不把整条面包屑作为单一链接。"], Component: BreadcrumbDemo },
    { componentKey: 'tabs-segmented', title: 'Tabs / Content switcher', category: '导航与布局', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/tabs', anatomyDiff: ["Tabs 底部品牌蓝 2px 指示与 tabpanel 关联。", "Content switcher 整体描边、深色实心选中，不套用 Tab 结构。"], Component: TabsSwitchDemo },
    { componentKey: 'pagination', title: 'Pagination', category: '导航与布局', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/pagination', anatomyDiff: ["底部分页条融合条数选择、范围计数、页码与分隔的左右按钮。", "改变条数重置页码并更新实际资源切片。"], Component: PaginationDemo },
    { componentKey: 'dropdown-menu', title: 'Menu / Menu buttons', category: '导航与布局', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/menu', anatomyDiff: ["32px 密度上下文菜单、分隔线和危险操作。", "菜单按钮与 overflow 触发独立，子菜单横向展开。"], Component: MenuDemo },
    { componentKey: 'tag-chip', title: 'Tag / Tile', category: '通用基础', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/tag', anatomyDiff: ["Tag 紧凑胶囊与可关闭尾钮，Tile 使用大块锐角内容。", "Selectable tile 通过边框与圆形标记选择，Expandable tile 独立展开。"], Component: TagTileDemo },
    { componentKey: 'card-list', title: 'Contained / Structured / Plain list', category: '数据展示', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/contained-list', anatomyDiff: ["Contained list 带标题工具栏，Structured list 按列组织只读对比。", "选择规格和过滤列表是不同交互；普通嵌套 list 保留列表语义。"], Component: ListsDemo },
    { componentKey: 'tree', title: 'Tree view', category: '数据展示', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/tree-view', anatomyDiff: ["资源树行 32px，选中用灰底加左侧品牌条。", "展开不等于选中，搜索保留分组与对应资源。"], Component: TreeDemo },
    { componentKey: 'sidebar-nav', title: 'UI shell Header / Left / Right', category: '导航与布局', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/ui-shell-header', anatomyDiff: ["黑色全局 48px Header、白色左导航与右辅助面板是三个一等区域。", "左右面板独立开关，内容区路由状态不受折叠影响。"], Component: UiShellDemo },
    { componentKey: 'modal', title: 'Modal', category: '反馈与可视化', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/modal', anatomyDiff: ["标题区有 label 和 headline，footer 两个全宽 64px 操作并排。", "危险确认要求输入 DELETE，普通创建校验名称。"], Component: ModalDemo },
    { componentKey: 'notification', title: 'Notification', category: '反馈与可视化', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/notification', anatomyDiff: ["Inline notification 为带色左线的整行提示，Toast 是独立右侧堆叠面。", "关闭、修复和自动消失计时各自处理。"], Component: NotificationDemo },
    { componentKey: 'progress', title: 'Progress bar / Progress indicator / Loading', category: '反馈与可视化', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/progress-bar', anatomyDiff: ["Progress bar、顶部连接步骤与 inline loading 属于不同信息层。", "失败重试与暂停不会丢失进度，完成会推进步骤。"], Component: ProgressLoadingDemo },
    { componentKey: 'tooltip-popover', title: 'Tooltip / Toggletip / Popover', category: '反馈与可视化', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/toggletip', anatomyDiff: ["Tooltip 仅悬停/焦点标签，Toggletip 点击后允许可交互长内容。", "Popover 承载结构化属性，不把所有浮层当一个 title。"], Component: TooltipDemo },
    { componentKey: 'ai-label', title: 'AI label', category: 'AI 原生', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/ai-label', anatomyDiff: ["AI 标记带紫色发光语义与可点击解释入口。", "解释面板列出数据来源和人工复核操作，不暗示生成内容绝对可靠。"], Component: AiLabelDemo, exclusive: true },
    { componentKey: 'date-picker', title: 'Date picker', category: '表单录入', officialUrl: 'https://carbondesignsystem.com/building-blocks/core/components/date-picker', anatomyDiff: ["日期文本底线输入与锐角日历分离，范围输入分别有标签。", "日历选择区间按先后日期自动排序，明确开始/结束状态。"], Component: DatePickerDemo },
    { componentKey: "table", title: "Data table / Batch actions", category: "数据展示", officialUrl: "https://carbondesignsystem.com/components/data-table/usage/", anatomyDiff: ["展开图标位于选择框左侧，行和表头均为 48px 密度。", "批量选择后纯蓝工具栏覆盖默认工具栏，取消恢复搜索工具。"], Component: C0 }
];
