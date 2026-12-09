import { useEffect, useState } from 'react'
import { Check, Copy, Paperclip, ThumbsDown, ThumbsUp } from 'lucide-react'
import { CustomSelect } from '../CustomSelect'

const ANSWER = '已定位支付网关超时与发布变更相关。建议先核对连接池参数，再由值班负责人确认回滚。'

export function UnifiedAiChatDemo() {
  const [text, setText] = useState(ANSWER)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setText((value) => {
      if (value.length >= ANSWER.length) { setRunning(false); return value }
      return ANSWER.slice(0, value.length + 2)
    }), 40)
    return () => window.clearInterval(timer)
  }, [running])
  return <div className="uni-card uni-stack"><b>支付网关排障助手</b><p aria-live="polite">{text || '正在组织结论…'}</p><button type="button" className="uni-btn sm" onClick={() => { if (running) setRunning(false); else { setText(''); setRunning(true) } }}>{running ? '停止生成' : '重新生成'}</button></div>
}

export function UnifiedAiConversationsDemo() {
  const [active, setActive] = useState('支付网关超时排查')
  const [sessions, setSessions] = useState(['支付网关超时排查', '订单慢查询评估'])
  return <div className="uni-card uni-stack"><button type="button" className="uni-btn sm" onClick={() => { const title = `排障会话 ${sessions.length + 1}`; setSessions([title, ...sessions]); setActive(title) }}>新建会话</button>{sessions.map((title) => <button key={title} type="button" className={`uni-btn ${active === title ? 'uni-btn-on' : ''}`} onClick={() => setActive(title)}>{title}</button>)}</div>
}

export function UnifiedAiThoughtDemo() {
  return <details className="uni-card"><summary>已完成 3 步证据分析</summary><ol><li>核对告警时间窗口</li><li>比对发布变更记录</li><li>整理回滚与复检建议</li></ol></details>
}

export function UnifiedAiToolCallsDemo() {
  return <div className="uni-stack">{['读取 gateway-east 日志', '比较 gateway.yaml 变更'].map((title) => <details key={title} className="uni-subcard"><summary>{title}</summary><p>执行完成，结果已关联到当前会话。</p><code>trace-gateway-east-04</code></details>)}</div>
}

export function UnifiedAiPromptsDemo() {
  const [picked, setPicked] = useState('')
  return <div className="uni-card uni-stack">{['定位网关超时根因', '生成回滚检查清单', '总结值班交接事项'].map((title) => <button type="button" key={title} className="uni-btn" onClick={() => setPicked(title)}>{title}</button>)}{picked && <p role="status">已选择：{picked}</p>}</div>
}

export function UnifiedAiPromptBarDemo() {
  const [text, setText] = useState('')
  const [model, setModel] = useState('pro')
  const [sent, setSent] = useState('')
  return <form className="uni-card uni-stack" onSubmit={(event) => { event.preventDefault(); if (text.trim()) { setSent(text.trim()); setText('') } }}><label>排障指令<textarea className="uni-textarea" value={text} onChange={(event) => setText(event.target.value)} placeholder="描述需要排查的问题" /></label><div className="uni-between"><CustomSelect ariaLabel="选择助手模型" value={model} onChange={setModel} options={[{ value: 'pro', label: 'SpecCraft Pro' }, { value: 'fast', label: 'SpecCraft Fast' }]} /><button type="submit" className="uni-btn uni-btn-primary" disabled={!text.trim()}>发送</button></div>{sent && <p role="status">已发送：{sent}</p>}</form>
}

export function UnifiedAiAttachmentsDemo() {
  const [files, setFiles] = useState(['gateway-trace.json', 'release-4812.diff'])
  return <div className="uni-card uni-stack"><label className="uni-row"><Paperclip size={14} />添加附件<input type="file" multiple onChange={(event) => setFiles((items) => [...items, ...Array.from(event.target.files ?? []).map((file) => file.name)])} /></label>{files.map((file, index) => <div className="uni-between" key={`${file}-${index}`}><span>{file}</span><button type="button" className="uni-btn sm" aria-label={`移除 ${file}`} onClick={() => setFiles(files.filter((_, i) => i !== index))}>移除</button></div>)}</div>
}

