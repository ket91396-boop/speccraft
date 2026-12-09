import { useRef, useState } from 'react'
import {
  Bell,
  Check,
  ChevronRight,
  Compass,
  Folder,
  Home,
  LayoutGrid,
  Menu,
  Plus,
  Search,
  Settings,
  Shield,
  Trash2,
  User
} from 'lucide-react'
import { useEscLayer } from '../../hooks/useEscStack'
import { CustomSelect } from '../CustomSelect'

const NAV_ITEMS = [
  { id: 'overview', label: '监控概览', icon: Home, badge: '' },
  { id: 'rules', label: '告警策略', icon: Shield, badge: '12' },
  { id: 'assets', label: '集群资产', icon: Folder, badge: '' },
  { id: 'settings', label: '系统配置', icon: Settings, badge: '' }
]

export function UnifiedSidebarNavDemo() {
  const [collapsed, setCollapsed] = useState(false)
  const [active, setActive] = useState('overview')

  return (
    <div className="uni-card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `${collapsed ? '58px' : '190px'} minmax(0, 1fr)`, transition: 'grid-template-columns .18s' }}>
        <div
          style={{
            borderRight: '1px solid var(--u-line)',
            background: 'var(--u-surface-2)',
            padding: 8,
            display: 'flex',
            flexDirection: 'column',
            gap: 4
          }}
        >
          <button
            type="button"
            className="uni-btn uni-btn-ghost sm"
            style={{ justifyContent: collapsed ? 'center' : 'space-between', width: '100%' }}
            onClick={() => setCollapsed((v) => !v)}
          >
            {!collapsed && <span style={{ fontWeight: 700, color: 'var(--u-ink)' }}>云枢工作台</span>}
            <Menu style={{ width: 14, height: 14 }} />
          </button>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const on = active === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`uni-btn sm ${on ? 'uni-btn-on' : 'uni-btn-ghost'}`}
                style={{
                  width: '100%',
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  padding: collapsed ? 0 : '0 9px'
                }}
                onClick={() => setActive(item.id)}
              >
                <Icon style={{ width: 14, height: 14, flex: 'none' }} />
                {!collapsed && <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>}
                {!collapsed && item.badge && <span className="uni-tag brand" style={{ height: 17, fontSize: 10 }}>{item.badge}</span>}
              </button>
            )
          })}
        </div>
        <div style={{ padding: 14 }}>
          <div className="uni-between" style={{ marginBottom: 8 }}>
            <b>{NAV_ITEMS.find((i) => i.id === active)?.label}</b>
            <span className="uni-tag">{collapsed ? '58px 图标轨' : '190px 展开态'}</span>
          </div>
          <div className="uni-muted">收起后保留 56–58px 图标轨，当前目的地选中态保持不变。</div>
        </div>
      </div>
    </div>
  )
}

export function UnifiedToolbarDemo() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [q, setQ] = useState('')
  const [saved, setSaved] = useState(0)

  return (
    <div className="uni-card" style={{ padding: 0, overflow: 'hidden' }}>
      <div
        className="uni-between"
        style={{ padding: '10px 14px', borderBottom: '1px solid var(--u-line)', background: 'var(--u-surface-2)' }}
      >
        <div className="uni-row">
          <b style={{ fontSize: 14 }}>生产发布看板</b>
          <span className="uni-tag">v2.14</span>
        </div>
        <div className="uni-row">
          <div style={{ position: 'relative', width: 150 }}>
            <Search style={{ position: 'absolute', left: 8, top: 7, width: 13, height: 13, color: 'var(--u-ink-3)' }} />
            <input
              className="uni-input sm"
              style={{ paddingLeft: 26 }}
              placeholder="过滤发布单…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="uni-seg">
            <button type="button" className={view === 'grid' ? 'on' : ''} onClick={() => setView('grid')}>
              <LayoutGrid style={{ width: 12, height: 12 }} />
            </button>
            <button type="button" className={view === 'list' ? 'on' : ''} onClick={() => setView('list')}>
              <Menu style={{ width: 12, height: 12 }} />
            </button>
          </div>
          <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setSaved((s) => s + 1)}>
            <Plus style={{ width: 12, height: 12 }} />
            <span>新建 ({saved})</span>
          </button>
        </div>
      </div>
      <div style={{ padding: 12 }} className="uni-muted">
        三段式窗口工具栏（左标题 / 中检索与视图切换 / 右主动作），视图：{view === 'grid' ? '网格' : '列表'} {q ? `· 关键词「${q}」` : ''}
      </div>
    </div>
  )
}

