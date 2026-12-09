import { useEffect, useRef, useState } from 'react'
import { Copy, MessageSquarePlus, PanelLeftClose, PanelLeftOpen, ThumbsUp, X } from 'lucide-react'
import { useToast } from '../ToastProvider'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
}
interface Session {
  id: number
  title: string
  messages: Message[]
}
const EVIDENCE = [
  { id: 'LOG-01', title: '华东网关超时日志', source: 'gateway-east-04.log', body: '10:35 起上游握手超时增多，连接复用率低于发布前基线。' },
  { id: 'CHG-02', title: '连接池参数发布记录', source: 'REL-4812', body: '10:32 发布将 upstream_keepalive_timeout 由 30s 调整为 5s。' }
]
const INITIAL_SESSIONS: Session[] = [
  { id: 1, title: '支付网关超时根因排查', messages: [
    { id: 1, role: 'user', content: '支付网关在发布后出现超时，帮我核对原因与回滚步骤。' },
    { id: 2, role: 'assistant', content: '发布记录与异常日志处于同一时间窗口。建议先核对连接保活从 30s 调整为 5s 的变更，再由值班负责人确认回滚。回滚后需要复检错误率与响应耗时。' }
  ] },
  { id: 2, title: '订单慢查询索引评估', messages: [{ id: 3, role: 'assistant', content: '先提供慢查询执行计划与索引信息，再比较扫描行数与排序成本。' }] }
]

