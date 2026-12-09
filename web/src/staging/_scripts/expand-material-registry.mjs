import fs from 'node:fs/promises';
const file='/Users/kt/Desktop/UIWEB/web/src/staging/systems/material3/registry.ts';let text=await fs.readFile(file,'utf8');
const imports="import { ButtonFamily, ChoiceControls, TabsAndSegments } from './components/GroupedDemos';\nimport { FloatingActionButton, ExtendedFab, FabMenu, Sliders, Chips, Toolbars } from './components/ActionControls';\nimport { Badges, Cards, Lists, Carousel, Divider, SearchBar, Menus, NavigationBar, NavigationDrawer, AppBars, Tooltips } from './components/ContentAndNavigation';\nimport { Dialogs, Snackbar, ProgressIndicators, LoadingIndicator, SideSheets, BottomSheets, TimePicker } from './components/FeedbackAndTime';\n";
const entries=[
['button','Buttons / Button groups / Icon buttons / Split button','通用基础','buttons','ButtonFamily',['五类按钮使用不同容器、海拔与边框，图标按钮有独立选中态。','Expressive 按钮组在选中时调整形状，分裂按钮保留独立菜单触发区。']],
['choice-controls','Checkbox / Radio button / Switch','表单录入','checkbox','ChoiceControls',['Checkbox 含父级半选，Radio 使用互斥组，Switch 选中时手柄尺寸与位置同时改变。','三类控件分别使用原生语义、焦点与键盘行为，非同一按钮切换样式。']],
['tabs-segmented','Tabs / Segmented buttons','导航与布局','tabs','TabsAndSegments',['Tabs 指示条位于底部并关联 tabpanel，支持方向键和 Home/End。','Segmented 为描边整体胶囊，可多选并在选中时插入勾选图形。']],
['float-button','Floating action button','通用基础','floating-action-button','FloatingActionButton',['56px 大形状容器与海拔表现主要页面操作。','点击添加真实任务，不冒充普通次级小按钮。']],
['extended-fab','Extended FAB','通用基础','extended-fab','ExtendedFab',['图标和文字组成扩展 FAB 宽容器。','主动作有明确业务结果，保持与纯图标 FAB 的结构差异。'],true],
['fab-menu','FAB menu','导航与布局','fab-menu','FabMenu',['多个相关主操作从 FAB 上方展开。','操作完成收起菜单，展开触发器在加号/关闭图标间切换。'],true],
['slider-rate','Sliders','表单录入','sliders','Sliders',['离散预算滑块有步进与输出读数。','双输入范围保持上下限约束，不允许区间反转。']],
['tag-chip','Chips','通用基础','chips','Chips',['筛选芯片在选中时插入图标，输入芯片有独立移除尾钮。','可新增标签并去重，筛选状态与输入标签分别保存。']],
['m3-toolbars','Toolbars','导航与布局','toolbars','Toolbars',['浮动容器使用整组 Tonal 表面，常用操作与设置由竖分隔线分开。','选中工具与动作反馈分开管理。'],true],
['icon-badge','Badges','通用基础','badges','Badges',['徽标依附图标右上角，计数与宿主点击区分离。','99+ 溢出、清空与增量计数由真实状态驱动。']],
['card-list','Cards / Lists','数据展示','cards','Cards',['Elevated、Filled、Outlined 材质保留媒体、标题、支持文字和操作层级。','卡内选择和单独操作不是整卡同一个点击事件。']],
['m3-lists','Lists','数据展示','lists','Lists',['72px 双行列表含 leading avatar 与 trailing checkbox。','主文本详情与尾部选择为独立点击目标。'],true],
['carousel','Carousel','数据展示','carousel','Carousel',['大型形状媒体卡横向出入视口，使用 scroll-snap。','触摸滚动、前后控制与方向键都控制同一专题序列。']],
['divider-space','Divider','通用基础','divider','Divider',['Full-width 与 Inset 分隔线依据 leading 图标位置调整缩进。','分隔线不作为交互目标，布局开关仅用于验收变体。']],
['search-bar','Search','表单录入','search','SearchBar',['静态搜索条扩展为包含候选的完整表面，前导图标变为返回。','搜索候选和过滤状态共同支持鼠标、方向键、Enter 和 Escape。']],
['dropdown-menu','Menus','导航与布局','menus','Menus',['独立阴影表面包含选择图标与菜单文字，锚定于触发按钮。','Menuitemradio、键盘焦点和取消共同维护选择模式。']],
['bottom-bar','Navigation bar','导航与布局','navigation-bar','NavigationBar',['底部导航由图标、Tonal 指示胶囊和标签纵向排列。','通知点与目的地选中态独立，切换更新当前视图内容。']],
['sidebar-nav','Navigation drawer','导航与布局','navigation-drawer','NavigationDrawer',['完整宽度目的地标签与数量位于抽屉内，而不是窄 Rail。','模态 scrim、Escape 与目的地选择共同关闭导航。']],
['app-bars','App bars','导航与布局','app-bars','AppBars',['Small/Large 标题依海拔和折叠位置改变结构。','返回、搜索和溢出动作保留独立图标点击区域。'],true],
['tooltip-popover','Tooltips','反馈与可视化','tooltips','Tooltips',['Plain tooltip 为悬停/焦点的短标签，Rich tooltip 含标题、支持文字和动作。','两种变体使用不同容器形状和生命周期，非普通 title 属性。']],
['modal','Dialogs','反馈与可视化','dialogs','Dialogs',['28px 形状容器组织图标、标题、说明和选项。','确认与取消分开，焦点圈定与关闭后返回触发器。']],
['toast-message','Snackbar','反馈与可视化','snackbar','Snackbar',['底部反色条提供简短状态与内联撤销动作。','归档可撤销，自动消失计时在卸载时清理。']],
['progress','Progress indicators','反馈与可视化','progress-indicators','ProgressIndicators',['线性轨道带末端 stop indicator，环形轨道独立呈现。','进度可运行、暂停、完成和重置，数字与图形同步。']],
['skeleton-spin','Loading indicator','反馈与可视化','loading-indicator','LoadingIndicator',['形状旋转与 morph 表示短时等待，区别于确定性进度。','完成后替换为完成图形与业务状态文案。']],
['drawer','Side sheets','反馈与可视化','side-sheets','SideSheets',['辅助内容从右侧进入，顶部标题、关闭与底部动作独立。','草稿在取消时恢复，保存才更新主内容。']],
['bottom-sheet','Bottom sheets','反馈与可视化','bottom-sheets','BottomSheets',['上圆角 Sheet 和 drag handle 锚定底部，选项列表位于同一表面。','拖动超过阈值关闭，取消与选中有不同状态结果。'],true],
['time-picker','Time pickers','表单录入','time-pickers','TimePicker',['表盘径向时刻与大号时分字段联合，AM/PM 为独立分段。','键盘输入模式可切换，表盘支持按下拖动选择时间。']],
];
const contents=entries.map(([componentKey,title,category,slug,Component,diff,exclusive])=>`  {componentKey:${JSON.stringify(componentKey)},title:${JSON.stringify(title)},category:${JSON.stringify(category)},officialUrl:'https://m3.material.io/components/${slug}/overview',anatomyDiff:${JSON.stringify(diff)},${exclusive?'exclusive:true,':''}Component:${Component}}`).join(',\n');
text=imports+text.replace('export const SYSTEM_REGISTRY: StagedComponentEntry[] = [',`export const SYSTEM_REGISTRY: StagedComponentEntry[] = [\n${contents},`);
await fs.writeFile(file,text);
console.log('Added 27 M3 registry slots using semantically grouped demos.');
