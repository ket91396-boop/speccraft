import { useState } from 'react'
import {
  ArrowUp,
  Bell,
  Check,
  Copy,
  Edit3,
  ExternalLink,
  Loader2,
  Plus,
  Search,
  Settings,
  Sparkles,
  Trash2,
  X
} from 'lucide-react'

export type DemoProps = { styleId: string }

export function UnifiedButtonDemo() {
  const [loading, setLoading] = useState(false)
  const [active, setActive] = useState(false)
  const [lastMsg, setLastMsg] = useState('就绪')

  const runAsync = () => {
    if (loading) return
    setLoading(true)
    setLastMsg('正在提交变更…')
    window.setTimeout(() => {
      setLoading(false)
      setLastMsg('保存成功（防连点拦截生效）')
    }, 800)
  }

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <div>
          <b>五级按钮矩阵与异步防连点</b>
          <div className="uni-muted">状态：{lastMsg}</div>
        </div>
        <button type="button" className="uni-btn uni-btn-primary sm" disabled={loading} onClick={runAsync}>
          {loading && <Loader2 style={{ width: 13, height: 13, animation: 'spin 1s linear infinite' }} />}
          <span>{loading ? '提交中…' : '异步保存'}</span>
        </button>
      </div>
      <div className="uni-row">
        <button type="button" className="uni-btn uni-btn-primary" onClick={() => setLastMsg('点击了 Primary 主钮')}>
          <Plus style={{ width: 14, height: 14 }} />
          <span>Primary 主按钮</span>
        </button>
        <button type="button" className="uni-btn" onClick={() => setLastMsg('点击了 Secondary 次按钮')}>
          次操作按钮
        </button>
        <button type="button" className="uni-btn uni-btn-ghost" onClick={() => setLastMsg('点击了 Ghost 文字钮')}>
          Ghost 文字钮
        </button>
        <button
          type="button"
          className={`uni-btn ${active ? 'uni-btn-on' : ''}`}
          onClick={() => setActive((v) => !v)}
        >
          {active ? '已激活 (On)' : '切换激活态'}
        </button>
        <button type="button" className="uni-btn uni-btn-danger" onClick={() => setLastMsg('触发危险确认前校验')}>
          <Trash2 style={{ width: 13, height: 13 }} />
          <span>危险描边</span>
        </button>
        <button type="button" className="uni-btn uni-btn-danger solid" onClick={() => setLastMsg('已执行实心危险确认')}>
          确认删除
        </button>
        <button type="button" className="uni-btn" disabled>
          禁用状态
        </button>
      </div>
    </div>
  )
}

export function UnifiedFloatButtonDemo() {
  const [open, setOpen] = useState(true)
  const [extended, setExtended] = useState(true)
  const [actionLog, setActionLog] = useState('点击右下角悬浮组展开/触发快捷动作')

  return (
    <div
      className="uni-card"
      style={{ position: 'relative', minHeight: 168, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <div>
        <div className="uni-between" style={{ marginBottom: 8 }}>
          <b>FloatButton / Extended FAB 悬浮容器</b>
          <div className="uni-seg">
            <button type="button" className={extended ? 'on' : ''} onClick={() => setExtended(true)}>Extended</button>
            <button type="button" className={!extended ? 'on' : ''} onClick={() => setExtended(false)}>Icon</button>
          </div>
        </div>
        <div className="uni-subcard">{actionLog}</div>
      </div>

      <div style={{ position: 'relative', height: 84 }}>
        <div style={{ position: 'absolute', right: 4, bottom: 4, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
          {open && (
            <div className="uni-row" style={{ gap: 6 }}>
              <button type="button" className="uni-btn sm" onClick={() => setActionLog('已触发「回到顶部」滚动锚定')}>
                <ArrowUp style={{ width: 13, height: 13 }} />
                <span>顶部</span>
              </button>
              <button type="button" className="uni-btn sm" onClick={() => setActionLog('已打开「智能客服工单」')}>
                <Bell style={{ width: 13, height: 13 }} />
                <span>工单</span>
              </button>
            </div>
          )}
          <button
            type="button"
            className="uni-btn uni-btn-primary"
            style={{
              borderRadius: extended ? 'var(--u-r-btn)' : 999,
              minWidth: extended ? 116 : 42,
              width: extended ? 'auto' : 42,
              height: 40,
              padding: extended ? '0 14px' : 0
            }}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X style={{ width: 15, height: 15 }} /> : <Plus style={{ width: 15, height: 15 }} />}
            {extended && <span>{open ? '收起菜单' : '快速新建'}</span>}
          </button>
        </div>
      </div>
    </div>
  )
}

export function UnifiedTypographyDemo() {
  const [tabular, setTabular] = useState(true)
  const [title, setTitle] = useState('核心交易网关 · 华东主集群')
  const [editing, setEditing] = useState(false)
  const [copied, setCopied] = useState(false)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <div className="uni-row">
          {editing ? (
            <input
              className="uni-input sm"
              style={{ width: 240 }}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => setEditing(false)}
              onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
              autoFocus
            />
          ) : (
            <b style={{ fontSize: 15, color: 'var(--u-ink)' }}>{title}</b>
          )}
          <button type="button" className="uni-btn uni-btn-ghost sm" onClick={() => setEditing((v) => !v)}>
            <Edit3 style={{ width: 13, height: 13 }} />
          </button>
        </div>
        <label className="uni-row" style={{ cursor: 'pointer', fontSize: 12 }}>
          <button
            type="button"
            className={`uni-switch ${tabular ? 'on' : ''}`}
            aria-label="切换等宽数字"
            onClick={() => setTabular((v) => !v)}
          />
          <span>tabular-nums</span>
        </label>
      </div>

      <div className="uni-ink2">二级正文说明（--ink-2）：用于段落、表单标签与卡片副文本。</div>
      <div className="uni-muted">三级弱灰辅助（--ink-3）：2026-12-05 00:34:18 · 节点 us-east-1</div>

      <div
        className="uni-subcard uni-between uni-mono"
        style={{ fontVariantNumeric: tabular ? 'tabular-nums' : 'normal', fontSize: 12.5 }}
      >
        <span>11,111.08 ms / 99,888.42 ms</span>
        <button
          type="button"
          className="uni-btn sm"
          onClick={() => {
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1400)
          }}
        >
          {copied ? <Check style={{ width: 12, height: 12 }} /> : <Copy style={{ width: 12, height: 12 }} />}
          <span>{copied ? '已复制' : '复制指标'}</span>
        </button>
      </div>
    </div>
  )
}

