import { cloneElement, createContext, useContext, useState, type ReactElement, type ReactNode } from 'react';
import { createPortal as reactPortal } from 'react-dom';
const ThemeContext = createContext(false);
export function useBeautifulTheme() { return useContext(ThemeContext); }
export function BeautifulThemeProvider({ dark = false, children }: { dark?: boolean; children: ReactNode }) {
  return <ThemeContext.Provider value={dark}>{children}</ThemeContext.Provider>;
}
function PortalScope({ children }: { children: ReactNode }) { const dark = useContext(ThemeContext); return <div className="stg-bu" data-stg-system="beautifului" data-theme={dark ? 'dark' : 'light'} style={{ display: 'contents' }}>{children}</div>; }
export function createPortal(children: ReactNode, container: Element | DocumentFragment) { return reactPortal(<PortalScope>{children}</PortalScope>, container); }

export function buClass(value: string | undefined): string {
  return (value ?? '').split(/\s+/).filter(Boolean).map(token => token.startsWith('stg-bu-') ? token : `stg-bu-${token}`).join(' ');
}
const variants: Record<string, string[]> = {
  LoadingState: ['Drive', 'Dots', 'Orbit', 'Surfer'],
  Thinking: ['Steps', 'Reasoning', 'Search', 'Coding'],
  TaskRows: ['Capsules', 'List'],
  PromptBar: ['Rounded', 'Pill'],
  AgentScreen: ['Working', 'Loading', 'Paused'],
};
const descriptions: Record<string, string> = {
  LoadingState: '正在整理华东区域客户数据', Thinking: '客户流失分析 · 思考追踪', StreamingText: '华东市场调研 · 引用与追问',
  ApprovalCard: '客户增长项目 · 方案确认', ToolChips: '营销计划生成 · 工具调用', TaskRows: '月度销售汇总 · 执行任务',
  Chat: '项目协作 · 多轮对话', PromptBar: '连接业务数据源并描述你的任务', RecommendationCard: '采购决策 · 推荐与备选',
  ContextCards: '知识库检索 · 命中片段', DiffTable: '客户档案清理 · 审核变更', RecordsTable: '客户关系管理 · 完整 60 条记录',
  FilterTable: '跨部门项目 · 状态筛选', SidebarNav: '团队工作区 · 导航与搜索', Search: '检索客户、项目和文档',
  Flowchart: '销售自动化 · 条件分支', InsightCards: '业务洞察 · 指标对比', CodeBlock: '项目源码 · 变更对照',
  FineTuneCard: '布局检查器 · 拖动标签调节数值', SelectionActions: '选中文字以解释、润色或改写', AgentScreen: '智能体工作区 · 可随时接管',
};
export function BeautifulDemo({ name, source, children }: { name: string; source: string; children: ReactNode }) {
  const [code, setCode] = useState(false);
  const [variant, setVariant] = useState(variants[name]?.[0] ?? '');
  const [dark, setDark] = useState(false);
  const [copied, setCopied] = useState('');
  const [revision, setRevision] = useState(0);
  const [interaction, setInteraction] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(source); setCopied('已复制'); }
    catch { setCopied('复制失败，请在源码视图中手动选择'); }
  };
  const props: Record<string, unknown> = {};
  if (name === 'LoadingState' || name === 'Thinking') props.variant = variant;
  if (name === 'TaskRows') props.variant = variant;
  if (name === 'PromptBar') { props.variant = variant; props.demo = false; props.onSend = (value: string) => setInteraction(`已提交本地任务：${value}`); }
  if (name === 'LoadingState') props.label = '正在整理客户数据';
  if (name === 'AgentScreen') props.variant = variant;
  if (name === 'ContextCards') { const chunks = [{ title: '客户分层与续约规则', body: '重点客户的续约回访应在合同到期前 30 天启动。分析时结合活跃度、产品价值认同与最近一次服务反馈。风险客户需要人工复核，不能仅依据自动评分作出决定。每位负责人应记录回访目标、业务问题与后续行动，并在项目中跟踪结果。', source: '客户成功操作规范.pdf', badge: 'PDF', tone: 'bg-red' }, { title: '十二月客户活跃度', body: '华东区域共有 60 个重点客户，其中 12 位表达了明确的续约意向。高意向客户平均活跃度为 87%，4 位风险客户的最近反馈需要客户成功团队进一步核实。分析结果仅用于辅助排序，最终跟进计划应结合真实业务背景。', source: '客户活跃度导出.csv', badge: 'CSV', tone: 'bg-green' }, { title: '项目交付与回访计划', body: '本周先完成客户访谈摘要，再组织价值回顾。产品团队负责解决高频体验问题，客户成功负责确认商业续约条件。每项任务必须指定负责人、截止日期与验收标准，确保知识能够转化为业务行动。', source: '十二月交付计划.md', badge: 'MD', tone: 'bg-accent' }]; props.chunks = chunks.map(chunk => ({ ...chunk, chars: chunk.body.length + ' 字符' })); props.labels = { header: 'All chunks', count: String(chunks.length) }; }
  if (name === 'StreamingText') { props.content = [...'华东区域共有 12 位客户表达了明确的续约意向，建议优先安排业务价值回顾。'.split('').map(text => ({ text })), { text: '', cite: true }, ...'结合最近活跃度与合同到期时间，为每位负责人建立可验证的下一步任务。'.split('').map(text => ({ text }))]; props.followUps = ['哪些客户最值得优先回访？', '如何降低本月客户流失风险？']; props.loop = false; props.onFollowUp = (text: string) => setInteraction(`已选择追问：${text}。建议结合客户活跃度与合同到期时间继续分析。`); }
  if (name === 'Chat') props.onSend = (text: string) => setInteraction(`当前频道已发送：${text}`);
  if (name === 'ApprovalCard') props.onSubmitted = () => setInteraction('方案已确认，客户增长任务可以继续执行');
  if (name === 'SidebarNav') { props.onNavigate = (value: string) => setInteraction(`已导航至：${value}`); props.onNewChat = () => setInteraction('已创建新的本地对话'); }
  return <ThemeContext.Provider value={dark}><section className="stg-bu" data-stg-system="beautifului" data-component={name} data-theme={dark ? 'dark' : 'light'}>
    <header className="stg-bu-demo-bar"><strong>{name}</strong>
      <button type="button" onClick={copy}>Copy code</button>
      <button type="button" aria-pressed={code} onClick={() => setCode(!code)}>{code ? 'Preview' : 'View code'}</button>
      <button type="button" aria-label="切换明暗主题" onClick={() => setDark(!dark)}>{dark ? '浅色' : '深色'}</button>
      <button type="button" onClick={() => { setRevision(revision + 1); setCopied(''); setInteraction(''); }}>重置</button>
    </header>
    <div className="stg-bu-demo-bar"><span>{descriptions[name]}</span>{variants[name]?.map(v => <button type="button" key={v} aria-pressed={v === variant} onClick={() => setVariant(v)}>{v}</button>)}<span role="status" className="stg-bu-demo-feedback">{copied}</span></div>
    {code ? <pre className="stg-bu-demo-source">{source}</pre> : <div className="stg-bu-demo-body" key={revision + variant}>{cloneElement(children as ReactElement<Record<string, unknown>>, props)}</div>}
    {interaction && <p role="status" className="stg-bu-demo-feedback" style={{ padding: '12px 16px' }}>{interaction}</p>}
  </section></ThemeContext.Provider>;
}
