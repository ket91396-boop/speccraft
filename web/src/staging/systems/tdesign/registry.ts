import { ImageViewerDemo, GuideDemo } from './components/ImageAndGuide';
import './components/foundation.css';
import TimePicker from './components/TimePicker';
import QRCode from './components/QRCode';
import { TableDemo, CardListDemo, CollapseDemo, DescriptionsDemo, CommentDemo, TimelineDemo, TreeDemo, StatisticEmptyDemo, SwiperDemo } from './components/DataDisplay';
import { DialogDemo, DrawerDemo, AlertMessageDemo, PopupConfirmDemo, ProgressLoadingDemo, WatermarkDemo } from './components/Feedback';
import { ButtonDemo, TypographyDemo, BadgeTagDemo, DividerLayoutDemo, NavigationDemo, TabsDemo, PaginationDemo, StepsDemo, AffixAnchorDemo } from './components/GeneralNavigation';
import { InputDemo, NumberDemo, SelectDemo, CascaderDemo, ChoiceDemo, SliderRateDemo, UploadDemo, TreeSelectDemo } from './components/Inputs';
import Form from './components/Form';
import DatePicker from './components/DatePicker';
import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/ConditionBuilder';
import C1 from './components/TreeTransfer';
import C2 from './components/ColorPickerPanel';
import C3 from './components/ScheduleCalendar';
import C4 from './components/NotificationCenter';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = {
    "systemId": "tdesign",
    "name": "TDesign React Web · 企业扩展演示",
    "officialHome": "https://tdesign.tencent.com/",
    "isDarkDefault": false
};
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
    { componentKey: 'image-preview', title: 'Image / ImageViewer', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/image-viewer', anatomyDiff: ['缩略图适配与大图查看器分开，hover 显示预览遮罩。', '上一张/下一张、缩放/旋转/重置、失败重试与键盘关闭。'], Component: ImageViewerDemo },
    { componentKey: 'tour', title: 'Guide / StickyTool / BackTop', category: '反馈与可视化', officialUrl: 'https://tdesign.tencent.com/react/components/guide', anatomyDiff: ['聚光灯按实际目标区域测量，说明卡与目标分别定位。', '步骤前后/跳过、侧边工具与回到局部顶部均有真实动作。'], Component: GuideDemo },
    { componentKey: 'time-picker', title: 'TimePicker', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/time-picker', anatomyDiff: ['顶部独立时间读数与三列时/分/秒列表，底部此刻/确定。', '范围状态保存起止端，确认执行顺序校验，方向键修改当前列。'], Component: TimePicker },
    { componentKey: 'qrcode-statistic', title: 'QRCode', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/qrcode', anatomyDiff: ['原生 QR Model 2 Version 1-L，真实 Reed–Solomon 校验与 4-module quiet zone。', '活动/加载/过期/已扫描状态和 SVG 下载；最多 17 UTF-8 字节，未宣称全版本全容量。'], Component: QRCode },
    { componentKey: 'table', title: 'Table', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/table', anatomyDiff: ["表头灰色、行 hover、勾选浅蓝、展开详情与单元格编辑独立。", "可切密度、排序、搜索及批量完成，总预算跟随可见集合。"], Component: TableDemo },
    { componentKey: 'card-list', title: 'Card / List', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/card', anatomyDiff: ["卡片有头像标题、内容与 footer 动作，List 改为横向行。", "新增、选择和业务详情均有可验证本地状态。"], Component: CardListDemo },
    { componentKey: 'accordion', title: 'Collapse', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/collapse', anatomyDiff: ["右侧 chevron 与全宽标题区控制正文，面板边界为直线分组。", "手风琴/多展开模式不复用普通 Card 点击。"], Component: CollapseDemo },
    { componentKey: 'descriptions', title: 'Descriptions', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/descriptions', anatomyDiff: ["dl 标签/值分层，带边框和垂直布局改变实际组织。", "只编辑负责人，不把全部只读资料变成普通 Form。"], Component: DescriptionsDemo },
    { componentKey: 'comment', title: 'Comment', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/comment', anatomyDiff: ["头像、作者/时间、正文与小型操作行分层。", "回复会定向填充输入，点赞状态与发布评论分别维护。"], Component: CommentDemo, exclusive: true },
    { componentKey: 'timeline', title: 'Timeline', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/timeline', anatomyDiff: ["日期、完成节点、连接线和内容分别定位。", "可反转/交替，点击里程碑推进完成数量。"], Component: TimelineDemo },
    { componentKey: 'tree', title: 'Tree', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/tree', anatomyDiff: ["父级半选、展开图标和叶级选择是不同操作。", "搜索展开分组并过滤文件，新增叶节点与选中详情真实可用。"], Component: TreeDemo },
    { componentKey: 'empty-result', title: 'Empty / Statistic', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/empty', anatomyDiff: ["空态插图与下一步动作组合，创建后替换为业务统计而非改色。", "统计使用前后缀、等宽数字与中国涨红语义。"], Component: StatisticEmptyDemo },
    { componentKey: 'carousel', title: 'Swiper', category: '数据展示', officialUrl: 'https://tdesign.tencent.com/react/components/swiper', anatomyDiff: ["横向与纵向轨道改变实际 transform 方向。", "指针拖动、键盘与 dot 同步控制同一 page 状态。"], Component: SwiperDemo },
    { componentKey: 'modal', title: 'Dialog', category: '反馈与可视化', officialUrl: 'https://tdesign.tencent.com/react/components/dialog', anatomyDiff: ["标题、主题图标与关闭构成独立头部，正文和 footer 明确分层。", "异步确认禁止重复提交，焦点圈定与恢复。"], Component: DialogDemo },
    { componentKey: 'drawer', title: 'Drawer', category: '反馈与可视化', officialUrl: 'https://tdesign.tencent.com/react/components/drawer', anatomyDiff: ["四方向侧面板具有固定头/footer 与独立滚动主体。", "编辑保存与遮罩关闭分开，局部层级不污染主站。"], Component: DrawerDemo },
    { componentKey: 'alert', title: 'Alert / Message', category: '反馈与可视化', officialUrl: 'https://tdesign.tencent.com/react/components/alert', anatomyDiff: ["Alert 是行内浅色语义块，Message 顶部居中短时展示。", "修复推动风险到成功，消息计时器可清理。"], Component: AlertMessageDemo },
    { componentKey: 'tooltip-popover', title: 'Popup / Tooltip / Popconfirm', category: '反馈与可视化', officialUrl: 'https://tdesign.tencent.com/react/components/popup', anatomyDiff: ["Popup 为白色交互信息面，Tooltip 为悬停/焦点黑色短标签。", "确认归档有取消/提交终态和撤销，不用一个通用弹层替代。"], Component: PopupConfirmDemo },
    { componentKey: 'progress', title: 'Progress / Loading / Skeleton', category: '反馈与可视化', officialUrl: 'https://tdesign.tencent.com/react/components/progress', anatomyDiff: ["线性/环形、Loading 与骨架内容结构分别展示。", "失败重试、暂停、完成和重置都改变真实展示状态。"], Component: ProgressLoadingDemo },
    { componentKey: 'watermark', title: 'Watermark', category: '反馈与可视化', officialUrl: 'https://tdesign.tencent.com/react/components/watermark', anatomyDiff: ["重复文字水印层位于可读文档上方但不拦截鼠标。", "旋转、间距与文案可实时调整，明确不承担防泄露安全职责。"], Component: WatermarkDemo },
    { componentKey: 'button', title: 'Button', category: '通用基础', officialUrl: 'https://tdesign.tencent.com/react/components/button', anatomyDiff: ["base/outline/dashed/text 变体保留 24/32/40px 三档控件密度。", "尾部图标与异步 loading 共享按钮点击锁定。"], Component: ButtonDemo },
    { componentKey: 'typography', title: 'Typography / Link', category: '通用基础', officialUrl: 'https://tdesign.tencent.com/react/components/typography', anatomyDiff: ["36/28px 标题与正文/辅助文案/代码保持排版层级。", "编辑、复制和省略展开保留真实业务文本。"], Component: TypographyDemo },
    { componentKey: 'icon-badge', title: 'Avatar / Badge / Tag', category: '通用基础', officialUrl: 'https://tdesign.tencent.com/react/components/badge', anatomyDiff: ["圆形/方形头像与右上角计数角标独立。", "可关闭标签与部门 CheckTag 拥有不同选择状态。"], Component: BadgeTagDemo },
    { componentKey: 'divider-space', title: 'Grid / Layout / Divider / Space', category: '导航与布局', officialUrl: 'https://tdesign.tencent.com/react/components/grid', anatomyDiff: ["Sider/Header/Content 与栅格区域层级分离。", "列数、间距、侧栏折叠和 Space 方向各自改变布局。"], Component: DividerLayoutDemo },
    { componentKey: 'sidebar-nav', title: 'Menu / Breadcrumb / Dropdown', category: '导航与布局', officialUrl: 'https://tdesign.tencent.com/react/components/menu', anatomyDiff: ["232px 导航与子菜单、64px 收起轨有独立组织。", "面包屑保留当前级，动作 Dropdown 不与导航状态混用。"], Component: NavigationDemo },
    { componentKey: 'tabs-segmented', title: 'Tabs', category: '导航与布局', officialUrl: 'https://tdesign.tencent.com/react/components/tabs', anatomyDiff: ["线形底部指示与卡片标签结构不同，卡片可关闭。", "方向键真实聚焦 Tab，新增/关闭保持有效 active index。"], Component: TabsDemo },
    { componentKey: 'pagination', title: 'Pagination', category: '导航与布局', officialUrl: 'https://tdesign.tencent.com/react/components/pagination', anatomyDiff: ["条数选择、总量、紧凑页码与跳转输入共同组成分页条。", "每页条数改变真实行集合并重置页码。"], Component: PaginationDemo },
    { componentKey: 'steps', title: 'Steps', category: '导航与布局', officialUrl: 'https://tdesign.tencent.com/react/components/steps', anatomyDiff: ["当前蓝实心节点与已完成描边节点不同。", "横/纵步骤结构可切换，失败状态要求重试才能继续。"], Component: StepsDemo },
    { componentKey: 'anchor', title: 'Affix / Anchor', category: '导航与布局', officialUrl: 'https://tdesign.tencent.com/react/components/anchor', anatomyDiff: ["滚动内容内 sticky 工具栏与右侧目录分离。", "目录跟随容器滚动计算章节，不监听全站滚动。"], Component: AffixAnchorDemo },
    { componentKey: 'tdesign-input-family', title: 'Input / Textarea / InputAdornment / RangeInput / TagInput', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/input', anatomyDiff: ["前缀装饰器、范围双输入和可删除标签输入各自拥有不同容器。", "标签 Enter 新建/Backspace 删除、字数计数与范围验证真实联动。"], Component: InputDemo, exclusive: true },
    { componentKey: 'input-number', title: 'InputNumber', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/input-number', anatomyDiff: ["左右减/加按钮与中央数值字段在同一框内。", "0–100 边界、可选步长与方向键共享约束。"], Component: NumberDemo },
    { componentKey: 'select', title: 'Select / SelectInput', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/select', anatomyDiff: ["选择器标签槽与独立输入组合，候选包含多选框。", "全选当前过滤结果与单/多选状态分别控制。"], Component: SelectDemo },
    { componentKey: 'cascader', title: 'Cascader', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/cascader', anatomyDiff: ["省/市/区分栏逐层展开，只有完整叶路径提交。", "搜索按完整地区路径过滤，清空后保留可继续选择状态。"], Component: CascaderDemo },
    { componentKey: 'choice-controls', title: 'Checkbox / Radio / Switch', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/checkbox', anatomyDiff: ["多选半选、单选按钮条、20px 紧凑开关各自使用不同交互结构。", "原生分组语义与开关滑块/文字反馈同时维护。"], Component: ChoiceDemo },
    { componentKey: 'slider-rate', title: 'Slider / Rate', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/slider', anatomyDiff: ["滑块有右侧数值输入；评分是独立橙色星级选择。", "悬停只预览，点击当前评分可清空，方向键可调整。"], Component: SliderRateDemo },
    { componentKey: 'upload', title: 'Upload', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/upload', anatomyDiff: ["虚线拖拽区和文件/图片结果列表分开。", "真实文件预览、大小失败重试、单条移除，object URL 卸载清理。"], Component: UploadDemo },
    { componentKey: 'tree-select', title: 'TreeSelect', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/tree-select', anatomyDiff: ["层级树位于选择弹层内，父级勾选有半选。", "节点展开不等于选中，完成/清空按钮提交当前集合。"], Component: TreeSelectDemo },
    { componentKey: 'form', title: 'tdesign Form', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/form', anatomyDiff: ["标签左/右/顶部对齐，校验反馈图标内嵌于输入尾部。", "支持清除校验但保留值，以及初始值/清空两类重置行为；客户类型联动区域字段。"], Component: Form },
    { componentKey: 'date-picker', title: 'tdesign DatePicker', category: '表单录入', officialUrl: 'https://tdesign.tencent.com/react/components/date-picker', anatomyDiff: ["左侧快捷选择与年/月下拉组成桌面日期面板，周一为首日。", "时间按钮展开独立时/分/秒滚动列，最后必须点击底部确定提交。"], Component: DatePicker },
    { componentKey: "condition-builder", title: "嵌套条件构建器", category: "表单录入", officialUrl: "https://tdesign.tencent.com/react/components/form", anatomyDiff: ["递归 AND/OR 条件组，组与叶节点有不同编辑结构。", "空组和空值会阻止保存；表达式跟随树结构实时生成。"], Component: C0, exclusive: true },
    { componentKey: "transfer", title: "Tree Transfer 树穿梭", category: "表单录入", officialUrl: "https://arco.design/react/components/Transfer", anatomyDiff: ["左侧组织树含父子联级及半选，右侧为已授权成员平铺列表。", "两侧检索与批量移动分开管理，已移入成员不重复出现在候选。"], Component: C1 },
    { componentKey: "color-picker", title: "ColorPicker 面板", category: "表单录入", officialUrl: "https://tdesign.tencent.com/react/components/color-picker", anatomyDiff: ["二维 HSV 面板同时控制饱和度和明度，独立色相及透明度滑块。", "HEX/RGB/HSL 可编辑转换，预设色选中会回写完整颜色状态。"], Component: C2 },
    { componentKey: "calendar", title: "日程排期 Calendar", category: "数据展示", officialUrl: "https://tdesign.tencent.com/react/components/calendar", anatomyDiff: ["月视图 42 格与周视图 7 格使用不同密度。", "跨天事件在每个日期单元连续呈现，编辑含日期范围校验。"], Component: C3 },
    { componentKey: "notification", title: "通知中心（组合演示）", category: "反馈与可视化", officialUrl: "https://tdesign.tencent.com/react/components/notification", anatomyDiff: ["未读统计与分类计数独立于当前筛选，阅读更新未读状态。", "归档可撤销，告警有明确的重试处理结果。"], Component: C4 }
];