export function UnifiedLinkDemo() {
  const [clicks, setClicks] = useState(0)
  return (
    <div className="uni-card uni-stack">
      <b>语义链接、外链标识与状态对比</b>
      <div className="uni-row" style={{ gap: 16 }}>
        <a
          href="#link-demo"
          onClick={(e) => {
            e.preventDefault()
            setClicks((c) => c + 1)
          }}
          style={{ color: 'var(--u-brand-d)', textDecoration: 'underline', textUnderlineOffset: 3, fontWeight: 500 }}
        >
          标准内联跳转 ({clicks})
        </a>
        <a
          href="#link-ext"
          onClick={(e) => {
            e.preventDefault()
            setClicks((c) => c + 1)
          }}
          style={{ color: 'var(--u-brand-d)', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 500 }}
        >
          <span>查看接口文档</span>
          <ExternalLink style={{ width: 12, height: 12 }} />
        </a>
        <a
          href="#link-muted"
          onClick={(e) => {
            e.preventDefault()
            setClicks((c) => c + 1)
          }}
          style={{ color: 'var(--u-ink-2)', textDecoration: 'underline', textUnderlineOffset: 3 }}
        >
          弱化次要链接
        </a>
        <span style={{ color: 'var(--u-ink-3)', opacity: 0.5, cursor: 'not-allowed', textDecoration: 'underline' }}>
          禁用状态链接
        </span>
      </div>
    </div>
  )
}

export function UnifiedIconBadgeDemo() {
  const [unread, setUnread] = useState(104)
  return (
    <div className="uni-card uni-between">
      <div className="uni-row" style={{ gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          {[
            { ch: '王', bg: 'var(--u-brand)' },
            { ch: '李', bg: 'var(--u-info)' },
            { ch: '陈', bg: 'var(--u-ok)' }
          ].map((a, idx) => (
            <span
              key={a.ch}
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: a.bg,
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                fontSize: 12,
                fontWeight: 600,
                border: '2px solid var(--u-surface)',
                marginLeft: idx === 0 ? 0 : -8
              }}
            >
              {a.ch}
            </span>
          ))}
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: 'var(--u-fill)',
              color: 'var(--u-ink-2)',
              display: 'grid',
              placeItems: 'center',
              fontSize: 11,
              fontWeight: 600,
              border: '2px solid var(--u-surface)',
              marginLeft: -8
            }}
          >
            +6
          </span>
        </div>

        <div style={{ position: 'relative', display: 'inline-flex' }}>
          <button type="button" className="uni-btn sm" onClick={() => setUnread((n) => Math.max(0, n - 8))}>
            <Bell style={{ width: 13, height: 13 }} />
            <span>告警通知</span>
          </button>
          {unread > 0 && (
            <span
              style={{
                position: 'absolute',
                top: -6,
                right: -8,
                minWidth: 18,
                height: 18,
                padding: '0 5px',
                borderRadius: 999,
                background: 'var(--u-err)',
                color: '#fff',
                fontSize: 10,
                fontWeight: 700,
                display: 'grid',
                placeItems: 'center',
                border: '2px solid var(--u-surface)'
              }}
            >
              {unread > 99 ? '99+' : unread}
            </span>
          )}
        </div>
      </div>

      <button type="button" className="uni-btn sm" onClick={() => setUnread(104)}>重置角标</button>
    </div>
  )
}