export function UnifiedAiFileFolderDemo() {
  return <details className="uni-card" open><summary>回滚补丁目录 · 2 个文件</summary><details><summary>gateway.yaml</summary><pre className="uni-code">keepalive_timeout: 30s</pre></details><details><summary>verify.sh</summary><pre className="uni-code">speccraft audit src/index.html --runtime --fix-prompt</pre></details></details>
}

export function UnifiedAiActionsDemo() {
  const [vote, setVote] = useState<'up' | 'down' | null>(null)
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(ANSWER); setCopied(true) } catch { setCopied(false) } }
  return <div className="uni-row"><button type="button" className="uni-btn sm" onClick={copy}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? '已复制' : '复制结论'}</button><button type="button" className="uni-btn sm" aria-label="有帮助" aria-pressed={vote === 'up'} onClick={() => setVote(vote === 'up' ? null : 'up')}><ThumbsUp size={14} /></button><button type="button" className="uni-btn sm" aria-label="需改进" aria-pressed={vote === 'down'} onClick={() => setVote(vote === 'down' ? null : 'down')}><ThumbsDown size={14} /></button>{vote && <span role="status">已记录反馈</span>}</div>
}

export function UnifiedAiApprovalDemo() {
  const [choice, setChoice] = useState('rollback')
  const [approved, setApproved] = useState(false)
  return <div className="uni-card uni-stack"><b>确认网关止损策略</b>{[{ id: 'rollback', label: '回滚连接池配置' }, { id: 'manual', label: '转值班负责人复核' }].map((item) => <label key={item.id} className="uni-row"><input type="radio" name="ai-approval" checked={choice === item.id} onChange={() => { setChoice(item.id); setApproved(false) }} />{item.label}</label>)}<button type="button" className="uni-btn uni-btn-primary" disabled={approved} onClick={() => setApproved(true)}>{approved ? '已确认策略' : '确认执行'}</button></div>
}

export function UnifiedAiLoadingDemo() {
  const [running, setRunning] = useState(true)
  return <div className="uni-between"><span role="status">{running ? '正在检索日志与指标…' : '检索已停止'}</span><button type="button" className="uni-btn sm" onClick={() => setRunning(!running)}>{running ? '停止' : '重新检索'}</button></div>
}

export function UnifiedAiTasksDemo() {
  const [done, setDone] = useState(false)
  return <div className="uni-card uni-stack"><span>日志聚合：已完成</span><span>变更关联：已完成</span><div className="uni-between"><span>回滚复核：{done ? '已完成' : '待确认'}</span><button type="button" className="uni-btn sm" onClick={() => setDone(!done)}>{done ? '重新复核' : '标记完成'}</button></div></div>
}

export function UnifiedAiRecommendationDemo() {
  const [accepted, setAccepted] = useState(false)
  return <div className="uni-card uni-stack"><b>建议恢复网关保活参数</b><p>依据：发布变更与错误日志的时间窗口一致。执行前需值班负责人确认。</p><button type="button" className="uni-btn uni-btn-primary" disabled={accepted} onClick={() => setAccepted(true)}>{accepted ? '已采纳，等待复检' : '采纳建议'}</button></div>
}

export function UnifiedAiContextCardsDemo() {
  return <div className="uni-stack">{[{ title: '网关超时日志', source: 'gateway-east-04.log', body: '发布后连接复用率下降，需要核对保活配置。' }, { title: '发布变更单', source: 'REL-4812', body: '连接保活从 30s 调整为 5s。' }].map((item) => <details key={item.title} className="uni-subcard" open><summary>{item.title}</summary><p>{item.body}</p><small>来源：{item.source}</small></details>)}</div>
}

export function UnifiedAiDiffTableDemo() {
  const [applied, setApplied] = useState(false)
  return <div className="uni-card uni-stack"><table className="uni-table"><thead><tr><th>配置项</th><th>变更前</th><th>变更后</th></tr></thead><tbody><tr><td>连接保活</td><td>5s</td><td>30s</td></tr></tbody></table><button type="button" className="uni-btn uni-btn-primary" disabled={applied} onClick={() => setApplied(true)}>{applied ? '补丁已应用' : '确认应用补丁'}</button></div>
}

