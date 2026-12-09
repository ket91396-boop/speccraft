import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/NativeShowcase';
import { BrutalAICommandSearch, BrutalButton, BrutalDatePicker, BrutalFilter, BrutalForm, BrutalInputNumber, BrutalModal, BrutalSelect, BrutalSidebarNav, BrutalTable, BrutalTabsSegmented, BrutalToastMessage } from './components/BrutalComponents';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = { systemId: 'neo-brutalism', name: 'Neo-Brutalism', officialHome: 'https://www.neobrutalism.dev/', isDarkDefault: false };
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
 { componentKey:'action-workspace', title:'行动工作区 Showcase', category:'数据展示', officialUrl:'https://www.neobrutalism.dev/', anatomyDiff:['2px 纯黑边框与 4px 硬偏移阴影形成独立材质。','按压位移抵消阴影，任务筛选、完成和新建均有真实本地状态。'], Component:C0, exclusive:true },
 {componentKey:'button',title:'按钮',category:'通用基础',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['按钮采用硬阴影实体块。','按压向右下平移吃掉阴影。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalButton},
 {componentKey:'form',title:'表单',category:'表单录入',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['字段堆叠为粗描边标签。','校验反馈直接显示在操作区。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalForm},
 {componentKey:'input-number',title:'数字输入',category:'表单录入',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['步进按钮为独立撞色块。','1-10 边界阻止越界。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalInputNumber},
 {componentKey:'select',title:'选择器',category:'表单录入',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['下拉列表是厚重描边浮层。','支持搜索与上下键、Escape。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalSelect},
 {componentKey:'date-picker',title:'日期选择',category:'表单录入',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['自绘月历采用 2px 描边和硬投影。','月份导航支持跨年，浏览月份与选中日期分别保存，不会选中不存在的日期。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalDatePicker},
 {componentKey:'table',title:'数据表格',category:'数据展示',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['表格每格保留 2px 黑线。','表头撞色且删除动作即时更新。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalTable},
 {componentKey:'filter',title:'筛选器',category:'表单录入',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['筛选项是可按压标签块。','回车新增、点击移除并过滤客户列表。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalFilter},
 {componentKey:'tabs-segmented',title:'分段标签',category:'导航与布局',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['选中态反转为黑底白字。','标签间以硬边界而非柔和胶囊区分。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalTabsSegmented},
 {componentKey:'modal',title:'模态框',category:'反馈与可视化',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['厚重描边与零模糊硬投影。','确认后真实删除客户并支持恢复。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalModal},
 {componentKey:'sidebar-nav',title:'侧边导航',category:'导航与布局',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['导航项为纵向实心按钮。','当前页黑底反转，边界清晰。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalSidebarNav},
 {componentKey:'toast-message',title:'通知消息',category:'反馈与可视化',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['通知是可见的蓝色实体纸片。','2.8 秒自动关闭并清理定时器。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalToastMessage},
 {componentKey:'ai-command-search',title:'AI 指令搜索',category:'AI 原生',officialUrl:'https://www.neobrutalism.dev/',anatomyDiff:['命令面板以硬投影浮层覆盖。','搜索过滤并支持上下键、鼠标或 Enter 执行。','撞色块与无圆角几何层级，强调直接操作反馈。'],Component:BrutalAICommandSearch}
];