export function UnifiedTagChipDemo() {
  const [chips, setChips] = useState(['prod-east', 'pay-gateway', 'P0告警'])
  const [draft, setDraft] = useState('')
  const [selected, setSelected] = useState<string[]>(['B2B'])

  const toggle = (name: string) =>
    setSelected((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]))

  return (
    <div className="uni-card uni-stack">
      <div className="uni-row">
        <span className="uni-tag ok">● 正常运行</span>
        <span className="uni-tag warn">● 阈值预警</span>
        <span className="uni-tag err">● 实例异常</span>
        <span className="uni-tag info">● 灰度中</span>
        <span className="uni-tag brand">主题高亮</span>
      </div>
      <div className="uni-row">
        {['B2B', 'AI 原生', '金融对账', 'SaaS'].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`uni-chip ${selected.includes(cat) ? 'on' : ''}`}
            onClick={() => toggle(cat)}
          >
            {selected.includes(cat) ? '✓ ' : ''}{cat}
          </button>
        ))}
      </div>
      <div className="uni-row">
        {chips.map((c) => (
          <span key={c} className="uni-tag brand">
            <span>{c}</span>
            <button
              type="button"
              style={{ border: 0, background: 'none', color: 'inherit', cursor: 'pointer', padding: 0, lineHeight: 1 }}
              onClick={() => setChips((prev) => prev.filter((x) => x !== c))}
            >
              ×
            </button>
          </span>
        ))}
        <input
          className="uni-input sm"
          style={{ width: 130 }}
          placeholder="回车添加标签…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && draft.trim()) {
              if (!chips.includes(draft.trim())) setChips((p) => [...p, draft.trim()])
              setDraft('')
            }
          }}
        />
      </div>
    </div>
  )
}

export function UnifiedDividerSpaceDemo() {
  const [gap, setGap] = useState<6 | 12 | 20>(12)
  const [dashed, setDashed] = useState(false)
  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>结构分隔与间距密度</b>
        <div className="uni-row">
          <div className="uni-seg">
            {([6, 12, 20] as const).map((g) => (
              <button key={g} type="button" className={gap === g ? 'on' : ''} onClick={() => setGap(g)}>
                {g}px
              </button>
            ))}
          </div>
          <button type="button" className={`uni-btn sm ${dashed ? 'uni-btn-on' : ''}`} onClick={() => setDashed((v) => !v)}>
            {dashed ? '虚线' : '实线'}
          </button>
        </div>
      </div>

      <div className={`uni-divider ${dashed ? 'dashed' : ''}`}>基础配置区</div>
      <div style={{ display: 'flex', gap, flexWrap: 'wrap' }}>
        <div className="uni-subcard" style={{ flex: 1, minWidth: 90 }}>表面层 A</div>
        <div className="uni-subcard" style={{ flex: 1, minWidth: 90 }}>表面层 B</div>
        <div className="uni-subcard" style={{ flex: 1, minWidth: 90 }}>表面层 C</div>
      </div>
    </div>
  )
}

export function UnifiedKbdActionDemo() {
  const [lastKey, setLastKey] = useState('按下或点击右侧工具图标测试反馈')
  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <div className="uni-row">
          <span className="uni-ink2">全局命令面板</span>
          <span className="uni-kbd">⌘</span>
          <span className="uni-kbd">K</span>
          <span className="uni-muted">/</span>
          <span className="uni-kbd">Shift</span>
          <span className="uni-kbd">P</span>
        </div>
        <div className="uni-row" style={{ gap: 4 }}>
          <button type="button" className="uni-btn sm" style={{ width: 28, padding: 0 }} title="搜索" onClick={() => setLastKey('触发：快捷搜索')}>
            <Search style={{ width: 13, height: 13 }} />
          </button>
          <button type="button" className="uni-btn sm" style={{ width: 28, padding: 0 }} title="新建" onClick={() => setLastKey('触发：新建配置')}>
            <Plus style={{ width: 13, height: 13 }} />
          </button>
          <button type="button" className="uni-btn sm" style={{ width: 28, padding: 0 }} title="设置" onClick={() => setLastKey('触发：系统设置')}>
            <Settings style={{ width: 13, height: 13 }} />
          </button>
        </div>
      </div>
      <div className="uni-subcard">{lastKey}</div>
    </div>
  )
}

export function UnifiedBorderBeamDemo() {
  const [paused, setPaused] = useState(false)
  const [upgraded, setUpgraded] = useState(false)
  return (
    <div className={`uni-beam-wrap ${paused ? 'paused' : ''}`}>
      <div className="uni-beam-inner uni-between">
        <div>
          <div className="uni-row" style={{ marginBottom: 4 }}>
            <Sparkles style={{ width: 15, height: 15, color: 'var(--u-brand)' }} />
            <b>AI 深度诊断包 · 边界流光引导</b>
            <span className="uni-tag brand">{paused ? '已暂停' : '流光运行中'}</span>
          </div>
          <div className="uni-muted">动画严格限定于 2px 外边界层，内层文字区域保持稳态高可读。</div>
        </div>
        <div className="uni-row">
          <button type="button" className="uni-btn sm" onClick={() => setPaused((v) => !v)}>
            {paused ? '恢复流光' : '暂停动画'}
          </button>
          <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setUpgraded((v) => !v)}>
            {upgraded ? '✓ 已启用' : '立即升级'}
          </button>
        </div>
      </div>
    </div>
  )
}
