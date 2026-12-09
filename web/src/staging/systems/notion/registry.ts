import type { StagedComponentEntry } from '../types';
import './tokens.css';
import './components/StandardComponents.css';
import C0 from './components/NativeShowcase';
import { NotionButton, NotionForm, NotionInputNumber, NotionSelect, NotionDatePicker, NotionTable, NotionFilter, NotionTabsSegmented, NotionModal, NotionSidebarNav, NotionToastMessage, NotionAICommandSearch } from './components/StandardComponents';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = { systemId: 'notion', name: 'Notion · Blocks Study', officialHome: 'https://www.notion.com/', isDarkDefault: false };
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
 { componentKey:'block-editor',title:'块编辑与数据库 Showcase',category:'数据展示',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['悬停显现插入钮和六点句柄，内容块可独立变型、复制、删除和拖动。','数据库 Table/Board/List 改变实际 DOM 与操作模式，Board 卡片可跨列拖动。'],Component:C0,exclusive:true },
 {componentKey:'button',title:'按钮状态',category:'通用基础',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['无卡片边框的文档流操作按钮','保存反馈以内联文字呈现'],Component:NotionButton},
 {componentKey:'form',title:'页面属性表单',category:'表单录入',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['无框 Property rows 整行点击编辑','属性键值对齐而非卡片字段'],Component:NotionForm},
 {componentKey:'input-number',title:'数字步进',category:'表单录入',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['轻量下划线输入','步进控件贴近字段'],Component:NotionInputNumber},
 {componentKey:'select',title:'搜索选择',category:'表单录入',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['弹层无边框阴影','键盘回车确认搜索结果'],Component:NotionSelect},
 {componentKey:'date-picker',title:'日期与提醒',category:'表单录入',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['@Today 文档块内日期','提醒与 End date 是行内开关'],Component:NotionDatePicker},
 {componentKey:'table',title:'Notion Database 表格',category:'数据展示',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['Table/Board/List 切换数据库视图','底部 + New 行创建记录'],Component:NotionTable},
 {componentKey:'filter',title:'数据库筛选',category:'数据展示',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['Filter 条件以行内三段式编辑','条件编辑会实时过滤记录'],Component:NotionFilter},
 {componentKey:'tabs-segmented',title:'视图标签',category:'导航与布局',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['标签融入文档流无容器卡片','视图切换保留页面上下文'],Component:NotionTabsSegmented},
 {componentKey:'modal',title:'Peek 页面预览',category:'反馈与可视化',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['侧滑 Peek 页面而非通用对话框','预览保留文档标题与正文结构'],Component:NotionModal},
 {componentKey:'sidebar-nav',title:'工作区侧栏',category:'导航与布局',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['页面树使用轻量文字导航','激活态是灰底行而非卡片'],Component:NotionSidebarNav},
 {componentKey:'toast-message',title:'保存提示',category:'反馈与可视化',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['深色轻量状态条','自动清理避免持久遮挡文档'],Component:NotionToastMessage},
 {componentKey:'ai-command-search',title:'AI 命令搜索',category:'AI 原生',officialUrl:'https://www.notion.com/help/writing-and-editing-basics',anatomyDiff:['⌘ K 命令面板融入页面','上下键选择 AI 文档动作'],Component:NotionAICommandSearch}
];