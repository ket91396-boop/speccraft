import { useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { CustomSelect } from '../../components/CustomSelect'

interface BarPoint {
  time: string
  total: number
  isPeak?: boolean
  breakdown: string
}

const CHART_SERIES: Record<string, { label: string; points: BarPoint[] }> = {
  all: {
    label: '全部系统（4 个集群） · 最近 24 小时',
    points: [
      { time: '00:00', total: 24, breakdown: '交易 12 · 支付 8 · 账户 4' },
      { time: '02:00', total: 19, breakdown: '交易 9 · 支付 6 · 账户 4' },
      { time: '04:00', total: 16, breakdown: '交易 8 · 支付 5 · 账户 3' },
      { time: '06:00', total: 31, breakdown: '交易 15 · 支付 11 · 账户 5' },
      { time: '08:00', total: 54, breakdown: '交易 28 · 支付 16 · 账户 10' },
      { time: '10:00', total: 88, isPeak: true, breakdown: '交易 42 · 支付 34 · 账户 12' },
      { time: '12:00', total: 63, breakdown: '交易 31 · 支付 21 · 账户 11' },
      { time: '14:00', total: 72, breakdown: '交易 35 · 支付 24 · 账户 13' },
      { time: '16:00', total: 68, breakdown: '交易 33 · 支付 23 · 账户 12' },
      { time: '18:00', total: 51, breakdown: '交易 25 · 支付 16 · 账户 10' },
      { time: '20:00', total: 42, breakdown: '交易 20 · 支付 14 · 账户 8' },
      { time: '22:00', total: 36, breakdown: '交易 18 · 支付 11 · 账户 7' }
    ]
  },
  payment: {
    label: '核心支付系统 · 最近 24 小时',
    points: [
      { time: '00:00', total: 8, breakdown: '网关 5 · 清算 3' },
      { time: '02:00', total: 6, breakdown: '网关 4 · 清算 2' },
      { time: '04:00', total: 5, breakdown: '网关 3 · 清算 2' },
      { time: '06:00', total: 11, breakdown: '网关 7 · 清算 4' },
      { time: '08:00', total: 16, breakdown: '网关 10 · 清算 6' },
      { time: '10:00', total: 34, isPeak: true, breakdown: '网关 21 · 清算 13' },
      { time: '12:00', total: 21, breakdown: '网关 13 · 清算 8' },
      { time: '14:00', total: 24, breakdown: '网关 15 · 清算 9' },
      { time: '16:00', total: 23, breakdown: '网关 14 · 清算 9' },
      { time: '18:00', total: 16, breakdown: '网关 10 · 清算 6' },
      { time: '20:00', total: 14, breakdown: '网关 9 · 清算 5' },
      { time: '22:00', total: 11, breakdown: '网关 7 · 清算 4' }
    ]
  }
}

const DONUT_SLICES = [
  { name: '正常采集', count: 148, color: 'var(--ok)' },
  { name: '警告波动', count: 24, color: 'var(--warn)' },
  { name: '错误异常', count: 12, color: 'var(--error)' }
]

export function ChartVerifyLab() {
  const [selectedObj, setSelectedObj] = useState<'all' | 'payment'>('all')
  const chartBoxRef = useRef<HTMLDivElement | null>(null)
  const [barTip, setBarTip] = useState<{
    left: number
    top: number
    point: BarPoint
  } | null>(null)

  const [donutTip, setDonutTip] = useState<{
    name: string
    count: number
    pct: string
  } | null>(null)

  const activeSeries = CHART_SERIES[selectedObj]
  const maxVal = useMemo(
    () => Math.max(...activeSeries.points.map((p) => p.total), 1),
    [activeSeries]
  )

  const donutTotal = DONUT_SLICES.reduce((acc, s) => acc + s.count, 0)

  const handleBarHover = (e: React.MouseEvent<HTMLDivElement>, point: BarPoint) => {
    const box = chartBoxRef.current
    if (!box) return
    const rect = box.getBoundingClientRect()
    const tipWidth = 216
    const tipHeight = 74
    const rawX = e.clientX - rect.left - tipWidth / 2
    const rawY = e.clientY - rect.top - tipHeight - 10
    // 严格钳制在 .bc 容器边界内，绝不飘出卡片上方或两侧
    const clampedX = Math.max(4, Math.min(rect.width - tipWidth - 4, rawX))
    const clampedY = Math.max(4, Math.min(rect.height - tipHeight - 4, rawY))
    setBarTip({ left: clampedX, top: clampedY, point })
  }

  return (
    <div className="section-stack">
      <div className="g2" style={{ marginBottom: 0 }}>
        {/* 柱状图 + 对象筛选 + 边界钳制 Tooltip */}
        <div className="card">
          <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h3>异常日志分布看板</h3>
              <div className="hint" style={{ marginTop: 2 }}>
                {activeSeries.label}
              </div>
            </div>
            <div style={{ width: 170 }}>
              <CustomSelect
                ariaLabel="切换图表统计对象"
                size="sm"
                value={selectedObj}
                onChange={(v) => setSelectedObj(v as 'all' | 'payment')}
                options={[
                  { value: 'all', label: '全部系统' },
                  { value: 'payment', label: '核心支付系统' }
                ]}
              />
            </div>
          </div>

          <div className="card-b">
            <div
              ref={chartBoxRef}
              className="dash-bars"
              style={{ position: 'relative' }}
              onMouseLeave={() => setBarTip(null)}
            >
              <div className="bc" style={{ height: 'calc(100% - 24px)', alignItems: 'flex-end' }}>
                {activeSeries.points.map((pt) => {
                  const hPct = Math.max(12, Math.round((pt.total / maxVal) * 100))
                  return (
                    <div
                      key={pt.time}
                      className="bc-c"
                      onMouseMove={(e) => handleBarHover(e, pt)}
                    >
                      <i
                        style={{
                          height: `${hPct}%`,
                          background: pt.isPeak ? 'var(--error)' : 'var(--brand)'
                        }}
                      />
                    </div>
                  )
                })}
              </div>

              {/* 横轴只标 5 个刻度（头、1/4、中、3/4、尾） */}
              <div className="axis">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>22:00</span>
              </div>

              {barTip && (
                <div
                  className="tip"
                  style={{
                    display: 'block',
                    position: 'absolute',
                    left: `${barTip.left}px`,
                    top: `${barTip.top}px`,
                    width: 216
                  }}
                >
                  <b>
                    {selectedObj === 'all' ? '全部系统' : '核心支付系统'} · 异常量
                  </b>
                  <div>
                    <em>时间</em>
                    <span>{barTip.point.time}</span>
                  </div>
                  <div>
                    <em>合计</em>
                    <span>{barTip.point.total} 条</span>
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,.72)', marginTop: 2 }}>
                    {barTip.point.breakdown}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 环形图中心紧挨 + 迷你 KPI */}
        <div className="section-stack">
          <div className="card">
            <div className="card-h" style={{ justifyContent: 'space-between' }}>
              <h3>节点健康分布（中心数字紧挨居中）</h3>
              {donutTip && (
                <span className="tag brand">
                  {donutTip.name} · {donutTip.count}（{donutTip.pct}%）
                </span>
              )}
            </div>
            <div className="card-b">
              <div className="row-b" style={{ justifyContent: 'space-around' }}>
                <div className="donut" style={{ width: 132, height: 132 }}>
                  <svg viewBox="0 0 36 36">
                    {(() => {
                      let offset = 25
                      return DONUT_SLICES.map((slice) => {
                        const pct = (slice.count / donutTotal) * 100
                        const dashArray = `${pct} ${100 - pct}`
                        const curOffset = offset
                        offset -= pct
                        return (
                          <circle
                            key={slice.name}
                            cx="18"
                            cy="18"
                            r="15.915"
                            fill="transparent"
                            stroke={slice.color}
                            strokeWidth="3.8"
                            strokeDasharray={dashArray}
                            strokeDashoffset={curOffset}
                            style={{ cursor: 'pointer', transition: 'stroke-width .12s' }}
                            onMouseEnter={() =>
                              setDonutTip({
                                name: slice.name,
                                count: slice.count,
                                pct: pct.toFixed(1)
                              })
                            }
                            onMouseLeave={() => setDonutTip(null)}
                          />
                        )
                      })
                    })()}
                  </svg>
                  <div className="dc">
                    <span>{donutTotal}</span>
                    <small>纳管节点</small>
                  </div>
                </div>

                <div className="legend">
                  {DONUT_SLICES.map((slice) => (
                    <span key={slice.name}>
                      <i style={{ background: slice.color }} />
                      <span>{slice.name}</span>
                      <b>{slice.count}</b>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="card kpi">
            <div className="h">
              <span className="tile" style={{ '--tb': 'var(--brand-bg)', '--tc': 'var(--brand-d)' } as React.CSSProperties}>
                <Check className="i" />
              </span>
              <span>采集可用率（含迷你趋势 .spark）</span>
            </div>
            <div className="v">
              99.94<small>%</small>
            </div>
            <div className="d">
              <span className="dl good">+0.08%</span>
              <span>近 7 日稳态均值 99.86%</span>
            </div>
            <svg className="spark" viewBox="0 0 240 34" preserveAspectRatio="none">
              <path
                d="M0 24 L40 20 L80 22 L120 14 L160 16 L200 9 L240 6 L240 34 L0 34 Z"
                fill="rgba(14,159,142,0.10)"
              />
              <path
                d="M0 24 L40 20 L80 22 L120 14 L160 16 L200 9 L240 6"
                fill="none"
                stroke="var(--brand)"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