export function UnifiedBottomBarDemo() {
  const [tab, setTab] = useState<'home' | 'discover' | 'msg' | 'me'>('home')
  const tabs = [
    { id: 'home', label: '工作台', icon: Home, badge: '' },
    { id: 'discover', label: '探索', icon: Compass, badge: '' },
    { id: 'msg', label: '消息', icon: Bell, badge: '6' },
    { id: 'me', label: '我的', icon: User, badge: '' }
  ] as const

  return (
    <div className="uni-card" style={{ maxWidth: 400, padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: 16, minHeight: 74 }}>
        <b>当前目的地：{tabs.find((t) => t.id === tab)?.label}</b>
        <div className="uni-muted">移动端/窄屏底部 3–5 项导航条，图标 + 2–4 字短标签。</div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          borderTop: '1px solid var(--u-line)',
          background: 'var(--u-surface-2)',
          padding: '6px 4px'
        }}
      >
        {tabs.map((t) => {
          const Icon = t.icon
          const on = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              style={{
                border: 0,
                background: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
                padding: '4px 0',
                cursor: 'pointer',
                color: on ? 'var(--u-brand-d)' : 'var(--u-ink-3)'
              }}
              onClick={() => setTab(t.id)}
            >
              <span
                style={{
                  position: 'relative',
                  padding: '3px 12px',
                  borderRadius: 999,
                  background: on ? 'var(--u-brand-bg)' : 'transparent'
                }}
              >
                <Icon style={{ width: 15, height: 15, display: 'block' }} />
                {t.badge && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 0,
                      right: 4,
                      padding: '0 4px',
                      height: 14,
                      borderRadius: 999,
                      background: 'var(--u-err)',
                      color: '#fff',
                      fontSize: 9.5,
                      lineHeight: '14px',
                      fontWeight: 700
                    }}
                  >
                    {t.badge}
                  </span>
                )}
              </span>
              <span style={{ fontSize: 11, fontWeight: on ? 600 : 500 }}>{t.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function UnifiedBreadcrumbDemo() {
  const fullPath = ['工作台', '资产管理', '华东主集群', '支付网关', '限流策略详情']
  const [depth, setDepth] = useState(5)
  const visible = depth >= 4 ? [fullPath[0], '…', fullPath[depth - 2], fullPath[depth - 1]] : fullPath.slice(0, depth)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-row" style={{ gap: 6, fontSize: 12.5 }}>
        {visible.map((seg, i) => {
          const isLast = i === visible.length - 1
          return (
            <span key={`${seg}-${i}`} className="uni-row" style={{ gap: 6 }}>
              {i > 0 && <ChevronRight style={{ width: 12, height: 12, color: 'var(--u-ink-3)' }} />}
              {isLast ? (
                <b style={{ color: 'var(--u-ink)' }}>{seg}</b>
              ) : seg === '…' ? (
                <span className="uni-muted">…</span>
              ) : (
                <button
                  type="button"
                  style={{ border: 0, background: 'none', color: 'var(--u-ink-2)', cursor: 'pointer', padding: 0 }}
                  onClick={() => setDepth(i === 0 ? 2 : Math.max(2, depth - 1))}
                >
                  {seg}
                </button>
              )}
            </span>
          )
        })}
      </div>
      <div className="uni-row">
        <button type="button" className="uni-btn sm" onClick={() => setDepth(5)}>恢复 5 级路径（自动折叠）</button>
      </div>
    </div>
  )
}

