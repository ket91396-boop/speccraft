import { useState } from 'react'
import {
  Check,
  Copy,
  FileCode,
  Folder,
  Paperclip,
  Play,
  ThumbsDown,
  ThumbsUp
} from 'lucide-react'
import { BeautifulThemeBridge } from '../BeautifulThemeBridge'
import { LoadingStatePrimitive } from '../../staging/systems/beautifului/components/01_LoadingState'
import { ThinkingPrimitive } from '../../staging/systems/beautifului/components/02_Thinking'
import { StreamingTextPrimitive } from '../../staging/systems/beautifului/components/03_StreamingText'
import { ApprovalCardPrimitive } from '../../staging/systems/beautifului/components/04_ApprovalCard'
import { ToolChipsPrimitive } from '../../staging/systems/beautifului/components/05_ToolChips'
import { TaskRowsPrimitive } from '../../staging/systems/beautifului/components/06_TaskRows'
import { PromptBarPrimitive } from '../../staging/systems/beautifului/components/08_PromptBar'
import { RecommendationCardPrimitive } from '../../staging/systems/beautifului/components/09_RecommendationCard'
import { ContextCardsPrimitive } from '../../staging/systems/beautifului/components/10_ContextCards'
import { DiffTablePrimitive } from '../../staging/systems/beautifului/components/11_DiffTable'
import { SidebarNavPrimitive } from '../../staging/systems/beautifului/components/14_SidebarNav'
import { SearchPrimitive } from '../../staging/systems/beautifului/components/15_Search'
import { FlowchartPrimitive } from '../../staging/systems/beautifului/components/16_Flowchart'
import { InsightCardsPrimitive } from '../../staging/systems/beautifului/components/17_InsightCards'
import { CodeBlockPrimitive } from '../../staging/systems/beautifului/components/18_CodeBlock'
import { FineTuneCardPrimitive } from '../../staging/systems/beautifului/components/19_FineTuneCard'
import { SelectionActionsPrimitive } from '../../staging/systems/beautifului/components/20_SelectionActions'
import { AgentScreenPrimitive } from '../../staging/systems/beautifului/components/21_AgentScreen'

