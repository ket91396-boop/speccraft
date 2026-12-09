import { RelativeTimeDemo, VideoDemo } from './components/TimeVideo';
import './components/DeveloperPrimitives.css';
import { AvatarBadgeDemo, AddressPhoneDemo, CalendarDemo, ColorlessMediaDemo, ContextMenuDemo, ThemeSeparatorDemo } from './components/Specialized';
import { NavigationDemo, CollapseDescriptionDemo, ModalDemo, DrawerSheetDemo, NoteErrorDemo, ProgressGaugeDemo, PopoverTooltipDemo } from './components/ContentAndOverlays';
import { ButtonDemo, InputFormDemo, ChoicesDemo, SelectSearchDemo, CommandMenuDemo, CodeTerminalDemo, FileTreeJsonDemo } from './components/DeveloperPrimitives';
import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/NativeShowcase';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = {
    "systemId": "vercel-geist",
    "name": "Vercel Geist · Native Showcase",
    "officialHome": "https://vercel.com/geist",
    "isDarkDefault": false
};
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
    { componentKey: 'relative-time-card', title: 'Relative Time Card', category: '数据展示', officialUrl: 'https://vercel.com/geist/relative-time-card', anatomyDiff: ['相对时间保持紧凑文本，悬停/焦点展开完整日期、UTC 与 elapsed。', '计时可暂停/重置、可复制 ISO 时间，卸载清理计时器。'], Component: RelativeTimeDemo, exclusive: true },
    { componentKey: 'video', title: 'Video', category: '数据展示', officialUrl: 'https://vercel.com/geist/video', anatomyDiff: ['视频表面、居中播放控件与底部精简状态条分层。', '本地 Canvas captureStream 生成真实媒体流，支持播放/暂停/静音并回收 tracks；未复现官网所有视频变体。'], Component: VideoDemo, exclusive: true },
    { componentKey: 'icon-badge', title: 'Avatar / Badge / Entity / Status Dot', category: '通用基础', officialUrl: 'https://vercel.com/geist/avatar', anatomyDiff: ["头像组重叠顺序与大小可调，实体信息拆为头像/主标题/辅助文本。", "部署状态点、计数 Pill 与成员选择各自维护状态。"], Component: AvatarBadgeDemo },
    { componentKey: 'address-phone', title: 'Address Input / Phone', category: '表单录入', officialUrl: 'https://vercel.com/geist/address-input', anatomyDiff: ["地址候选有 leading 图标，电话字段由区号 Select 与号码输入组成。", "地址为本地样例过滤、键盘可选，不调用地图/位置服务。"], Component: AddressPhoneDemo, exclusive: true },
    { componentKey: 'calendar', title: 'Calendar', category: '表单录入', officialUrl: 'https://vercel.com/geist/calendar', anatomyDiff: ["紧凑日历以黑色方圆角块选中日期，范围采用浅灰带。", "月份导航、单/区间模式、Today/Clear 使用同一日期状态。"], Component: CalendarDemo },
    { componentKey: 'developer-media', title: 'Browser / Book / Scroller / MiddleTruncate', category: '数据展示', officialUrl: 'https://vercel.com/geist/browser', anatomyDiff: ["Browser 有窗口 chrome，Book 为书脊立体封面，Scroller 为横向卡轨。", "加载更多增加真实条目，MiddleTruncate 保留末尾并可复制完整 ID。"], Component: ColorlessMediaDemo, exclusive: true },
    { componentKey: 'dropdown-menu', title: 'Context Menu / Dots Menu', category: '导航与布局', officialUrl: 'https://vercel.com/geist/context-menu', anatomyDiff: ["右键定位与 Dots 触发共用锚点菜单，动作行和排序组分开。", "Escape、执行与菜单项选择有明确关闭路径。"], Component: ContextMenuDemo },
    { componentKey: 'divider-space', title: 'Theme Switcher / Separator / Slider / Label', category: '通用基础', officialUrl: 'https://vercel.com/geist/separator', anatomyDiff: ["单边绘制 Separator，标签/说明与输入垂直组织。", "深浅主题局限于演示容器，Slider 与 Copy 状态真实可用。"], Component: ThemeSeparatorDemo },
    { componentKey: 'table', title: 'Breadcrumbs / Tabs / Filter Params / Pagination', category: '数据展示', officialUrl: 'https://vercel.com/geist/table', anatomyDiff: ["细线表格、等宽部署 ID 与状态点组成高密度开发信息。", "过滤真实集合、分页和标签/路径各自维护，不只替换标题。"], Component: NavigationDemo },
    { componentKey: 'accordion', title: 'Collapse / Description / Show more', category: '数据展示', officialUrl: 'https://vercel.com/geist/collapse', anatomyDiff: ["无卡片边框的分割线折叠区与等宽 Description 分开。", "构建设置可以编辑保存，长正文有真实展开状态。"], Component: CollapseDescriptionDemo },
    { componentKey: 'modal', title: 'Modal / Destructive Confirmation Input', category: '反馈与可视化', officialUrl: 'https://vercel.com/geist/destructive-confirmation-input', anatomyDiff: ["独立标题/内容/footer，危险确认要求输入完整项目名。", "创建和删除不同流程，Escape/遮罩取消不误提交。"], Component: ModalDemo },
    { componentKey: 'drawer', title: 'Drawer / Sheet', category: '反馈与可视化', officialUrl: 'https://vercel.com/geist/drawer', anatomyDiff: ["Drawer 右侧进入，Sheet 从底部进入且拥有上圆角。", "保留局部标题、表单和底部保存条，不影响主站布局。"], Component: DrawerSheetDemo },
    { componentKey: 'alert', title: 'Note / Banner / Error Card / Empty State', category: '反馈与可视化', officialUrl: 'https://vercel.com/geist/note', anatomyDiff: ["行内 Note 与居中错误卡结构不同。", "重试会从错误切换到可用结果，提示可关闭和恢复。"], Component: NoteErrorDemo },
    { componentKey: 'progress', title: 'Progress / Gauge / Loading Dots / Skeleton', category: '反馈与可视化', officialUrl: 'https://vercel.com/geist/gauge', anatomyDiff: ["细条 Progress、环形 Gauge、Dots 与内容骨架分别呈现。", "进度真实推进、暂停、完成与重置，完成替换业务内容。"], Component: ProgressGaugeDemo },
    { componentKey: 'tooltip-popover', title: 'Context Card / Tooltip / Feedback / Toast', category: '反馈与可视化', officialUrl: 'https://vercel.com/geist/context-card', anatomyDiff: ["悬停短标签与带项目详情的 Context Card、Feedback 表单分开。", "复制、提交反馈与短时 Toast 有明确结果和计时清理。"], Component: PopoverTooltipDemo },
    { componentKey: 'button', title: 'Button / Split Button / Copy Button', category: '通用基础', officialUrl: 'https://vercel.com/geist/button', anatomyDiff: ["高对比主按钮与低海拔次按钮使用严格的单层边界。", "分裂按钮的主操作与菜单触发分开，异步操作可锁定。"], Component: ButtonDemo },
    { componentKey: 'form', title: 'Input / Textarea / Fieldset', category: '表单录入', officialUrl: 'https://vercel.com/geist/fieldset', anatomyDiff: ["Fieldset 用标题打断上边界，底部保存条采用不同表面。", "Clearable 输入、前缀 URL 和密码尾钮使用独立容器。"], Component: InputFormDemo },
    { componentKey: 'choice-controls', title: 'Checkbox / Radio / Toggle / Choicebox', category: '表单录入', officialUrl: 'https://vercel.com/geist/choicebox', anatomyDiff: ["Choicebox 是带标题、描述和右上角选择标记的整块选项。", "复选、互斥和紧凑黑白 Toggle 分别维护原生语义。"], Component: ChoicesDemo },
    { componentKey: 'select', title: 'Combobox / Multi Select / Search Input', category: '表单录入', officialUrl: 'https://vercel.com/geist/combobox', anatomyDiff: ["过滤输入位于选择弹层内部，触发区汇总所选环境。", "方向键与 Enter 操作多选集合，空态与清除在同一表面。"], Component: SelectSearchDemo },
    { componentKey: 'ai-command-search', title: 'Command Menu / Keyboard Input', category: '导航与布局', officialUrl: 'https://vercel.com/geist/command-menu', anatomyDiff: ["搜索输入、分组标题、动作行快捷键和 footer 键盘说明四层。", "鼠标与键盘共享滑动索引，执行后关闭并回写业务动作。"], Component: CommandMenuDemo },
    { componentKey: 'ai-code-block', title: 'Snippet / Code Block / Terminal', category: '数据展示', officialUrl: 'https://vercel.com/geist/terminal', anatomyDiff: ["可复制命令条与终端日志表面分开，等宽 ID 和相对计时用于对齐。", "本地阶段日志真实推进，不发起外部部署。"], Component: CodeTerminalDemo },
    { componentKey: 'tree', title: 'File Tree / JSON View', category: '数据展示', officialUrl: 'https://vercel.com/geist/file-tree', anatomyDiff: ["文件树与右侧 JSON 源码面板分栏，不用通用表格替代。", "文件夹展开和叶节点选择分开，JSON 可折叠。"], Component: FileTreeJsonDemo },
    { componentKey: "deployment-workspace", title: "部署工作区 Showcase", category: "数据展示", officialUrl: "https://vercel.com/geist", anatomyDiff: ["建筑式细线表格、等宽部署 ID 与分支，而非传统彩色卡片后台。", "CLI 可复制，部署日志按阶段推进，错误行可重试。"], Component: C0, exclusive: true }
];
