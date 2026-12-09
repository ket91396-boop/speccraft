import { useState } from 'react'
import { ChevronDown, ChevronRight, Pause, Play, RefreshCw, Sparkles } from 'lucide-react'

const AI_STREAM_TEXT =
  '根因定位：10:14–10:18 订单支付连接池出现 3 次瞬时超时（峰值 1,420ms），建议扩容只读实例连接上限并开启慢 SQL 熔断。'

/* 01 悬浮抽屉 */
export function FloatingDrawerDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div className="mini-drawer-stage">
        <div style={{ padding: 12, fontSize: 12, color: 'var(--ink-3)' }}>主工作区内容</div>
        <div className={`mini-drawer-panel ${open ? 'show' : ''}`}>
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <b style={{ fontSize: 12.5 }}>详情配置抽屉</b>
            <span className="tag ok" style={{ height: 20, fontSize: 11 }}>.is-top</span>
          </div>
          <div className="hint">四周留缝 10px · 20px 圆角 · 0.28s</div>
        </div>
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn sm" onClick={() => setOpen((v) => !v)}>
          <Play className="i" />
          <span>{open ? '收起抽屉' : '滑入抽屉'}</span>
        </button>
      </div>
    </div>
  )
}

/* 02 列表交错渐显 */
export function StaggerListDemo() {
  const [seed, setSeed] = useState(1)
  const items = [
    { name: '支付网关连接池告警已恢复', time: '10:18:04', tag: '已恢复', cls: 'ok' },
    { name: '订单库慢 SQL 采样策略下发', time: '10:16:29', tag: '已生效', cls: 'brand' },
    { name: '华东节点 CPU 利用率波动提醒', time: '10:14:11', tag: '警告', cls: 'warn' }
  ]
  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div
        key={seed}
        style={{ border: '1px solid var(--line-2)', borderRadius: 10, overflow: 'hidden', background: 'var(--surface)' }}
      >
        {items.map((it, idx) => (
          <div
            key={it.name}
            className="compact-row sc-stagger-row"
            style={{ height: 34, fontSize: 12, '--idx': idx } as React.CSSProperties}
          >
            <span className={`tag ${it.cls}`} style={{ height: 19, padding: '0 7px', fontSize: 10.5 }}>
              {it.tag}
            </span>
            <span className="cr-title">{it.name}</span>
            <span className="cr-num" style={{ minWidth: 56 }}>{it.time}</span>
          </div>
        ))}
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn sm" onClick={() => setSeed((s) => s + 1)}>
          <RefreshCw className="i" />
          <span>重放交错入场</span>
        </button>
      </div>
    </div>
  )
}

/* 03 共享元素卡片展开 */
export function MorphingCardDemo() {
  const [expanded, setExpanded] = useState(false)
  return (
    <div
      style={{
        border: `1px solid ${expanded ? 'var(--brand-line)' : 'var(--line)'}`,
        borderRadius: 12,
        background: 'var(--surface)',
        padding: '12px 14px',
        boxShadow: expanded ? 'var(--shadow-lg)' : 'var(--sh-sm)',
        transition: 'border-color .22s ease, box-shadow .24s ease'
      }}
    >
      <div className="row" style={{ justifyContent: 'space-between', gap: 10 }}>
        <div>
          <b style={{ fontSize: 13 }}>核心接口 SLA 自动熔断</b>
          <div className="hint">错误率 &gt; 5% 时自动切换备用节点</div>
        </div>
        <button
          type="button"
          className={`btn sm ${expanded ? '' : 'primary'}`}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? '收起' : '展开详情'}
        </button>
      </div>

      <div className={`sc-acc-grid ${expanded ? 'open' : ''}`}>
        <div className="sc-acc-inner">
          <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--line-2)', fontSize: 12, color: 'var(--ink-2)' }}>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
              <span>连续异常周期：3 分钟</span>
              <span className="mono">阈值：5.0%</span>
            </div>
            <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
              <span className="tag brand">负责人：王敏</span>
              <span className="tag ok">已关联企微群</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* 04 Grid 0fr->1fr 丝滑折叠 */
