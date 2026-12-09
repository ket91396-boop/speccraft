import { useState } from 'react'
import {
  Check,
  ChevronRight,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X
} from 'lucide-react'
import { CustomSelect } from '../CustomSelect'

export function UnifiedFormDemo() {
  const [name, setName] = useState('核心网关 5xx 熔断')
  const [autoEscalation, setAutoEscalation] = useState(true)
  const [advOpen, setAdvOpen] = useState(false)
  const [submitted, setSubmitted] = useState('')
  const err = !name.trim() ? '策略名称不能为空' : ''

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>“如果 / 则”渐进展开表单</b>
        <span className="uni-tag brand">渐进披露</span>
      </div>
      <div>
        <div className="uni-ink2" style={{ fontWeight: 600, marginBottom: 5 }}>
          <span style={{ color: 'var(--u-err)' }}>* </span>策略名称
        </div>
        <input className="uni-input" value={name} onChange={(e) => setName(e.target.value)} />
        {err && <div style={{ color: 'var(--u-err)', fontSize: 11.5, marginTop: 4 }}>{err}</div>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div className="uni-subcard">
          <span className="uni-tag brand" style={{ marginBottom: 6 }}>如果 · 条件</span>
          <div className="uni-ink2">错误率 &gt; 5% 持续 3 分钟</div>
        </div>
        <div className="uni-subcard">
          <span className="uni-tag ok" style={{ marginBottom: 6 }}>则 · 动作</span>
          <div className="uni-ink2">推送企微告警并记录事件</div>
        </div>
      </div>

      <div className="uni-between uni-subcard">
        <span>超时 15 分钟无人认领自动升级</span>
        <button type="button" className={`uni-switch ${autoEscalation ? 'on' : ''}`} onClick={() => setAutoEscalation((v) => !v)} />
      </div>
      {autoEscalation && (
        <div className="uni-subcard" style={{ borderColor: 'var(--u-brand-line)', background: 'var(--u-brand-bg)' }}>
          <span style={{ color: 'var(--u-brand-d)', fontSize: 12 }}>已启用条件字段：升级通知值班二线经理</span>
        </div>
      )}

      <div className="uni-between">
        <button type="button" className="uni-btn uni-btn-ghost sm" onClick={() => setAdvOpen((v) => !v)}>
          {advOpen ? '收起高级设置 ▴' : '高级静默配置 ▾'}
        </button>
        <button
          type="button"
          className="uni-btn uni-btn-primary sm"
          disabled={Boolean(err)}
          onClick={() => setSubmitted(`已保存「${name}」`)}
        >
          保存策略
        </button>
      </div>
      {advOpen && <div className="uni-subcard uni-muted">高级配置已展开：抑制窗口 30m · 支持节假日静默</div>}
      {submitted && <div className="uni-alert ok">{submitted}</div>}
    </div>
  )
}

