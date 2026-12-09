import { useState } from 'react'
import {
  Activity,
  Bell,
  Check,
  ChevronRight,
  CircleDot,
  Cpu,
  LayoutGrid,
  List,
  MoreHorizontal,
  Plus,
  Search,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Trash2
} from 'lucide-react'
import { useToast } from './ToastProvider'

interface NativeProps {
  styleId: string
  compact?: boolean
}

const RECORDS_DATA = [
  {
    id: 'rec-1',
    idx: 1,
    mono: 'A',
    name: 'Alpine Churn — Zürich',
    tags: [
      { label: 'B2B', tone: 'amber' },
      { label: 'Gelato', tone: 'purple' },
      { label: 'Wholesale', tone: 'peach' }
    ]
  },
  {
    id: 'rec-2',
    idx: 2,
    mono: 'A',
    name: 'Andes Snow Creamery — Quito',
    tags: [
      { label: 'Gelato', tone: 'purple' },
      { label: 'Catering', tone: 'pink' }
    ]
  },
  {
    id: 'rec-3',
    idx: 3,
    mono: 'A',
    name: 'Apricot Atlas — Algiers',
    tags: [
      { label: 'Sorbet', tone: 'pink' },
      { label: 'Imports', tone: 'peach' }
    ]
  },
  {
    id: 'rec-4',
    idx: 4,
    mono: 'B',
    name: 'Baltic Berry — Tallinn',
    tags: [
      { label: 'Dairy-free', tone: 'sky' },
      { label: 'Seasonal', tone: 'amber' },
      { label: 'B2C', tone: 'lime' }
    ]
  },
  {
    id: 'rec-5',
    idx: 5,
    mono: 'B',
    name: 'Blue Fig Gelato — Florence',
    tags: [
      { label: 'Gelato', tone: 'purple' },
      { label: 'Cafe', tone: 'coral' }
    ]
  },
  {
    id: 'rec-6',
    idx: 6,
    mono: 'C',
    name: 'Cacao Norte — Oaxaca',
    tags: [
      { label: 'B2B', tone: 'amber' },
      { label: 'Local', tone: 'mint' },
      { label: 'Wholesale', tone: 'peach' }
    ]
  }
] as const

const CARBON_ROWS = [
  {
    id: 'cb-1',
    name: 'prod-pay-gateway',
    cluster: 'cn-east-1',
    qps: '14,280',
    status: 'Running',
    detail: 'TLS 1.3 · 32 Pods · 最近镜像 sha256:9f2c4a（2 小时前）'
  },
  {
    id: 'cb-2',
    name: 'order-core-worker',
    cluster: 'cn-east-1',
    qps: '8,410',
    status: 'Degraded',
    detail: 'P99 延迟 1,180ms 触发自动限流 · 建议扩容 4 个副本'
  },
  {
    id: 'cb-3',
    name: 'ledger-reconcile-v2',
    cluster: 'cn-north-2',
    qps: '3,920',
    status: 'Running',
    detail: '日终对账队列积压 0 条 · 磁盘占用 41%'
  }
]

const POLARIS_ITEMS = [
  { id: 'pl-1', title: '冬季限定焦糖海盐礼盒', status: 'active', stock: '248 件', sales: '¥42,800' },
  { id: 'pl-2', title: '联名款便携保温杯 480ml', status: 'draft', stock: '0 件', sales: '¥0' },
  { id: 'pl-3', title: '会员双倍积分卡（年卡）', status: 'active', stock: '不限', sales: '¥18,900' },
  { id: 'pl-4', title: '秋季清仓盲盒套装', status: 'archived', stock: '12 件', sales: '¥9,640' }
] as const

