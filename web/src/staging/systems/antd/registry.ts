import './components/foundation.css';
import { UploadDemo, WatermarkAffixDemo, MasonryDemo, VirtualListDemo, ConfigProviderDemo } from './components/MissingCore';
import QRCode from './components/QRCode';
import { ColorPickerDemo, TimePickerDemo } from './components/ColorAndTime';
import { BubbleDemo, ConversationsDemo, WelcomePromptsDemo, ThoughtChainDemo, SuggestionDemo, ActionsDemo, FileFolderDemo, SourcesDemo, CodeHighlighterDemo, MermaidDemo, XProviderDemo } from './components/AiNative';
import { CollapseDemo, CardListDemo, DescriptionsDemo, TimelineDemo, CarouselDemo, TreeDemo, ImageDemo, StatisticDemo, CalendarDemo } from './components/DataDisplay';
import { ButtonDemo, TypographyDemo, IconBadgeDemo, TagDemo, DividerSpaceDemo, FloatButtonDemo, BorderBeamDemo } from './components/General';
import { BreadcrumbDemo, DropdownDemo, MenuDemo, TabsDemo, PaginationDemo, StepsDemo, LayoutGridDemo } from './components/Navigation';
import { InputDemo, InputNumberDemo, SelectDemo, CascaderDemo, ChoiceDemo, SliderRateDemo, TransferDemo, TreeSelectDemo } from './components/Inputs';
import { ModalDemo, DrawerDemo, AlertDemo, MessageDemo, NotificationDemo, TooltipPopoverDemo, PopconfirmDemo, ProgressDemo, SkeletonSpinDemo, EmptyResultDemo } from './components/Feedback';
import Form from './components/Form';
import DatePicker from './components/DatePicker';
import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/EditableProTable';
import C1 from './components/AttachmentsBar';
import C2 from './components/SenderAdvanced';
import C3 from './components/TourGuide';
import C4 from './components/MentionAutoComplete';
import C5 from './components/AnchorWatermarkFloat';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = {
    "systemId": "antd",
    "name": "Ant Design + Ant Design X",
    "officialHome": "https://ant.design/",
    "isDarkDefault": false
};
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
    { componentKey: 'upload', title: 'Upload', category: '表单录入', officialUrl: 'https://ant.design/components/upload-cn', anatomyDiff: ["picture-card、text、dragger 各有真实 DOM 组织，图像使用本地预览。", "进度、大小失败、重试、移除和卸载资源回收。"], Component: UploadDemo },
    { componentKey: 'watermark', title: 'Watermark / Affix', category: '反馈与可视化', officialUrl: 'https://ant.design/components/watermark-cn', anatomyDiff: ["重复水印与可滚动业务文档叠层，固钉工具栏在容器内定位。", "文字、旋转和 sticky 开关局部控制，不改站点全局。"], Component: WatermarkAffixDemo },
    { componentKey: 'masonry', title: 'Masonry', category: '数据展示', officialUrl: 'https://ant.design/components/masonry-cn', anatomyDiff: ["不等高内容卡片在多列流式排布，不是等高 Grid。", "列数、间隔、新增和卡片操作都有本地状态；算法不冒称等同官方。"], Component: MasonryDemo, exclusive: true },
    { componentKey: 'virtual-list', title: 'Listy', category: '数据展示', officialUrl: 'https://ant.design/components/listy-cn', anatomyDiff: ["2000 条数据只挂载可见区与 overscan 行，固定行高定位。", "搜索、滚动、选择和挂载数量可验证，不用普通 overflow 列表冒充虚拟化。"], Component: VirtualListDemo, exclusive: true },
    { componentKey: 'config-provider', title: 'ConfigProvider / App / Util', category: '数据展示', officialUrl: 'https://ant.design/components/config-provider-cn', anatomyDiff: ["局部主题、尺寸、语言与 disabled 配置效果。", "上下文类能力不是视觉核心组件，不声称完整 antd API 重写。"], Component: ConfigProviderDemo, exclusive: true },
    { componentKey: 'qrcode-statistic', title: 'QRCode', category: '数据展示', officialUrl: 'https://ant.design/components/qr-code-cn', anatomyDiff: ['原生 QR Model 2 Version 1-L，真实 Reed–Solomon 校验与 4-module quiet zone。', '活动/加载/过期/已扫描状态和 SVG 下载；最多 17 UTF-8 字节，未宣称全版本全容量。'], Component: QRCode },
    { componentKey: 'color-picker', title: 'ColorPicker', category: '表单录入', officialUrl: 'https://ant.design/components/color-picker-cn', anatomyDiff: ['紧凑颜色触发器与独立浮层，二维 HSV 和两条滑块分离。', 'HEX 编辑、RGB/HSL 实时转换、透明度和品牌预设分别控制；未实现所有颜色字符串输入解析。'], Component: ColorPickerDemo },
    { componentKey: 'time-picker', title: 'TimePicker', category: '表单录入', officialUrl: 'https://ant.design/components/time-picker-cn', anatomyDiff: ['56px 时/分/秒列，224px 滚动区域与底部此刻/确定操作。', '范围输入分为起止时间，方向键选择与结束早于开始的校验。'], Component: TimePickerDemo },
    { componentKey: 'ai-chat', title: 'Bubble 对话气泡', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/bubble/', anatomyDiff: ["用户/助手气泡分别对齐，头像、正文与 footer 操作分层。", "逐字流式回复、复制、赞踩和多轮消息由本地状态驱动。"], Component: BubbleDemo },
    { componentKey: 'ai-conversations', title: 'Conversations 管理对话', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/conversations/', anatomyDiff: ["按时间分组的会话列表与右侧内容分离。", "新建、重命名、删除和当前会话回退都有真实状态。"], Component: ConversationsDemo },
    { componentKey: 'ai-prompts', title: 'Welcome / Prompts', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/prompts/', anatomyDiff: ["欢迎区由图标、标题和引导文案组成，提示集采用带描述的任务卡。", "分类切换改变实际提示内容，点击后进入已选任务区。"], Component: WelcomePromptsDemo },
    { componentKey: 'ai-thought', title: 'Think / ThoughtChain', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/thought-chain/', anatomyDiff: ["节点序号/完成图标、状态文字与可折叠描述分离。", "运行、暂停、失败重试和重置沿同一执行序列推进。"], Component: ThoughtChainDemo },
    { componentKey: 'ai-command-search', title: 'Suggestion 快捷指令', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/suggestion/', anatomyDiff: ["输入触发的候选弹层在输入框上方呈现。", "实时过滤、方向键、Enter 和 Escape 共享候选状态。"], Component: SuggestionDemo },
    { componentKey: 'ai-actions', title: 'Actions 操作列表', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/actions/', anatomyDiff: ["回复 footer 的复制/重试/赞踩/更多动作独立。", "更多菜单产生明确保存或反馈结果，不是静态图标。"], Component: ActionsDemo, exclusive: true },
    { componentKey: 'ai-file-folder', title: 'FileCard / Folder', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/file-card/', anatomyDiff: ["文件夹头部汇总与可折叠文件卡列表分层。", "文件类型图标、大小、选中预览与单条移除分别处理。"], Component: FileFolderDemo, exclusive: true },
    { componentKey: 'ai-context-cards', title: 'Sources 来源引用', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/sources/', anatomyDiff: ["正文上标引用直接定位来源抽屉的选中条目。", "来源检索、列表选择与内容预览组成双栏结构。"], Component: SourcesDemo },
    { componentKey: 'ai-code-block', title: 'CodeHighlighter', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/code-highlighter/', anatomyDiff: ["行号、等宽代码与关键字分段展示，footer 状态独立。", "复制真实代码，差异模式显示本地已知变更行；不声称完整语法解析器。"], Component: CodeHighlighterDemo },
    { componentKey: 'ai-flowchart', title: 'Mermaid 已解析流程演示', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/mermaid/', anatomyDiff: ["节点、条件胶囊和 SVG 连线分层，分支选择会改变本地状态。", "没有新增 Mermaid 依赖，任意源码解析仍未实现，不可标全功能完成。"], Component: MermaidDemo },
    { componentKey: 'x-provider', title: 'XProvider 配置演示', category: 'AI 原生', officialUrl: 'https://x.ant.design/components/x-provider/', anatomyDiff: ["配置控制局部语言、方向和密度上下文。", "更改仅影响配置预览区域，不改主站主题或文档全局属性。"], Component: XProviderDemo, exclusive: true },
    { componentKey: 'accordion', title: 'Collapse', category: '数据展示', officialUrl: 'https://ant.design/components/collapse-cn', anatomyDiff: ["标题行与独立正文通过 aria-expanded / controls 关联。", "多展开与手风琴模式切换保留可预测的打开集合。"], Component: CollapseDemo },
    { componentKey: 'card-list', title: 'Card / List', category: '数据展示', officialUrl: 'https://ant.design/components/card-cn', anatomyDiff: ["卡片包含头像、标题、描述与 footer 操作；列表改为横向资源行。", "搜索、行选中和详情动作共享业务数据而非静态占位。"], Component: CardListDemo },
    { componentKey: 'descriptions', title: 'Descriptions', category: '数据展示', officialUrl: 'https://ant.design/components/descriptions-cn', anatomyDiff: ["标签与内容使用 dl 语义，可切换边框表格与垂直布局。", "指定负责人字段可行内编辑，不影响其他只读属性。"], Component: DescriptionsDemo },
    { componentKey: 'timeline', title: 'Timeline', category: '数据展示', officialUrl: 'https://ant.design/components/timeline-cn', anatomyDiff: ["日期、节点、连接线与内容四层结构。", "支持左右/交替、反向和未完成节点。"], Component: TimelineDemo },
    { componentKey: 'carousel', title: 'Carousel', category: '数据展示', officialUrl: 'https://ant.design/components/carousel-cn', anatomyDiff: ["单一轨道横向平移并同步底部指示点。", "可触摸/鼠标拖动、方向键与自动播放，计时器清理。"], Component: CarouselDemo },
    { componentKey: 'tree', title: 'Tree', category: '数据展示', officialUrl: 'https://ant.design/components/tree-cn', anatomyDiff: ["文件树展开与父子勾选分开，父级包含半选。", "搜索展开匹配文件，新增叶节点与选中详情都有真实状态。"], Component: TreeDemo },
    { componentKey: 'image-preview', title: 'Image', category: '数据展示', officialUrl: 'https://ant.design/components/image-cn', anatomyDiff: ["缩略图与遮罩大图独立，预览工具条有旋转/缩放。", "失败图与重试是单独路径，不使用外部图片网络。"], Component: ImageDemo },
    { componentKey: 'statistic', title: 'Statistic', category: '数据展示', officialUrl: 'https://ant.design/components/statistic-cn', anatomyDiff: ["等宽数值、前后缀与业务变化方向明确分层。", "收入/增长率/客户数联动新增操作；不伪造不可扫描 QRCode。"], Component: StatisticDemo, exclusive: true },
    { componentKey: 'calendar', title: 'Calendar', category: '数据展示', officialUrl: 'https://ant.design/components/calendar-cn', anatomyDiff: ["月视图日期格有事件摘要，年视图切换为月格。", "选择日期后可新增本地事件，月份导航与选中日期分别保存。"], Component: CalendarDemo },
    { componentKey: "button", title: "Button 按钮", category: "通用基础", officialUrl: 'https://ant.design/components/button-cn', anatomyDiff: ["Primary/Default/Dashed/Link/Text/Danger 的容器、边框、填充与点击目标各异。", "异步 loading 阻止重复操作，图标圆形/圆角按钮保留尺寸差异。"], Component: ButtonDemo },
    { componentKey: "typography", title: "Typography 排版", category: "通用基础", officialUrl: 'https://ant.design/components/typography-cn', anatomyDiff: ["标题层级、代码、高亮、语义文本并非相同标签换颜色。", "复制、行内编辑与两行省略展开保留独立状态。"], Component: TypographyDemo },
    { componentKey: "icon-badge", title: "Icon / Avatar / Badge", category: "通用基础", officialUrl: 'https://ant.design/components/badge-cn', anatomyDiff: ["角标叠加于图标右上方，头像组合具有重叠描边。", "计数递减、溢出 99+ 和状态点与宿主独立。"], Component: IconBadgeDemo },
    { componentKey: "tag-chip", title: "Tag 标签", category: "通用基础", officialUrl: 'https://ant.design/components/tag-cn', anatomyDiff: ["普通可关闭标签与 CheckableTag 使用不同选择/删除结构。", "Enter 新建去重标签，标签关闭不影响部门筛选。"], Component: TagDemo },
    { componentKey: "divider-space", title: "Divider / Space", category: "通用基础", officialUrl: 'https://ant.design/components/space-cn', anatomyDiff: ["分割线中部标题与两侧线段形成结构化内容分组。", "Space 用 flex gap 控制横/纵元素，不使用重复空白节点。"], Component: DividerSpaceDemo },
    { componentKey: "float-button", title: "FloatButton 悬浮按钮", category: "通用基础", officialUrl: 'https://ant.design/components/float-button-cn', anatomyDiff: ["浮动操作组右下角脱离文档流，展开为多个独立圆形动作。", "折叠触发器保留通知与设置结果，不是静态图标。"], Component: FloatButtonDemo },
    { componentKey: "border-beam", title: "BorderBeam 边框流光", category: "通用基础", officialUrl: 'https://ant.design/components/border-beam-cn', anatomyDiff: ["流光独立位于边框层，内层白色内容遮罩保留文本稳定。", "可暂停动画而不阻止卡片内业务操作。"], Component: BorderBeamDemo, exclusive: true },
    { componentKey: "breadcrumb", title: "Breadcrumb 面包屑", category: "导航与布局", officialUrl: 'https://ant.design/components/breadcrumb-cn', anatomyDiff: ["有序路径、分隔符与末级当前页不是同级菜单。", "点击祖先截断路径，保留当前导航结果。"], Component: BreadcrumbDemo },
    { componentKey: "dropdown-menu", title: "Dropdown 下拉菜单", category: "导航与布局", officialUrl: 'https://ant.design/components/dropdown-cn', anatomyDiff: ["锚定弹层独立承载动作行与危险操作。", "方向键移动真实焦点，Enter 执行，Escape 取消。"], Component: DropdownDemo },
    { componentKey: "sidebar-nav", title: "Menu 导航菜单", category: "导航与布局", officialUrl: 'https://ant.design/components/menu-cn', anatomyDiff: ["父级菜单折叠和子菜单选中是不同状态。", "导航收起改变宽度与文本展示，不清空选中目的地。"], Component: MenuDemo },
    { componentKey: "tabs-segmented", title: "Tabs / Segmented", category: "导航与布局", officialUrl: 'https://ant.design/components/tabs-cn', anatomyDiff: ["Line/Card 标签页结构不同，Card 有独立关闭按钮。", "可新增/关闭面板，tab/tabpanel 语义和方向键焦点同步。"], Component: TabsDemo },
    { componentKey: "pagination", title: "Pagination 分页", category: "导航与布局", officialUrl: 'https://ant.design/components/pagination-cn', anatomyDiff: ["页码、省略跳跃、条数选择与快速跳页共用一个分页模型。", "每页条数改变会重置页码，并真实改变展示记录集合。"], Component: PaginationDemo },
    { componentKey: "steps", title: "Steps 步骤条", category: "导航与布局", officialUrl: 'https://ant.design/components/steps-cn', anatomyDiff: ["圆形序号与连接线分别呈现等待/进行/完成/错误。", "业务步骤可前后切换，失败重试不会直接跳过校验。"], Component: StepsDemo },
    { componentKey: "layout-savebar", title: "Layout / Grid / Flex / Splitter", category: "导航与布局", officialUrl: 'https://ant.design/components/layout-cn', anatomyDiff: ["Sider、Header、Content 明确分层，折叠不只是隐藏内容。", "栅格列数与间距实时改变，Splitter 真正指针拖动并支持键盘。"], Component: LayoutGridDemo },
    { componentKey: "antd-input", title: "Input 输入框", category: "表单录入", officialUrl: 'https://ant.design/components/input-cn', anatomyDiff: ["前后缀容器、组合输入、密码尾钮与计数字段采用不同结构。", "清除、可见性和备注字数由独立状态驱动。"], Component: InputDemo, exclusive: true },
    { componentKey: "input-number", title: "InputNumber 数字输入框", category: "表单录入", officialUrl: 'https://ant.design/components/input-number-cn', anatomyDiff: ["上下微型步进按钮位于输入尾部，与货币前缀分开。", "精度、步长、边界和方向键同一约束计算，不用浏览器默认 spin 样式。"], Component: InputNumberDemo },
    { componentKey: "select", title: "Select / AutoComplete", category: "表单录入", officialUrl: 'https://ant.design/components/select-cn', anatomyDiff: ["多选项内嵌标签，搜索框与下拉候选共用选择容器。", "单选/多选/tags 三种模式，键盘补全与空态、标签去重。"], Component: SelectDemo },
    { componentKey: "cascader", title: "Cascader 级联选择", category: "表单录入", officialUrl: 'https://ant.design/components/cascader-cn', anatomyDiff: ["省/市/区三级面板横向展开，只有叶节点提交完整路径。", "搜索匹配完整路径，清空不残留旧输入。"], Component: CascaderDemo },
    { componentKey: "choice-controls", title: "Checkbox / Radio / Switch", category: "表单录入", officialUrl: 'https://ant.design/components/checkbox-cn', anatomyDiff: ["多选半选、单选按钮组、紧凑滑动开关各自保留真实语义。", "开关滑块位移与文字侧切换，单选聚焦与勾选组互不干扰。"], Component: ChoiceDemo },
    { componentKey: "slider-rate", title: "Slider / Rate", category: "表单录入", officialUrl: 'https://ant.design/components/slider-cn', anatomyDiff: ["滑块和星级评分是两个独立输入结构。", "星级悬停预览不立即提交，点击当前值可清除。"], Component: SliderRateDemo },
    { componentKey: "transfer", title: "Transfer 穿梭框", category: "表单录入", officialUrl: 'https://ant.design/components/transfer-cn', anatomyDiff: ["左右候选/已选面板与中间操作列分离。", "两侧选择集合分别管理，移动后清空原侧选择并同步计数。"], Component: TransferDemo },
    { componentKey: "tree-select", title: "TreeSelect 树选择", category: "表单录入", officialUrl: 'https://ant.design/components/tree-select-cn', anatomyDiff: ["下拉内保留组织树层级与独立展开钮。", "父级联级、半选与叶级多选共同维护目标集合。"], Component: TreeSelectDemo },
    { componentKey: "modal", title: "Modal 对话框", category: "反馈与可视化", officialUrl: 'https://ant.design/components/modal-cn', anatomyDiff: ["标题、说明、输入、footer 操作分层，顶部关闭不与确认混用。", "异步保存期间禁用取消，焦点圈定并恢复触发器。"], Component: ModalDemo },
    { componentKey: "drawer", title: "Drawer 抽屉", category: "反馈与可视化", officialUrl: 'https://ant.design/components/drawer-cn', anatomyDiff: ["从四边进入的独立侧面板，头部、滚动主体和底部操作分层。", "保存提交业务状态，Escape 或遮罩关闭只退出浮层。"], Component: DrawerDemo },
    { componentKey: "alert", title: "Alert 警告提示", category: "反馈与可视化", officialUrl: 'https://ant.design/components/alert-cn', anatomyDiff: ["图标、标题、描述、操作与关闭组成行内提示。", "状态类型改变业务文案，修复操作把风险态推进成功态。"], Component: AlertDemo },
    { componentKey: "toast-message", title: "Message 全局提示", category: "反馈与可视化", officialUrl: 'https://ant.design/components/message-cn', anatomyDiff: ["顶部居中紧凑消息不阻断页面，图标与文案横排。", "多条消息排队、自动消失和单条关闭都有清理计时。"], Component: MessageDemo },
    { componentKey: "notification", title: "Notification 通知提醒", category: "反馈与可视化", officialUrl: 'https://ant.design/components/notification-cn', anatomyDiff: ["右侧大尺寸提醒含标题、长描述与底部业务按钮。", "多条堆叠可单条关闭，打开报告有明确本地结果。"], Component: NotificationDemo },
    { componentKey: "tooltip-popover", title: "Tooltip / Popover", category: "反馈与可视化", officialUrl: 'https://ant.design/components/popover-cn', anatomyDiff: ["黑色简短 Tooltip 与白色可交互 Popover 使用不同表面和生命周期。", "Hover/Focus 提示不含动作，Click Popover 支持关注与关闭。"], Component: TooltipPopoverDemo },
    { componentKey: "popconfirm", title: "Popconfirm 气泡确认", category: "反馈与可视化", officialUrl: 'https://ant.design/components/popconfirm-cn', anatomyDiff: ["警告图标、确认问题、说明与短 footer 锚定在危险操作旁。", "异步确认后更新真实归档状态，支持撤销。"], Component: PopconfirmDemo },
    { componentKey: "progress", title: "Progress 进度条", category: "反馈与可视化", officialUrl: 'https://ant.design/components/progress-cn', anatomyDiff: ["线形/圆形进度共用数值但采用不同 DOM/SVG。", "运行、暂停、失败、重试、完成、重置是完整本地推进状态。"], Component: ProgressDemo },
    { componentKey: "skeleton-spin", title: "Skeleton / Spin", category: "反馈与可视化", officialUrl: 'https://ant.design/components/skeleton-cn', anatomyDiff: ["骨架占据内容结构，Spin 覆盖加载区域，不能互相当作同一个占位。", "内容加载完成后替换真实资料，动画可关。"], Component: SkeletonSpinDemo },
    { componentKey: "empty-result", title: "Empty / Result", category: "反馈与可视化", officialUrl: 'https://ant.design/components/result-cn', anatomyDiff: ["空态使用轻量空盒插图，结果页使用大号图形或状态码。", "创建/返回动作真实改变状态，支持成功/错误/403/404/500。"], Component: EmptyResultDemo },
    { componentKey: 'form', title: 'antd Form', category: '表单录入', officialUrl: 'https://ant.design/components/form', anatomyDiff: ["水平/垂直/行内三种 Form.Item 布局，红色必填标记与字段帮助区分层。", "提交滚动聚焦首个错误，字段校验与数据重置分开管理。"], Component: Form },
    { componentKey: 'date-picker', title: 'antd DatePicker', category: '表单录入', officialUrl: 'https://ant.design/components/date-picker', anatomyDiff: ["两个相邻月份联动、左侧 120px 预设栏与悬停选区预览。", "默认选择结束立即提交，可切换 needConfirm 显式确认；支持日期格方向键。"], Component: DatePicker },
    { componentKey: "table", title: "可编辑 ProTable", category: "数据展示", officialUrl: "https://procomponents.ant.design/components/editable-table", anatomyDiff: ["树形子项目逐层展开，行内编辑在保存前保留草稿。", "固定首尾列与工具栏密度/列显隐独立控制。"], Component: C0 },
    { componentKey: "ai-attachments", title: "Attachments 附件横轨", category: "AI 原生", officialUrl: "https://x.ant.design/components/attachments/", anatomyDiff: ["文件列表横向滚动，图像预览和文件类型图标分开呈现。", "拖拽热区、单条进度环与可单独移除的附件状态。"], Component: C1 },
    { componentKey: "ai-prompt-bar", title: "Sender 高级输入栏", category: "AI 原生", officialUrl: "https://x.ant.design/components/sender/", anatomyDiff: ["技能标题槽位在输入区域上方，不是仅带图标的普通 textarea。", "快捷命令候选支持键盘补全，语音演示与提交状态互斥。"], Component: C2 },
    { componentKey: "tour", title: "Tour 漫游引导", category: "反馈与可视化", officialUrl: "https://ant.design/components/tour-cn", anatomyDiff: ["聚光灯根据实际目标矩形定位，步骤变化时重新测量。", "包含跳过、前后步进、焦点圈定和关闭后焦点恢复。"], Component: C3 },
    { componentKey: "mention-tags", title: "Mentions 多触发提及", category: "表单录入", officialUrl: "https://ant.design/components/mentions-cn", anatomyDiff: ["在光标前缀识别 @/#，替换当前提及片段而非覆盖整个输入。", "延迟候选、空态、失败重试与键盘导航共用同一候选状态。"], Component: C4 },
    { componentKey: "anchor", title: "Anchor / Watermark / FloatButton 组合", category: "导航与布局", officialUrl: "https://ant.design/components/anchor-cn", anatomyDiff: ["右侧锚点依据独立滚动容器中的可见章节跟踪。", "水印层不拦截文本操作，浮动操作组单独展开。"], Component: C5 }
];
