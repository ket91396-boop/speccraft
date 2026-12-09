import { ButtonFamily, ChoiceControls, TabsAndSegments } from './components/GroupedDemos';
import { FloatingActionButton, ExtendedFab, FabMenu, Sliders, Chips, Toolbars } from './components/ActionControls';
import { Badges, Cards, Lists, Carousel, Divider, SearchBar, Menus, NavigationBar, NavigationDrawer, AppBars, Tooltips } from './components/ContentAndNavigation';
import { Dialogs, Snackbar, ProgressIndicators, LoadingIndicator, SideSheets, BottomSheets, TimePicker } from './components/FeedbackAndTime';
import Form from './components/Form';
import DatePicker from './components/DatePicker';
import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/Material3NavigationAndSheet';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = {
    "systemId": "material3",
    "name": "Google Material 3",
    "officialHome": "https://m3.material.io/",
    "isDarkDefault": false
};
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
    { componentKey: "button", title: "Buttons / Button groups / Icon buttons / Split button", category: "通用基础", officialUrl: 'https://m3.material.io/components/buttons/overview', anatomyDiff: ["五类按钮使用不同容器、海拔与边框，图标按钮有独立选中态。", "Expressive 按钮组在选中时调整形状，分裂按钮保留独立菜单触发区。"], Component: ButtonFamily },
    { componentKey: "choice-controls", title: "Checkbox / Radio button / Switch", category: "表单录入", officialUrl: 'https://m3.material.io/components/checkbox/overview', anatomyDiff: ["Checkbox 含父级半选，Radio 使用互斥组，Switch 选中时手柄尺寸与位置同时改变。", "三类控件分别使用原生语义、焦点与键盘行为，非同一按钮切换样式。"], Component: ChoiceControls },
    { componentKey: "tabs-segmented", title: "Tabs / Segmented buttons", category: "导航与布局", officialUrl: 'https://m3.material.io/components/tabs/overview', anatomyDiff: ["Tabs 指示条位于底部并关联 tabpanel，支持方向键和 Home/End。", "Segmented 为描边整体胶囊，可多选并在选中时插入勾选图形。"], Component: TabsAndSegments },
    { componentKey: "float-button", title: "Floating action button", category: "通用基础", officialUrl: 'https://m3.material.io/components/floating-action-button/overview', anatomyDiff: ["56px 大形状容器与海拔表现主要页面操作。", "点击添加真实任务，不冒充普通次级小按钮。"], Component: FloatingActionButton },
    { componentKey: "extended-fab", title: "Extended FAB", category: "通用基础", officialUrl: 'https://m3.material.io/components/extended-fab/overview', anatomyDiff: ["图标和文字组成扩展 FAB 宽容器。", "主动作有明确业务结果，保持与纯图标 FAB 的结构差异。"], Component: ExtendedFab, exclusive: true },
    { componentKey: "fab-menu", title: "FAB menu", category: "导航与布局", officialUrl: 'https://m3.material.io/components/fab-menu/overview', anatomyDiff: ["多个相关主操作从 FAB 上方展开。", "操作完成收起菜单，展开触发器在加号/关闭图标间切换。"], Component: FabMenu, exclusive: true },
    { componentKey: "slider-rate", title: "Sliders", category: "表单录入", officialUrl: 'https://m3.material.io/components/sliders/overview', anatomyDiff: ["离散预算滑块有步进与输出读数。", "双输入范围保持上下限约束，不允许区间反转。"], Component: Sliders },
    { componentKey: "tag-chip", title: "Chips", category: "通用基础", officialUrl: 'https://m3.material.io/components/chips/overview', anatomyDiff: ["筛选芯片在选中时插入图标，输入芯片有独立移除尾钮。", "可新增标签并去重，筛选状态与输入标签分别保存。"], Component: Chips },
    { componentKey: "toolbar", title: "Toolbars", category: "导航与布局", officialUrl: 'https://m3.material.io/components/toolbars/overview', anatomyDiff: ["浮动容器使用整组 Tonal 表面，常用操作与设置由竖分隔线分开。", "选中工具与动作反馈分开管理。"], Component: Toolbars, exclusive: true },
    { componentKey: "icon-badge", title: "Badges", category: "通用基础", officialUrl: 'https://m3.material.io/components/badges/overview', anatomyDiff: ["徽标依附图标右上角，计数与宿主点击区分离。", "99+ 溢出、清空与增量计数由真实状态驱动。"], Component: Badges },
    { componentKey: "card-list", title: "Cards / Lists", category: "数据展示", officialUrl: 'https://m3.material.io/components/cards/overview', anatomyDiff: ["Elevated、Filled、Outlined 材质保留媒体、标题、支持文字和操作层级。", "卡内选择和单独操作不是整卡同一个点击事件。"], Component: Cards },
    { componentKey: "m3-lists", title: "Lists", category: "数据展示", officialUrl: 'https://m3.material.io/components/lists/overview', anatomyDiff: ["72px 双行列表含 leading avatar 与 trailing checkbox。", "主文本详情与尾部选择为独立点击目标。"], Component: Lists, exclusive: true },
    { componentKey: "carousel", title: "Carousel", category: "数据展示", officialUrl: 'https://m3.material.io/components/carousel/overview', anatomyDiff: ["大型形状媒体卡横向出入视口，使用 scroll-snap。", "触摸滚动、前后控制与方向键都控制同一专题序列。"], Component: Carousel },
    { componentKey: "divider-space", title: "Divider", category: "通用基础", officialUrl: 'https://m3.material.io/components/divider/overview', anatomyDiff: ["Full-width 与 Inset 分隔线依据 leading 图标位置调整缩进。", "分隔线不作为交互目标，布局开关仅用于验收变体。"], Component: Divider },
    { componentKey: "search-bar", title: "Search", category: "表单录入", officialUrl: 'https://m3.material.io/components/search/overview', anatomyDiff: ["静态搜索条扩展为包含候选的完整表面，前导图标变为返回。", "搜索候选和过滤状态共同支持鼠标、方向键、Enter 和 Escape。"], Component: SearchBar },
    { componentKey: "dropdown-menu", title: "Menus", category: "导航与布局", officialUrl: 'https://m3.material.io/components/menus/overview', anatomyDiff: ["独立阴影表面包含选择图标与菜单文字，锚定于触发按钮。", "Menuitemradio、键盘焦点和取消共同维护选择模式。"], Component: Menus },
    { componentKey: "bottom-bar", title: "Navigation bar", category: "导航与布局", officialUrl: 'https://m3.material.io/components/navigation-bar/overview', anatomyDiff: ["底部导航由图标、Tonal 指示胶囊和标签纵向排列。", "通知点与目的地选中态独立，切换更新当前视图内容。"], Component: NavigationBar },
    { componentKey: "sidebar-nav", title: "Navigation drawer", category: "导航与布局", officialUrl: 'https://m3.material.io/components/navigation-drawer/overview', anatomyDiff: ["完整宽度目的地标签与数量位于抽屉内，而不是窄 Rail。", "模态 scrim、Escape 与目的地选择共同关闭导航。"], Component: NavigationDrawer },
    { componentKey: "app-bars", title: "App bars", category: "导航与布局", officialUrl: 'https://m3.material.io/components/app-bars/overview', anatomyDiff: ["Small/Large 标题依海拔和折叠位置改变结构。", "返回、搜索和溢出动作保留独立图标点击区域。"], Component: AppBars, exclusive: true },
    { componentKey: "tooltip-popover", title: "Tooltips", category: "反馈与可视化", officialUrl: 'https://m3.material.io/components/tooltips/overview', anatomyDiff: ["Plain tooltip 为悬停/焦点的短标签，Rich tooltip 含标题、支持文字和动作。", "两种变体使用不同容器形状和生命周期，非普通 title 属性。"], Component: Tooltips },
    { componentKey: "modal", title: "Dialogs", category: "反馈与可视化", officialUrl: 'https://m3.material.io/components/dialogs/overview', anatomyDiff: ["28px 形状容器组织图标、标题、说明和选项。", "确认与取消分开，焦点圈定与关闭后返回触发器。"], Component: Dialogs },
    { componentKey: "toast-message", title: "Snackbar", category: "反馈与可视化", officialUrl: 'https://m3.material.io/components/snackbar/overview', anatomyDiff: ["底部反色条提供简短状态与内联撤销动作。", "归档可撤销，自动消失计时在卸载时清理。"], Component: Snackbar },
    { componentKey: "progress", title: "Progress indicators", category: "反馈与可视化", officialUrl: 'https://m3.material.io/components/progress-indicators/overview', anatomyDiff: ["线性轨道带末端 stop indicator，环形轨道独立呈现。", "进度可运行、暂停、完成和重置，数字与图形同步。"], Component: ProgressIndicators },
    { componentKey: "skeleton-spin", title: "Loading indicator", category: "反馈与可视化", officialUrl: 'https://m3.material.io/components/loading-indicator/overview', anatomyDiff: ["形状旋转与 morph 表示短时等待，区别于确定性进度。", "完成后替换为完成图形与业务状态文案。"], Component: LoadingIndicator },
    { componentKey: "drawer", title: "Side sheets", category: "反馈与可视化", officialUrl: 'https://m3.material.io/components/side-sheets/overview', anatomyDiff: ["辅助内容从右侧进入，顶部标题、关闭与底部动作独立。", "草稿在取消时恢复，保存才更新主内容。"], Component: SideSheets },
    { componentKey: "bottom-sheet", title: "Bottom sheets", category: "反馈与可视化", officialUrl: 'https://m3.material.io/components/bottom-sheets/overview', anatomyDiff: ["上圆角 Sheet 和 drag handle 锚定底部，选项列表位于同一表面。", "拖动超过阈值关闭，取消与选中有不同状态结果。"], Component: BottomSheets, exclusive: true },
    { componentKey: "time-picker", title: "Time pickers", category: "表单录入", officialUrl: 'https://m3.material.io/components/time-pickers/overview', anatomyDiff: ["表盘径向时刻与大号时分字段联合，AM/PM 为独立分段。", "键盘输入模式可切换，表盘支持按下拖动选择时间。"], Component: TimePicker },
    { componentKey: 'form', title: 'material3 Form', category: '表单录入', officialUrl: 'https://m3.material.io/components/text-fields/overview', anatomyDiff: ["Filled 底线容器与 Outlined 描边容器有不同浮动标签位置。", "支持文字、字符计数、尾部密码可见控制和错误色同时参与字段布局。"], Component: Form },
    { componentKey: 'date-picker', title: 'material3 DatePicker', category: '表单录入', officialUrl: 'https://m3.material.io/components/date-pickers/overview', anatomyDiff: ["28px Tonal 日历容器，圆形选中日和区间色带。", "头部铅笔在日历与键盘输入之间切换，年份网格和底部取消/确定独立。"], Component: DatePicker },
    { componentKey: "navigation-rail", title: "Navigation rail / Filled fields / Bottom sheet", category: "导航与布局", officialUrl: "https://m3.material.io/components/navigation-rail/overview", anatomyDiff: ["图标与标签纵向 Rail 导航，选中项由 Tonal 胶囊承载。", "底部 Sheet 带拖动手柄；Filled 标签依据焦点和值浮动，不使用普通顶部标签。"], Component: C0, exclusive: true }
];
