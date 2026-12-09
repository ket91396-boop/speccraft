import { useState } from 'react'
import { Check, ChevronDown, ChevronRight, Maximize2, Pause, Play, RefreshCw } from 'lucide-react'

/* 17 AI 推理波纹与步骤展开 */
export function AiThoughtPulseDemo() {
  const [open, setOpen] = useState(true)
  const steps = [
    { label: '检索近 30 分钟错误率突增服务', dur: '0.4s', done: true },
    { label: '比对 10:12 发布配置变更记录', dur: '0.6s', done: true },
    { label: '汇总根因证据与回滚建议', dur: '进行中', done: false }
  ]
  return (
    <div className="collapse-box">
      <button
        type="button"
        className="collapse-trigger"
        style={{ padding: '9px 12px', fontSize: 12.5 }}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="row" style={{ gap: 8 }}>
          <span className="sc-beacon" style={{ color: 'var(--brand)', background: 'var(--brand)' }} />
          <span>推理过程 · 正在生成第 3 步</span>
        </span>
        {open ? <ChevronDown className="i" /> : <ChevronRight className="i" />}
      </button>
      {open && (
        <div className="collapse-body section-stack" style={{ padding: '10px 12px', gap: 8 }}>
          {steps.map((s) => (
            <div key={s.label} className="row" style={{ justifyContent: 'space-between', fontSize: 12 }}>
              <span className="row" style={{ gap: 8 }}>
                {s.done ? (
                  <Check style={{ width: 13, height: 13, color: 'var(--ok)' }} />
                ) : (
                  <span className="fixed-dot" style={{ background: 'var(--brand)' }} />
                )}
                <span>{s.label}</span>
              </span>
              <span className="mono hint" style={{ fontSize: 11 }}>{s.dur}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* 18 多形态极简加载器 */
export function MultiLoadersDemo() {
  const [variant, setVariant] = useState<'grid' | 'dots' | 'orbit' | 'bars'>('grid')
  return (
    <div className="section-stack" style={{ gap: 12 }}>
      <div className="row" style={{ justifyContent: 'center', minHeight: 54 }}>
        {variant === 'grid' && (
          <div className="sc-loader-grid" aria-label="点阵加载中">
            {Array.from({ length: 9 }).map((_, i) => (
              <i key={i} style={{ '--d': i % 4 } as React.CSSProperties} />
            ))}
          </div>
        )}
        {variant === 'dots' && (
          <div className="sc-loader-dots" aria-label="三点加载中">
            {[0, 1, 2].map((i) => (
              <i key={i} style={{ '--d': i } as React.CSSProperties} />
            ))}
          </div>
        )}
        {variant === 'orbit' && <div className="sc-loader-orbit" aria-label="轨道加载中" />}
        {variant === 'bars' && (
          <div className="sc-loader-bars" aria-label="波形加载中">
            {[0, 1, 2, 3].map((i) => (
              <i key={i} style={{ '--d': i } as React.CSSProperties} />
            ))}
          </div>
        )}
      </div>

      <div className="row" style={{ justifyContent: 'center' }}>
        <div className="seg">
          {[
            { id: 'grid', label: '点阵' },
            { id: 'dots', label: '跃动点' },
            { id: 'orbit', label: '轨道环' },
            { id: 'bars', label: '音律波' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={variant === item.id ? 'on' : ''}
              onClick={() => setVariant(item.id as 'grid' | 'dots' | 'orbit' | 'bars')}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* 19 Skeleton 骨架屏切换 */
export function SkeletonShimmerDemo() {
  const [loading, setLoading] = useState(true)
  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div
        style={{
          border: '1px solid var(--line)',
          borderRadius: 10,
          background: 'var(--surface)',
          padding: '12px 14px',
          minHeight: 74,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 8
        }}
      >
        {loading ? (
          <>
            <div className="sc-skel-bar" style={{ width: '48%' }} />
            <div className="sc-skel-bar" style={{ width: '88%' }} />
            <div className="sc-skel-bar" style={{ width: '66%' }} />
          </>
        ) : (
          <>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <b style={{ fontSize: 13 }}>清结算主节点运行健康</b>
              <span className="tag ok">99.98%</span>
            </div>
            <div className="hint">最近 24 小时无严重告警触发，平均延迟 18.4ms。</div>
          </>
        )}
      </div>
      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn sm" onClick={() => setLoading((v) => !v)}>
          <RefreshCw className="i" />
          <span>{loading ? '加载完成态' : '恢复骨架态'}</span>
        </button>
      </div>
    </div>
  )
}

/* 20 状态呼吸灯与告警波纹 */
export function StatusBeaconDemo() {
  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div className="row" style={{ justifyContent: 'space-between', padding: '10px 12px', borderRadius: 10, border: '1px solid var(--line)', background: 'var(--surface)' }}>
        <span className="row" style={{ gap: 10 }}>
          <span className="sc-beacon" style={{ color: 'var(--ok)', background: 'var(--ok)' }} />
          <b style={{ fontSize: 12.5 }}>华东核心集群采集链路</b>
        </span>
        <span className="tag ok">实时在线</span>
      </div>
      <div className="row" style={{ justifyContent: 'space-between', padding: '10px 12px', borderRadius: 10, border: '1px solid var(--error-line)', background: 'var(--error-bg)' }}>
        <span className="row" style={{ gap: 10 }}>
          <span className="sc-beacon" style={{ color: 'var(--error)', background: 'var(--error)' }} />
          <b style={{ fontSize: 12.5, color: 'var(--error-ink)' }}>支付回调超时告警待处理</b>
        </span>
        <span className="tag err">P1 紧急</span>
      </div>
    </div>
  )
}

/* 21 独立深色数字大屏入口预览 */
export function DarkBigscreenDemo({ onOpenBigscreen }: { onOpenBigscreen?: () => void }) {
  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div
        style={{
          borderRadius: 11,
          padding: 13,
          background:
            'radial-gradient(220px 120px at 15% 0%, var(--bs-glow-1) 0%, transparent 65%), radial-gradient(180px 120px at 90% 100%, var(--bs-glow-2) 0%, transparent 60%), var(--bs-bg)',
          color: '#D6E7F0',
          display: 'flex',
          flexDirection: 'column',
          gap: 10
        }}
      >
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span
            style={{
              fontWeight: 700,
              fontSize: 13.5,
              background: 'linear-gradient(90deg, var(--bs-title-1), var(--bs-title-2))',
              WebkitBackgroundClip: 'text',
              color: 'transparent'
            }}
          >
            核心业务全局态势大屏
          </span>
          <span className="mono" style={{ fontSize: 11, color: 'var(--bs-h3)' }}>LIVE</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 8 }}>
          <div style={{ padding: '6px 8px', borderRadius: 8, border: '1px solid var(--bs-line)', background: 'rgba(255,255,255,.04)' }}>
            <div style={{ fontSize: 10.5, color: 'var(--bs-h3)' }}>在线节点</div>
            <b className="mono" style={{ fontSize: 16, color: '#fff' }}>128</b>
          </div>
          <div style={{ padding: '6px 8px', borderRadius: 8, border: '1px solid var(--bs-line)', background: 'rgba(255,255,255,.04)' }}>
            <div style={{ fontSize: 10.5, color: 'var(--bs-h3)' }}>活动告警</div>
            <b className="mono" style={{ fontSize: 16, color: '#FF8C82' }}>3</b>
          </div>
          <div style={{ padding: '6px 8px', borderRadius: 8, border: '1px solid var(--bs-line)', background: 'rgba(255,255,255,.04)' }}>
            <div style={{ fontSize: 10.5, color: 'var(--bs-h3)' }}>可用率</div>
            <b className="mono" style={{ fontSize: 16, color: 'var(--bs-title-1)' }}>99.98%</b>
          </div>
        </div>
      </div>

      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn primary sm" onClick={onOpenBigscreen}>
          <Maximize2 className="i" />
          <span>全屏体验数字大屏</span>
        </button>
      </div>
    </div>
  )
}

/* 22 极光流动渐变背景 */
export function AuroraBgDemo() {
  return (
    <div className="sc-aurora-stage">
      <div className="sc-aurora-orb-a" aria-hidden="true" />
      <div className="sc-aurora-orb-b" aria-hidden="true" />
      <div style={{ position: 'relative', zIndex: 1 }}>
        <span className="tag brand" style={{ marginBottom: 6 }}>Aurora Ambient</span>
        <b style={{ display: 'block', fontSize: 14, marginBottom: 4 }}>低饱和双极光呼吸底景</b>
        <span className="hint">光斑引用 var(--brand) 与 var(--brand-2)，随风格实时变色</span>
      </div>
    </div>
  )
}

/* 23 双侧渐隐跑马灯 */
export function EdgeFadeMarqueeDemo() {
  const tags = [
    'TableRowActions',
    'CustomSelect · z-index 75',
    '渐进展开表单',
    '边界钳制 Tooltip',
    'Esc 优先级栈',
    'tabular-nums 等宽'
  ]
  return (
    <div className="section-stack" style={{ gap: 8 }}>
      <div className="sc-marquee-wrap">
        <div className="sc-marquee-track">
          {[...tags, ...tags].map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="chip"
              style={{ flex: 'none', pointerEvents: 'none' }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
      <div className="hint" style={{ textAlign: 'center' }}>
        鼠标悬停上方跑马灯可立即暂停阅读，移开恢复滚动
      </div>
    </div>
  )
}

/* 24 SVG 架构节点流光连线 */
export function AnimatedBeamDemo() {
  const [running, setRunning] = useState(true)
  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 90px 1fr',
          alignItems: 'center',
          gap: 4
        }}
      >
        <div style={{ padding: '10px 10px', borderRadius: 10, border: '1px solid var(--line)', background: 'var(--surface)', textAlign: 'center', fontSize: 12, fontWeight: 600 }}>
          日志采集源
        </div>
        <svg viewBox="0 0 90 28" width="90" height="28" style={{ width: '100%' }}>
          <path d="M2 14 C 30 4, 60 24, 88 14" stroke="var(--line)" strokeWidth="2" fill="none" />
          <path
            d="M2 14 C 30 4, 60 24, 88 14"
            className={`sc-beam-svg-flow ${running ? '' : 'paused'}`}
          />
        </svg>
        <div style={{ padding: '10px 10px', borderRadius: 10, border: '1px solid var(--brand-line)', background: 'var(--brand-bg)', textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--brand-d)' }}>
          告警分析引擎
        </div>
      </div>

      <div className="row" style={{ justifyContent: 'flex-end' }}>
        <button type="button" className="btn sm" onClick={() => setRunning((v) => !v)}>
          {running ? <Pause className="i" /> : <Play className="i" />}
          <span>{running ? '暂停脉冲' : '恢复脉冲'}</span>
        </button>
      </div>
    </div>
  )
}
