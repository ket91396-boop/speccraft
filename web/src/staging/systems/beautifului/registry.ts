import './components/foundation.css';
import type { StagedComponentEntry } from '../types';
import './tokens.css';
import C0 from './components/01_LoadingState';
import C1 from './components/02_Thinking';
import C2 from './components/03_StreamingText';
import C3 from './components/04_ApprovalCard';
import C4 from './components/05_ToolChips';
import C5 from './components/06_TaskRows';
import C6 from './components/07_Chat';
import C7 from './components/08_PromptBar';
import C8 from './components/09_RecommendationCard';
import C9 from './components/10_ContextCards';
import C10 from './components/11_DiffTable';
import C11 from './components/12_RecordsTable';
import C12 from './components/13_FilterTable';
import C13 from './components/14_SidebarNav';
import C14 from './components/15_Search';
import C15 from './components/16_Flowchart';
import C16 from './components/17_InsightCards';
import C17 from './components/18_CodeBlock';
import C18 from './components/19_FineTuneCard';
import C19 from './components/20_SelectionActions';
import C20 from './components/21_AgentScreen';
export type { StagedComponentEntry } from '../types';
export const SYSTEM_META = {
    "systemId": "beautifului",
    "name": "Beautiful UI",
    "officialHome": "https://www.beautifului.dev/",
    "isDarkDefault": false
};
export const SYSTEM_REGISTRY: StagedComponentEntry[] = [
    { componentKey: "ai-loading", title: "LoadingState", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#loading-state", anatomyDiff: ["3×3 像素矩阵采用官方 650ms/950ms 动画与错帧延迟。", "Drive、Dots、Orbit、Surfer 分别改变帧顺序、粒形和附加视频。"], Component: C0 },
    { componentKey: "ai-thought", title: "Thinking", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#thinking", anatomyDiff: ["折叠轨迹随执行阶段展开收起。", "Steps/Reasoning/Search/Coding 各自保留不同内容结构。"], Component: C1 },
    { componentKey: "ai-chat", title: "StreamingText", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#streaming-text", anatomyDiff: ["逐段流式输出与内联引用来源组合。", "来源抽屉和后续追问与正文结构分离。"], Component: C2 },
    { componentKey: "ai-approval", title: "ApprovalCard", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#approval-card", anatomyDiff: ["分题选项卡与自定义输入协同。", "前后题状态和最终确认不是普通单表单提交。"], Component: C3 },
    { componentKey: "ai-tool-calls", title: "ToolChips", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#tool-chips", anatomyDiff: ["总工具数与嵌套调用折叠。", "文件 Diff 芯片含增删行计数与预览。"], Component: C4, exclusive: true },
    { componentKey: "ai-tasks", title: "TaskRows", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#task-rows", anatomyDiff: ["三类任务状态带序号与日志。", "Capsules/List 会改变容器组织，不只改颜色。"], Component: C5 },
    { componentKey: "ai-conversations", title: "Chat", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#chat", anatomyDiff: ["固定高度对话窗内组织频道/对话。", "用户消息和可折叠推理回复保持不同层级。"], Component: C6 },
    { componentKey: "ai-prompt-bar", title: "PromptBar", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#prompt-bar", anatomyDiff: ["数据源搜索、连接与指令/模型菜单。", "Rounded/Pill 容器随输入与附件变化形态。"], Component: C7 },
    { componentKey: "ai-recommendation", title: "RecommendationCard", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#recommendation-card", anatomyDiff: ["实体徽标与分段置信刻度。", "建议和备选方案在同一卡中切换。"], Component: C8 },
    { componentKey: "ai-context-cards", title: "ContextCards", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#context-cards", anatomyDiff: ["切片正文与字数统计。", "底部来源栏按文件类型组织。"], Component: C9 },
    { componentKey: "ai-diff-table", title: "DiffTable", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#diff-table", anatomyDiff: ["删除行和新增行采用不同确认方式。", "变更应用数随当前选择而变化。"], Component: C10 },
    { componentKey: "table", title: "RecordsTable", category: "数据展示", officialUrl: "https://www.beautifului.dev/#records-table", anatomyDiff: ["保留官网表格结构，演示为 60 条中文 CRM 记录和可调整列宽。", "粘性统计行含每列可配置计算。"], Component: C11 },
    { componentKey: "filter", title: "FilterTable", category: "数据展示", officialUrl: "https://www.beautifului.dev/#filter-table", anatomyDiff: ["状态计数胶囊直接过滤表格。", "选中筛选和行集合联动。"], Component: C12 },
    { componentKey: "sidebar-nav", title: "SidebarNav", category: "导航与布局", officialUrl: "https://www.beautifului.dev/#sidebar-nav", anatomyDiff: ["收起图标轨与工作区菜单。", "共享滑动层跟随菜单行悬停。"], Component: C13 },
    { componentKey: "ai-command-search", title: "Search", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#search", anatomyDiff: ["紧凑命令框内实时过滤。", "滑动高亮与空态分离。"], Component: C14 },
    { componentKey: "ai-flowchart", title: "Flowchart", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#flowchart", anatomyDiff: ["点阵画布、真实 SVG 连线与可移动节点。", "条件块内联胶囊菜单。"], Component: C15 },
    { componentKey: "ai-insight-cards", title: "InsightCards", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#insight-cards", anatomyDiff: ["分页洞察卡与多种图表结构。", "原生 SVG 替代外部图表依赖，支持指针擦洗。"], Component: C16 },
    { componentKey: "ai-code-block", title: "CodeBlock", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#code-block", anatomyDiff: ["等宽源码行号与操作条。", "Unified Diff 使用双行号和增删行结构。"], Component: C17 },
    { componentKey: "layout-inspector", title: "FineTuneCard", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#fine-tune-card", anatomyDiff: ["可拖动字段标签用于数值擦洗。", "布局分段控制和类型选择均有独立状态。"], Component: C18, exclusive: true },
    { componentKey: "selection-actions", title: "SelectionActions", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#selection-actions", anatomyDiff: ["文字选区定位浮动操作条。", "解释、改写输入和原地流式替换区分不同状态。"], Component: C19, exclusive: true },
    { componentKey: "ai-agent-screen", title: "AgentScreen", category: "AI 原生", officialUrl: "https://www.beautifului.dev/#agent-screen", anatomyDiff: ["16:10 工作区与多点 Agent 光标。", "工作/加载/接管状态与弹层工作区分开。"], Component: C20 }
];