export function UnifiedInputDemo() {
  const [domain, setDomain] = useState('api gateway')
  const [pwd, setPwd] = useState('sk_live_9921_token')
  const [showPwd, setShowPwd] = useState(false)
  const [bio, setBio] = useState('高可用集群入口网关配置')
  const bad = /\s/.test(domain)

  return (
    <div className="uni-card uni-stack">
      <div>
        <div className="uni-ink2" style={{ fontWeight: 600, marginBottom: 4 }}>服务域名（禁止空格实时校验）</div>
        <div className="uni-row" style={{ gap: 0 }}>
          <span className="uni-subcard" style={{ borderRadius: 'var(--u-r-ctl) 0 0 var(--u-r-ctl)', height: 'var(--u-ctl-h)', display: 'flex', alignItems: 'center' }}>
            https://
          </span>
          <input
            className="uni-input"
            style={{ flex: 1, borderRadius: '0 var(--u-r-ctl) var(--u-r-ctl) 0', borderColor: bad ? 'var(--u-err)' : undefined }}
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />
        </div>
        {bad && <div style={{ color: 'var(--u-err)', fontSize: 11.5, marginTop: 4 }}>域名中不能包含空格，请修改为 api-gateway</div>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div style={{ position: 'relative' }}>
          <input
            className="uni-input"
            type={showPwd ? 'text' : 'password'}
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            style={{ paddingRight: 30 }}
          />
          <button
            type="button"
            style={{ position: 'absolute', right: 8, top: 8, border: 0, background: 'none', color: 'var(--u-ink-3)', cursor: 'pointer' }}
            onClick={() => setShowPwd((v) => !v)}
          >
            {showPwd ? <EyeOff style={{ width: 14, height: 14 }} /> : <Eye style={{ width: 14, height: 14 }} />}
          </button>
        </div>
        <div style={{ position: 'relative' }}>
          <input className="uni-input" value={bio} maxLength={40} onChange={(e) => setBio(e.target.value)} style={{ paddingRight: 44 }} />
          <span className="uni-muted uni-mono" style={{ position: 'absolute', right: 8, top: 9, fontSize: 10.5 }}>{bio.length}/40</span>
        </div>
      </div>
    </div>
  )
}

export function UnifiedInputNumberDemo() {
  const [val, setVal] = useState(4)
  return (
    <div className="uni-card uni-between">
      <div>
        <b>并发重试上限（1 – 10）</b>
        <div className="uni-muted">触达上下边界时自动禁用对应步进按钮</div>
      </div>
      <div className="uni-row" style={{ gap: 6 }}>
        <button type="button" className="uni-btn sm" disabled={val <= 1} onClick={() => setVal((v) => Math.max(1, v - 1))}>−</button>
        <input
          className="uni-input sm uni-mono"
          style={{ width: 64, textAlign: 'center', fontWeight: 700 }}
          value={val}
          onChange={(e) => {
            const n = Number(e.target.value)
            if (!Number.isNaN(n)) setVal(Math.min(10, Math.max(1, n)))
          }}
        />
        <button type="button" className="uni-btn sm" disabled={val >= 10} onClick={() => setVal((v) => Math.min(10, v + 1))}>+</button>
      </div>
    </div>
  )
}

export function UnifiedSearchBarDemo() {
  const [q, setQ] = useState('')
  const suggestions = ['prod-pay-gw', '5xx 峰值', 'TLS 证书过期', '慢查询索引']
  const hits = suggestions.filter((s) => !q.trim() || s.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="uni-card uni-stack">
      <div style={{ position: 'relative' }}>
        <Search style={{ position: 'absolute', left: 10, top: 10, width: 14, height: 14, color: 'var(--u-ink-3)' }} />
        <input
          className="uni-input"
          style={{ paddingLeft: 32, paddingRight: 30 }}
          placeholder="检索集群、策略或日志关键字…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {q && (
          <button
            type="button"
            style={{ position: 'absolute', right: 8, top: 9, border: 0, background: 'none', cursor: 'pointer', color: 'var(--u-ink-3)' }}
            onClick={() => setQ('')}
          >
            <X style={{ width: 14, height: 14 }} />
          </button>
        )}
      </div>
      <div className="uni-row">
        <span className="uni-muted">推荐词：</span>
        {hits.map((s) => (
          <button key={s} type="button" className={`uni-chip ${q === s ? 'on' : ''}`} onClick={() => setQ(s)}>{s}</button>
        ))}
      </div>
    </div>
  )
}

