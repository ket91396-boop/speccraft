import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import {
  Copy,
  MessageSquare,
  MessageSquarePlus,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Search,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  X
} from 'lucide-react'
import { useToast } from '../ToastProvider'
import { BeautifulThemeBridge } from '../BeautifulThemeBridge'
import { LoadingStatePrimitive } from '../../staging/systems/beautifului/components/01_LoadingState'
import { ThinkingPrimitive } from '../../staging/systems/beautifului/components/02_Thinking'
import {
  ToolChipsPrimitive,
  type ToolDiff,
  type ToolDiffLine,
  type ToolStep
} from '../../staging/systems/beautifului/components/05_ToolChips'
import {
  PromptBarPrimitive,
  type PromptBarCommand,
  type PromptBarModel,
  type PromptBarSource
} from '../../staging/systems/beautifului/components/08_PromptBar'
import {
  RecommendationCardPrimitive,
  type RecommendationOption
} from '../../staging/systems/beautifului/components/09_RecommendationCard'
import {
  ContextCardsPrimitive,
  type ContextChunk
} from '../../staging/systems/beautifului/components/10_ContextCards'
import {
  CodeBlockPrimitive,
  type DiffRow
} from '../../staging/systems/beautifului/components/18_CodeBlock'
import { EntityChip } from '../../staging/systems/beautifului/components/EntityChip'
import { ValuePill } from '../../staging/systems/beautifului/components/ValuePill'

interface EvidenceItem {
  id: string
  code: string
  title: string
  source: string
  badge: string
  tone: string
  body: string
}

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  time: string
  thinkingRows?: { primary: string; secondary?: string; mono?: boolean }[]
  thinkingLabel?: { active: string; done: string }
  toolSteps?: ToolStep[]
  toolDiffs?: ToolDiff[]
  toolDiffLines?: Record<string, ToolDiffLine[]>
  evidenceIds?: string[]
  recommendation?: {
    title: string
    options: RecommendationOption[]
  }
  feedback?: 'up' | 'down' | null
}

interface ChatSession {
  id: string
  title: string
  system: string
  updatedAt: string
  evidences: EvidenceItem[]
  diffFile: string
  diffRows: DiffRow[]
  codeLines: string[]
  messages: ChatMessage[]
}

const PROMPT_SOURCES: PromptBarSource[] = [
  { key: 'attach', name: '上传日志或截图', desc: '附加本地排查文件', glyph: 'clip', attach: true },
  { key: 'logs', name: '生产错误日志', desc: 'gateway-east / 504 超时明细', glyph: 'layers' },
  { key: 'metrics', name: '时序指标库', desc: 'P95 延迟与 5xx 占比曲线', glyph: 'chart' },
  { key: 'releases', name: '发布变更中心', desc: '近 24 小时上线与配置 Diff', glyph: 'globe', connect: true }
]

const PROMPT_COMMANDS: PromptBarCommand[] = [
  { key: 'root-cause', name: '/root-cause', desc: '关联日志与变更定位根因' },
  { key: 'rollback', name: '/rollback', desc: '生成灰度回滚与验证清单' },
  { key: 'compare', name: '/compare', desc: '对比华东与华北节点时延' }
]

const PROMPT_MODELS: PromptBarModel[] = [
  { key: 'sprinkles-5', name: 'SpecCraft Pro 4.5', tag: '旗舰', flagship: true },
  { key: 'vanilla-1', name: 'SpecCraft Fast', tag: '均衡' },
  { key: 'lite', name: 'SpecCraft Lite', tag: '轻量' }
]

const PAY_REC_OPTIONS: RecommendationOption[] = [
  {
    key: 'rollback-30s',
    body: (
      <>
        将 <EntityChip name="gateway-east-04" color="#0285FF" monogram="G" /> 上游保活回滚为{' '}
        <ValuePill tone="green">30s</ValuePill>，预计 <ValuePill tone="accent">60s</ValuePill> 内 5xx 回落至{' '}
        <ValuePill tone="green">&lt; 0.2%</ValuePill>。
      </>
    ),
    short: '回滚 keepalive 至 30s · 60 秒内恢复',
    signal: 3,
    tone: 'var(--stg-bu-green)',
    label: '高置信度',
    cta: '执行回滚',
    ctaVariant: 'accent'
  },
  {
    key: 'drain-20',
    body: (
      <>
        先将 <EntityChip name="east-04" color="#E09400" monogram="E" /> 权重下调至{' '}
        <ValuePill tone="orange">20%</ValuePill>，流量平滑切至华北备节点。
      </>
    ),
    short: '先分流 80% 流量至华北备节点',
    signal: 2,
    tone: 'var(--stg-bu-orange)',
    label: '稳妥过渡',
    cta: '下调权重',
    ctaVariant: 'primary'
  },
  {
    key: 'freeze-deploy',
    body: (
      <>
        冻结支付网关 <ValuePill tone="red">全部发布窗口</ValuePill> 并保留现场等待人工复核。
      </>
    ),
    short: '冻结发布并转人工值班介入',
    signal: 1,
    tone: 'var(--stg-bu-ink-3)',
    label: '保守止损',
    cta: '冻结发布',
    ctaVariant: 'primary'
  }
]