export function SmoothAccordionDemo() {
  const [openIdx, setOpenIdx] = useState<number>(0)
  const sections = [
    { title: '高级静默与去重窗口', body: '同一告警指纹在 15 分钟内合并通知，避免值班群被连续刷屏。' },
    { title: '外部工单系统联动', body: '故障持续超过 20 分钟自动同步创建 Jira 值班工单并附带最近日志上下文。' }
  ]
  return (
    <div className="section-stack" style={{ gap: 8 }}>
      {sections.map((sec, idx) => {
        const isOpen = openIdx === idx
        return (
          <div key={sec.title} className="collapse-box">
            <button
              type="button"
              className="collapse-trigger"
              style={{ padding: '9px 12px', fontSize: 12.5 }}
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
            >
              <span>{sec.title}</span>
              {isOpen ? <ChevronDown className="i" /> : <ChevronRight className="i" />}
            </button>
            <div className={`sc-acc-grid ${isOpen ? 'open' : ''}`}>
              <div className="sc-acc-inner">
                <div style={{ padding: '9px 12px', fontSize: 12, color: 'var(--ink-2)', borderTop: '1px solid var(--line-2)' }}>
                  {sec.body}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* 05 流光描边卡片 */
export function BorderBeamDemo() {
  const [active, setActive] = useState(true)
  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div className="sc-beam-outer">
        {active && <div className="sc-beam-runner" aria-hidden="true" />}
        <div className="sc-beam-inner">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
            <b style={{ fontSize: 13 }}>实时异常巡检任务</b>
            <span className="tag brand">{active ? '流光运行中' : '已暂停'}</span>
          </div>
          <div className="hint">1.5px 描边弧光沿容器圆角平滑巡航，随主题 var(--brand) 变色</div>
        </div>
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn sm" onClick={() => setActive((v) => !v)}>
          {active ? <Pause className="i" /> : <Play className="i" />}
          <span>{active ? '暂停流光' : '开启流光'}</span>
        </button>
      </div>
    </div>
  )
}

/* 06 鼠标跟随聚光灯 */
export function SpotlightCardDemo() {
  const [pos, setPos] = useState({ x: 50, y: 50, inside: false })
  return (
    <div
      className="sc-spot-card"
      style={{ '--mx': `${pos.x}%`, '--my': `${pos.y}%` } as React.CSSProperties}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPos({
          x: Math.round(((e.clientX - r.left) / r.width) * 100),
          y: Math.round(((e.clientY - r.top) / r.height) * 100),
          inside: true
        })
      }}
      onMouseLeave={() => setPos((p) => ({ ...p, inside: false }))}
    >
      <div className="sc-spot-glow" style={{ opacity: pos.inside ? 1 : 0.35 }} />
      <b style={{ display: 'block', fontSize: 13.5, marginBottom: 4, position: 'relative' }}>
        移动鼠标体验聚光灯跟踪
      </b>
      <span className="hint" style={{ position: 'relative' }}>
        径向光斑自动读取 var(--brand-ring)，移出卡片后柔顺淡出
      </span>
    </div>
  )
}

/* 07 3D 透视跟手倾斜 */
export function Tilted3DCardDemo() {
  const [rot, setRot] = useState({ rx: 0, ry: 0 })
  return (
    <div
      className="sc-tilt-wrap"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width - 0.5
        const py = (e.clientY - r.top) / r.height - 0.5
        setRot({
          rx: Number((-py * 10).toFixed(2)),
          ry: Number((px * 10).toFixed(2))
        })
      }}
      onMouseLeave={() => setRot({ rx: 0, ry: 0 })}
    >
      <div
        className="sc-tilt-card"
        style={{ '--rx': `${rot.rx}deg`, '--ry': `${rot.ry}deg` } as React.CSSProperties}
      >
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
          <b style={{ fontSize: 13 }}>SpecCraft Pro 规范包</b>
          <span className="mono hint" style={{ fontSize: 11 }}>
            ±6° 透视
          </span>
        </div>
        <div className="hint">指针移入实时计算旋转矢量，移出后平滑归零复位</div>
      </div>
    </div>
  )
}

/* 08 AI 智能光晕卡片 */
export function AiBoxCardDemo() {
  return (
    <div className="ai-box" style={{ minHeight: 118 }}>
      <div className="ah">
        <Sparkles className="i" />
        <span>智能诊断结论</span>
      </div>
      <p style={{ fontSize: 12.5, lineHeight: 1.65 }}>{AI_STREAM_TEXT}</p>
    </div>
  )
}
