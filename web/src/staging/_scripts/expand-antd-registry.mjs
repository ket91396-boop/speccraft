import fs from 'node:fs/promises';
const file='/Users/kt/Desktop/UIWEB/web/src/staging/systems/antd/registry.ts';let text=await fs.readFile(file,'utf8');
const modules={General:['ButtonDemo','TypographyDemo','IconBadgeDemo','TagDemo','DividerSpaceDemo','FloatButtonDemo','BorderBeamDemo'],Navigation:['BreadcrumbDemo','DropdownDemo','MenuDemo','TabsDemo','PaginationDemo','StepsDemo','LayoutGridDemo'],Inputs:['InputDemo','InputNumberDemo','SelectDemo','CascaderDemo','ChoiceDemo','SliderRateDemo','TransferDemo','TreeSelectDemo'],Feedback:['ModalDemo','DrawerDemo','AlertDemo','MessageDemo','NotificationDemo','TooltipPopoverDemo','PopconfirmDemo','ProgressDemo','SkeletonSpinDemo','EmptyResultDemo']};
const entries=[
['button','Button 按钮','通用基础','button','ButtonDemo',['Primary/Default/Dashed/Link/Text/Danger 的容器、边框、填充与点击目标各异。','异步 loading 阻止重复操作，图标圆形/圆角按钮保留尺寸差异。']],
['typography','Typography 排版','通用基础','typography','TypographyDemo',['标题层级、代码、高亮、语义文本并非相同标签换颜色。','复制、行内编辑与两行省略展开保留独立状态。']],
['icon-badge','Icon / Avatar / Badge','通用基础','badge','IconBadgeDemo',['角标叠加于图标右上方，头像组合具有重叠描边。','计数递减、溢出 99+ 和状态点与宿主独立。']],
['tag-chip','Tag 标签','通用基础','tag','TagDemo',['普通可关闭标签与 CheckableTag 使用不同选择/删除结构。','Enter 新建去重标签，标签关闭不影响部门筛选。']],
['divider-space','Divider / Space','通用基础','space','DividerSpaceDemo',['分割线中部标题与两侧线段形成结构化内容分组。','Space 用 flex gap 控制横/纵元素，不使用重复空白节点。']],
['float-button','FloatButton 悬浮按钮','通用基础','float-button','FloatButtonDemo',['浮动操作组右下角脱离文档流，展开为多个独立圆形动作。','折叠触发器保留通知与设置结果，不是静态图标。']],
['border-beam','BorderBeam 边框流光','通用基础','border-beam','BorderBeamDemo',['流光独立位于边框层，内层白色内容遮罩保留文本稳定。','可暂停动画而不阻止卡片内业务操作。'],true],
['breadcrumb','Breadcrumb 面包屑','导航与布局','breadcrumb','BreadcrumbDemo',['有序路径、分隔符与末级当前页不是同级菜单。','点击祖先截断路径，保留当前导航结果。']],
['dropdown-menu','Dropdown 下拉菜单','导航与布局','dropdown','DropdownDemo',['锚定弹层独立承载动作行与危险操作。','方向键移动真实焦点，Enter 执行，Escape 取消。']],
['sidebar-nav','Menu 导航菜单','导航与布局','menu','MenuDemo',['父级菜单折叠和子菜单选中是不同状态。','导航收起改变宽度与文本展示，不清空选中目的地。']],
['tabs-segmented','Tabs / Segmented','导航与布局','tabs','TabsDemo',['Line/Card 标签页结构不同，Card 有独立关闭按钮。','可新增/关闭面板，tab/tabpanel 语义和方向键焦点同步。']],
['pagination','Pagination 分页','导航与布局','pagination','PaginationDemo',['页码、省略跳跃、条数选择与快速跳页共用一个分页模型。','每页条数改变会重置页码，并真实改变展示记录集合。']],
['steps','Steps 步骤条','导航与布局','steps','StepsDemo',['圆形序号与连接线分别呈现等待/进行/完成/错误。','业务步骤可前后切换，失败重试不会直接跳过校验。']],
['layout-savebar','Layout / Grid / Flex / Splitter','导航与布局','layout','LayoutGridDemo',['Sider、Header、Content 明确分层，折叠不只是隐藏内容。','栅格列数与间距实时改变，Splitter 真正指针拖动并支持键盘。']],
['antd-input','Input 输入框','表单录入','input','InputDemo',['前后缀容器、组合输入、密码尾钮与计数字段采用不同结构。','清除、可见性和备注字数由独立状态驱动。'],true],
['input-number','InputNumber 数字输入框','表单录入','input-number','InputNumberDemo',['上下微型步进按钮位于输入尾部，与货币前缀分开。','精度、步长、边界和方向键同一约束计算，不用浏览器默认 spin 样式。']],
['select','Select / AutoComplete','表单录入','select','SelectDemo',['多选项内嵌标签，搜索框与下拉候选共用选择容器。','单选/多选/tags 三种模式，键盘补全与空态、标签去重。']],
['cascader','Cascader 级联选择','表单录入','cascader','CascaderDemo',['省/市/区三级面板横向展开，只有叶节点提交完整路径。','搜索匹配完整路径，清空不残留旧输入。']],
['choice-controls','Checkbox / Radio / Switch','表单录入','checkbox','ChoiceDemo',['多选半选、单选按钮组、紧凑滑动开关各自保留真实语义。','开关滑块位移与文字侧切换，单选聚焦与勾选组互不干扰。']],
['slider-rate','Slider / Rate','表单录入','slider','SliderRateDemo',['滑块和星级评分是两个独立输入结构。','星级悬停预览不立即提交，点击当前值可清除。']],
['transfer','Transfer 穿梭框','表单录入','transfer','TransferDemo',['左右候选/已选面板与中间操作列分离。','两侧选择集合分别管理，移动后清空原侧选择并同步计数。']],
['tree-select','TreeSelect 树选择','表单录入','tree-select','TreeSelectDemo',['下拉内保留组织树层级与独立展开钮。','父级联级、半选与叶级多选共同维护目标集合。'],true],
['modal','Modal 对话框','反馈与可视化','modal','ModalDemo',['标题、说明、输入、footer 操作分层，顶部关闭不与确认混用。','异步保存期间禁用取消，焦点圈定并恢复触发器。']],
['drawer','Drawer 抽屉','反馈与可视化','drawer','DrawerDemo',['从四边进入的独立侧面板，头部、滚动主体和底部操作分层。','保存提交业务状态，Escape 或遮罩关闭只退出浮层。']],
['alert','Alert 警告提示','反馈与可视化','alert','AlertDemo',['图标、标题、描述、操作与关闭组成行内提示。','状态类型改变业务文案，修复操作把风险态推进成功态。']],
['toast-message','Message 全局提示','反馈与可视化','message','MessageDemo',['顶部居中紧凑消息不阻断页面，图标与文案横排。','多条消息排队、自动消失和单条关闭都有清理计时。']],
['notification','Notification 通知提醒','反馈与可视化','notification','NotificationDemo',['右侧大尺寸提醒含标题、长描述与底部业务按钮。','多条堆叠可单条关闭，打开报告有明确本地结果。']],
['tooltip-popover','Tooltip / Popover','反馈与可视化','popover','TooltipPopoverDemo',['黑色简短 Tooltip 与白色可交互 Popover 使用不同表面和生命周期。','Hover/Focus 提示不含动作，Click Popover 支持关注与关闭。']],
['popconfirm','Popconfirm 气泡确认','反馈与可视化','popconfirm','PopconfirmDemo',['警告图标、确认问题、说明与短 footer 锚定在危险操作旁。','异步确认后更新真实归档状态，支持撤销。']],
['progress','Progress 进度条','反馈与可视化','progress','ProgressDemo',['线形/圆形进度共用数值但采用不同 DOM/SVG。','运行、暂停、失败、重试、完成、重置是完整本地推进状态。']],
['skeleton-spin','Skeleton / Spin','反馈与可视化','skeleton','SkeletonSpinDemo',['骨架占据内容结构，Spin 覆盖加载区域，不能互相当作同一个占位。','内容加载完成后替换真实资料，动画可关。']],
['empty-result','Empty / Result','反馈与可视化','result','EmptyResultDemo',['空态使用轻量空盒插图，结果页使用大号图形或状态码。','创建/返回动作真实改变状态，支持成功/错误/403/404/500。']],
];
text=Object.entries(modules).map(([module,names])=>`import { ${names.join(', ')} } from './components/${module}';`).join('\n')+'\n'+text;
const newEntries=entries.map(([componentKey,title,category,slug,Component,diff,exclusive])=>`  {componentKey:${JSON.stringify(componentKey)},title:${JSON.stringify(title)},category:${JSON.stringify(category)},officialUrl:'https://ant.design/components/${slug}-cn',anatomyDiff:${JSON.stringify(diff)},${exclusive?'exclusive:true,':''}Component:${Component}}`).join(',\n');
text=text.replace('export const SYSTEM_REGISTRY: StagedComponentEntry[] = [',`export const SYSTEM_REGISTRY: StagedComponentEntry[] = [\n${newEntries},`);await fs.writeFile(file,text);console.log('Added 32 independently interactive AntD registry demos.');