const INITIAL_SESSIONS: ChatSession[] = [
  {
    id: 'sess-pay-5xx',
    title: '支付网关 5xx 突增根因排查',
    system: '支付网关',
    updatedAt: '10:42',
    diffFile: 'gateway-upstream.yaml',
    codeLines: [
      'upstream unionpay_direct_02 {',
      '  upstream_keepalive_timeout: 30s;',
      '  max_idle_conns: 64;',
      '  connect_timeout: 3000ms;',
      '  fallback_pool: north_backup;',
      '}'
    ],
    diffRows: [
      { old: 1, cur: 1, type: 'ctx', pieces: [{ text: 'upstream unionpay_direct_02 {' }] },
      {
        old: 2,
        cur: null,
        type: 'del',
        pieces: [
          { text: '  upstream_keepalive_timeout: ' },
          { text: '5s', change: 'del' },
          { text: ';' }
        ]
      },
      {
        old: null,
        cur: 2,
        type: 'add',
        pieces: [
          { text: '  upstream_keepalive_timeout: ' },
          { text: '30s', change: 'add' },
          { text: ';' }
        ]
      },
      { old: 3, cur: 3, type: 'ctx', pieces: [{ text: '  max_idle_conns: 64;' }] },
      { old: 4, cur: 4, type: 'ctx', pieces: [{ text: '  fallback_pool: north_backup;' }] },
      { old: 5, cur: 5, type: 'ctx', pieces: [{ text: '}' }] }
    ],
    evidences: [
      {
        id: 'ev-gw-log',
        code: 'LOG-01',
        title: '华东节点 04 上游 TLS 握手超时日志',
        source: 'gateway-prod-east-04 · 34 次超时',
        badge: 'LOG',
        tone: 'bg-red',
        body: '[ERROR] upstream=unionpay-direct-02 handshake_timeout=3000ms retry=2 status=504 trace_id=9f3a2c18（集中在 10:35–10:42，华东 04 节点连接复用率跌至 31%）'
      },
      {
        id: 'ev-gw-diff',
        code: 'CHG-02',
        title: '发布变更 #REL-4812 连接池参数对比',
        source: '发布中心 · 10:32',
        badge: 'DIFF',
        tone: 'bg-orange',
        body: '变更单 #REL-4812 将 upstream_keepalive_timeout 从 30s 缩短为 5s，导致高并发下频繁重建 TLS 会话并触发上游渠道握手超时风险。'
      },
      {
        id: 'ev-gw-sla',
        code: 'MET-03',
        title: '核心通道 5xx 占比与 P95 时延曲线',
        source: '指标库 · 近 30 分钟',
        badge: 'MET',
        tone: 'bg-accent',
        body: '10:30 → 0.12% (142ms) · 10:35 → 1.48% (820ms) · 10:40 → 2.84% (1,640ms)，华北备节点 P95 稳定在 118ms。'
      }
    ],
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: '支付网关 10:35 后 5xx 占比升到 2.84%，帮我定位根因并给出止损建议。',
        time: '10:41'
      },
      {
        id: 'm2',
        role: 'assistant',
        time: '10:42',
        thinkingLabel: { active: '正在交叉检索日志与变更…', done: '已完成 3 步因果溯源（耗时 2.4s）' },
        thinkingRows: [
          { primary: '聚合错误码分布', secondary: '504 Upstream Timeout' },
          { primary: '检索发布变更时间窗', secondary: '命中 #REL-4812', mono: true },
          { primary: '比对华北备节点容量', secondary: 'P95 118ms · 可切流' }
        ],
        toolSteps: [
          {
            icon: 'read',
            label: '检索错误日志',
            chip: 'query_error_logs',
            mono: true,
            detailMono: true,
            detail: [
              { text: 'node=gateway-prod-east-04 · status=504 · count=34' },
              { text: 'reuse_rate dropped: 96.4% → 31.2%' }
            ]
          },
          {
            icon: 'write',
            label: '生成回滚补丁',
            chip: 'gateway-upstream.yaml',
            mono: true,
            detailMono: true,
            detail: [
              { text: '+ upstream_keepalive_timeout: 30s;', tone: 'add' },
              { text: '+ fallback_pool: north_backup;', tone: 'add' }
            ]
          }
        ],
        toolDiffs: [{ file: 'gateway-upstream.yaml', add: 1, del: 1 }],
        toolDiffLines: {
          'gateway-upstream.yaml': [
            { text: 'upstream unionpay_direct_02 {', tone: 'ctx' },
            { text: '  upstream_keepalive_timeout: 5s;', tone: 'del' },
            { text: '  upstream_keepalive_timeout: 30s;', tone: 'add' },
            { text: '  max_idle_conns: 64;', tone: 'ctx' }
          ]
        },
        evidenceIds: ['ev-gw-log', 'ev-gw-diff', 'ev-gw-sla'],
        content:
          '根因定位为**变更单 #REL-4812 将上游 `upstream_keepalive_timeout` 由 30s 下调至 5s** [CHG-02]，导致高并发下连接频繁重建并触发华东节点 04 与上游渠道的 TLS 握手超时 [LOG-01]。\n\n建议按以下顺序止损：\n1. **立即回滚配置**：将 `upstream_keepalive_timeout` 恢复为 `30s`，预计 60 秒内 5xx 占比回落至 0.2% 以下 [MET-03]。\n2. **临时分流**：回滚生效前将 `east-04` 权重调降至 20%，流量平滑切入华北备节点。\n3. **补充巡检**：在发布流水线增加长连接复用率 < 85% 自动阻断门禁。',
        recommendation: {
          title: '确认立即下发哪项止损策略？',
          options: PAY_REC_OPTIONS
        },
        feedback: null
      }
    ]
  },
  {
    id: 'sess-order-sql',
    title: '订单主库慢查询索引优化评估',
    system: '订单中心',
    updatedAt: '09:54',
    diffFile: 'idx_order_items.sql',
    codeLines: [
      'CREATE INDEX CONCURRENTLY idx_tenant_status_created',
      '  ON order_items (tenant_id, status, created_at DESC);'
    ],
    diffRows: [
      { old: 1, cur: null, type: 'del', pieces: [{ text: '-- 仅单列索引 idx_tenant (tenant_id)' }] },
      {
        old: null,
        cur: 1,
        type: 'add',
        pieces: [{ text: 'CREATE INDEX idx_tenant_status_created ON order_items(tenant_id, status, created_at);', change: 'add' }]
      }
    ],
    evidences: [
      {
        id: 'ev-sql-1',
        code: 'SQL-01',
        title: 'order_items 高频慢 SQL 执行计划',
        source: 'MySQL 主库 · 扫描 18.4 万行',
        badge: 'SQL',
        tone: 'bg-red',
        body: 'SELECT id, order_no, amount FROM order_items WHERE tenant_id = ? AND status = 2 ORDER BY created_at DESC LIMIT 50;（存在 Using filesort，P95 达 1,640ms）'
      },
      {
        id: 'ev-sql-2',
        code: 'IDX-02',
        title: '联合索引覆盖度与耗时预估',
        source: 'Schema 检查器 · 预计 18ms',
        badge: 'IDX',
        tone: 'bg-green',
        body: '新增联合索引 idx_tenant_status_created (tenant_id, status, created_at) 后可消除回表排序风险，预计 P95 稳定降至 18ms。'
      }
    ],
    messages: [
      {
        id: 'm3',
        role: 'user',
        content: '排查下订单中心刚才 P95 超 1,200ms 的慢查询语句。',
        time: '09:52'
      },
      {
        id: 'm4',
        role: 'assistant',
        time: '09:54',
        thinkingLabel: { active: '分析慢查询执行计划…', done: '已完成 EXPLAIN 诊断（耗时 1.8s）' },
        thinkingRows: [
          { primary: '拉取 Top 5 慢 SQL 指纹', secondary: '占总耗时 71%' },
          { primary: '检查索引命中率', secondary: '缺少联合排序索引' }
        ],
        evidenceIds: ['ev-sql-1', 'ev-sql-2'],
        content:
          '瓶颈集中在 `order_items` 表的租户待履约列表查询 [SQL-01]：当前仅命中单列索引 `idx_tenant`，单次查询扫描 18.4 万行并触发文件排序。\n\n建议在业务低峰执行在线 DDL 创建联合索引 `idx_tenant_status_created (tenant_id, status, created_at)` [IDX-02]，消除回表排序后 P95 可稳定降至 20ms 以内。',
        feedback: 'up'
      }
    ]
  }
]

