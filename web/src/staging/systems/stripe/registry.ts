import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/NativeShowcase';
import { StripeButton, StripeForm, StripeInputNumber, StripeSelect, StripeDatePicker, StripeTable, StripeFilter, StripeTabsSegmented, StripeModal, StripeSidebarNav, StripeToastMessage, StripeAICommandSearch } from './components/StripeComponents';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = { systemId: 'stripe', name: 'Stripe · Elements Study', officialHome: 'https://stripe.com/', isDarkDefault: false };
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
 { componentKey:'checkout-workspace', title:'业务收入与 Checkout 表单 Showcase', category:'表单录入', officialUrl:'https://docs.stripe.com/elements/appearance-api', anatomyDiff:['卡号/有效期/CVC 采用 condensed 分组边界，字段错误在失焦或提交后呈现。','卡片预览随输入更新并在安全码编辑时轻微翻转；仅测试数据，不发起支付。'], Component:C0, exclusive:true },
 {componentKey:'button',title:'付款操作按钮',category:'通用基础',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['靛紫主按钮与测试模式标签组合。','按钮反馈以内嵌状态呈现。'],Component:StripeButton},
 {componentKey:'form',title:'Checkout 账单表单',category:'表单录入',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['输入框以 Checkout 级贴合边框分组。','邮箱、税号、卡号实时校验并展开错误。'],Component:StripeForm},
 {componentKey:'input-number',title:'退款笔数步进器',category:'表单录入',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['金额业务步进器带金融语义。','数值变化同步待处理提示。'],Component:StripeInputNumber},
 {componentKey:'select',title:'报表周期选择',category:'表单录入',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['周期选项对应财务报表。','选择后显示当前会计周期。'],Component:StripeSelect},
 {componentKey:'date-picker',title:'金融报表区间对比',category:'表单录入',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['双日期区间用于报表对比。','支持对比上一周期开关。'],Component:StripeDatePicker},
 {componentKey:'table',title:'交易流水对账表',category:'数据展示',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['等宽右对齐金额列与流水 ID。','退款/对账状态胶囊和汇总 KPI 条。'],Component:StripeTable},
 {componentKey:'filter',title:'交易条件筛选',category:'表单录入',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['状态条件采用金融运营语义。','筛选状态即时更新条件摘要。'],Component:StripeFilter},
 {componentKey:'tabs-segmented',title:'收入分析分段页签',category:'导航与布局',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['分段控件承载收入、退款、争议。','当前页签显示周期增长指标。'],Component:StripeTabsSegmented},
 {componentKey:'modal',title:'争议处理弹窗',category:'反馈与可视化',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['争议编号与截止时间业务信息。','遮罩点击关闭且提供处理动作。'],Component:StripeModal},
 {componentKey:'sidebar-nav',title:'商户工作区侧栏',category:'导航与布局',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['侧栏按付款、客户、报表组织。','选中项与主内容同步。'],Component:StripeSidebarNav},
 {componentKey:'toast-message',title:'导出任务 Toast',category:'反馈与可视化',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['导出任务在右下角浮层反馈。','自动关闭并清理计时器。'],Component:StripeToastMessage},
 {componentKey:'ai-command-search',title:'AI 财务命令搜索',category:'AI 原生',officialUrl:'https://docs.stripe.com/elements/appearance-api',anatomyDiff:['命令列表面向财务操作而非通用搜索。','支持键盘上下选择与 Enter 执行。'],Component:StripeAICommandSearch}
];