export function UnifiedSelectDemo() {
  const options = ['华东生产集群 (cn-east-1)', '华北灾备集群 (cn-north-2)', '预发灰度集群 (preprod)', '海外新加坡节点 (ap-sg)']
  const [open, setOpen] = useState(true)
  const [selected, setSelected] = useState<string[]>([options[0]])
  const [filter, setFilter] = useState('')
  const visible = options.filter((o) => o.toLowerCase().includes(filter.toLowerCase()))

  const toggle = (o: string) =>
    setSelected((prev) => (prev.includes(o) ? prev.filter((x) => x !== o) : [...prev, o]))

  return (
    <div className="uni-card uni-stack">
      <button
        type="button"
        className="uni-select uni-between"
        style={{ display: 'flex', cursor: 'pointer' }}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="uni-row" style={{ gap: 4 }}>
          {selected.length === 0 ? <span className="uni-muted">请选择目标集群…</span> : selected.map((s) => (
            <span key={s} className="uni-tag brand" style={{ height: 20, fontSize: 11 }}>{s.split(' ')[0]}</span>
          ))}
        </span>
        <span className="uni-muted">{open ? '▴' : '▾'}</span>
      </button>
      {open && (
        <div className="uni-pop uni-stack" style={{ gap: 6 }}>
          <input className="uni-input sm" placeholder="过滤选项…" value={filter} onChange={(e) => setFilter(e.target.value)} />
          {visible.map((o) => {
            const on = selected.includes(o)
            return (
              <button
                key={o}
                type="button"
                className={`uni-btn sm ${on ? 'uni-btn-on' : 'uni-btn-ghost'}`}
                style={{ justifyContent: 'space-between', width: '100%' }}
                onClick={() => toggle(o)}
              >
                <span>{o}</span>
                {on && <Check style={{ width: 13, height: 13 }} />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export function UnifiedCascaderDemo() {
  const TREE: Record<string, string[]> = {
    华东区: ['上海主节点', '杭州灾备节点'],
    华北区: ['北京金融节点', '天津计算节点'],
    华南区: ['深圳网关节点', '广州边缘节点']
  }
  const [l1, setL1] = useState('华东区')
  const [l2, setL2] = useState('上海主节点')

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>级联结果：{l1} / {l2}</b>
        <button type="button" className="uni-btn sm" onClick={() => { setL1('华东区'); setL2('上海主节点') }}>重置</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: '1px solid var(--u-line)', borderRadius: 'var(--u-r-ctl)', overflow: 'hidden' }}>
        <div style={{ borderRight: '1px solid var(--u-line)', padding: 6 }} className="uni-stack">
          {Object.keys(TREE).map((region) => (
            <button
              key={region}
              type="button"
              className={`uni-btn sm ${l1 === region ? 'uni-btn-on' : 'uni-btn-ghost'}`}
              style={{ justifyContent: 'space-between' }}
              onClick={() => { setL1(region); setL2(TREE[region][0]) }}
            >
              <span>{region}</span>
              <ChevronRight style={{ width: 12, height: 12 }} />
            </button>
          ))}
        </div>
        <div style={{ padding: 6 }} className="uni-stack">
          {TREE[l1].map((node) => (
            <button
              key={node}
              type="button"
              className={`uni-btn sm ${l2 === node ? 'uni-btn-on' : 'uni-btn-ghost'}`}
              style={{ justifyContent: 'space-between' }}
              onClick={() => setL2(node)}
            >
              <span>{node}</span>
              {l2 === node && <Check style={{ width: 12, height: 12 }} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function UnifiedTreeSelectDemo() {
  const [expanded, setExpanded] = useState(true)
  const [checked, setChecked] = useState<string[]>(['pay-gateway'])
  const nodes = ['pay-gateway', 'order-core', 'risk-engine']
  const toggle = (n: string) => setChecked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]))

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>已选微服务 ({checked.length})</b>
        <div className="uni-row">{checked.map((c) => <span key={c} className="uni-tag brand">{c}</span>)}</div>
      </div>
      <div className="uni-subcard uni-stack" style={{ gap: 6 }}>
        <div className="uni-row" style={{ gap: 6 }}>
          <button type="button" className="uni-btn uni-btn-ghost sm" style={{ padding: '0 4px' }} onClick={() => setExpanded((v) => !v)}>
            {expanded ? '▾' : '▸'}
          </button>
          <b>交易核心域</b>
          <span className="uni-muted">({checked.length}/{nodes.length})</span>
        </div>
        {expanded && (
          <div style={{ paddingLeft: 22 }} className="uni-stack">
            {nodes.map((n) => (
              <label key={n} className="uni-row" style={{ cursor: 'pointer' }}>
                <input type="checkbox" checked={checked.includes(n)} onChange={() => toggle(n)} />
                <span>{n}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function UnifiedChoiceControlsDemo() {
  const [mode, setMode] = useState<'active-active' | 'backup'>('active-active')
  const [items, setItems] = useState(['邮件', '企微'])
  const [enabled, setEnabled] = useState(true)
  const all = ['邮件', '企微', '短信']
  const toggle = (x: string) => setItems((p) => (p.includes(x) ? p.filter((i) => i !== x) : [...p, x]))

  return (
    <div className="uni-card uni-stack">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { id: 'active-active', title: '同城双活', desc: 'RPO = 0 自动切换' },
          { id: 'backup', title: '冷备归档', desc: '低成本每日快照' }
        ].map((o) => {
          const on = mode === o.id
          return (
            <button
              key={o.id}
              type="button"
              className="uni-subcard"
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                borderColor: on ? 'var(--u-brand)' : 'var(--u-line)',
                background: on ? 'var(--u-brand-bg)' : 'var(--u-surface-2)'
              }}
              onClick={() => setMode(o.id as typeof mode)}
            >
              <b style={{ color: on ? 'var(--u-brand-d)' : 'var(--u-ink)' }}>{on ? '● ' : '○ '}{o.title}</b>
              <div className="uni-muted">{o.desc}</div>
            </button>
          )
        })}
      </div>
      <div className="uni-between">
        <div className="uni-row">
          {all.map((ch) => (
            <label key={ch} className="uni-chip" style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={items.includes(ch)} onChange={() => toggle(ch)} />
              <span>{ch}</span>
            </label>
          ))}
        </div>
        <div className="uni-row">
          <span className="uni-muted">自动生效</span>
          <button type="button" className={`uni-switch ${enabled ? 'on' : ''}`} onClick={() => setEnabled((v) => !v)} />
        </div>
      </div>
    </div>
  )
}

export function UnifiedSliderRateDemo() {
  const [pct, setPct] = useState(65)
  const [rate, setRate] = useState(4)
  const [hover, setHover] = useState<number | null>(null)

  return (
    <div className="uni-card uni-stack">
      <div>
        <div className="uni-between" style={{ marginBottom: 4 }}>
          <b>灰度流量比例</b>
          <span className="uni-mono" style={{ fontWeight: 700, color: 'var(--u-brand-d)' }}>{pct}%</span>
        </div>
        <input type="range" min={0} max={100} value={pct} onChange={(e) => setPct(Number(e.target.value))} style={{ width: '100%' }} />
      </div>
      <div className="uni-between">
        <b>体验满意度评分</b>
        <div className="uni-row" style={{ gap: 4 }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <button
              key={s}
              type="button"
              style={{ border: 0, background: 'none', cursor: 'pointer', fontSize: 18, color: (hover ?? rate) >= s ? 'var(--u-warn)' : 'var(--u-line-h)' }}
              onMouseEnter={() => setHover(s)}
              onMouseLeave={() => setHover(null)}
              onClick={() => setRate((cur) => (cur === s ? 0 : s))}
            >
              ★
            </button>
          ))}
          <span className="uni-muted uni-mono">{rate}/5</span>
        </div>
      </div>
    </div>
  )
}

export function UnifiedDatePickerDemo() {
  const [preset, setPreset] = useState<'today' | '7d' | '30d'>('7d')
  const [day, setDay] = useState(5)
  const rangeMap = { today: '12/05 – 12/05', '7d': '11/29 – 12/05', '30d': '11/05 – 12/05' }

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <div className="uni-row">
          {([['today', '今天'], ['7d', '近 7 天'], ['30d', '近 30 天']] as const).map(([k, lbl]) => (
            <button key={k} type="button" className={`uni-chip ${preset === k ? 'on' : ''}`} onClick={() => setPreset(k)}>{lbl}</button>
          ))}
        </div>
        <span className="uni-tag brand uni-mono">{rangeMap[preset]} (2026-12-{String(day).padStart(2, '0')})</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, textAlign: 'center' }}>
        {['日', '一', '二', '三', '四', '五', '六'].map((w) => <span key={w} className="uni-muted">{w}</span>)}
        {Array.from({ length: 14 }, (_, i) => i + 1).map((d) => (
          <button
            key={d}
            type="button"
            className={`uni-btn sm ${d === day ? 'uni-btn-primary' : 'uni-btn-ghost'}`}
            style={{ padding: 0 }}
            onClick={() => setDay(d)}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  )
}

export function UnifiedTimePickerDemo() {
  const [h, setH] = useState(14)
  const [m, setM] = useState(30)
  const [s, setS] = useState(0)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>定时间隔触发点</b>
        <span className="uni-tag brand uni-mono">{String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}:{String(s).padStart(2, '0')}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          { label: '时', vals: [9, 12, 14, 18], cur: h, set: setH },
          { label: '分', vals: [0, 15, 30, 45], cur: m, set: setM },
          { label: '秒', vals: [0, 10, 30, 50], cur: s, set: setS }
        ].map((col) => (
          <div key={col.label} className="uni-subcard uni-stack" style={{ gap: 4 }}>
            <span className="uni-muted" style={{ textAlign: 'center' }}>{col.label}</span>
            {col.vals.map((v) => (
              <button
                key={v}
                type="button"
                className={`uni-btn sm uni-mono ${col.cur === v ? 'uni-btn-on' : 'uni-btn-ghost'}`}
                onClick={() => col.set(v)}
              >
                {String(v).padStart(2, '0')}
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="uni-between">
        <button type="button" className="uni-btn sm" onClick={() => { const d = new Date(); setH(d.getHours()); setM(d.getMinutes()); setS(d.getSeconds()) }}>此刻</button>
        <button type="button" className="uni-btn uni-btn-primary sm">确定时间</button>
      </div>
    </div>
  )
}

export function UnifiedColorPickerDemo() {
  const presets = ['#0E9F8E', '#1677FF', '#6750A4', '#F2600C', '#111111', '#E3474C']
  const [hex, setHex] = useState('#1677FF')

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between" style={{ justifyContent: 'flex-start' }}>
        <div className="uni-row">
          <span style={{ width: 28, height: 28, borderRadius: 6, background: hex, border: '1px solid var(--u-line-h)' }} />
          <input className="uni-input sm uni-mono" style={{ width: 110 }} value={hex} onChange={(e) => setHex(e.target.value)} />
        </div>
      </div>
      <div className="uni-row">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            style={{
              width: 26,
              height: 26,
              borderRadius: 6,
              background: p,
              border: hex === p ? '2px solid var(--u-ink)' : '1px solid var(--u-line)',
              cursor: 'pointer'
            }}
            onClick={() => setHex(p)}
          />
        ))}
      </div>
    </div>
  )
}

export function UnifiedUploadDemo() {
  const [files, setFiles] = useState([
    { name: 'gateway-routes.yaml', status: 'done' as const, pct: 100 },
    { name: 'cert-bundle.pem', status: 'err' as const, pct: 62 }
  ])

  return (
    <div className="uni-card uni-stack">
      <button
        type="button"
        className="uni-subcard"
        style={{ border: '1.5px dashed var(--u-line-h)', textAlign: 'center', padding: 14, cursor: 'pointer' }}
        onClick={() => setFiles((p) => [...p, { name: `patch-${p.length + 1}.json`, status: 'done', pct: 100 }])}
      >
        <Upload style={{ width: 16, height: 16, marginBottom: 4 }} />
        <div><b>点击添加配置文件</b></div>
        <div className="uni-muted">支持 .yaml / .json / .pem（单文件不超过 10MB）</div>
      </button>
      {files.map((f, idx) => (
        <div key={`${f.name}-${idx}`} className="uni-subcard uni-stack" style={{ gap: 5 }}>
          <div className="uni-between">
            <span className="uni-mono" style={{ fontSize: 12 }}>{f.name}</span>
            <div className="uni-row" style={{ gap: 6 }}>
              {f.status === 'err' && (
                <button
                  type="button"
                  className="uni-btn sm"
                  onClick={() => setFiles((p) => p.map((x, i) => (i === idx ? { ...x, status: 'done', pct: 100 } : x)))}
                >
                  <RefreshCw style={{ width: 11, height: 11 }} />
                  <span>重试</span>
                </button>
              )}
              <button type="button" className="uni-btn uni-btn-ghost sm" onClick={() => setFiles((p) => p.filter((_, i) => i !== idx))}>
                <Trash2 style={{ width: 12, height: 12 }} />
              </button>
            </div>
          </div>
          <div className="uni-progress">
            <i style={{ width: `${f.pct}%`, background: f.status === 'err' ? 'var(--u-err)' : 'var(--u-ok)' }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export function UnifiedTransferDemo() {
  const [left, setLeft] = useState(['只读审计', '下载账单', '查看大盘'])
  const [right, setRight] = useState(['策略发布', '删除实例'])
  const [pickedL, setPickedL] = useState<string[]>([])
  const [pickedR, setPickedR] = useState<string[]>([])

  return (
    <div className="uni-card" style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 10, alignItems: 'center' }}>
      <div className="uni-subcard uni-stack" style={{ gap: 5 }}>
        <b>待选权限 ({left.length})</b>
        {left.map((x) => (
          <label key={x} className="uni-row" style={{ cursor: 'pointer' }}>
            <input type="checkbox" checked={pickedL.includes(x)} onChange={() => setPickedL((p) => p.includes(x) ? p.filter((i) => i !== x) : [...p, x])} />
            <span>{x}</span>
          </label>
        ))}
      </div>
      <div className="uni-stack" style={{ gap: 6 }}>
        <button
          type="button"
          className="uni-btn sm"
          disabled={pickedL.length === 0}
          onClick={() => {
            setRight((p) => [...p, ...pickedL])
            setLeft((p) => p.filter((x) => !pickedL.includes(x)))
            setPickedL([])
          }}
        >
          →
        </button>
        <button
          type="button"
          className="uni-btn sm"
          disabled={pickedR.length === 0}
          onClick={() => {
            setLeft((p) => [...p, ...pickedR])
            setRight((p) => p.filter((x) => !pickedR.includes(x)))
            setPickedR([])
          }}
        >
          ←
        </button>
      </div>
      <div className="uni-subcard uni-stack" style={{ gap: 5 }}>
        <b>已授权 ({right.length})</b>
        {right.map((x) => (
          <label key={x} className="uni-row" style={{ cursor: 'pointer' }}>
            <input type="checkbox" checked={pickedR.includes(x)} onChange={() => setPickedR((p) => p.includes(x) ? p.filter((i) => i !== x) : [...p, x])} />
            <span>{x}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

export function UnifiedMentionTagsDemo() {
  const [text, setText] = useState('请 @李运维 核对 ')
  const [tags, setTags] = useState(['P0紧急', '网关限流'])
  const showMention = text.endsWith('@')
  const people = ['李运维', '王产品', '张架构']

  return (
    <div className="uni-card uni-stack">
      <div style={{ position: 'relative' }}>
        <input className="uni-input" value={text} onChange={(e) => setText(e.target.value)} placeholder="输入 @ 触发成员提及…" />
        {showMention && (
          <div className="uni-pop uni-row" style={{ marginTop: 6 }}>
            {people.map((p) => (
              <button key={p} type="button" className="uni-btn sm" onClick={() => setText((t) => `${t}${p} `)}>@{p}</button>
            ))}
          </div>
        )}
      </div>
      <div className="uni-row">
        {tags.map((t) => (
          <span key={t} className="uni-tag brand">
            #{t}
            <button type="button" style={{ border: 0, background: 'none', cursor: 'pointer', color: 'inherit' }} onClick={() => setTags((p) => p.filter((x) => x !== t))}>×</button>
          </span>
        ))}
        <button type="button" className="uni-btn sm" onClick={() => setText((t) => `${t}@`)}>插入 @</button>
      </div>
    </div>
  )
}

export function UnifiedConditionBuilderDemo() {
  const [logic, setLogic] = useState<'AND' | 'OR'>('AND')
  const [rules, setRules] = useState([
    { field: 'status_code', op: '>=', val: '500' },
    { field: 'region', op: 'IN', val: 'cn-east-1' }
  ])

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <div className="uni-row">
          <b>条件组逻辑：</b>
          <div className="uni-seg">
            {(['AND', 'OR'] as const).map((l) => (
              <button key={l} type="button" className={logic === l ? 'on' : ''} onClick={() => setLogic(l)}>{l}</button>
            ))}
          </div>
        </div>
        <button type="button" className="uni-btn sm" onClick={() => setRules((p) => [...p, { field: 'latency_ms', op: '>', val: '1200' }])}>
          <Plus style={{ width: 12, height: 12 }} />
          <span>加条件</span>
        </button>
      </div>
      <div style={{ borderLeft: '2px solid var(--u-brand)', paddingLeft: 10 }} className="uni-stack">
        {rules.map((r, i) => (
          <div key={i} className="uni-row">
            <div style={{ width: 126, flex: 'none' }}>
              <CustomSelect
                ariaLabel="选择条件字段"
                size="sm"
                value={r.field}
                onChange={(v) => setRules((p) => p.map((x, idx) => (idx === i ? { ...x, field: v } : x)))}
                options={[
                  { value: 'status_code', label: 'status_code' },
                  { value: 'region', label: 'region' },
                  { value: 'latency_ms', label: 'latency_ms' }
                ]}
              />
            </div>
            <div style={{ width: 84, flex: 'none' }}>
              <CustomSelect
                ariaLabel="选择比较操作符"
                size="sm"
                value={r.op}
                onChange={(v) => setRules((p) => p.map((x, idx) => (idx === i ? { ...x, op: v } : x)))}
                options={[
                  { value: '>=', label: '>=' },
                  { value: '>', label: '>' },
                  { value: 'IN', label: 'IN' },
                  { value: '=', label: '=' }
                ]}
              />
            </div>
            <input className="uni-input sm" style={{ flex: 1, minWidth: 80 }} value={r.val} onChange={(e) => setRules((p) => p.map((x, idx) => idx === i ? { ...x, val: e.target.value } : x))} />
            <button type="button" className="uni-btn uni-btn-ghost sm" disabled={rules.length <= 1} onClick={() => setRules((p) => p.filter((_, idx) => idx !== i))}>×</button>
          </div>
        ))}
      </div>
      <div className="uni-subcard uni-mono" style={{ fontSize: 11.5 }}>
        {rules.map((r) => `${r.field} ${r.op} ${r.val}`).join(` ${logic} `)}
      </div>
    </div>
  )
}

export function UnifiedAddressPhoneDemo() {
  const [code, setCode] = useState('+86')
  const [phone, setPhone] = useState('138 0013 8000')
  const [city, setCity] = useState('上海市 · 浦东新区张江科学城')

  return (
    <div className="uni-card uni-stack">
      <div>
        <div className="uni-ink2" style={{ fontWeight: 600, marginBottom: 4 }}>联系人国际电话</div>
        <div className="uni-row" style={{ gap: 6 }}>
          <div style={{ width: 102, flex: 'none' }}>
            <CustomSelect
              ariaLabel="选择国家或地区区号"
              size="sm"
              value={code}
              onChange={setCode}
              options={[
                { value: '+86', label: 'CN +86' },
                { value: '+1', label: 'US +1' },
                { value: '+81', label: 'JP +81' }
              ]}
            />
          </div>
          <input
            className="uni-input sm uni-mono"
            style={{ flex: 1 }}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>
      <div>
        <div className="uni-ink2" style={{ fontWeight: 600, marginBottom: 4 }}>结构化账单地址</div>
        <input className="uni-input" value={city} onChange={(e) => setCity(e.target.value)} />
      </div>
    </div>
  )
}

export function UnifiedCheckoutFormDemo() {
  const [card, setCard] = useState('4242 4242 4242 4242')
  const [exp, setExp] = useState('12/28')
  const [cvc, setCvc] = useState('424')
  const [paid, setPaid] = useState(false)
  const valid = card.replace(/\s/g, '').length >= 12 && exp.length >= 4 && cvc.length >= 3

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <span className="uni-row"><CreditCard style={{ width: 15, height: 15 }} /><b>企业年度订阅结算</b></span>
        <b className="uni-mono">¥ 2,400.00</b>
      </div>
      <div style={{ border: '1px solid var(--u-line-h)', borderRadius: 'var(--u-r-ctl)', overflow: 'hidden' }}>
        <input
          className="uni-input uni-mono"
          style={{ border: 0, borderBottom: '1px solid var(--u-line)', borderRadius: 0 }}
          value={card}
          placeholder="4242 4242 4242 4242"
          onChange={(e) => setCard(e.target.value)}
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
          <input
            className="uni-input uni-mono"
            style={{ border: 0, borderRight: '1px solid var(--u-line)', borderRadius: 0 }}
            value={exp}
            placeholder="MM/YY"
            onChange={(e) => setExp(e.target.value)}
          />
          <input
            className="uni-input uni-mono"
            style={{ border: 0, borderRadius: 0 }}
            value={cvc}
            placeholder="CVC"
            onChange={(e) => setCvc(e.target.value)}
          />
        </div>
      </div>
      <button type="button" className="uni-btn uni-btn-primary" disabled={!valid} onClick={() => setPaid(true)}>
        <Lock style={{ width: 13, height: 13 }} />
        <span>{paid ? '✓ 已完成支付授权' : '确认支付 ¥ 2,400.00'}</span>
      </button>
    </div>
  )
}
