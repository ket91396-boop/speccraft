import { useEffect, useState } from 'react'
import { Pause, RefreshCw } from 'lucide-react'
import { useToast } from '../ToastProvider'

/* 09 磁吸微反馈按钮 */
export function MagneticButtonDemo() {
  const { showToast } = useToast()
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  return (
    <div
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 100 }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 10
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 10
        setOffset({
          x: Math.max(-5, Math.min(5, Number(dx.toFixed(1)))),
          y: Math.max(-5, Math.min(5, Number(dy.toFixed(1))))
        })
      }}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <button
        type="button"
        className="btn primary sc-mag-btn"
        style={{ '--tx': `${offset.x}px`, '--ty': `${offset.y}px` } as React.CSSProperties}
        onClick={() => showToast('磁吸按钮已触发')}
      >
        悬停体验磁吸微移 (±5px)
      </button>
    </div>
  )
}

/* 10 流光扫光主按钮 */
export function ShimmerCtaDemo() {
  const { showToast } = useToast()
  return (
    <div className="row" style={{ justifyContent: 'center', gap: 12, minHeight: 90 }}>
      <button
        type="button"
        className="btn primary sc-btn-shimmer"
        onClick={() => showToast('已触发唯一高光主操作')}
      >
        一键合成开局 Prompt
      </button>
      <button type="button" className="btn">
        次级中性按钮
      </button>
    </div>
  )
}

/* 11 弹性开关、分段控件与滑块 */
export function SpringControlsDemo() {
  const [segMode, setSegMode] = useState<'realtime' | 'hour' | 'day'>('realtime')
  const [switchOn, setSwitchOn] = useState(true)
  const [sliderVal, setSliderVal] = useState(64)

  return (
    <div className="section-stack" style={{ gap: 12 }}>
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <div className="seg">
          <button
            type="button"
            className={segMode === 'realtime' ? 'on' : ''}
            onClick={() => setSegMode('realtime')}
          >
            实时
          </button>
          <button
            type="button"
            className={segMode === 'hour' ? 'on' : ''}
            onClick={() => setSegMode('hour')}
          >
            按小时
          </button>
          <button
            type="button"
            className={segMode === 'day' ? 'on' : ''}
            onClick={() => setSegMode('day')}
          >
            按天
          </button>
        </div>

        <div className="row" style={{ gap: 8 }}>
          <span className="hint">{switchOn ? '已开启' : '已关闭'}</span>
          <button
            type="button"
            role="switch"
            aria-checked={switchOn}
            aria-label="弹性开关"
            className={`switch ${switchOn ? 'on' : ''}`}
            onClick={() => setSwitchOn((v) => !v)}
          />
        </div>
      </div>

      <div>
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 5 }}>
          <span className="hint">采样保留阈值</span>
          <b className="mono" style={{ fontSize: 12 }}>{sliderVal}%</b>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={sliderVal}
          aria-label="采样阈值"
          className="slider"
          style={{ '--p': `${sliderVal}%` } as React.CSSProperties}
          onChange={(e) => setSliderVal(Number(e.target.value))}
        />
      </div>
    </div>
  )
}

/* 12 微压按钮 + 异步进度 Toast 闭环 */
export function AsyncProgressToastDemo() {
  const { showToast } = useToast()
  const [progress, setProgress] = useState(0)
  const [running, setRunning] = useState(false)

  const trigger = () => {
    if (running) return
    setRunning(true)
    setProgress(15)
    ;[38, 72, 100].forEach((pct, idx) => {
      window.setTimeout(() => {
        setProgress(pct)
        if (pct === 100) {
          setRunning(false)
          showToast('配置下发完成，已同步至 12 个节点')
        }
      }, (idx + 1) * 240)
    })
  }

  return (
    <div className="section-stack" style={{ gap: 12 }}>
      <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
        <button type="button" className="btn primary sm" disabled={running} onClick={trigger}>
          {running ? '正在下发配置…' : '触发异步配置下发'}
        </button>
        <button
          type="button"
          className="btn sm"
          onClick={() => showToast('已保存草稿，可在变更记录恢复')}
        >
          仅触发 Toast
        </button>
      </div>
      <div>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span className="hint">执行进度</span>
          <span className="mono" style={{ fontSize: 12 }}>{progress}%</span>
        </div>
        <div className="prog" style={{ marginBottom: 0 }}>
          <i style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  )
}