export function UnifiedAiCommandSearchDemo() {
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState('')
  const commands = ['检索网关日志', '关联发布记录', '生成复检清单'].filter((item) => item.includes(query))
  return <div className="uni-card uni-stack"><input className="uni-input" aria-label="搜索助手指令" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索指令" />{commands.map((item) => <button key={item} type="button" className="uni-btn" onClick={() => setPicked(item)}>{item}</button>)}{!commands.length && <span>没有匹配指令，请更换关键词。</span>}{picked && <span role="status">已执行：{picked}</span>}</div>
}

export function UnifiedAiFlowchartDemo() {
  const [active, setActive] = useState('核对告警')
  return <div className="uni-card uni-stack">{['核对告警', '关联变更', '人工确认', '审计复检'].map((step) => <button key={step} type="button" className={`uni-btn ${active === step ? 'uni-btn-on' : ''}`} onClick={() => setActive(step)}>{step}</button>)}<span role="status">当前节点：{active}</span></div>
}

export function UnifiedAiInsightCardsDemo() {
  const [index, setIndex] = useState(0)
  const insights = ['网关错误集中在同一发布窗口', '华北备用节点可作为对照组', '回滚后需要重新采集指标验证']
  return <div className="uni-card uni-stack"><b>排障洞察 {index + 1} / {insights.length}</b><p>{insights[index]}</p><div className="uni-row"><button type="button" className="uni-btn sm" disabled={index === 0} onClick={() => setIndex(index - 1)}>上一条</button><button type="button" className="uni-btn sm" disabled={index === insights.length - 1} onClick={() => setIndex(index + 1)}>下一条</button></div></div>
}

export function UnifiedAiCodeBlockDemo() {
  const [diff, setDiff] = useState(true)
  return <div className="uni-card uni-stack"><button type="button" className="uni-btn sm" onClick={() => setDiff(!diff)}>{diff ? '查看完整代码' : '查看变更 Diff'}</button><pre className="uni-code">{diff ? '- timeoutMs: 800\n+ timeoutMs: 3000' : 'export const policy = {\n  timeoutMs: 3000\n}'}</pre></div>
}

export function UnifiedAiFineTuneDemo() {
  const [width, setWidth] = useState(320)
  return <div className="uni-card uni-stack"><label>内容宽度 {width}px<input className="uni-input" type="range" min={240} max={480} value={width} onChange={(event) => setWidth(Number(event.target.value))} /></label><div className="uni-subcard" style={{ width, maxWidth: '100%' }}>实时布局预览</div></div>
}

export function UnifiedAiSelectionActionsDemo() {
  const [rewritten, setRewritten] = useState(false)
  return <div className="uni-card uni-stack"><p>{rewritten ? '连接池满载导致请求排队超时，建议恢复保活参数后复检。' : '上游连接池异常，支付请求响应变慢。'}</p><button type="button" className="uni-btn sm" onClick={() => setRewritten(!rewritten)}>{rewritten ? '放弃改写' : '精简并改写'}</button></div>
}

export function UnifiedAiAgentScreenDemo() {
  const [paused, setPaused] = useState(false)
  return <div className="uni-card uni-stack"><div className="uni-between"><b>网关排障工作区</b><span className="uni-tag">{paused ? '已暂停' : '执行中'}</span></div><div className="uni-code">读取日志 → 比对变更 → 等待人工确认</div><button type="button" className="uni-btn sm" onClick={() => setPaused(!paused)}>{paused ? '继续执行' : '暂停并接管'}</button></div>
}

export function UnifiedAiLabelDemo() {
  const [open, setOpen] = useState(false)
  return <div className="uni-card uni-stack"><div className="uni-between"><b>建议恢复连接保活</b><button type="button" className="uni-btn sm" aria-expanded={open} onClick={() => setOpen(!open)}>AI 依据</button></div>{open && <p>依据：当前会话中的发布记录与错误日志。该建议需要人工确认，不直接执行生产变更。</p>}</div>
}