export function UnifiedAiChatDemo() {
  return (
    <BeautifulThemeBridge>
      <StreamingTextPrimitive
        fill
        loop={false}
        content={[
          { text: '华东网关 14:20 的超阈值重试' },
          { text: '导致连接池打满，建议将' },
          { text: 'upstream_keepalive_timeout' },
          { text: '恢复为 30s。' },
          { text: '', cite: true },
          { text: '预计 60 秒内 5xx 占比回落至 0.2% 以下。' }
        ]}
        followUps={['对比华北备节点近 1 小时握手耗时', '生成 #REL-4812 配置回滚清单']}
        labels={{ sources: '3 条引用来源', followUps: '继续追问' }}
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiConversationsDemo() {
  const [activeTitle, setActiveTitle] = useState('排查华东网关 5xx 突增')
  return (
    <BeautifulThemeBridge className="flex justify-center">
      <SidebarNavPrimitive
        fill
        className="h-[310px] rounded-[12px] border border-[var(--line)] bg-[var(--surface-2)]"
        recents={[
          { id: 'c1', label: '排查华东网关 5xx 突增' },
          { id: 'c2', label: '订单主库慢查询索引评估' },
          { id: 'c3', label: '灰度发布回滚确认清单' },
          { id: 'c4', label: '压测链路响应基线对比' }
        ]}
        activeTitle={activeTitle}
        onPick={(_, label) => setActiveTitle(label)}
        footerLabel="新建排障会话"
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiThoughtDemo() {
  const [variant, setVariant] = useState<'Steps' | 'Reasoning' | 'Coding'>('Steps')
  return (
    <div className="uni-stack">
      <div className="uni-seg" style={{ alignSelf: 'flex-start' }}>
        {(['Steps', 'Reasoning', 'Coding'] as const).map((v) => (
          <button
            key={v}
            type="button"
            className={variant === v ? 'on' : ''}
            onClick={() => setVariant(v)}
          >
            {v}
          </button>
        ))}
      </div>
      <BeautifulThemeBridge>
        <ThinkingPrimitive
          key={variant}
          variant={variant}
          active="正在推演根因…"
          done="已思考 2.4 秒 · 完成 3 步溯源"
          rows={[
            { primary: '聚合监控时间窗与错误码分布', secondary: '504 超时' },
            { primary: '拉取 gateway-east 发布变更记录', secondary: '#REL-4812', mono: true },
            { primary: '比对华北备节点延迟基线', secondary: 'P95 118ms' }
          ]}
        />
      </BeautifulThemeBridge>
    </div>
  )
}

export function UnifiedAiToolCallsDemo() {
  return (
    <BeautifulThemeBridge>
      <ToolChipsPrimitive
        className="max-w-none"
        labels={{ header: '2 次工具调用 · 变更 1 个文件', more: '+1 更多' }}
        steps={[
          {
            icon: 'read',
            label: '读取慢查询日志',
            chip: 'OrderService.ts',
            mono: true,
            detailMono: true,
            detail: [{ text: '命中 142 条 UpstreamTimeout，timeoutMs 硬编码为 800ms。' }]
          },
          {
            icon: 'write',
            label: '更新超时配置',
            chip: 'gateway.yaml',
            mono: true,
            detailMono: true,
            detail: [{ text: '+ upstream_keepalive_timeout: 30s;', tone: 'add' }]
          }
        ]}
        diffs={[{ file: 'gateway.yaml', add: 4, del: 1 }]}
        diffLines={{
          'gateway.yaml': [
            { text: 'upstream unionpay_02 {', tone: 'ctx' },
            { text: '  keepalive_timeout: 5s;', tone: 'del' },
            { text: '  keepalive_timeout: 30s;', tone: 'add' }
          ]
        }}
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiPromptsDemo() {
  const [picked, setPicked] = useState('')
  const cards = [
    { title: '定位 5xx 突发根因', desc: '对比近 1 小时变更记录与异常堆栈' },
    { title: '生成高保真原型规范', desc: '输出表单校验与表格操作列约束' },
    { title: '总结今日值班交接单', desc: '按故障、预警、待跟进三类归档' }
  ]

  return (
    <div className="uni-card uni-stack">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 }}>
        {cards.map((c) => (
          <button
            key={c.title}
            type="button"
            className="uni-subcard"
            style={{
              textAlign: 'left',
              cursor: 'pointer',
              borderColor: picked === c.title ? 'var(--u-brand)' : undefined
            }}
            onClick={() => setPicked(c.title)}
          >
            <b>{c.title}</b>
            <div className="uni-muted">{c.desc}</div>
          </button>
        ))}
      </div>
      {picked && (
        <div className="uni-tag brand" style={{ alignSelf: 'flex-start' }}>
          已填入指令：「{picked}」
        </div>
      )}
    </div>
  )
}

export function UnifiedAiPromptBarDemo() {
  const [variant, setVariant] = useState<'Rounded' | 'Pill'>('Rounded')
  const [lastSent, setLastSent] = useState('')

  return (
    <div className="uni-stack">
      <div className="uni-between">
        <span className="uni-muted uni-mono" style={{ fontSize: 11.5 }}>@ 引用 · / 命令</span>
        <div className="uni-seg">
          <button
            type="button"
            className={variant === 'Rounded' ? 'on' : ''}
            onClick={() => setVariant('Rounded')}
          >
            Rounded
          </button>
          <button
            type="button"
            className={variant === 'Pill' ? 'on' : ''}
            onClick={() => setVariant('Pill')}
          >
            Pill
          </button>
        </div>
      </div>
      <BeautifulThemeBridge>
        <PromptBarPrimitive
          variant={variant}
          demo={false}
          placeholder="描述任务，输入 @ 关联日志/指标或 / 触发快捷指令…"
          sources={[
            { key: 'attach', name: '上传文件', desc: '从本地附加日志或截图', glyph: 'clip', attach: true },
            { key: 'logs', name: '生产日志库', desc: 'gateway-east / 504 明细', glyph: 'layers' },
            { key: 'metrics', name: '指标时序库', desc: 'P95 延迟与 5xx 曲线', glyph: 'chart', connect: true }
          ]}
          commands={[
            { key: 'root-cause', name: '/root-cause', desc: '定位故障根因' },
            { key: 'rollback', name: '/rollback', desc: '生成回滚清单' }
          ]}
          models={[
            { key: 'sprinkles-5', name: 'SpecCraft Pro', tag: '旗舰', flagship: true },
            { key: 'vanilla-1', name: 'SpecCraft Fast', tag: '均衡' }
          ]}
          onSend={(txt) => setLastSent(txt)}
        />
      </BeautifulThemeBridge>
      {lastSent && <div className="uni-tag brand">已发送：{lastSent}</div>}
    </div>
  )
}

export function UnifiedAiAttachmentsDemo() {
  const [items, setItems] = useState([
    { id: 1, name: 'gateway-trace.json', size: '124 KB', kind: 'JSON' },
    { id: 2, name: 'topology-screen.png', size: '480 KB', kind: 'IMG' }
  ])

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>附件横轨 ({items.length})</b>
        <button
          type="button"
          className="uni-btn sm"
          onClick={() =>
            setItems((p) => [
              ...p,
              { id: Date.now(), name: `dump-${p.length + 1}.log`, size: '64 KB', kind: 'LOG' }
            ])
          }
        >
          <Paperclip style={{ width: 12, height: 12 }} />
          <span>添加附件</span>
        </button>
      </div>
      <div className="uni-row" style={{ flexWrap: 'nowrap', overflowX: 'auto', paddingBottom: 4 }}>
        {items.map((it) => (
          <div key={it.id} className="uni-subcard uni-row" style={{ flex: 'none', padding: '6px 10px' }}>
            <span className="uni-tag brand">{it.kind}</span>
            <div>
              <div className="uni-mono" style={{ fontSize: 11.5 }}>{it.name}</div>
              <div className="uni-muted" style={{ fontSize: 10.5 }}>{it.size}</div>
            </div>
            <button
              type="button"
              className="uni-btn uni-btn-ghost sm"
              style={{ padding: '0 4px' }}
              onClick={() => setItems((p) => p.filter((x) => x.id !== it.id))}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UnifiedAiFileFolderDemo() {
  const [open, setOpen] = useState(true)
  const [sel, setSel] = useState('schema.sql')
  const files = [
    { name: 'schema.sql', preview: 'CREATE INDEX idx_orders_created ON orders(created_at);' },
    { name: 'rollback.sh', preview: 'kubectl rollout undo deployment/pay-gateway -n prod' }
  ]

  return (
    <div className="uni-card uni-stack">
      <button
        type="button"
        className="uni-between"
        style={{ border: 0, background: 'none', cursor: 'pointer', color: 'var(--u-ink)', padding: 0 }}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="uni-row">
          <Folder style={{ width: 15, height: 15, color: 'var(--u-brand)' }} />
          <b>patch-bundle (2 个生成文件)</b>
        </span>
        <span className="uni-muted">{open ? '收起' : '展开'}</span>
      </button>
      {open && (
        <div className="uni-row">
          {files.map((f) => (
            <button
              key={f.name}
              type="button"
              className={`uni-chip ${sel === f.name ? 'on' : ''}`}
              onClick={() => setSel(f.name)}
            >
              <FileCode style={{ width: 12, height: 12 }} />
              <span className="uni-mono">{f.name}</span>
            </button>
          ))}
        </div>
      )}
      <div className="uni-code">{files.find((f) => f.name === sel)?.preview}</div>
    </div>
  )
}

export function UnifiedAiActionsDemo() {
  const [vote, setVote] = useState<'up' | 'down' | null>(null)
  const [copied, setCopied] = useState(false)

  return (
    <div className="uni-card uni-between">
      <div className="uni-row" style={{ gap: 4 }}>
        <button
          type="button"
          className="uni-btn uni-btn-ghost sm"
          onClick={() => {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1200)
          }}
        >
          {copied ? (
            <Check style={{ width: 13, height: 13, color: 'var(--u-ok)' }} />
          ) : (
            <Copy style={{ width: 13, height: 13 }} />
          )}
          <span>{copied ? '已复制' : '复制'}</span>
        </button>
        <button
          type="button"
          className={`uni-btn sm ${vote === 'up' ? 'uni-btn-on' : 'uni-btn-ghost'}`}
          onClick={() => setVote((v) => (v === 'up' ? null : 'up'))}
        >
          <ThumbsUp style={{ width: 13, height: 13 }} />
        </button>
        <button
          type="button"
          className={`uni-btn sm ${vote === 'down' ? 'uni-btn-on' : 'uni-btn-ghost'}`}
          onClick={() => setVote((v) => (v === 'down' ? null : 'down'))}
        >
          <ThumbsDown style={{ width: 13, height: 13 }} />
        </button>
      </div>
      <span className="uni-muted">
        {vote === 'up' ? '已记录有帮助反馈' : vote === 'down' ? '已记录需改进反馈' : 'AI 回复尾部动作条'}
      </span>
    </div>
  )
}

export function UnifiedAiApprovalDemo() {
  return (
    <BeautifulThemeBridge>
      <ApprovalCardPrimitive
        questions={[
          {
            q: '确认采用哪种网关止损策略？',
            type: 'radio',
            options: [
              '方案 A：回滚 keepalive 至 30s（预计 60 秒恢复）',
              '方案 B：先将 east-04 权重调降至 20%',
              '方案 C：冻结发布并转人工值班复核'
            ]
          },
          {
            q: '需要同步更新哪些告警检查项？',
            type: 'check',
            options: ['长连接复用率门禁', '5xx 自动熔断阈值', '值班企微群播报']
          }
        ]}
        labels={{
          skip: '跳过',
          continue: '继续',
          send: '确认执行',
          customPlaceholder: '补充其他要求…',
          sentMessage: '审批指令已提交执行'
        }}
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiLoadingDemo() {
  const [mode, setMode] = useState<'Drive' | 'Dots' | 'Orbit'>('Drive')
  return (
    <div className="uni-between" style={{ gap: 12, flexWrap: 'wrap' }}>
      <BeautifulThemeBridge className="w-auto">
        <LoadingStatePrimitive variant={mode} label="正在检索上下文与指标轨迹…" />
      </BeautifulThemeBridge>
      <div className="uni-seg">
        {(['Drive', 'Dots', 'Orbit'] as const).map((m) => (
          <button key={m} type="button" className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>
            {m}
          </button>
        ))}
      </div>
    </div>
  )
}

export function UnifiedAiTasksDemo() {
  const [view, setView] = useState<'Capsules' | 'List'>('Capsules')
  return (
    <div className="uni-stack">
      <div className="uni-between" style={{ justifyContent: 'flex-end' }}>
        <div className="uni-seg">
          <button type="button" className={view === 'Capsules' ? 'on' : ''} onClick={() => setView('Capsules')}>
            Capsules
          </button>
          <button type="button" className={view === 'List' ? 'on' : ''} onClick={() => setView('List')}>
            List
          </button>
        </div>
      </div>
      <BeautifulThemeBridge>
        <TaskRowsPrimitive
          variant={view}
          className="max-w-none"
          labels={{ completed: '已完成', failed: '失败' }}
        />
      </BeautifulThemeBridge>
    </div>
  )
}

export function UnifiedAiRecommendationDemo() {
  return (
    <BeautifulThemeBridge>
      <RecommendationCardPrimitive
        labels={{
          title: '是否将支付网关超时阈值恢复为 30s？',
          alternatives: '备选方案',
          otherOptions: '其他可选方案',
          accepted: '已采纳配置'
        }}
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiContextCardsDemo() {
  return (
    <BeautifulThemeBridge>
      <ContextCardsPrimitive
        className="max-w-none"
        labels={{ header: '命中知识切片', count: '2' }}
        chunks={[
          {
            title: 'SRE 限流熔断操作手册',
            chars: '128 字符',
            body: '当 P99 延迟连续 3 分钟超过 1,200ms 时，先对非核心查询接口执行 50% 限流，并保留支付核心通路配额。',
            source: 'SRE_Playbook_v3.pdf',
            badge: 'PDF',
            tone: 'bg-red'
          },
          {
            title: '十二月集群活跃度快照',
            chars: '96 字符',
            body: '华东集群共有 60 个核心节点，其中 12 个节点长连接复用率低于 85%，建议排查上游保活参数。',
            source: 'cluster_metrics.csv',
            badge: 'CSV',
            tone: 'bg-green'
          }
        ]}
        highlightTerms={['P99', '限流', '复用率', '保活']}
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiDiffTableDemo() {
  return (
    <BeautifulThemeBridge>
      <DiffTablePrimitive />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiCommandSearchDemo() {
  return (
    <BeautifulThemeBridge>
      <SearchPrimitive />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiFlowchartDemo() {
  return (
    <BeautifulThemeBridge>
      <FlowchartPrimitive />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiInsightCardsDemo() {
  return (
    <BeautifulThemeBridge>
      <InsightCardsPrimitive labels={{ title: '业务洞察' }} />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiCodeBlockDemo() {
  return (
    <BeautifulThemeBridge>
      <CodeBlockPrimitive
        className="max-w-none"
        variant="Diff"
        filename="timeoutPolicy.ts"
        lines={[
          'export const gatewayPolicy = {',
          '  timeoutMs: 3000,',
          '  retries: 2',
          '}'
        ]}
        diff={[
          { old: 1, cur: 1, type: 'ctx', pieces: [{ text: 'export const gatewayPolicy = {' }] },
          {
            old: 2,
            cur: null,
            type: 'del',
            pieces: [{ text: '  timeoutMs: ' }, { text: '800', change: 'del' }, { text: ',' }]
          },
          {
            old: null,
            cur: 2,
            type: 'add',
            pieces: [{ text: '  timeoutMs: ' }, { text: '3000', change: 'add' }, { text: ',' }]
          },
          { old: 3, cur: 3, type: 'ctx', pieces: [{ text: '  retries: 2' }] },
          { old: 4, cur: 4, type: 'ctx', pieces: [{ text: '}' }] }
        ]}
        labels={{ copy: '复制', copied: '已复制' }}
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiFineTuneDemo() {
  return (
    <BeautifulThemeBridge>
      <FineTuneCardPrimitive
        labels={{
          title: '布局参数检查器',
          layout: '布局',
          type: '形态',
          placeholder: '选择形态',
          adjust: '拖动标签调节',
          edited: '已微调'
        }}
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiSelectionActionsDemo() {
  return (
    <BeautifulThemeBridge>
      <SelectionActionsPrimitive
        text={{
          lead: '核心链路诊断结论：',
          original: '由于上游数据库连接池瞬间打满，导致支付请求响应时间拉长。',
          rewrite: '上游连接池满载引发下游支付请求排队超时，建议立即恢复保活参数。'
        }}
        labels={{ keep: '保留改写', discard: '放弃', placeholder: '输入改写要求' }}
      />
    </BeautifulThemeBridge>
  )
}

export function UnifiedAiAgentScreenDemo() {
  const [variant, setVariant] = useState<'Working' | 'Loading' | 'Paused'>('Working')
  return (
    <div className="uni-stack">
      <div className="uni-seg" style={{ alignSelf: 'flex-start' }}>
        {(['Working', 'Loading', 'Paused'] as const).map((v) => (
          <button
            key={v}
            type="button"
            className={variant === v ? 'on' : ''}
            onClick={() => setVariant(v)}
          >
            {v === 'Paused' ? '接管暂停' : v}
          </button>
        ))}
      </div>
      <BeautifulThemeBridge>
        <AgentScreenPrimitive variant={variant} />
      </BeautifulThemeBridge>
    </div>
  )
}

export function UnifiedAiLabelDemo() {
  const [open, setOpen] = useState(true)
  const [manual, setManual] = useState(false)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <div className="uni-row">
          <b>推荐补偿金额：¥ 120.00</b>
          <button
            type="button"
            className="uni-btn sm"
            style={{ height: 22, padding: '0 7px', fontWeight: 700, borderColor: 'var(--u-brand)' }}
            onClick={() => setOpen((v) => !v)}
          >
            AI
          </button>
        </div>
        <span className="uni-tag">{manual ? '已人工接管' : 'AI 自动推导'}</span>
      </div>
      {open && (
        <div className="uni-pop uni-stack" style={{ gap: 6 }}>
          <b>AI 生成可解释性声明</b>
          <div className="uni-muted">模型：SpecCraft-Risk-v4 · 依据：近 30 日同类工单赔付均值与 SLA 违约时长。</div>
          <button
            type="button"
            className="uni-btn sm"
            style={{ alignSelf: 'flex-start' }}
            onClick={() => setManual((v) => !v)}
          >
            {manual ? '切回 AI 建议' : '转为人工接管编辑'}
          </button>
        </div>
      )}
    </div>
  )
}

export function UnifiedGenericFallback({ title }: { title: string }) {
  return (
    <div className="uni-card uni-row">
      <Play style={{ width: 14, height: 14 }} />
      <span>{title}</span>
    </div>
  )
}
