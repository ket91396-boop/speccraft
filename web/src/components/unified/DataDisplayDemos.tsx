import { useMemo, useState } from 'react'
import {
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Maximize2,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCw,
  ThumbsUp,
  ZoomIn,
  ZoomOut
} from 'lucide-react'
import { encodeQrV1 } from '../../staging/systems/qr'

export function UnifiedTableDemo() {
  const [checked, setChecked] = useState<string[]>(['r1'])
  const [detail, setDetail] = useState('支付核心 5xx 告警')
  const rows = [
    { id: 'r1', name: '支付核心 5xx 告警', owner: '李运维', status: '待处理', tone: 'err' },
    { id: 'r2', name: '网关延迟 P99 阈值', owner: '王平台', status: '运行中', tone: 'ok' },
    { id: 'r3', name: '磁盘容量 85% 预警', owner: '陈值班', status: '观察中', tone: 'warn' }
  ] as const

  const toggle = (id: string) => setChecked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  return (
    <div className="uni-card" style={{ padding: 0, overflow: 'hidden' }}>
      {checked.length > 0 && (
        <div className="uni-between" style={{ padding: '7px 12px', background: 'var(--u-brand-bg)', borderBottom: '1px solid var(--u-brand-line)', fontSize: 12 }}>
          <b style={{ color: 'var(--u-brand-d)' }}>已勾选 {checked.length} 项策略</b>
          <div className="uni-row">
            <button type="button" className="uni-btn sm" onClick={() => setChecked([])}>取消勾选</button>
            <button type="button" className="uni-btn uni-btn-primary sm">批量启用</button>
          </div>
        </div>
      )}
      <table className="uni-table">
        <thead>
          <tr>
            <th style={{ width: 28 }}></th>
            <th>策略名称（点击查看详情）</th>
            <th>状态</th>
            <th>负责人</th>
            <th style={{ textAlign: 'right' }}>操作</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className={checked.includes(r.id) ? 'sel' : ''} onClick={() => setDetail(r.name)} style={{ cursor: 'pointer' }}>
              <td onClick={(e) => e.stopPropagation()}>
                <input type="checkbox" checked={checked.includes(r.id)} onChange={() => toggle(r.id)} />
              </td>
              <td><b style={{ color: 'var(--u-ink)' }}>{r.name}</b></td>
              <td><span className={`uni-tag ${r.tone}`}>{r.status}</span></td>
              <td className="uni-muted">{r.owner}</td>
              <td style={{ textAlign: 'right', whiteSpace: 'nowrap' }} onClick={(e) => e.stopPropagation()}>
                <button type="button" className="uni-btn uni-btn-ghost sm" style={{ color: 'var(--u-brand-d)' }}>编辑</button>
                <button type="button" className="uni-btn uni-btn-ghost sm">复制</button>
                <button type="button" className="uni-btn uni-btn-ghost sm" style={{ padding: '0 6px' }}><MoreHorizontal style={{ width: 13, height: 13 }} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="uni-muted" style={{ padding: '8px 12px', borderTop: '1px solid var(--u-line-2)' }}>
        当前选中行：{detail}
      </div>
    </div>
  )
}