export function StyleNativeTable({ styleId, compact = false }: NativeProps) {
  const { showToast } = useToast()

  // Beautiful UI Records Table state
  const [buChecked, setBuChecked] = useState<string[]>([])
  const [buCalcIdx, setBuCalcIdx] = useState(0)
  const buCalcs = ['+ Add calculation', 'Unique: 12', 'Filled: 100%']

  // IBM Carbon state
  const [cbChecked, setCbChecked] = useState<string[]>(['cb-1'])
  const [cbExpanded, setCbExpanded] = useState<string | null>('cb-2')

  // Shopify Polaris state
  const [plTab, setPlTab] = useState<'all' | 'active' | 'draft' | 'archived'>('all')
  const [plQuery, setPlQuery] = useState('')

  // Apple HIG state
  const [apAutoSync, setApAutoSync] = useState(true)
  const [apAlerts, setApAlerts] = useState(false)

  // Default B-end state
  const [bStatus, setBStatus] = useState<Record<string, string>>({
    'r1': '待确认',
    'r2': '处理中'
  })

  if (styleId === 'crafted-studio-blue') {
    const visible = compact ? RECORDS_DATA.slice(0, 4) : RECORDS_DATA
    const allChecked = buChecked.length === visible.length
    return (
      <div className="bu-stage">
        <div className="bu-shell">
          <table className="bu-tbl">
            <thead>
              <tr>
                <th style={{ width: 42, textAlign: 'center' }}>
                  <input
                    type="checkbox"
                    aria-label="全选记录"
                    checked={allChecked}
                    onChange={() =>
                      setBuChecked(allChecked ? [] : visible.map((r) => r.id))
                    }
                  />
                </th>
                <th>Company</th>
                <th>Categories</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => {
                const isChecked = buChecked.includes(row.id)
                return (
                  <tr key={row.id} className={`bu-row ${isChecked ? 'checked' : ''}`}>
                    <td style={{ textAlign: 'center', padding: '7px 6px' }}>
                      <div className="bu-idx-wrap">
                        <span className="bu-idx-num">{row.idx}</span>
                        <input
                          type="checkbox"
                          className="bu-idx-chk"
                          aria-label={`选择 ${row.name}`}
                          checked={isChecked}
                          onChange={() =>
                            setBuChecked((prev) =>
                              prev.includes(row.id)
                                ? prev.filter((x) => x !== row.id)
                                : [...prev, row.id]
                            )
                          }
                        />
                      </div>
                    </td>
                    <td>
                      <div className="row" style={{ gap: 8 }}>
                        <span className="bu-monogram">{row.mono}</span>
                        <span style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {row.name}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                        {row.tags.map((t) => (
                          <span key={t.label} className={`ptag ptag-${t.tone}`}>
                            {t.label}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <div className="bu-footer">
            <div className="mono">
              {buChecked.length > 0 ? `${buChecked.length} selected` : '60 count'}
            </div>
            <button
              type="button"
              onClick={() => setBuCalcIdx((i) => (i + 1) % buCalcs.length)}
            >
              {buCalcs[buCalcIdx]}
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (styleId === 'carbon-sharp-grid') {
    const rows = compact ? CARBON_ROWS.slice(0, 2) : CARBON_ROWS
    return (
      <div className="cb-shell">
        {cbChecked.length > 0 ? (
          <div className="cb-batch-bar">
            <span className="mono">{cbChecked.length} items selected</span>
            <div className="row" style={{ gap: 4 }}>
              <button
                type="button"
                className="btn sm"
                style={{ color: '#fff', borderColor: 'rgba(255,255,255,.35)' }}
                onClick={() => showToast(`已批量导出 ${cbChecked.length} 个服务节点`)}
              >
                导出
              </button>
              <button
                type="button"
                className="btn sm"
                style={{ color: '#fff', borderColor: 'rgba(255,255,255,.35)' }}
                onClick={() => setCbChecked([])}
              >
                取消
              </button>
            </div>
          </div>
        ) : (
          <div className="cb-toolbar">
            <span className="hint mono" style={{ fontSize: 12 }}>
              勾选任意行触发 IBM Carbon 批量操作条
            </span>
            <button
              type="button"
              className="btn primary sm"
              onClick={() => showToast('新建集群实例')}
            >
              + Deploy
            </button>
          </div>
        )}
        <table className="tbl" style={{ fontSize: 12.5 }}>
          <thead>
            <tr>
              <th style={{ width: 28 }} />
              <th style={{ width: 32 }}>
                <input
                  type="checkbox"
                  checked={cbChecked.length === rows.length}
                  onChange={() =>
                    setCbChecked(cbChecked.length === rows.length ? [] : rows.map((r) => r.id))
                  }
                />
              </th>
              <th>Service</th>
              <th>QPS</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const checked = cbChecked.includes(r.id)
              const exp = cbExpanded === r.id
              return (
                <tr
                  key={r.id}
                  style={{ background: checked ? 'var(--brand-bg)' : undefined }}
                >
                  <td>
                    <button
                      type="button"
                      aria-label="展开行详情"
                      onClick={() => setCbExpanded(exp ? null : r.id)}
                    >
                      <ChevronRight
                        style={{
                          width: 14,
                          height: 14,
                          transform: exp ? 'rotate(90deg)' : 'none',
                          transition: 'transform .12s'
                        }}
                      />
                    </button>
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setCbChecked((prev) =>
                          prev.includes(r.id) ? prev.filter((x) => x !== r.id) : [...prev, r.id]
                        )
                      }
                    />
                  </td>
                  <td>
                    <b className="mono">{r.name}</b>
                    {exp && (
                      <div className="hint" style={{ marginTop: 4, fontSize: 11.5 }}>
                        {r.detail}
                      </div>
                    )}
                  </td>
                  <td className="mono">{r.qps}</td>
                  <td>
                    <span className={`tag ${r.status === 'Running' ? 'ok' : 'warn'}`}>
                      {r.status}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )
  }

  if (styleId === 'polaris-merchant-green') {
    const filtered = POLARIS_ITEMS.filter((item) => {
      if (plTab !== 'all' && item.status !== plTab) return false
      if (plQuery.trim() && !item.title.includes(plQuery.trim())) return false
      return true
    })
    return (
      <div className="card" style={{ overflow: 'hidden' }}>
        <div className="pl-tabs">
          {[
            { id: 'all', label: '全部' },
            { id: 'active', label: '售卖中' },
            { id: 'draft', label: '草稿' },
            { id: 'archived', label: '已归档' }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`pl-tab ${plTab === t.id ? 'on' : ''}`}
              onClick={() => setPlTab(t.id as typeof plTab)}
            >
              {t.label}
            </button>
          ))}
          <div className="search-in" style={{ marginLeft: 'auto', width: 170 }}>
            <Search className="i" />
            <input
              className="input"
              style={{ height: 28, fontSize: 12 }}
              placeholder="筛选商品…"
              value={plQuery}
              onChange={(e) => setPlQuery(e.target.value)}
            />
          </div>
        </div>
        <table className="tbl" style={{ fontSize: 12.5 }}>
          <thead>
            <tr>
              <th>商品名称</th>
              <th>状态</th>
              <th>库存</th>
              <th style={{ textAlign: 'right' }}>近 7 日 GMV</th>
            </tr>
          </thead>
          <tbody>
            {(compact ? filtered.slice(0, 3) : filtered).map((item) => (
              <tr key={item.id}>
                <td style={{ fontWeight: 550 }}>{item.title}</td>
                <td>
                  <span
                    className={`tag ${
                      item.status === 'active'
                        ? 'ok'
                        : item.status === 'draft'
                          ? 'brand'
                          : ''
                    }`}
                  >
                    {item.status === 'active'
                      ? '售卖中'
                      : item.status === 'draft'
                        ? '草稿'
                        : '已归档'}
                  </span>
                </td>
                <td className="mono">{item.stock}</td>
                <td className="mono" style={{ textAlign: 'right', fontWeight: 600 }}>
                  {item.sales}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  if (styleId === 'material-tonal-violet') {
    const items = [
      { init: '支', title: '支付清算主通道', sub: '可用率 99.98% · 华东主集群', tag: '健康', tone: 'ok' },
      { init: '订', title: '订单履约异步队列', sub: '积压 12 条 · 自动消费中', tag: '正常', tone: 'brand' },
      { init: '推', title: '消息触达推送网关', sub: 'P99 延迟略高 · 420ms', tag: '观察', tone: 'warn' }
    ]
    return (
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8, paddingBottom: 18 }}>
        {(compact ? items.slice(0, 2) : items).map((row) => (
          <div
            key={row.title}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '11px 14px',
              borderRadius: 16,
              background: 'var(--surface-2)',
              border: '1px solid var(--line-2)'
            }}
          >
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 999,
                background: 'var(--brand-bg)',
                color: 'var(--brand-d)',
                fontWeight: 700,
                display: 'grid',
                placeItems: 'center',
                flex: 'none'
              }}
            >
              {row.init}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <b style={{ display: 'block', fontSize: 13.5 }}>{row.title}</b>
              <span className="hint">{row.sub}</span>
            </div>
            <span className={`tag ${row.tone}`}>{row.tag}</span>
          </div>
        ))}
        <button
          type="button"
          className="m3-fab"
          style={{ alignSelf: 'flex-end' }}
          onClick={() => showToast('M3 FAB：新建集群监控项')}
        >
          <Plus style={{ width: 16, height: 16 }} />
          <span>新建规则</span>
        </button>
      </div>
    )
  }

  if (styleId === 'frosted-glass-apple') {
    return (
      <div className="ap-group">
        <div className="ap-row">
          <span className="ap-squircle" style={{ background: '#007AFF' }}>
            <Activity style={{ width: 15, height: 15 }} />
          </span>
          <div style={{ flex: 1 }}>
            <b style={{ display: 'block', fontSize: 13 }}>实时遥测同步</b>
            <span className="hint" style={{ fontSize: 11.5 }}>每 5 秒刷新边缘节点指标</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={apAutoSync}
            className={`switch ${apAutoSync ? 'on' : ''}`}
            onClick={() => setApAutoSync((v) => !v)}
          />
        </div>
        <div className="ap-row">
          <span className="ap-squircle" style={{ background: '#FF9500' }}>
            <Bell style={{ width: 15, height: 15 }} />
          </span>
          <div style={{ flex: 1 }}>
            <b style={{ display: 'block', fontSize: 13 }}>异常阈值即时通知</b>
            <span className="hint" style={{ fontSize: 11.5 }}>触发 P1 告警时桌面横幅提醒</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={apAlerts}
            className={`switch ${apAlerts ? 'on' : ''}`}
            onClick={() => setApAlerts((v) => !v)}
          />
        </div>
        <div className="ap-row" style={{ cursor: 'pointer' }} onClick={() => showToast('打开集群权限设置')}>
          <span className="ap-squircle" style={{ background: '#34C759' }}>
            <Shield style={{ width: 15, height: 15 }} />
          </span>
          <div style={{ flex: 1 }}>
            <b style={{ display: 'block', fontSize: 13 }}>访问凭证与密钥轮换</b>
          </div>
          <span className="hint" style={{ fontSize: 12 }}>已保护</span>
          <ChevronRight style={{ width: 15, height: 15, color: 'var(--ink-3)' }} />
        </div>
      </div>
    )
  }

  if (styleId === 'minimal-bw') {
    const issues = [
      { id: 'UI-104', title: '统一 Records Table 序号悬停复选交互', tag: 'Table', dot: 'var(--ok)', p: 'High' },
      { id: 'UI-105', title: '优化自绘下拉 .selmenu 键盘上下键焦点滚动', tag: 'A11y', dot: 'var(--info)', p: 'Med' },
      { id: 'UI-106', title: '补全深色模式下 8 色粉彩标签对比度适配', tag: 'Theme', dot: 'var(--warn)', p: 'Urgent' }
    ]
    return (
      <div style={{ border: '1px solid var(--line)', borderRadius: 10, background: 'var(--surface)', overflow: 'hidden' }}>
        {(compact ? issues.slice(0, 2) : issues).map((it) => (
          <div
            key={it.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 12px',
              borderBottom: '1px solid var(--line-2)',
              fontSize: 12.5
            }}
          >
            <CircleDot style={{ width: 14, height: 14, color: 'var(--ink-2)', flex: 'none' }} />
            <span className="mono hint" style={{ fontSize: 11.5, flex: 'none' }}>{it.id}</span>
            <span style={{ flex: 1, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {it.title}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '1px 8px',
                borderRadius: 999,
                border: '1px solid var(--line)',
                fontSize: 11,
                color: 'var(--ink-2)'
              }}
            >
              <span className="fixed-dot" style={{ background: it.dot }} />
              {it.tag}
            </span>
            <span className="mono hint" style={{ fontSize: 11 }}>{it.p}</span>
          </div>
        ))}
      </div>
    )
  }

  if (styleId === 'dark-pro-indigo') {
    const events = [
      { lv: 'ERROR', time: '16:28:14.092', svc: 'pay-gateway', msg: 'upstream read timeout > 1200ms (cn-east-04)' },
      { lv: 'WARN', time: '16:28:11.441', svc: 'order-db', msg: 'connection pool utilization reached 84%' },
      { lv: 'INFO', time: '16:28:05.118', svc: 'k8s-scaler', msg: 'scaled pay-gateway replicas 12 → 16' }
    ]
    return (
      <div style={{ border: '1px solid var(--line)', borderRadius: 10, background: 'var(--surface)', overflow: 'hidden' }}>
        {(compact ? events.slice(0, 2) : events).map((ev) => (
          <div
            key={ev.time}
            style={{
              display: 'grid',
              gridTemplateColumns: '94px 58px 1fr',
              gap: 10,
              alignItems: 'center',
              padding: '8px 12px',
              borderBottom: '1px solid var(--line-2)',
              borderLeft: `3px solid ${
                ev.lv === 'ERROR' ? 'var(--error)' : ev.lv === 'WARN' ? 'var(--warn)' : 'transparent'
              }`,
              fontFamily: 'var(--mono)',
              fontSize: 12
            }}
          >
            <span style={{ color: 'var(--ink-3)' }}>{ev.time}</span>
            <span className={`lv ${ev.lv}`}>{ev.lv}</span>
            <span style={{ color: 'var(--ink)', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {ev.svc} · {ev.msg}
            </span>
          </div>
        ))}
      </div>
    )
  }

  if (styleId === 'wireframe-gray') {
    return (
      <div className="section-stack" style={{ gap: 10 }}>
        <div style={{ border: '1px solid var(--line)', borderRadius: 6, background: 'var(--surface)', padding: 12 }}>
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
            <span className="wf-no">1</span>
            <span className="hint mono" style={{ fontSize: 11 }}>数据列表骨架区</span>
          </div>
          <div className="wf-line w80" />
          <div className="wf-line w60" />
          <div className="wf-line w30" style={{ marginBottom: 0 }} />
        </div>
        <div className="wf-sticky">
          评审批注：首列是否需要固定“批次编号”？点击行直接展开右侧抽屉。
        </div>
      </div>
    )
  }

  // Default: 浅色悬浮 · B端标准 TableRowActions
  const stdRows = [
    { id: 'r1', name: '支付网关 5xx 突增告警', sys: '核心支付系统', hits: '28 次' },
    { id: 'r2', name: '订单慢查询 P99 阈值预警', sys: '订单交易系统', hits: '14 次' }
  ]
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <table className="tbl" style={{ fontSize: 12.5 }}>
        <thead>
          <tr>
            <th>策略名称</th>
            <th>状态</th>
            <th>命中</th>
            <th className="table-actions-head">操作</th>
          </tr>
        </thead>
        <tbody>
          {stdRows.map((row) => {
            const st = bStatus[row.id] ?? '待确认'
            return (
              <tr key={row.id}>
                <td>
                  <button
                    type="button"
                    className="table-main-name"
                    onClick={() => showToast(`整行/主名称触发详情：「${row.name}」`)}
                  >
                    {row.name}
                  </button>
                  <div className="hint" style={{ fontSize: 11.5 }}>{row.sys}</div>
                </td>
                <td>
                  <span className={`tag ${st === '待确认' ? 'err' : 'ok'}`}>{st}</span>
                </td>
                <td className="mono">{row.hits}</td>
                <td className="table-actions-cell">
                  <div className="table-row-actions">
                    <button
                      type="button"
                      className="tra-action tra-primary"
                      onClick={() => {
                        setBStatus((prev) => ({
                          ...prev,
                          [row.id]: st === '待确认' ? '处理中' : '已恢复'
                        }))
                        showToast(`已执行主操作：「${row.name}」`)
                      }}
                    >
                      {st === '待确认' ? '确认' : '复查'}
                    </button>
                    <button
                      type="button"
                      className="tra-action tra-secondary"
                      onClick={() => showToast('已复制策略')}
                    >
                      复制
                    </button>
                    <button
                      type="button"
                      className="tra-more"
                      aria-label="更多操作"
                      onClick={() => showToast('展开溢出菜单（含危险项）')}
                    >
                      <MoreHorizontal style={{ width: 15, height: 15 }} />
                    </button>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export function StyleNativeForm({ styleId }: NativeProps) {
  const { showToast } = useToast()

  // Beautiful UI Inspector state
  const [layoutMode, setLayoutMode] = useState<'row' | 'col' | 'grid'>('row')
  const [wVal, setWVal] = useState('324')
  const [rVal, setRVal] = useState('10')

  // Material 3 state
  const [m3Name, setM3Name] = useState('AI 摘要生成引擎')
  const [m3Mode, setM3Mode] = useState<'fast' | 'balance' | 'deep'>('balance')

  // Polaris Annotated Form state
  const [plSavedTitle, setPlSavedTitle] = useState('冬季大促满减策略')
  const [plDraftTitle, setPlDraftTitle] = useState('冬季大促满减策略')
  const plDirty = plDraftTitle !== plSavedTitle

  // Apple HIG Settings state
  const [apQuality, setApQuality] = useState<'auto' | 'high'>('high')
  const [apSound, setApSound] = useState(true)

  // Carbon state
  const [cbHost, setCbHost] = useState('10.24.0.18:8443')

  // Default form preview state
  const [defaultRuleVal, setDefaultRuleVal] = useState('5xx 错误率 > 2.5% 持续 3 分钟')

  if (styleId === 'crafted-studio-blue') {
    return (
      <div className="bu-stage">
        <div className="bu-shell" style={{ maxWidth: 360, margin: '0 auto' }}>
          <div style={{ padding: '10px 12px', borderBottom: '1px solid var(--line-2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <b style={{ fontSize: 13 }}>Flavor card inspector</b>
            <span className="tag brand" style={{ height: 21, fontSize: 11 }}>
              <Sparkles style={{ width: 11, height: 11 }} />
              <span>Adjust</span>
            </span>
          </div>
          <div style={{ padding: 12 }} className="section-stack">
            <div className="seg" style={{ width: '100%' }}>
              {[
                { id: 'row', label: 'Row', icon: LayoutGrid },
                { id: 'col', label: 'Col', icon: List },
                { id: 'grid', label: 'Grid', icon: SlidersHorizontal }
              ].map((m) => {
                const Icon = m.icon
                return (
                  <button
                    key={m.id}
                    type="button"
                    style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}
                    className={layoutMode === m.id ? 'on' : ''}
                    onClick={() => setLayoutMode(m.id as typeof layoutMode)}
                  >
                    <Icon style={{ width: 12, height: 12 }} />
                    <span>{m.label}</span>
                  </button>
                )
              })}
            </div>
            <div className="inspector-grid">
              <div className="inspector-field">
                <label>W</label>
                <input value={wVal} onChange={(e) => setWVal(e.target.value)} />
              </div>
              <div className="inspector-field">
                <label>Radius</label>
                <input value={rVal} onChange={(e) => setRVal(e.target.value)} />
              </div>
            </div>
          </div>
          <div style={{ padding: '9px 12px', borderTop: '1px solid var(--line-2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-2)' }}>
            <span className="hint mono" style={{ fontSize: 11.5 }}>{layoutMode} · {wVal}px</span>
            <button type="button" className="btn primary sm" onClick={() => showToast('Applied card properties')}>
              Apply changes
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (styleId === 'material-tonal-violet') {
    return (
      <div className="card" style={{ padding: 16 }}>
        <div className="section-stack" style={{ gap: 14 }}>
          <div className="m3-field">
            <span>工作流名称（Filled Floating Label）</span>
            <input value={m3Name} onChange={(e) => setM3Name(e.target.value)} />
          </div>
          <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <div className="m3-seg">
              {(['fast', 'balance', 'deep'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={m3Mode === mode ? 'on' : ''}
                  onClick={() => setM3Mode(mode)}
                >
                  {m3Mode === mode && <Check style={{ width: 13, height: 13 }} />}
                  <span>{mode === 'fast' ? '极速' : mode === 'balance' ? '均衡' : '深度'}</span>
                </button>
              ))}
            </div>
            <button type="button" className="btn primary sm" onClick={() => showToast('M3 配置已保存')}>
              保存
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (styleId === 'carbon-sharp-grid') {
    return (
      <div className="cb-shell" style={{ padding: 14 }}>
        <div className="section-stack" style={{ gap: 12 }}>
          <div className="cb-field">
            <label>Endpoint Host（Bottom-Bordered Input）</label>
            <input value={cbHost} onChange={(e) => setCbHost(e.target.value)} />
          </div>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <span className="hint" style={{ fontSize: 11.5 }}>2px 内嵌蓝框聚焦，0px 直角按钮</span>
            <div className="row" style={{ gap: 6 }}>
              <button type="button" className="btn sm" onClick={() => setCbHost('10.24.0.18:8443')}>
                Reset
              </button>
              <button type="button" className="btn primary sm" onClick={() => showToast('已下发端点配置')}>
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (styleId === 'polaris-merchant-green') {
    return (
      <div className="section-stack" style={{ gap: 10 }}>
        {plDirty && (
          <div className="save-bar" style={{ background: '#1A1A1A' }}>
            <span style={{ fontSize: 12.5 }}>未保存的活动修改</span>
            <span className="sp" />
            <button type="button" className="btn sm" onClick={() => setPlDraftTitle(plSavedTitle)}>
              放弃
            </button>
            <button
              type="button"
              className="btn primary sm"
              onClick={() => {
                setPlSavedTitle(plDraftTitle)
                showToast('商家策略已保存')
              }}
            >
              保存
            </button>
          </div>
        )}
        <div className="pl-annotated-grid">
          <div>
            <b style={{ display: 'block', fontSize: 13.5, marginBottom: 4 }}>活动基础信息</b>
            <span className="hint" style={{ lineHeight: 1.55, display: 'block' }}>
              Polaris 标志性两栏注释表单：左侧解释业务规则，右侧白卡承担录入（试试改动输入触发 Save Bar）。
            </span>
          </div>
          <div className="card" style={{ padding: 14 }}>
            <div className="field" style={{ marginBottom: 10 }}>
              <label>促销活动名称</label>
              <input
                className="input"
                value={plDraftTitle}
                onChange={(e) => setPlDraftTitle(e.target.value)}
              />
            </div>
            <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
              <button type="button" className="btn sm" onClick={() => showToast('已预览折扣效果')}>
                预览
              </button>
              <button
                type="button"
                className="btn primary sm"
                onClick={() => {
                  setPlSavedTitle(plDraftTitle)
                  showToast('已发布至店铺')
                }}
              >
                保存配置
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (styleId === 'frosted-glass-apple') {
    return (
      <div className="ap-group">
        <div className="ap-row" style={{ justifyContent: 'space-between' }}>
          <div className="row" style={{ gap: 8 }}>
            <Cpu style={{ width: 15, height: 15, color: 'var(--brand)' }} />
            <span style={{ fontSize: 13, fontWeight: 500 }}>图形渲染精度</span>
          </div>
          <div className="seg">
            <button type="button" className={apQuality === 'auto' ? 'on' : ''} onClick={() => setApQuality('auto')}>
              自动
            </button>
            <button type="button" className={apQuality === 'high' ? 'on' : ''} onClick={() => setApQuality('high')}>
              高保真
            </button>
          </div>
        </div>
        <div className="ap-row" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, fontWeight: 500 }}>系统提示音效</span>
          <button
            type="button"
            role="switch"
            aria-checked={apSound}
            className={`switch ${apSound ? 'on' : ''}`}
            onClick={() => setApSound((v) => !v)}
          />
        </div>
      </div>
    )
  }

  // Default / Minimal / Dark / Wireframe form preview
  return (
    <div className="card" style={{ padding: 14 }}>
      <div className="section-stack" style={{ gap: 10 }}>
        <div className="field" style={{ marginBottom: 0 }}>
          <label>如果 · 触发条件（错误率阈值）</label>
          <input
            className="input"
            value={defaultRuleVal}
            onChange={(e) => setDefaultRuleVal(e.target.value)}
          />
        </div>
        <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span className="tag ok">则 · 推送值班告警群</span>
          <div className="row" style={{ gap: 6 }}>
            <button type="button" className="btn danger sm" onClick={() => showToast('需二次确认删除')}>
              <Trash2 style={{ width: 13, height: 13 }} />
              <span>删除</span>
            </button>
            <button type="button" className="btn primary sm" onClick={() => showToast('策略已保存')}>
              保存规则
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