export function AiCopilotTemplate({ narrow = false }: { narrow?: boolean }) {
  const { showToast } = useToast()
  const [sessions, setSessions] = useState(INITIAL_SESSIONS)
  const [activeId, setActiveId] = useState(1)
  const [collapsed, setCollapsed] = useState(false)
  const [query, setQuery] = useState('')
  const [input, setInput] = useState('')
  const [narrowTab, setNarrowTab] = useState<'chat' | 'sessions' | 'evidence'>('chat')
  const [rightTab, setRightTab] = useState<'chunks' | 'diff'>('chunks')
  const [stream, setStream] = useState<{ sessionId: number; messageId: number; answer: string } | null>(null)
  const [approved, setApproved] = useState(false)
  const [votes, setVotes] = useState<number[]>([])
  const nextId = useRef(10)
  const active = sessions.find((session) => session.id === activeId) ?? sessions[0]

  useEffect(() => {
    if (!stream) return
    let cursor = 0
    const timer = window.setInterval(() => {
      cursor = Math.min(cursor + 4, stream.answer.length)
      const text = stream.answer.slice(0, cursor)
      setSessions((items) => items.map((session) => session.id === stream.sessionId ? {
        ...session, messages: session.messages.map((message) => message.id === stream.messageId ? { ...message, content: text } : message)
      } : session))
      if (cursor >= stream.answer.length) setStream(null)
    }, 30)
    return () => window.clearInterval(timer)
  }, [stream])

  const send = (text: string) => {
    if (!text.trim() || stream) return
    const userId = nextId.current++
    const messageId = nextId.current++
    setSessions((items) => items.map((session) => session.id === activeId ? {
      ...session, title: session.messages.length ? session.title : text.trim().slice(0, 20), messages: [...session.messages,
        { id: userId, role: 'user', content: text.trim() }, { id: messageId, role: 'assistant', content: '' }]
    } : session))
    setInput('')
    setStream({ sessionId: activeId, messageId, answer: `已将「${text.trim()}」加入当前排查。先核对相关日志与发布记录；涉及配置变更时，由值班负责人确认，再执行回滚并复检。` })
  }
  const createSession = () => {
    const id = nextId.current++
    setStream(null)
    setSessions((items) => [{ id, title: '新排障会话', messages: [] }, ...items])
    setActiveId(id)
    setNarrowTab('chat')
    setInput('')
  }
  const copyReply = async (text: string) => {
    try { await navigator.clipboard.writeText(text); showToast('已复制分析结论') }
    catch { showToast('复制失败，请手动选中复制') }
  }

  return (
    <div className={`tpl-app-frame tpl-ai-frame ${narrow ? 'is-narrow' : ''}`}>
      {narrow && <div className="tpl-ai-narrow-bar"><div className="seg">
        {([['chat', '对话'], ['sessions', '会话'], ['evidence', '证据']] as const).map(([id, label]) => <button key={id} type="button" className={narrowTab === id ? 'on' : ''} onClick={() => setNarrowTab(id)}>{label}</button>)}
      </div></div>}
      <div className={`tpl-ai-grid ${narrow ? 'is-narrow' : ''} ${!narrow && collapsed ? 'is-side-collapsed' : ''}`}>
        {(!narrow || narrowTab === 'sessions') && <aside className="tpl-ai-sidebar" aria-label="历史会话列表">
          <div className="tpl-ai-side-head">
            {!collapsed && <b>排障会话</b>}
            <button type="button" className="iconbtn" title="新建会话" aria-label="新建会话" onClick={createSession}><MessageSquarePlus className="i" /></button>
            {!narrow && <button type="button" className="iconbtn" title={collapsed ? '展开侧栏' : '收起侧栏'} aria-label={collapsed ? '展开侧栏' : '收起侧栏'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen className="i" /> : <PanelLeftClose className="i" />}</button>}
          </div>
          {!collapsed && <div className="tpl-ai-side-search"><input aria-label="搜索会话" placeholder="搜索会话" value={query} onChange={(event) => setQuery(event.target.value)} />{query && <button type="button" className="iconbtn" aria-label="清空搜索" onClick={() => setQuery('')}><X className="i" /></button>}</div>}
          <div className="tpl-ai-session-list">
            {sessions.filter((session) => session.title.includes(query)).map((session, index) => <button key={session.id} type="button" title={session.title} className={`${collapsed ? 'tpl-ai-session-rail-btn' : 'tpl-ai-session-item'} ${session.id === activeId ? 'on' : ''}`} onClick={() => { setStream(null); setActiveId(session.id); setNarrowTab('chat'); setInput('') }}>{collapsed ? index + 1 : session.title}</button>)}
            {!sessions.some((session) => session.title.includes(query)) && <p className="hint">没有匹配会话，请更换搜索词。</p>}
          </div>
        </aside>}
        {(!narrow || narrowTab === 'chat') && <section className="tpl-ai-main" aria-label="智能助手对话流">
          <div className="tpl-ai-chat-head"><b className="tpl-ellipsis" title={active.title}>{active.title}</b><span className="tag">{EVIDENCE.length} 份关联证据</span></div>
          <div className="tpl-ai-stream">
            {!active.messages.length && <div className="tpl-ai-empty"><b>描述故障现象或告警编号</b><button type="button" className="btn sm" onClick={() => send('核对支付网关发布变更')}>核对支付网关发布变更</button></div>}
            {active.messages.map((message) => <div key={message.id} className={message.role === 'user' ? 'tpl-msg-user-wrap' : 'tpl-msg-bot'}>
              <div className={message.role === 'user' ? 'tpl-msg-user' : 'tpl-msg-bot-body'}>{message.content || '正在关联日志与变更…'}</div>
              {message.role === 'assistant' && stream?.messageId !== message.id && <div className="tpl-msg-actions">
                <button type="button" className="btn ghost sm" onClick={() => { setRightTab('chunks'); setNarrowTab(narrow ? 'evidence' : 'chat') }}>查看引用证据</button>
                <button type="button" className="iconbtn" title="复制回答" aria-label="复制回答" onClick={() => copyReply(message.content)}><Copy className="i" /></button>
                <button type="button" className="iconbtn" title="有帮助" aria-label="有帮助" aria-pressed={votes.includes(message.id)} onClick={() => setVotes((ids) => ids.includes(message.id) ? ids.filter((id) => id !== message.id) : [...ids, message.id])}><ThumbsUp className="i" /></button>
              </div>}
            </div>)}
            {active.id === 1 && <div className="tpl-ai-rec-wrap"><b>回滚建议需要人工确认</b><p>恢复保活参数后，核对错误率、响应耗时与连接复用率。</p><button type="button" className="btn primary sm" disabled={approved} onClick={() => { setApproved(true); showToast('已确认回滚建议，进入复检流程') }}>{approved ? '已确认，待复检' : '确认回滚建议'}</button></div>}
          </div>
          <form className="tpl-ai-composer" onSubmit={(event) => { event.preventDefault(); send(input) }}>
            <label htmlFor="copilot-prompt">继续排查</label>
            <textarea id="copilot-prompt" className="input" style={{ minHeight: 72, resize: 'vertical' }} value={input} onChange={(event) => setInput(event.target.value)} placeholder="描述需要核对的问题" />
            <div className="row" style={{ justifyContent: 'flex-end', marginTop: 8 }}>{stream ? <button type="button" className="btn" onClick={() => setStream(null)}>停止生成</button> : <button type="submit" className="btn primary" disabled={!input.trim()}>发送</button>}</div>
          </form>
        </section>}
        {(!narrow || narrowTab === 'evidence') && <aside className="tpl-ai-evidence" aria-label="上下文证据与变更对比">
          <div className="tpl-ai-evidence-head"><div className="seg"><button type="button" className={rightTab === 'chunks' ? 'on' : ''} onClick={() => setRightTab('chunks')}>上下文证据</button><button type="button" className={rightTab === 'diff' ? 'on' : ''} onClick={() => setRightTab('diff')}>变更 Diff</button></div></div>
          <div className="tpl-evidence-list">
            {rightTab === 'chunks' ? EVIDENCE.map((item) => <details key={item.id} className="tpl-spec-block" open><summary>{item.id} · {item.title}</summary><p>{item.body}</p><span className="hint">来源：{item.source}</span></details>) : <div className="tpl-spec-block"><b>gateway-upstream.yaml</b><pre style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}><del style={{ color: 'var(--error)' }}>- keepalive_timeout: 5s</del>{'\n'}<ins style={{ color: 'var(--ok)' }}>+ keepalive_timeout: 30s</ins></pre><button type="button" className="btn sm" onClick={() => copyReply('keepalive_timeout: 30s')}>复制补丁</button></div>}
          </div>
        </aside>}
      </div>
    </div>
  )
}
