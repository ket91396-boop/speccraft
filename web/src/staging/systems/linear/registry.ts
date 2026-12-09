import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/NativeShowcase';
import { LinearButton, LinearForm, LinearInputNumber, LinearSelect, LinearDatePicker, LinearTable, LinearFilter, LinearTabsSegmented, LinearModal, LinearSidebarNav, LinearToastMessage, LinearAICommandSearch } from './components/LinearComponents';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = { systemId: 'linear', name: 'Linear · Product UI Study', officialHome: 'https://linear.app/', isDarkDefault: true };
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
 {componentKey:'issue-workspace',title:'Issue 工作区 Showcase',category:'数据展示',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['单行 Issue 同时包含优先级图形、等宽编号、状态环与标签。','局部键盘 C/L/S 打开创建、标签、状态菜单，焦点在输入时不劫持。'],Component:C0,exclusive:true},
 {componentKey:'button',title:'Button 按钮',category:'通用基础',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['低饱和暗夜按钮以顶部高光描边承载产品动作。','保存与取消分别产生业务状态，不是静态换色。'],Component:LinearButton},
 {componentKey:'form',title:'Form 表单',category:'表单录入',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['线性字段采用窄间距堆叠与内联错误提示。','提交前校验邮箱并在原位反馈。'],Component:LinearForm},
 {componentKey:'input-number',title:'Input number 数字输入',category:'表单录入',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['步进按钮位于数值两侧，适配紧凑暗夜控制栏。','1–10 边界与键盘无关的约束保证业务安全。'],Component:LinearInputNumber},
 {componentKey:'select',title:'Select 选择器',category:'表单录入',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['候选浮层与搜索输入共用 Linear raised surface。','搜索、方向键、Enter、Escape 均驱动实际选择。'],Component:LinearSelect},
 {componentKey:'date-picker',title:'Date picker 日期',category:'表单录入',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['暗夜紧凑月历以快捷键行优先于传统大日历头。','明天、下周一、+7d 自然语言入口直接更新日期。'],Component:LinearDatePicker},
 {componentKey:'table',title:'Issue Table 表格',category:'数据展示',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['极紧凑单行 Issue 表以编号、标题、状态三列排列。','C/L/S 快捷键打开创建、标签、状态弹层并避开输入劫持。'],Component:LinearTable},
 {componentKey:'filter',title:'Filter 条件筛选',category:'表单录入',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['条件以可移除胶囊排列，贴合 Linear issue toolbar。','新增与移除即时改变本地条件集合。'],Component:LinearFilter},
 {componentKey:'tabs-segmented',title:'Tabs / Segmented 标签',category:'导航与布局',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['底部 1px 指示线和微紫选中态区别于实体胶囊。','切换 tab 同步实际 tabpanel 文案。'],Component:LinearTabsSegmented},
 {componentKey:'modal',title:'Quick create Issue 弹窗',category:'反馈与可视化',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['居中快速创建 Issue 弹窗承载标题输入与底部操作。','优先级/状态底部药丸栏是真实可选状态。'],Component:LinearModal},
 {componentKey:'sidebar-nav',title:'Workspace Sidebar 导航',category:'导航与布局',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['工作区与团队树可折叠，保留 Linear 的层级导航。','团队选择与当前状态独立更新。'],Component:LinearSidebarNav},
 {componentKey:'toast-message',title:'Toast message 消息',category:'反馈与可视化',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['底部浅色紧凑条不打断 Issue 列表。','自动关闭计时在状态变化与卸载时清理。'],Component:LinearToastMessage},
 {componentKey:'ai-command-search',title:'AI Command Search 命令搜索',category:'AI 原生',officialUrl:'https://linear.app/docs/issues',anatomyDiff:['命令候选浮层与输入区组合成键盘优先的快捷入口。','方向键、Enter 选择后显示执行结果，非静态搜索框。'],Component:LinearAICommandSearch}
];