export function UnifiedFilterDemo() {
  const [filters, setFilters] = useState(['环境: 生产', '级别: ERROR'])
  const items = [
    { title: '支付清算网关上游超时 (pay-gw-03)', count: '1,420' },
    { title: '订单履约异步消息积压告警', count: '386' },
    { title: '数据库连接池接近上限阈值', count: '42' }
  ]

  return (
    <div className="uni-card uni-stack">
      <div className="uni-row">
        {['环境: 生产', '级别: ERROR', '最近 1h'].map((f) => (
          <button
            key={f}
            type="button"
            className={`uni-chip ${filters.includes(f) ? 'on' : ''}`}
            onClick={() => setFilters((p) => (p.includes(f) ? p.filter((x) => x !== f) : [...p, f]))}
          >
            {f}
          </button>
        ))}
        {filters.length > 0 && (
          <button type="button" className="uni-btn uni-btn-ghost sm" onClick={() => setFilters([])}>清空全部</button>
        )}
      </div>
      {filters.length > 0 && (
        <div className="uni-row" style={{ fontSize: 11.5 }}>
          <span className="uni-muted">已生效：</span>
          {filters.map((f) => <span key={f} className="uni-tag brand">{f}</span>)}
        </div>
      )}
      <div className="uni-stack" style={{ gap: 4 }}>
        {items.map((it) => (
          <div key={it.title} className="uni-subcard uni-between" style={{ padding: '7px 10px' }}>
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{it.title}</span>
            <b className="uni-mono" style={{ flex: 'none' }}>{it.count}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UnifiedCardListDemo() {
  const [mode, setMode] = useState<'grid' | 'list'>('grid')
  const cards = [
    { name: '华东核心节点', desc: '32 Pods · CPU 41%', tag: '健康' },
    { name: '支付清算网关', desc: '16 Pods · P99 48ms', tag: '健康' },
    { name: 'AI 推理引擎', desc: '8 GPU · 显存 76%', tag: '高负载' }
  ]

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>资源卡片 / 结构化列表视图</b>
        <div className="uni-seg">
          <button type="button" className={mode === 'grid' ? 'on' : ''} onClick={() => setMode('grid')}>网格卡片</button>
          <button type="button" className={mode === 'list' ? 'on' : ''} onClick={() => setMode('list')}>紧凑列表</button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: mode === 'grid' ? 'repeat(3, minmax(0,1fr))' : '1fr', gap: 8 }}>
        {cards.map((c) => (
          <div key={c.name} className="uni-subcard uni-between">
            <div>
              <b>{c.name}</b>
              <div className="uni-muted">{c.desc}</div>
            </div>
            <span className={`uni-tag ${c.tag === '健康' ? 'ok' : 'warn'}`}>{c.tag}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UnifiedAccordionDemo() {
  const [mutex, setMutex] = useState(true)
  const [openIds, setOpenIds] = useState<string[]>(['a1'])
  const panels = [
    { id: 'a1', title: '触发条件阈值', summary: '3 项规则', body: '连续 3 个周期错误率 > 2% 时触发自动升级。' },
    { id: 'a2', title: '值班轮转通知', summary: '企微 + 电话', body: '工作时间企微群通知，夜间自动拨打当班手机。' }
  ]

  const toggle = (id: string) => {
    if (mutex) {
      setOpenIds((p) => (p.includes(id) ? [] : [id]))
    } else {
      setOpenIds((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
    }
  }

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>手风琴折叠面板</b>
        <button type="button" className={`uni-btn sm ${mutex ? 'uni-btn-on' : ''}`} onClick={() => setMutex((v) => !v)}>
          {mutex ? '互斥模式' : '自由多开'}
        </button>
      </div>
      {panels.map((p) => {
        const isOpen = openIds.includes(p.id)
        return (
          <div key={p.id} className="uni-subcard" style={{ padding: 0, overflow: 'hidden' }}>
            <button
              type="button"
              className="uni-between"
              style={{ width: '100%', padding: '9px 12px', border: 0, background: 'none', cursor: 'pointer', color: 'var(--u-ink)' }}
              onClick={() => toggle(p.id)}
            >
              <span className="uni-row">
                {isOpen ? <ChevronDown style={{ width: 14, height: 14 }} /> : <ChevronRight style={{ width: 14, height: 14 }} />}
                <b>{p.title}</b>
              </span>
              <span className="uni-tag">{p.summary}</span>
            </button>
            {isOpen && <div style={{ padding: '0 12px 10px 32px' }} className="uni-muted">{p.body}</div>}
          </div>
        )
      })}
    </div>
  )
}

export function UnifiedTreeDemo() {
  const [q, setQ] = useState('')
  const [checked, setChecked] = useState(['pay-gw', 'auth-sso'])
  const leaves = ['pay-gw', 'order-core', 'auth-sso', 'search-idx'].filter((x) => !q || x.includes(q.toLowerCase()))

  return (
    <div className="uni-card uni-stack">
      <input className="uni-input sm" placeholder="搜索树节点…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div style={{ fontSize: 12.5 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>▾ 核心服务域 ({checked.length}/4)</div>
        <div style={{ marginLeft: 12, borderLeft: '1px dashed var(--u-line-h)', paddingLeft: 12 }} className="uni-stack">
          {leaves.map((l) => (
            <label key={l} className="uni-row" style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={checked.includes(l)} onChange={() => setChecked((p) => p.includes(l) ? p.filter((x) => x !== l) : [...p, l])} />
              <span className="uni-mono">{l}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}

export function UnifiedDescriptionsDemo() {
  const [bordered, setBordered] = useState(true)
  const [copied, setCopied] = useState(false)
  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>服务实例详情</b>
        <button type="button" className="uni-btn sm" onClick={() => setBordered((v) => !v)}>{bordered ? '切换简洁态' : '切换表格边框'}</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', border: bordered ? '1px solid var(--u-line)' : 'none', borderRadius: 'var(--u-r-ctl)', overflow: 'hidden' }}>
        {[
          { k: '实例 ID', v: 'gw-east-094', copy: true },
          { k: '状态', v: '正常运行', copy: false },
          { k: '集群版本', v: 'v4.12.0-lts', copy: false },
          { k: '负责人', v: '李运维', copy: false }
        ].map((row) => (
          <div key={row.k} style={{ display: 'flex', borderBottom: bordered ? '1px solid var(--u-line-2)' : 'none', padding: '7px 10px', gap: 8 }}>
            <span className="uni-muted" style={{ width: 64, flex: 'none' }}>{row.k}</span>
            <span className="uni-mono" style={{ fontSize: 12, flex: 1 }}>{row.v}</span>
            {row.copy && (
              <button type="button" className="uni-btn uni-btn-ghost sm" style={{ height: 20, padding: '0 4px' }} onClick={() => { setCopied(true); window.setTimeout(() => setCopied(false), 1200) }}>
                {copied ? <Check style={{ width: 11, height: 11 }} /> : <Copy style={{ width: 11, height: 11 }} />}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function UnifiedTimelineDemo() {
  const [reverse, setReverse] = useState(false)
  const raw = [
    { tm: '09:10:02', title: '提交灰度发布申请', color: 'var(--u-info)' },
    { tm: '09:18:45', title: '检测到 P99 延迟异常抖动', color: 'var(--u-warn)' },
    { tm: '09:21:10', title: '已自动回滚并恢复健康', color: 'var(--u-ok)' }
  ]
  const list = reverse ? [...raw].reverse() : raw

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>发布审计时间轴</b>
        <button type="button" className="uni-btn sm" onClick={() => setReverse((v) => !v)}>{reverse ? '正序' : '倒序'}</button>
      </div>
      <div style={{ paddingLeft: 14, borderLeft: '2px solid var(--u-line)' }} className="uni-stack">
        {list.map((it) => (
          <div key={it.tm} style={{ position: 'relative' }}>
            <span style={{ position: 'absolute', left: -20, top: 5, width: 10, height: 10, borderRadius: '50%', background: it.color, border: '2px solid var(--u-surface)' }} />
            <div className="uni-muted uni-mono" style={{ fontSize: 11 }}>{it.tm}</div>
            <b>{it.title}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UnifiedCalendarDemo() {
  const [day, setDay] = useState(5)
  const [events, setEvents] = useState<Record<number, string[]>>({ 3: ['双周版本发布'], 5: ['线上压测演练'], 9: ['安全合规审计'] })

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>2026 年 12 月排期</b>
        <button
          type="button"
          className="uni-btn sm"
          onClick={() => setEvents((p) => ({ ...p, [day]: [...(p[day] ?? []), '新增变更窗口'] }))}
        >
          <Plus style={{ width: 12, height: 12 }} />
          <span>在 12/{day} 记日程</span>
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
        {Array.from({ length: 14 }, (_, i) => i + 1).map((d) => {
          const has = (events[d]?.length ?? 0) > 0
          return (
            <button
              key={d}
              type="button"
              className={`uni-btn sm ${day === d ? 'uni-btn-primary' : 'uni-btn-ghost'}`}
              style={{ flexDirection: 'column', height: 34, padding: 0, gap: 1 }}
              onClick={() => setDay(d)}
            >
              <span>{d}</span>
              {has && <span style={{ width: 4, height: 4, borderRadius: '50%', background: day === d ? '#fff' : 'var(--u-brand)' }} />}
            </button>
          )
        })}
      </div>
      <div className="uni-subcard uni-muted">12月{day}日日程：{(events[day] ?? ['暂无排期']).join('、')}</div>
    </div>
  )
}

export function UnifiedStatisticDemo() {
  const [period, setPeriod] = useState<'day' | 'week'>('day')
  const metrics = period === 'day'
    ? [{ label: '日成交额', val: '128.6', unit: '万元', delta: '+12.4%', tone: 'ok' }, { label: '错误率', val: '0.18', unit: '%', delta: '-0.04%', tone: 'ok' }, { label: '待审核', val: '18', unit: '单', delta: '+3', tone: 'warn' }]
    : [{ label: '周成交额', val: '892.4', unit: '万元', delta: '+18.2%', tone: 'ok' }, { label: '错误率', val: '0.24', unit: '%', delta: '+0.02%', tone: 'warn' }, { label: '待审核', val: '42', unit: '单', delta: '-9', tone: 'ok' }]

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>核心业务指标</b>
        <div className="uni-seg">
          <button type="button" className={period === 'day' ? 'on' : ''} onClick={() => setPeriod('day')}>今日</button>
          <button type="button" className={period === 'week' ? 'on' : ''} onClick={() => setPeriod('week')}>本周</button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: 8 }}>
        {metrics.map((m) => (
          <div key={m.label} className="uni-subcard">
            <div className="uni-muted">{m.label}</div>
            <div className="uni-mono" style={{ fontSize: 22, fontWeight: 700, margin: '4px 0' }}>
              {m.val}<span className="uni-muted" style={{ marginLeft: 3 }}>{m.unit}</span>
            </div>
            <span className={`uni-tag ${m.tone}`}>{m.delta}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UnifiedQRCodeDemo() {
  const [text, setText] = useState('https://speccraft.dev')
  const [status, setStatus] = useState<'active' | 'expired'>('active')
  const modules = useMemo(() => {
    try {
      return encodeQrV1(text.slice(0, 17) || 'OK')
    } catch {
      return encodeQrV1('https://ui.dev')
    }
  }, [text])

  return (
    <div className="uni-card uni-row" style={{ gap: 16, alignItems: 'center' }}>
      <div style={{ position: 'relative', background: '#FFFFFF', padding: 8, borderRadius: 8, border: '1px solid var(--u-line)' }}>
        <svg width={96} height={96} viewBox="0 0 21 21" style={{ display: 'block', shapeRendering: 'crispEdges' }}>
          {modules.map((row, y) => row.map((dark, x) => dark ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#111111" /> : null))}
        </svg>
        {status === 'expired' && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,.9)', display: 'grid', placeItems: 'center', borderRadius: 8 }}>
            <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setStatus('active')}>
              <RefreshCw style={{ width: 12, height: 12 }} />
              <span>刷新</span>
            </button>
          </div>
        )}
      </div>
      <div className="uni-stack" style={{ flex: 1 }}>
        <b>真实 Reed-Solomon 二维码</b>
        <input className="uni-input sm uni-mono" maxLength={17} value={text} onChange={(e) => setText(e.target.value)} placeholder="最多 17 字节…" />
        <div className="uni-row">
          <button type="button" className="uni-btn sm" onClick={() => setStatus((s) => (s === 'active' ? 'expired' : 'active'))}>
            {status === 'active' ? '切换过期态' : '恢复有效'}
          </button>
        </div>
      </div>
    </div>
  )
}

export function UnifiedCarouselDemo() {
  const [idx, setIdx] = useState(0)
  const slides = [
    { title: '01 · 智能经营诊断周报上线', desc: '每周一自动汇总异常波动与下钻原因' },
    { title: '02 · 多集群日志检索提速 4 倍', desc: '支持正则切片与毫秒级上下文定位' },
    { title: '03 · 15 套风格一键高保真交付', desc: '线框与高保真无缝切换对比评审' }
  ]

  return (
    <div className="uni-card uni-stack">
      <div className="uni-subcard uni-between" style={{ minHeight: 74 }}>
        <div>
          <b>{slides[idx].title}</b>
          <div className="uni-muted">{slides[idx].desc}</div>
        </div>
        <div className="uni-row">
          <button type="button" className="uni-btn sm" onClick={() => setIdx((i) => (i + 2) % 3)}>‹</button>
          <button type="button" className="uni-btn sm" onClick={() => setIdx((i) => (i + 1) % 3)}>›</button>
        </div>
      </div>
      <div className="uni-row" style={{ justifyContent: 'center' }}>
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            style={{ width: i === idx ? 18 : 7, height: 7, borderRadius: 999, border: 0, background: i === idx ? 'var(--u-brand)' : 'var(--u-line-h)', cursor: 'pointer', transition: 'width .15s' }}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </div>
  )
}

export function UnifiedImagePreviewDemo() {
  const [open, setOpen] = useState(false)
  const [scale, setScale] = useState(1)
  const [rot, setRot] = useState(0)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <div className="uni-row">
          <button
            type="button"
            className="uni-media-box"
            style={{
              width: 96,
              height: 60,
              borderRadius: 'var(--u-r-ctl)',
              border: '1px solid var(--u-line)',
              background: 'linear-gradient(135deg, var(--u-brand-bg), var(--u-info-bg))',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              color: 'var(--u-brand-d)',
              fontWeight: 600
            }}
            onClick={() => { setScale(1); setRot(0); setOpen(true) }}
          >
            <Maximize2 style={{ width: 16, height: 16 }} />
          </button>
          <div>
            <b>拓扑架构缩略图</b>
          </div>
        </div>
        <button type="button" className="uni-btn sm" onClick={() => setOpen((v) => !v)}>{open ? '关闭预览' : '大图预览'}</button>
      </div>
      {open && (
        <div className="uni-subcard uni-stack" style={{ textAlign: 'center', background: '#0E1520', color: '#fff' }}>
          <div style={{ padding: 14, transform: `scale(${scale}) rotate(${rot}deg)`, transition: 'transform .2s' }}>
            <span className="uni-tag brand">核心集群拓扑图 · {Math.round(scale * 100)}%</span>
          </div>
          <div className="uni-row" style={{ justifyContent: 'center' }}>
            <button type="button" className="uni-btn sm" onClick={() => setScale((s) => Math.max(0.6, s - 0.2))}><ZoomOut style={{ width: 12, height: 12 }} /></button>
            <button type="button" className="uni-btn sm" onClick={() => setScale((s) => Math.min(1.6, s + 0.2))}><ZoomIn style={{ width: 12, height: 12 }} /></button>
            <button type="button" className="uni-btn sm" onClick={() => setRot((r) => r + 90)}><RotateCw style={{ width: 12, height: 12 }} /></button>
          </div>
        </div>
      )}
    </div>
  )
}

export function UnifiedVideoDemo() {
  const [playing, setPlaying] = useState(false)
  const [pct, setPct] = useState(38)
  const [speed, setSpeed] = useState<'1x' | '1.5x' | '2x'>('1x')

  return (
    <div className="uni-card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="uni-media-box" style={{ background: '#0F172A', color: '#E2E8F0', padding: '18px 14px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="uni-between">
          <span className="uni-tag brand">发布流程录屏.mp4</span>
          <span className="uni-mono" style={{ fontSize: 11 }}>{playing ? '▶ 播放中' : '❚❚ 已暂停'} · {speed}</span>
        </div>
        <div className="uni-progress" style={{ cursor: 'pointer' }} onClick={() => setPct((p) => (p >= 90 ? 15 : p + 15))}>
          <i style={{ width: `${pct}%` }} />
        </div>
        <div className="uni-between">
          <button type="button" className="uni-btn sm" onClick={() => setPlaying((v) => !v)}>
            {playing ? <Pause style={{ width: 12, height: 12 }} /> : <Play style={{ width: 12, height: 12 }} />}
            <span>{playing ? '暂停' : '播放'}</span>
          </button>
          <span className="uni-mono" style={{ fontSize: 11.5 }}>00:{String(Math.round(pct * 0.6)).padStart(2, '0')} / 01:00</span>
          <div className="uni-seg">
            {(['1x', '1.5x', '2x'] as const).map((sp) => (
              <button key={sp} type="button" className={speed === sp ? 'on' : ''} onClick={() => setSpeed(sp)}>{sp}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function UnifiedCommentDemo() {
  const [likes, setLikes] = useState(6)
  const [liked, setLiked] = useState(false)
  const [replies, setReplies] = useState(['已确认，将在今晚发布窗口合并修复。'])
  const [draft, setDraft] = useState('')

  return (
    <div className="uni-card uni-stack">
      <div className="uni-subcard uni-stack" style={{ gap: 6 }}>
        <div className="uni-between">
          <b>王产品 <span className="uni-tag">需求方</span></b>
          <span className="uni-muted">10 分钟前</span>
        </div>
        <div>建议把二级筛选栏清空按钮紧靠条件标签右侧，减少视线跳跃。</div>
        <div className="uni-row">
          <button
            type="button"
            className={`uni-btn sm ${liked ? 'uni-btn-on' : ''}`}
            onClick={() => { setLiked((v) => !v); setLikes((n) => (liked ? n - 1 : n + 1)) }}
          >
            <ThumbsUp style={{ width: 12, height: 12 }} />
            <span>{likes}</span>
          </button>
        </div>
      </div>
      <div style={{ marginLeft: 18, borderLeft: '2px solid var(--u-line)', paddingLeft: 10 }} className="uni-stack">
        {replies.map((r, i) => <div key={i} className="uni-ink2"><b>李开发：</b>{r}</div>)}
        <div className="uni-row">
          <input className="uni-input sm" style={{ flex: 1 }} placeholder="回复评论…" value={draft} onChange={(e) => setDraft(e.target.value)} />
          <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => { if (draft.trim()) { setReplies((p) => [...p, draft.trim()]); setDraft('') } }}>发送</button>
        </div>
      </div>
    </div>
  )
}

export function UnifiedMasonryDemo() {
  const [cols, setCols] = useState<2 | 3>(3)
  const [items, setItems] = useState([
    { title: '登录与权限流', h: 66 },
    { title: 'AI 审批审批矩阵与风险评估说明', h: 92 },
    { title: '多维表格', h: 58 },
    { title: '支付收银拼合校验规范', h: 80 }
  ])

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>瀑布流不等高布局</b>
        <div className="uni-row">
          <div className="uni-seg">
            <button type="button" className={cols === 2 ? 'on' : ''} onClick={() => setCols(2)}>2 列</button>
            <button type="button" className={cols === 3 ? 'on' : ''} onClick={() => setCols(3)}>3 列</button>
          </div>
          <button type="button" className="uni-btn sm" onClick={() => setItems((p) => [...p, { title: `新增灵感卡 #${p.length + 1}`, h: 72 }])}>+ 卡片</button>
        </div>
      </div>
      <div style={{ columnCount: cols, columnGap: 10 }}>
        {items.map((it, idx) => (
          <div key={idx} className="uni-subcard" style={{ breakInside: 'avoid', marginBottom: 10, minHeight: it.h }}>
            <b>{it.title}</b>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UnifiedVirtualListDemo() {
  const total = 2000
  const rowH = 32
  const [scrollTop, setScrollTop] = useState(0)
  const [q, setQ] = useState('')
  const indices = useMemo(() => {
    const arr: number[] = []
    for (let i = 0; i < total; i++) {
      if (!q || String(i + 1).includes(q)) arr.push(i + 1)
    }
    return arr
  }, [q])

  const start = Math.max(0, Math.floor(scrollTop / rowH) - 2)
  const visible = indices.slice(start, start + 8)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <input className="uni-input sm" style={{ width: 160 }} placeholder="过滤行号 (1–2000)…" value={q} onChange={(e) => { setQ(e.target.value); setScrollTop(0) }} />
        <span className="uni-tag brand uni-mono">总 {indices.length} 条 · 仅挂载 {visible.length} 行 DOM</span>
      </div>
      <div
        style={{ height: 140, overflowY: 'auto', border: '1px solid var(--u-line)', borderRadius: 'var(--u-r-ctl)' }}
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      >
        <div style={{ height: indices.length * rowH, position: 'relative' }}>
          {visible.map((num, idx) => (
            <div
              key={num}
              className="uni-between"
              style={{
                position: 'absolute',
                top: (start + idx) * rowH,
                left: 0,
                right: 0,
                height: rowH,
                padding: '0 10px',
                borderBottom: '1px solid var(--u-line-2)',
                fontSize: 12
              }}
            >
              <span className="uni-mono">LOG-{String(num).padStart(4, '0')}</span>
              <span className="uni-muted">status=200 · latency={(num % 40) + 12}ms</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function UnifiedRelativeTimeCardDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <span>最近部署：<button type="button" className="uni-btn sm" onClick={() => setOpen((v) => !v)}>14 分钟前 ▾</button></span>
      </div>
      {open && (
        <div className="uni-pop uni-stack" style={{ gap: 5, fontSize: 12 }}>
          <div className="uni-between"><span className="uni-muted">UTC</span><span className="uni-mono">2026-12-04 16:20:08</span></div>
          <div className="uni-between"><span className="uni-muted">北京时间 (CST)</span><span className="uni-mono">2026-12-05 00:20:08</span></div>
          <div className="uni-between"><span className="uni-muted">美东 (EST)</span><span className="uni-mono">2026-12-04 11:20:08</span></div>
        </div>
      )}
    </div>
  )
}

export function UnifiedDeveloperMediaDemo() {
  const [w, setW] = useState(260)
  const full = 'prod-east-cluster-gateway-deployment-20261205-8f3a9c.yaml'
  const keep = Math.max(8, Math.floor((w - 140) / 10))
  const truncated = `${full.slice(0, keep)}…${full.slice(-12)}`

  return (
    <div className="uni-card" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="uni-between" style={{ padding: '7px 10px', background: 'var(--u-surface-2)', borderBottom: '1px solid var(--u-line)' }}>
        <div className="uni-row" style={{ gap: 5 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF5F56' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FFBD2E' }} />
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#27C93F' }} />
        </div>
        <span className="uni-mono uni-muted" style={{ fontSize: 11 }}>https://console.internal/deployments</span>
      </div>
      <div style={{ padding: 12 }} className="uni-stack">
        <div className="uni-between">
          <b>MiddleTruncate 中间省略</b>
          <input type="range" min={180} max={360} value={w} onChange={(e) => setW(Number(e.target.value))} style={{ width: 110 }} />
        </div>
        <div className="uni-subcard uni-mono" style={{ width: w, maxWidth: '100%', fontSize: 11.5 }}>{truncated}</div>
      </div>
    </div>
  )
}

export function UnifiedBlockEditorDemo() {
  const [view, setView] = useState<'doc' | 'board'>('doc')
  const [todos, setTodos] = useState([
    { text: '统一 15 套风格的组件全量覆盖', done: true },
    { text: '补充线框图与暗黑模式样式验收', done: false }
  ])

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>BlockEditor 块级文档与多视图</b>
        <div className="uni-seg">
          <button type="button" className={view === 'doc' ? 'on' : ''} onClick={() => setView('doc')}>文档流</button>
          <button type="button" className={view === 'board' ? 'on' : ''} onClick={() => setView('board')}>Board 看板</button>
        </div>
      </div>
      {view === 'doc' ? (
        <div className="uni-stack" style={{ gap: 6 }}>
          {todos.map((t, i) => (
            <label key={i} className="uni-row" style={{ cursor: 'pointer', padding: '4px 6px', borderRadius: 4, background: 'var(--u-surface-2)' }}>
              <input type="checkbox" checked={t.done} onChange={() => setTodos((p) => p.map((x, idx) => idx === i ? { ...x, done: !x.done } : x))} />
              <span style={{ textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--u-ink-3)' : 'var(--u-ink)' }}>{t.text}</span>
            </label>
          ))}
          <button type="button" className="uni-btn uni-btn-ghost sm" style={{ alignSelf: 'flex-start' }} onClick={() => setTodos((p) => [...p, { text: '新建 / 待办块', done: false }])}>
            + 输入 / 添加块
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div className="uni-subcard"><span className="uni-tag warn" style={{ marginBottom: 6 }}>待完成</span>{todos.filter((t) => !t.done).map((t, i) => <div key={i}>{t.text}</div>)}</div>
          <div className="uni-subcard"><span className="uni-tag ok" style={{ marginBottom: 6 }}>已完成</span>{todos.filter((t) => t.done).map((t, i) => <div key={i}>{t.text}</div>)}</div>
        </div>
      )}
    </div>
  )
}

export function UnifiedWorkspaceShowcaseDemo() {
  const [nav, setNav] = useState<'overview' | 'tasks'>('overview')
  return (
    <div className="uni-card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '128px minmax(0,1fr)' }}>
        <div style={{ borderRight: '1px solid var(--u-line)', background: 'var(--u-surface-2)', padding: 8 }} className="uni-stack">
          <b style={{ fontSize: 12, padding: '2px 6px' }}>SpecCraft</b>
          <button type="button" className={`uni-btn sm ${nav === 'overview' ? 'uni-btn-on' : 'uni-btn-ghost'}`} onClick={() => setNav('overview')}>运营概览</button>
          <button type="button" className={`uni-btn sm ${nav === 'tasks' ? 'uni-btn-on' : 'uni-btn-ghost'}`} onClick={() => setNav('tasks')}>待办任务</button>
        </div>
        <div style={{ padding: 12 }} className="uni-stack">
          <div className="uni-between">
            <b>{nav === 'overview' ? '今日健康概览' : '当前冲刺任务'}</b>
            <button type="button" className="uni-btn uni-btn-primary sm">新建</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div className="uni-subcard"><div className="uni-muted">可用率</div><b className="uni-mono">99.98%</b></div>
            <div className="uni-subcard"><div className="uni-muted">活跃策略</div><b className="uni-mono">42 项</b></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function UnifiedConfigProviderDemo() {
  const [dense, setDense] = useState(false)
  const [disabled, setDisabled] = useState(false)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>局部上下文配置（不影响宿主外框）</b>
        <div className="uni-row">
          <button type="button" className={`uni-btn sm ${dense ? 'uni-btn-on' : ''}`} onClick={() => setDense((v) => !v)}>{dense ? '紧凑模式' : '标准密度'}</button>
          <button type="button" className={`uni-btn sm ${disabled ? 'uni-btn-on' : ''}`} onClick={() => setDisabled((v) => !v)}>{disabled ? '已禁用' : '启用态'}</button>
        </div>
      </div>
      <div className="uni-subcard uni-row" style={{ padding: dense ? 6 : 12 }}>
        <input className="uni-input" style={{ width: 160, height: dense ? 26 : 34 }} disabled={disabled} defaultValue="局部受控输入" />
        <button type="button" className="uni-btn uni-btn-primary" style={{ height: dense ? 26 : 34 }} disabled={disabled}>受控主钮</button>
      </div>
    </div>
  )
}