export function UnifiedDropdownMenuDemo() {
  const [open, setOpen] = useState(true)
  const [action, setAction] = useState('选择菜单项或按 ↑ / ↓ 键盘切换')
  const [hi, setHi] = useState(0)
  useEscLayer(open, {
    id: 'uni-dropdown-menu-demo',
    priority: 70,
    close: () => setOpen(false)
  })
  const items = [
    { id: 'copy', label: '复制策略配置', key: '⌘D', danger: false },
    { id: 'export', label: '导出为 YAML', key: '⌘E', danger: false },
    { id: 'del', label: '彻底删除策略', key: '⌫', danger: true }
  ]

  return (
    <div
      className="uni-card uni-stack"
      onKeyDown={(e) => {
        if (!open) return
        if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => (h + 1) % items.length) }
        if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => (h - 1 + items.length) % items.length) }
        if (e.key === 'Enter') { e.preventDefault(); setAction(`执行了「${items[hi].label}」`); setOpen(false) }
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false) }
      }}
    >
      <div className="uni-between">
        <button type="button" className="uni-btn sm" onClick={() => setOpen((v) => !v)}>
          更多操作 ▾
        </button>
        <span className="uni-muted">{action}</span>
      </div>
      {open && (
        <div className="uni-pop" style={{ width: 220 }}>
          {items.map((it, idx) => (
            <div key={it.id}>
              {it.danger && <div style={{ borderTop: '1px solid var(--u-line-2)', margin: '4px 0' }} />}
              <button
                type="button"
                className="uni-btn uni-btn-ghost sm"
                style={{
                  width: '100%',
                  justifyContent: 'space-between',
                  background: hi === idx ? 'var(--u-hover)' : 'transparent',
                  color: it.danger ? 'var(--u-err)' : 'var(--u-ink)'
                }}
                onMouseEnter={() => setHi(idx)}
                onClick={() => {
                  setAction(`执行了「${it.label}」`)
                  setOpen(false)
                }}
              >
                <span className="uni-row" style={{ gap: 6 }}>
                  {it.danger && <Trash2 style={{ width: 12, height: 12 }} />}
                  <span>{it.label}</span>
                </span>
                <span className="uni-kbd">{it.key}</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function UnifiedTabsSegmentedDemo() {
  const [tabs, setTabs] = useState(['总览', '规则 (12)', '审计日志'])
  const [cur, setCur] = useState('总览')
  const [seg, setSeg] = useState<'day' | 'week' | 'month'>('day')

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <div className="uni-tabs" style={{ flex: 1 }}>
          {tabs.map((t) => (
            <button key={t} type="button" className={cur === t ? 'on' : ''} onClick={() => setCur(t)}>
              {t}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="uni-btn sm"
          onClick={() => {
            const next = `对比视图 ${tabs.length + 1}`
            setTabs((p) => [...p, next])
            setCur(next)
          }}
        >
          + 标签
        </button>
      </div>
      <div className="uni-between">
        <span className="uni-ink2">当前激活：{cur}</span>
        <div className="uni-seg">
          {(['day', 'week', 'month'] as const).map((k) => (
            <button key={k} type="button" className={seg === k ? 'on' : ''} onClick={() => setSeg(k)}>
              {k === 'day' ? '按日' : k === 'week' ? '按周' : '按月'}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function UnifiedPaginationDemo() {
  const total = 186
  const [pageSize, setPageSize] = useState(20)
  const [page, setPage] = useState(2)
  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="uni-card uni-between">
      <span className="uni-muted uni-mono">
        第 {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} / 共 {total} 条
      </span>
      <div className="uni-row" style={{ gap: 6 }}>
        <button type="button" className="uni-btn sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>上一页</button>
        {Array.from({ length: Math.min(4, totalPages) }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            className={`uni-btn sm ${page === n ? 'uni-btn-primary' : ''}`}
            onClick={() => setPage(n)}
          >
            {n}
          </button>
        ))}
        <button type="button" className="uni-btn sm" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>下一页</button>
        <div style={{ width: 96, flex: 'none' }}>
          <CustomSelect
            ariaLabel="选择每页条数"
            size="sm"
            value={String(pageSize)}
            onChange={(v) => {
              setPageSize(Number(v))
              setPage(1)
            }}
            options={[
              { value: '10', label: '10 条/页' },
              { value: '20', label: '20 条/页' },
              { value: '50', label: '50 条/页' }
            ]}
          />
        </div>
      </div>
    </div>
  )
}

export function UnifiedStepsDemo() {
  const [step, setStep] = useState(1)
  const [failed, setFailed] = useState(false)
  const steps = ['基础信息', '灰度校验', '发布上线']

  return (
    <div className="uni-card uni-stack">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {steps.map((label, idx) => {
          const done = idx < step
          const active = idx === step
          const isErr = active && failed
          return (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, flex: idx < 2 ? 1 : 'none' }}>
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  fontSize: 11,
                  fontWeight: 700,
                  flex: 'none',
                  background: isErr ? 'var(--u-err)' : active ? 'var(--u-brand)' : done ? 'var(--u-brand-bg)' : 'var(--u-fill)',
                  color: isErr || active ? '#fff' : done ? 'var(--u-brand-d)' : 'var(--u-ink-3)',
                  border: done ? '1px solid var(--u-brand-line)' : 'none',
                  boxShadow: active && !isErr ? '0 0 0 3px var(--u-brand-ring)' : 'none'
                }}
              >
                {done ? <Check style={{ width: 12, height: 12 }} /> : isErr ? '!' : idx + 1}
              </span>
              <span style={{ fontSize: 12.5, fontWeight: active ? 600 : 500, color: isErr ? 'var(--u-err)' : 'var(--u-ink)', whiteSpace: 'nowrap' }}>
                {label}
              </span>
              {idx < 2 && <span style={{ flex: 1, height: 1.5, background: done ? 'var(--u-brand)' : 'var(--u-line)' }} />}
            </div>
          )
        })}
      </div>
      <div className="uni-row">
        <button type="button" className="uni-btn sm" disabled={step === 0} onClick={() => { setFailed(false); setStep((s) => s - 1) }}>上一步</button>
        <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => { setFailed(false); setStep((s) => (s + 1) % 3) }}>
          {step === 2 ? '重置' : '下一步'}
        </button>
        <button type="button" className="uni-btn uni-btn-danger sm" onClick={() => setFailed((v) => !v)}>
          {failed ? '清除失败' : '触发校验失败'}
        </button>
      </div>
    </div>
  )
}

export function UnifiedAnchorDemo() {
  const boxRef = useRef<HTMLDivElement | null>(null)
  const [activeSec, setActiveSec] = useState('sec-1')
  const sections = [
    { id: 'sec-1', title: '1. 触发阈值', desc: '连续 3 分钟错误率 > 2% 时进入预警状态。' },
    { id: 'sec-2', title: '2. 通知渠道', desc: '默认推送值班群，工作时间外升级电话通知。' },
    { id: 'sec-3', title: '3. 自动止损', desc: '触发熔断阈值后自动切回上一健康版本镜像。' }
  ]

  const jumpTo = (id: string) => {
    setActiveSec(id)
    const idx = sections.findIndex((s) => s.id === id)
    if (boxRef.current) boxRef.current.scrollTo({ top: idx * 78, behavior: 'smooth' })
  }

  return (
    <div className="uni-card" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 130px', gap: 14 }}>
      <div
        ref={boxRef}
        onScroll={(e) => {
          const top = e.currentTarget.scrollTop
          const idx = Math.min(2, Math.max(0, Math.round(top / 78)))
          setActiveSec(sections[idx].id)
        }}
        style={{ height: 140, overflowY: 'auto', paddingRight: 8 }}
      >
        {sections.map((s) => (
          <div key={s.id} className="uni-subcard" style={{ marginBottom: 10, minHeight: 68 }}>
            <b>{s.title}</b>
            <div className="uni-muted">{s.desc}</div>
          </div>
        ))}
      </div>
      <div style={{ borderLeft: '1px solid var(--u-line)', paddingLeft: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div className="uni-muted" style={{ fontWeight: 600 }}>章节目录</div>
        {sections.map((s) => (
          <button
            key={s.id}
            type="button"
            style={{
              border: 0,
              background: 'none',
              textAlign: 'left',
              padding: '3px 6px',
              borderLeft: `2px solid ${activeSec === s.id ? 'var(--u-brand)' : 'transparent'}`,
              color: activeSec === s.id ? 'var(--u-brand-d)' : 'var(--u-ink-2)',
              fontWeight: activeSec === s.id ? 600 : 400,
              fontSize: 12,
              cursor: 'pointer'
            }}
            onClick={() => jumpTo(s.id)}
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  )
}

export function UnifiedLayoutSaveBarDemo() {
  const [ratio, setRatio] = useState(36)
  const [name, setName] = useState('默认网关策略')
  const [dirty, setDirty] = useState(true)

  return (
    <div className="uni-card uni-stack" style={{ padding: 0, overflow: 'hidden' }}>
      {dirty && (
        <div
          className="uni-between"
          style={{ padding: '7px 12px', background: '#1A1E29', color: '#FFFFFF', fontSize: 12 }}
        >
          <span>检测到未保存的表单修改（Save Bar）</span>
          <div className="uni-row" style={{ gap: 6 }}>
            <button type="button" className="uni-btn sm" onClick={() => { setName('默认网关策略'); setDirty(false) }}>放弃</button>
            <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setDirty(false)}>保存更改</button>
          </div>
        </div>
      )}
      <div style={{ display: 'grid', gridTemplateColumns: `${ratio}% 6px minmax(0,1fr)`, minHeight: 112 }}>
        <div style={{ padding: 12, background: 'var(--u-surface-2)' }}>
          <b style={{ fontSize: 12 }}>主列表 ({ratio}%)</b>
          <div className="uni-muted" style={{ marginTop: 4 }}>拖动分割条或调节比例：</div>
          <input
            type="range"
            min={25}
            max={55}
            value={ratio}
            onChange={(e) => setRatio(Number(e.target.value))}
            style={{ width: '100%', marginTop: 8 }}
          />
        </div>
        <div style={{ background: 'var(--u-line)', cursor: 'col-resize' }} />
        <div style={{ padding: 12 }} className="uni-stack">
          <b style={{ fontSize: 12 }}>从详情编辑区</b>
          <input
            className="uni-input sm"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setDirty(true)
            }}
          />
        </div>
      </div>
    </div>
  )
}