const QUICK_PROMPTS = [
  '对比华东与华北节点近 1 小时握手耗时',
  '生成 #REL-4812 配置回滚与验证清单',
  '评估连接池参数调整对数据库 CPU 的影响'
]

const STREAM_REPLY_MAP: Record<string, string> = {
  '对比华东与华北节点近 1 小时握手耗时':
    '已拉取双区域节点近 1 小时上游 TLS 握手指标：\n1. **华东节点池**：P50 为 340ms，P95 达到 1,640ms，超时率 `2.84%` [LOG-01]。\n2. **华北备节点池**：P50 为 62ms，P95 稳定在 118ms，超时率 `0.04%`。\n\n结论：华北备节点连接复用率维持在 `96.4%`，具备立即承接华东 80% 溢出流量的余量。',
  '生成 #REL-4812 配置回滚与验证清单':
    '已按生产变更标准生成回滚与验证步骤：\n1. **执行回滚**：将 `upstream_keepalive_timeout` 恢复至 `30s`，分两批灰度（20% → 100%）[CHG-02]。\n2. **指标观察（3 分钟）**：确认 5xx 占比 < 0.2%、连接复用率 > 92% [MET-03]。\n3. **复盘留痕**：补充配置变更前后连接复用率基线对比。'
}

/** 递归解析行内 Markdown（支持 **粗体** 内嵌 `代码` 与单独 `代码`，杜绝裸露反引号） */
function renderInlineRichText(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = []
  let rest = text
  let idx = 0

  while (rest.length > 0) {
    const boldMatch = /\*\*([^*]+)\*\*/.exec(rest)
    const codeMatch = /`([^`]+)`/.exec(rest)

    const boldPos = boldMatch ? boldMatch.index : Infinity
    const codePos = codeMatch ? codeMatch.index : Infinity

    if (boldPos === Infinity && codePos === Infinity) {
      nodes.push(<span key={`${keyPrefix}-t-${idx++}`}>{rest}</span>)
      break
    }

    if (boldPos < codePos && boldMatch) {
      if (boldPos > 0) {
        nodes.push(<span key={`${keyPrefix}-p-${idx++}`}>{rest.slice(0, boldPos)}</span>)
      }
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx++}`}>
          {renderInlineRichText(boldMatch[1], `${keyPrefix}-b${idx}`)}
        </strong>
      )
      rest = rest.slice(boldPos + boldMatch[0].length)
    } else if (codeMatch) {
      if (codePos > 0) {
        nodes.push(<span key={`${keyPrefix}-p-${idx++}`}>{rest.slice(0, codePos)}</span>)
      }
      nodes.push(
        <code key={`${keyPrefix}-c-${idx++}`} className="tpl-inline-code mono">
          {codeMatch[1]}
        </code>
      )
      rest = rest.slice(codePos + codeMatch[0].length)
    }
  }

  return nodes
}