/* 13 等宽数字平滑滚动计数 */
export function NumberTickerDemo() {
  const targets = [1284, 3862, 940]
  const [idx, setIdx] = useState(0)
  const [display, setDisplay] = useState(targets[0])

  useEffect(() => {
    const target = targets[idx]
    const start = display
    if (start === target) return
    const startTs = performance.now()
    const duration = 560
    let raf = 0

    const tick = (now: number) => {
      const p = Math.min(1, (now - startTs) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(Math.round(start + (target - start) * eased))
      if (p < 1) {
        raf = window.requestAnimationFrame(tick)
      }
    }
    raf = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx])

  return (
    <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
      <div>
        <div className="hint">实时吞吐指标（tabular-nums）</div>
        <div className="kpi-mini" style={{ marginBottom: 0 }}>
          {display.toLocaleString()}
          <span>条/秒</span>
        </div>
      </div>
      <button type="button" className="btn sm" onClick={() => setIdx((i) => (i + 1) % targets.length)}>
        <RefreshCw className="i" />
        <span>切换目标值</span>
      </button>
    </div>
  )
}

/* 14 思考态扫光文字 */
export function TextShimmerDemo() {
  const [thinking, setThinking] = useState(true)
  return (
    <div className="row" style={{ justifyContent: 'space-between', gap: 12 }}>
      <div style={{ flex: 1 }}>
        {thinking ? (
          <div className="sc-text-shimmer">正在跨节点检索近 30 分钟慢查询索引…</div>
        ) : (
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--ink)' }}>
            已完成 3 份日志分片检索，命中 14 条关键记录
          </div>
        )}
      </div>
      <button type="button" className="btn sm" onClick={() => setThinking((v) => !v)}>
        {thinking ? '切换完成态' : '恢复思考态'}
      </button>
    </div>
  )
}

/* 15 字符解码揭示 */
export function TextScrambleDemo() {
  const phrases = ['PROD-EAST-01 · HEALTHY', 'SPEC-CRAFT · VERIFIED', 'GATEWAY-SLA · 99.98%']
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%-*'
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [text, setText] = useState(phrases[0])

  const trigger = () => {
    const nextIdx = (phraseIdx + 1) % phrases.length
    setPhraseIdx(nextIdx)
    const target = phrases[nextIdx]
    let step = 0
    const timer = window.setInterval(() => {
      step += 1
      const locked = Math.floor((step / 14) * target.length)
      const next = target
        .split('')
        .map((ch, i) => {
          if (ch === ' ' || i < locked) return ch
          return chars[Math.floor(Math.random() * chars.length)]
        })
        .join('')
      setText(next)
      if (step >= 14) {
        window.clearInterval(timer)
        setText(target)
      }
    }, 32)
  }

  return (
    <div className="row" style={{ justifyContent: 'space-between', gap: 10 }}>
      <div
        className="mono"
        style={{
          fontSize: 14,
          fontWeight: 650,
          padding: '8px 12px',
          borderRadius: 9,
          border: '1px solid var(--line)',
          background: 'var(--surface)',
          flex: 1
        }}
      >
        {text}
      </div>
      <button type="button" className="btn sm" onClick={trigger}>
        <RefreshCw className="i" />
        <span>触发解码</span>
      </button>
    </div>
  )
}

/* 16 AI 流式逐字输出与中断 */
const STREAM_SAMPLE =
  '已为您比对近 1 小时支付链路日志：10:14 起网关连接池出现短时排队，建议把最大连接数从 64 调至 96 并开启超时自动降级。'

export function TypewriterStreamDemo() {
  const [len, setLen] = useState(STREAM_SAMPLE.length)
  const [streaming, setStreaming] = useState(false)

  useEffect(() => {
    if (!streaming) return
    if (len >= STREAM_SAMPLE.length) {
      setStreaming(false)
      return
    }
    const timer = window.setTimeout(() => {
      setLen((n) => Math.min(STREAM_SAMPLE.length, n + 3))
    }, 32)
    return () => window.clearTimeout(timer)
  }, [streaming, len])

  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div
        style={{
          padding: '10px 12px',
          borderRadius: 10,
          border: '1px solid var(--line)',
          background: 'var(--surface)',
          fontSize: 12.5,
          lineHeight: 1.65,
          minHeight: 68
        }}
      >
        <span>{STREAM_SAMPLE.slice(0, len)}</span>
        {streaming && <span className="sc-stream-caret" aria-hidden="true" />}
      </div>
      <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
        {streaming ? (
          <button type="button" className="btn danger sm" onClick={() => setStreaming(false)}>
            <Pause className="i" />
            <span>停止生成</span>
          </button>
        ) : (
          <button
            type="button"
            className="btn sm"
            onClick={() => {
              setLen(0)
              setStreaming(true)
            }}
          >
            <RefreshCw className="i" />
            <span>重放流式输出</span>
          </button>
        )}
      </div>
    </div>
  )
}