interface Props {
  narrow?: boolean
  styleId?: string
  isDark?: boolean
}

export function AiCopilotTemplate({ narrow = false, styleId, isDark = false }: Props) {
  const { showToast } = useToast()

  const [sessions, setSessions] = useState<ChatSession[]>(INITIAL_SESSIONS)
  const [activeSessionId, setActiveSessionId] = useState<string>(INITIAL_SESSIONS[0].id)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [sessionQuery, setSessionQuery] = useState('')
  const [narrowTab, setNarrowTab] = useState<'chat' | 'sessions' | 'evidence'>('chat')
  const [rightTab, setRightTab] = useState<'chunks' | 'diff'>('chunks')
  const [highlightedEvidenceId, setHighlightedEvidenceId] = useState<string | null>(null)
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null)

  const streamTimerRef = useRef<number | null>(null)
  const toolTimerRef = useRef<number | null>(null)
  const highlightTimerRef = useRef<number | null>(null)

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) ?? sessions[0],
    [sessions, activeSessionId]
  )

  const filteredSessions = useMemo(() => {
    const q = sessionQuery.trim().toLowerCase()
    if (!q) return sessions
    return sessions.filter(
      (s) => s.title.toLowerCase().includes(q) || s.system.toLowerCase().includes(q)
    )
  }, [sessions, sessionQuery])

  const contextChunks = useMemo<ContextChunk[]>(
    () =>
      activeSession.evidences.map((ev) => ({
        id: ev.id,
        title: `${ev.code} · ${ev.title}`,
        chars: `${ev.body.length} 字符`,
        body: ev.body,
        source: ev.source,
        badge: ev.badge,
        tone: ev.tone
      })),
    [activeSession.evidences]
  )

  const stopStreaming = () => {
    if (toolTimerRef.current !== null) {
      window.clearTimeout(toolTimerRef.current)
      toolTimerRef.current = null
    }
    if (streamTimerRef.current !== null) {
      window.clearInterval(streamTimerRef.current)
      streamTimerRef.current = null
    }
    setStreamingMsgId(null)
  }

  useEffect(() => {
    return () => {
      if (toolTimerRef.current !== null) window.clearTimeout(toolTimerRef.current)
      if (streamTimerRef.current !== null) window.clearInterval(streamTimerRef.current)
      if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current)
    }
  }, [])

  const createNewSession = () => {
    stopStreaming()
    const id = `sess-${Date.now().toString().slice(-4)}`
    const next: ChatSession = {
      id,
      title: '新排障分析会话',
      system: '全链路监测',
      updatedAt: '刚刚',
      diffFile: activeSession.diffFile,
      codeLines: activeSession.codeLines,
      diffRows: activeSession.diffRows,
      messages: [],
      evidences: activeSession.evidences.slice(0, 2)
    }
    setSessions((prev) => [next, ...prev])
    setActiveSessionId(id)
    setNarrowTab('chat')
  }

  const focusEvidence = (evidenceId: string) => {
    setRightTab('chunks')
    setHighlightedEvidenceId(evidenceId)
    if (narrow) setNarrowTab('evidence')
    if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current)
    highlightTimerRef.current = window.setTimeout(() => setHighlightedEvidenceId(null), 1800)
  }

  const sendMessage = (textRaw: string) => {
    const text = textRaw.trim()
    if (!text || streamingMsgId) return

    const userMsgId = `u-${Date.now()}`
    const botMsgId = `a-${Date.now() + 1}`
    const fullAnswer =
      STREAM_REPLY_MAP[text] ??
      `已针对「${text}」完成关联检索：\n1. 当前会话关联的 ${activeSession.evidences.length} 项核心证据中，发布单 **#REL-4812** 与 10:35 错误率跃升高度吻合 [CHG-02]。\n2. 建议先恢复 \`upstream_keepalive_timeout\` 为 \`30s\` 并持续观察 3 分钟 P95 曲线是否回落至 200ms 内 [MET-03]。`

    const userMsg: ChatMessage = {
      id: userMsgId,
      role: 'user',
      content: text,
      time: '刚刚'
    }

    const initialBotMsg: ChatMessage = {
      id: botMsgId,
      role: 'assistant',
      content: '',
      time: '刚刚',
      thinkingLabel: { active: '正在检索相关上下文…', done: '已完成因果分析（耗时 1.3s）' },
      thinkingRows: [
        { primary: `解析提问并绑定「${activeSession.system}」`, secondary: '上下文就绪' },
        { primary: '交叉检索日志切片与最近发布变更', secondary: `命中 ${activeSession.evidences.length} 项` }
      ],
      evidenceIds: activeSession.evidences.slice(0, 2).map((e) => e.id),
      feedback: null
    }

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              title: s.messages.length === 0 ? text.slice(0, 18) : s.title,
              updatedAt: '刚刚',
              messages: [...s.messages, userMsg, initialBotMsg]
            }
          : s
      )
    )
    setStreamingMsgId(botMsgId)

    const targetSessionId = activeSession.id
    toolTimerRef.current = window.setTimeout(() => {
      toolTimerRef.current = null
      let cursor = 0
      streamTimerRef.current = window.setInterval(() => {
        cursor += 5
        const slice = fullAnswer.slice(0, cursor)
        setSessions((prev) =>
          prev.map((s) =>
            s.id === targetSessionId
              ? {
                  ...s,
                  messages: s.messages.map((m) =>
                    m.id === botMsgId ? { ...m, content: slice } : m
                  )
                }
              : s
          )
        )
        if (cursor >= fullAnswer.length) {
          stopStreaming()
        }
      }, 24)
    }, 380)
  }

  const toggleFeedback = (msgId: string, dir: 'up' | 'down') => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              messages: s.messages.map((m) =>
                m.id === msgId ? { ...m, feedback: m.feedback === dir ? null : dir } : m
              )
            }
          : s
      )
    )
  }

  const copyReply = async (content: string) => {
    try {
      await navigator.clipboard.writeText(content)
      showToast('已复制 AI 分析结论')
    } catch {
      showToast('复制失败，请手动选中复制')
    }
  }

  const regenerateLast = (msg: ChatMessage) => {
    if (streamingMsgId) return
    const idx = activeSession.messages.findIndex((m) => m.id === msg.id)
    const prevUser = [...activeSession.messages.slice(0, idx)]
      .reverse()
      .find((m) => m.role === 'user')
    if (prevUser) {
      sendMessage(prevUser.content)
    }
  }

  return (
    <div className={`tpl-app-frame tpl-ai-frame ${narrow ? 'is-narrow' : ''}`}>
      {/* 窄屏切换条 */}
      {narrow && (
        <div className="tpl-ai-narrow-bar">
          <div className="seg">
            <button
              type="button"
              className={narrowTab === 'chat' ? 'on' : ''}
              onClick={() => setNarrowTab('chat')}
            >
              对话流
            </button>
            <button
              type="button"
              className={narrowTab === 'sessions' ? 'on' : ''}
              onClick={() => setNarrowTab('sessions')}
            >
              历史 ({sessions.length})
            </button>
            <button
              type="button"
              className={narrowTab === 'evidence' ? 'on' : ''}
              onClick={() => setNarrowTab('evidence')}
            >
              证据 ({activeSession.evidences.length})
            </button>
          </div>
          <button type="button" className="btn sm" onClick={createNewSession}>
            <MessageSquarePlus className="i" />
            <span>新会话</span>
          </button>
        </div>
      )}

      <div
        className={`tpl-ai-grid ${narrow ? 'is-narrow' : ''} ${
          !narrow && sidebarCollapsed ? 'is-side-collapsed' : ''
        }`}
      >
        {/* 左栏：历史会话侧栏（支持 236px ↔ 56px 折叠） */}
        {(!narrow || narrowTab === 'sessions') && (
          <aside className="tpl-ai-sidebar" aria-label="历史会话列表">
            <div className="tpl-ai-side-head">
              {!sidebarCollapsed && <b>排障会话</b>}
              <div
                className="row"
                style={{
                  gap: 6,
                  marginLeft: sidebarCollapsed ? 'auto' : 0,
                  marginRight: sidebarCollapsed ? 'auto' : 0
                }}
              >
                {!sidebarCollapsed && (
                  <button
                    type="button"
                    className="btn sm"
                    onClick={createNewSession}
                  >
                    <MessageSquarePlus className="i" />
                    <span>新建</span>
                  </button>
                )}
                {!narrow && (
                  <button
                    type="button"
                    className="iconbtn"
                    style={{ width: 28, height: 28 }}
                    aria-label={sidebarCollapsed ? '展开会话侧栏' : '收起会话侧栏'}
                    title={sidebarCollapsed ? '展开会话侧栏' : '收起会话侧栏'}
                    onClick={() => setSidebarCollapsed((v) => !v)}
                  >
                    {sidebarCollapsed ? (
                      <PanelLeftOpen style={{ width: 14, height: 14 }} />
                    ) : (
                      <PanelLeftClose style={{ width: 14, height: 14 }} />
                    )}
                  </button>
                )}
              </div>
            </div>

            {sidebarCollapsed && !narrow ? (
              <div className="tpl-ai-session-list" style={{ alignItems: 'center', padding: '10px 6px' }}>
                <button
                  type="button"
                  className="tpl-ai-session-rail-btn"
                  title="新建排障会话"
                  aria-label="新建排障会话"
                  onClick={createNewSession}
                >
                  <MessageSquarePlus style={{ width: 16, height: 16 }} />
                </button>
                {sessions.map((sess) => {
                  const isActive = sess.id === activeSession.id
                  return (
                    <button
                      key={sess.id}
                      type="button"
                      className={`tpl-ai-session-rail-btn ${isActive ? 'on' : ''}`}
                      title={`${sess.title} · ${sess.system}`}
                      aria-label={sess.title}
                      onClick={() => {
                        stopStreaming()
                        setActiveSessionId(sess.id)
                      }}
                    >
                      <MessageSquare style={{ width: 15, height: 15 }} />
                    </button>
                  )
                })}
              </div>
            ) : (
              <>
                <div className="tpl-ai-side-search">
                  <Search style={{ width: 13, height: 13, color: 'var(--ink-3)', flex: 'none' }} />
                  <input
                    type="text"
                    placeholder="筛选历史会话…"
                    aria-label="筛选历史会话"
                    value={sessionQuery}
                    onChange={(e) => setSessionQuery(e.target.value)}
                  />
                  {sessionQuery && (
                    <button
                      type="button"
                      className="iconbtn"
                      style={{ width: 20, height: 20 }}
                      aria-label="清空会话搜索"
                      onClick={() => setSessionQuery('')}
                    >
                      <X style={{ width: 11, height: 11 }} />
                    </button>
                  )}
                </div>

                <div className="tpl-ai-session-list">
                  {filteredSessions.map((sess) => {
                    const isActive = sess.id === activeSession.id
                    return (
                      <button
                        key={sess.id}
                        type="button"
                        className={`tpl-ai-session-item ${isActive ? 'on' : ''}`}
                        onClick={() => {
                          stopStreaming()
                          setActiveSessionId(sess.id)
                          setNarrowTab('chat')
                        }}
                      >
                        <div
                          className="tpl-ellipsis"
                          title={sess.title}
                          style={{ fontWeight: isActive ? 650 : 550, fontSize: 12.5 }}
                        >
                          {sess.title}
                        </div>
                        <div className="tpl-ai-meta-row">
                          <span className="hint" style={{ fontSize: 11 }}>
                            {sess.system}
                          </span>
                          <span className="mono hint" style={{ fontSize: 11 }}>
                            {sess.updatedAt}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                  {filteredSessions.length === 0 && (
                    <div className="hint" style={{ padding: '16px 8px', textAlign: 'center', fontSize: 12 }}>
                      无匹配的历史会话
                    </div>
                  )}
                </div>
              </>
            )}
          </aside>
        )}

        {/* 中栏：对话流 + 叶子级 Beautiful UI 原语（Thinking / ToolChips / LoadingState / RecommendationCard / PromptBar） */}
        {(!narrow || narrowTab === 'chat') && (
          <section className="tpl-ai-main" aria-label="智能助手对话流">
            <div className="tpl-ai-chat-head">
              <div className="row" style={{ gap: 8, minWidth: 0 }}>
                <span className="tpl-ai-badge-icon">
                  <Sparkles style={{ width: 13, height: 13 }} />
                </span>
                <b className="tpl-ellipsis" title={activeSession.title} style={{ fontSize: 13.5 }}>
                  {activeSession.title}
                </b>
              </div>
              <span className="tag brand" style={{ height: 22, fontSize: 11, flexShrink: 0 }}>
                已关联 {activeSession.evidences.length} 份证据
              </span>
            </div>

            <div className="tpl-ai-stream">
              {activeSession.messages.length === 0 ? (
                <div className="tpl-ai-empty">
                  <div className="tpl-ai-badge-icon" style={{ width: 36, height: 36 }}>
                    <Sparkles style={{ width: 17, height: 17 }} />
                  </div>
                  <b>描述故障现象或贴入告警编号</b>
                  <span className="hint">
                    将自动关联日志、发布变更与指标曲线并输出可溯源结论
                  </span>
                  <div className="tpl-ai-quick-list">
                    {QUICK_PROMPTS.map((p) => (
                      <button
                        key={p}
                        type="button"
                        className="tpl-ai-suggest-btn"
                        onClick={() => sendMessage(p)}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                activeSession.messages.map((msg) => {
                  if (msg.role === 'user') {
                    return (
                      <div key={msg.id} className="tpl-msg-user-wrap">
                        <div className="tpl-msg-user">
                          <div>{msg.content}</div>
                        </div>
                        <span className="mono hint" style={{ fontSize: 11 }}>
                          {msg.time}
                        </span>
                      </div>
                    )
                  }

                  const isStreaming = streamingMsgId === msg.id
                  const hasTrace = Boolean(
                    (isStreaming && !msg.content) || msg.thinkingRows || msg.toolSteps
                  )

                  return (
                    <div key={msg.id} className="tpl-msg-bot">
                      {/* 推理与工具调用紧凑轨 */}
                      {hasTrace && (
                        <div className="tpl-ai-trace-box">
                          {isStreaming && !msg.content && (
                            <BeautifulThemeBridge styleId={styleId} isDark={isDark} className="w-auto">
                              <LoadingStatePrimitive
                                variant="Drive"
                                label={`正在检索 ${activeSession.system} 上下文…`}
                              />
                            </BeautifulThemeBridge>
                          )}

                          {msg.thinkingRows && (
                            <BeautifulThemeBridge styleId={styleId} isDark={isDark}>
                              <ThinkingPrimitive
                                variant="Steps"
                                settled={!isStreaming}
                                rows={msg.thinkingRows}
                                active={msg.thinkingLabel?.active}
                                done={msg.thinkingLabel?.done}
                              />
                            </BeautifulThemeBridge>
                          )}

                          {msg.toolSteps && (
                            <BeautifulThemeBridge styleId={styleId} isDark={isDark}>
                              <ToolChipsPrimitive
                                compact
                                defaultOpen
                                steps={msg.toolSteps}
                                diffs={msg.toolDiffs}
                                diffLines={msg.toolDiffLines}
                                className="max-w-none"
                                labels={{
                                  header: `${msg.toolSteps.length} 次工具调用 · 变更 ${msg.toolDiffs?.length ?? 0} 个文件`,
                                  more: '查看 Diff'
                                }}
                              />
                            </BeautifulThemeBridge>
                          )}
                        </div>
                      )}

                      {/* 编辑式富文本正文（支持序号列表、**粗体** 嵌套 `行内代码`） */}
                      {msg.content && (
                        <div className="tpl-msg-bot-body">
                          {msg.content.split('\n').map((line, i) => {
                            const trimmed = line.trim()
                            if (!trimmed) return null
                            const olMatch = /^(\d+)\.\s+(.*)$/.exec(trimmed)
                            if (olMatch) {
                              return (
                                <div key={i} className="tpl-ai-list-item">
                                  <span className="tpl-ai-list-num mono">{olMatch[1]}</span>
                                  <div className="tpl-ai-list-text">
                                    {renderInlineRichText(olMatch[2], `${msg.id}-l${i}`)}
                                  </div>
                                </div>
                              )
                            }
                            return (
                              <p key={i} style={{ margin: '0 0 8px' }}>
                                {renderInlineRichText(trimmed, `${msg.id}-l${i}`)}
                              </p>
                            )
                          })}
                          {isStreaming && <span className="tpl-stream-cursor" aria-hidden="true" />}
                        </div>
                      )}

                      {/* Beautiful UI #09 RecommendationCard：叶子级桥接包裹 */}
                      {msg.recommendation && !isStreaming && (
                        <div className="tpl-ai-rec-wrap">
                          <BeautifulThemeBridge styleId={styleId} isDark={isDark}>
                            <RecommendationCardPrimitive
                              options={msg.recommendation.options}
                              labels={{
                                title: msg.recommendation.title,
                                alternatives: '备选方案',
                                otherOptions: '其他止损路径',
                                accepted: '已提交执行'
                              }}
                            />
                          </BeautifulThemeBridge>
                        </div>
                      )}

                      {/* 引用证据快捷定位 + 消息操作条 */}
                      {!isStreaming && (
                        <div className="tpl-msg-actions">
                          <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                            {msg.evidenceIds?.map((evId) => {
                              const ev = activeSession.evidences.find((e) => e.id === evId)
                              if (!ev) return null
                              return (
                                <button
                                  key={ev.id}
                                  type="button"
                                  className="tpl-cite-btn mono"
                                  onClick={() => focusEvidence(ev.id)}
                                >
                                  [{ev.code}]
                                </button>
                              )
                            })}
                          </div>

                          <div className="row" style={{ gap: 2, marginLeft: 'auto' }}>
                            <button
                              type="button"
                              className="iconbtn tpl-mini-icon"
                              aria-label="复制回答"
                              title="复制回答"
                              onClick={() => copyReply(msg.content)}
                            >
                              <Copy style={{ width: 13, height: 13 }} />
                            </button>
                            <button
                              type="button"
                              className="iconbtn tpl-mini-icon"
                              aria-label="重新生成"
                              title="重新生成"
                              onClick={() => regenerateLast(msg)}
                            >
                              <RefreshCw style={{ width: 13, height: 13 }} />
                            </button>
                            <button
                              type="button"
                              className={`iconbtn tpl-mini-icon ${msg.feedback === 'up' ? 'on' : ''}`}
                              aria-label="有帮助"
                              title="有帮助"
                              onClick={() => toggleFeedback(msg.id, 'up')}
                            >
                              <ThumbsUp style={{ width: 13, height: 13 }} />
                            </button>
                            <button
                              type="button"
                              className={`iconbtn tpl-mini-icon ${msg.feedback === 'down' ? 'on' : ''}`}
                              aria-label="需改进"
                              title="需改进"
                              onClick={() => toggleFeedback(msg.id, 'down')}
                            >
                              <ThumbsDown style={{ width: 13, height: 13 }} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>

            {/* 底部输入区：追问胶囊 + 叶子级 Beautiful UI #08 PromptBar */}
            <div className="tpl-ai-composer">
              {activeSession.messages.length > 0 && (
                <div className="tpl-ai-suggestions">
                  {QUICK_PROMPTS.slice(0, 2).map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="tpl-ai-suggest-btn"
                      disabled={Boolean(streamingMsgId)}
                      onClick={() => sendMessage(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              <BeautifulThemeBridge styleId={styleId} isDark={isDark}>
                <PromptBarPrimitive
                  variant="Rounded"
                  demo={false}
                  placeholder={`向「${activeSession.system}」助手提问，输入 @ 关联数据源或 / 选择指令…`}
                  sources={PROMPT_SOURCES}
                  commands={PROMPT_COMMANDS}
                  models={PROMPT_MODELS}
                  files={['east-04-trace.log', 'rel-4812.diff']}
                  dictationSample="对比华东与华北节点近 1 小时握手耗时"
                  streaming={Boolean(streamingMsgId)}
                  onStop={stopStreaming}
                  onSend={sendMessage}
                />
              </BeautifulThemeBridge>
            </div>
          </section>
        )}

        {/* 右栏：Beautiful UI #10 ContextCards + #18 CodeBlock（无重复标题 + 精细高亮词） */}
        {(!narrow || narrowTab === 'evidence') && (
          <aside className="tpl-ai-evidence" aria-label="上下文证据与变更对比">
            <div className="tpl-ai-evidence-head">
              <div className="seg" style={{ width: '100%' }}>
                <button
                  type="button"
                  style={{ flex: 1 }}
                  className={rightTab === 'chunks' ? 'on' : ''}
                  onClick={() => setRightTab('chunks')}
                >
                  上下文切片 ({activeSession.evidences.length})
                </button>
                <button
                  type="button"
                  style={{ flex: 1 }}
                  className={rightTab === 'diff' ? 'on' : ''}
                  onClick={() => setRightTab('diff')}
                >
                  变更 Diff
                </button>
              </div>
            </div>

            <div className="tpl-evidence-list">
              {rightTab === 'chunks' ? (
                <BeautifulThemeBridge styleId={styleId} isDark={isDark}>
                  <ContextCardsPrimitive
                    hideHeader
                    className="max-w-none"
                    chunks={contextChunks}
                    highlightedKey={highlightedEvidenceId}
                    highlightTerms={['504', '#REL-4812', '30s', '5s', 'filesort']}
                    labels={{
                      header: '命中证据切片',
                      count: String(contextChunks.length)
                    }}
                    onSelectSource={(chunk) =>
                      showToast(`已定位来源「${chunk.source}」（${chunk.chars}）`)
                    }
                  />
                </BeautifulThemeBridge>
              ) : (
                <BeautifulThemeBridge styleId={styleId} isDark={isDark}>
                  <CodeBlockPrimitive
                    className="max-w-none"
                    variant="Diff"
                    filename={activeSession.diffFile}
                    lines={activeSession.codeLines}
                    diff={activeSession.diffRows}
                    labels={{ copy: '复制', copied: '已复制' }}
                    onCopy={() => showToast(`已复制 ${activeSession.diffFile} 变更补丁`)}
                  />
                </BeautifulThemeBridge>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}
