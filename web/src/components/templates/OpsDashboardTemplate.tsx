import { useMemo, useRef, useState } from 'react'
import { Activity, AlertTriangle, CheckCircle2, Clock } from 'lucide-react'
import { CustomSelect } from '../CustomSelect'

type SystemScope = 'all' | 'core' | 'payment' | 'order'

interface TimeBucket {
  time: string
  core: number
  payment: number
  order: number
}

interface RecentEventItem {
  id: string
  system: Exclude<SystemScope, 'all'>
  systemLabel: string
  level: 'ok' | 'warn' | 'err'
  summary: string
  duration: string
  time: string
}

// 统一底层数据：KPI、柱状图、环形图、最近动态均由此派生，保证前后端口径完全自洽
const HOURLY_BUCKETS: TimeBucket[] = [
  { time: '00:00', core: 10, payment: 7, order: 5 },
  { time: '02:00', core: 8, payment: 5, order: 4 },
  { time: '04:00', core: 7, payment: 4, order: 3 },
  { time: '06:00', core: 14, payment: 9, order: 6 },
  { time: '08:00', core: 24, payment: 16, order: 11 },
  { time: '10:00', core: 38, payment: 29, order: 17 },
  { time: '12:00', core: 26, payment: 18, order: 13 },
  { time: '14:00', core: 31, payment: 21, order: 15 },
  { time: '16:00', core: 29, payment: 20, order: 14 },
  { time: '18:00', core: 22, payment: 14, order: 10 },
  { time: '20:00', core: 18, payment: 11, order: 8 },
  { time: '22:00', core: 15, payment: 9, order: 7 }
]

const NODE_STATS: Record<
  Exclude<SystemScope, 'all'>,
  { label: string; ok: number; warn: number; err: number; p95Ms: number; sla: number; sparkSla: number[] }
> = {
  core: {
    label: '核心交易系统',
    ok: 62,
    warn: 6,
    err: 2,
    p95Ms: 118,
    sla: 99.96,
    sparkSla: [99.91, 99.93, 99.95, 99.94, 99.96, 99.97, 99.96]
  },
  payment: {
    label: '支付网关',
    ok: 48,
    warn: 9,
    err: 4,
    p95Ms: 164,
    sla: 99.89,
    sparkSla: [99.86, 99.88, 99.90, 99.85, 99.87, 99.91, 99.89]
  },
  order: {
    label: '订单中心',
    ok: 54,
    warn: 5,
    err: 2,
    p95Ms: 142,
    sla: 99.93,
    sparkSla: [99.89, 99.91, 99.92, 99.90, 99.94, 99.93, 99.93]
  }
}

const RECENT_EVENTS: RecentEventItem[] = [
  {
    id: 'ev-1',
    system: 'payment',
    systemLabel: '支付网关',
    level: 'err',
    summary: '华东节点 04 上游通道握手超时，已自动切流至备节点',
    duration: '1,640ms',
    time: '10:42:18'
  },
  {
    id: 'ev-2',
    system: 'core',
    systemLabel: '核心交易系统',
    level: 'warn',
    summary: '清算批处理队列积压短暂升至 1,420 条，正在自动消费回落',
    duration: '412ms',
    time: '10:36:05'
  },
  {
    id: 'ev-3',
    system: 'order',
    systemLabel: '订单中心',
    level: 'ok',
    summary: '订单主库索引重建完成，慢查询占比由 3.2% 降至 0.4%',
    duration: '138ms',
    time: '10:19:44'
  },
  {
    id: 'ev-4',
    system: 'payment',
    systemLabel: '支付网关',
    level: 'warn',
    summary: '银联直连证书 21 天后到期，已生成自动轮换变更单',
    duration: '206ms',
    time: '09:58:12'
  },
  {
    id: 'ev-5',
    system: 'core',
    systemLabel: '核心交易系统',
    level: 'ok',
    summary: '全链路定时巡检通过（38/38 核心接口返回 200 OK）',
    duration: '94ms',
    time: '09:30:00'
  }
]

function buildSparkPath(values: number[]): { line: string; area: string } {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = Math.max(max - min, 0.0001)
  const stepX = 240 / Math.max(values.length - 1, 1)
  const pts = values.map((v, idx) => {
    const x = Math.round(idx * stepX)
    const y = Math.round(28 - ((v - min) / span) * 20)
    return `${x} ${y}`
  })
  const line = `M${pts.join(' L')}`
  const area = `${line} L240 34 L0 34 Z`
  return { line, area }
}

interface Props {
  narrow?: boolean
}

export function OpsDashboardTemplate({ narrow = false }: Props) {
  const [scope, setScope] = useState<SystemScope>('all')
  const [hoverSlice, setHoverSlice] = useState<string | null>(null)
  const chartBoxRef = useRef<HTMLDivElement | null>(null)
  const [barTip, setBarTip] = useState<{
    left: number
    top: number
    time: string
    value: number
    breakdown: string
  } | null>(null)

  const scopeLabel =
    scope === 'all' ? '全部系统（3 个业务集群）' : NODE_STATS[scope].label

  const seriesPoints = useMemo(() => {
    const raw = HOURLY_BUCKETS.map((b) => {
      const value = scope === 'all' ? b.core + b.payment + b.order : b[scope]
      const breakdown =
        scope === 'all'
          ? `核心交易 ${b.core} · 支付网关 ${b.payment} · 订单中心 ${b.order}`
          : `${NODE_STATS[scope].label}异常 ${value} 条`
      return { time: b.time, value, breakdown }
    })
    const peakVal = Math.max(...raw.map((p) => p.value), 1)
    return raw.map((p) => ({ ...p, isPeak: p.value === peakVal }))
  }, [scope])

  const maxBar = useMemo(
    () => Math.max(...seriesPoints.map((p) => p.value), 1),
    [seriesPoints]
  )

  const totalAlerts24h = useMemo(
    () => seriesPoints.reduce((acc, p) => acc + p.value, 0),
    [seriesPoints]
  )

  const donutData = useMemo(() => {
    const scopes: Exclude<SystemScope, 'all'>[] =
      scope === 'all' ? ['core', 'payment', 'order'] : [scope]
    const ok = scopes.reduce((s, k) => s + NODE_STATS[k].ok, 0)
    const warn = scopes.reduce((s, k) => s + NODE_STATS[k].warn, 0)
    const err = scopes.reduce((s, k) => s + NODE_STATS[k].err, 0)
    const total = ok + warn + err
    return {
      total,
      slices: [
        { key: 'ok', name: '健康运行', count: ok, color: 'var(--ok)' },
        { key: 'warn', name: '阈值波动', count: warn, color: 'var(--warn)' },
        { key: 'err', name: '异常隔离', count: err, color: 'var(--error)' }
      ]
    }
  }, [scope])

  const kpiMetrics = useMemo(() => {
    const scopes: Exclude<SystemScope, 'all'>[] =
      scope === 'all' ? ['core', 'payment', 'order'] : [scope]
    const avgSla =
      scopes.reduce((acc, k) => acc + NODE_STATS[k].sla, 0) / scopes.length
    const avgP95 = Math.round(
      scopes.reduce((acc, k) => acc + NODE_STATS[k].p95Ms, 0) / scopes.length
    )
    const healthyPct = ((donutData.slices[0].count / Math.max(donutData.total, 1)) * 100).toFixed(1)
    const alertSpark = seriesPoints.slice(-7).map((p) => p.value)
    const slaSpark =
      scope === 'all'
        ? [99.89, 99.91, 99.92, 99.90, 99.92, 99.94, Number(avgSla.toFixed(2))]
        : NODE_STATS[scope].sparkSla
    const p95Spark = [avgP95 + 14, avgP95 + 8, avgP95 + 11, avgP95 + 4, avgP95 - 2, avgP95 + 2, avgP95]
    const nodeSpark = [donutData.total - 6, donutData.total - 4, donutData.total - 3, donutData.total - 2, donutData.total - 1, donutData.total, donutData.total]

    return [
      {
        id: 'sla',
        label: '服务可用率 SLA',
        value: avgSla.toFixed(2),
        unit: '%',
        meta: `统计口径：${scopeLabel} · 近 24h`,
        tone: 'var(--ok)',
        toneBg: 'var(--ok-bg)',
        icon: CheckCircle2,
        spark: buildSparkPath(slaSpark)
      },
      {
        id: 'alerts',
        label: '24h 异常事件合计',
        value: totalAlerts24h.toLocaleString(),
        unit: '条',
        meta: `峰值 ${maxBar} 条 · 发生在 ${seriesPoints.find((p) => p.isPeak)?.time ?? '10:00'}`,
        tone: 'var(--error)',
        toneBg: 'var(--error-bg)',
        icon: AlertTriangle,
        spark: buildSparkPath(alertSpark)
      },
      {
        id: 'p95',
        label: '接口 P95 响应耗时',
        value: avgP95.toLocaleString(),
        unit: 'ms',
        meta: '目标基线 ≤ 200ms · 每 2 分钟采样',
        tone: 'var(--info)',
        toneBg: 'var(--info-bg)',
        icon: Clock,
        spark: buildSparkPath(p95Spark)
      },
      {
        id: 'nodes',
        label: '在线纳管节点',
        value: `${donutData.slices[0].count}/${donutData.total}`,
        unit: '',
        meta: `健康占比 ${healthyPct}% · 实时心跳`,
        tone: 'var(--brand-d)',
        toneBg: 'var(--brand-bg)',
        icon: Activity,
        spark: buildSparkPath(nodeSpark)
      }
    ]
  }, [scope, scopeLabel, totalAlerts24h, maxBar, seriesPoints, donutData])

  const visibleEvents = useMemo(
    () => (scope === 'all' ? RECENT_EVENTS : RECENT_EVENTS.filter((e) => e.system === scope)),
    [scope]
  )

  const activeDonutSlice = useMemo(
    () => donutData.slices.find((s) => s.key === hoverSlice) ?? null,
    [donutData, hoverSlice]
  )

  const handleBarHover = (
    e: React.MouseEvent<HTMLDivElement>,
    pt: { time: string; value: number; breakdown: string }
  ) => {
    const box = chartBoxRef.current
    if (!box) return
    const rect = box.getBoundingClientRect()
    const tipW = Math.min(220, Math.max(150, rect.width - 12))
    const tipH = 88
    const rawX = e.clientX - rect.left - tipW / 2
    const rawY = e.clientY - rect.top - tipH - 10
    const clampedX = Math.max(4, Math.min(rect.width - tipW - 4, rawX))
    const clampedY = Math.max(4, Math.min(rect.height - tipH - 4, rawY))
    setBarTip({
      left: clampedX,
      top: clampedY,
      time: pt.time,
      value: pt.value,
      breakdown: pt.breakdown
    })
  }

  return (
    <div className={`tpl-app-frame ${narrow ? 'is-narrow' : ''}`}>
      {/* 单层顶栏：模块名 + 当前口径（对象筛选统一置于趋势图标题行右侧，避免重复下拉） */}
      <div className="tpl-topbar">
        <div className="tpl-topbar-left">
          <b className="tpl-module-title">稳定性监控大盘</b>
          <span className="hint" style={{ fontSize: 12 }}>
            {scopeLabel} · 近 24 小时
          </span>
        </div>
        <span className="tag ok" style={{ height: 22, fontSize: 11.5 }}>
          <i className="d tpl-fixed-dot" />
          <span>每 2 分钟采样</span>
        </span>
      </div>

      {/* 4 列等宽 KPI 卡片（minmax(0, 1fr) + 迷你折线 + tabular-nums） */}
      <div className={`tpl-kpi-grid ${narrow ? 'is-narrow' : ''}`}>
        {kpiMetrics.map((kpi) => {
          const Icon = kpi.icon
          return (
            <div key={kpi.id} className="card tpl-kpi-card">
              <div className="tpl-kpi-head">
                <span
                  className="tpl-kpi-icon"
                  style={{ background: kpi.toneBg, color: kpi.tone }}
                >
                  <Icon style={{ width: 14, height: 14 }} />
                </span>
                <span className="tpl-kpi-label">{kpi.label}</span>
              </div>
              <div className="tpl-kpi-val mono">
                {kpi.value}
                {kpi.unit && <small>{kpi.unit}</small>}
              </div>
              <div className="tpl-kpi-meta">{kpi.meta}</div>
              <svg className="tpl-spark" viewBox="0 0 240 34" preserveAspectRatio="none" aria-hidden="true">
                <path d={kpi.spark.area} fill={kpi.toneBg} opacity="0.7" />
                <path
                  d={kpi.spark.line}
                  fill="none"
                  stroke={kpi.tone}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )
        })}
      </div>

      {/* 图表双栏：柱状趋势图（带对象筛选与不越界 Tooltip）+ 中心紧挨居中环形分布图 */}
      <div className={`tpl-charts-grid ${narrow ? 'is-narrow' : ''}`}>
        <div className="card">
          <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h3>异常事件 24 小时趋势</h3>
              <div className="hint" style={{ marginTop: 2 }}>
                {scopeLabel} · 每 2 小时分桶统计（合计 {totalAlerts24h} 条）
              </div>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <span className="tag" style={{ height: 22, fontSize: 11.5 }}>
                峰值高亮
              </span>
              <div style={{ width: 138 }}>
                <CustomSelect
                  ariaLabel="按对象筛选柱状趋势图"
                  size="sm"
                  value={scope}
                  onChange={(v) => {
                    setScope(v as SystemScope)
                    setBarTip(null)
                  }}
                  options={[
                    { value: 'all', label: '全部系统' },
                    { value: 'core', label: '核心交易系统' },
                    { value: 'payment', label: '支付网关' },
                    { value: 'order', label: '订单中心' }
                  ]}
                />
              </div>
            </div>
          </div>

          <div className="card-b">
            <div
              ref={chartBoxRef}
              className="dash-bars"
              style={{ position: 'relative', height: 210 }}
              onMouseLeave={() => setBarTip(null)}
            >
              <div className="bc" style={{ height: 'calc(100% - 26px)', alignItems: 'flex-end' }}>
                {seriesPoints.map((pt) => {
                  const hPct = Math.max(12, Math.round((pt.value / maxBar) * 100))
                  return (
                    <div
                      key={pt.time}
                      className="bc-c"
                      data-tip-in="1"
                      onMouseEnter={(e) => handleBarHover(e, pt)}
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

              {/* 横轴仅标 5 个刻度（头、1/4、中、3/4、尾） */}
              <div className="axis">
                <span>00:00</span>
                <span>06:00</span>
                <span>12:00</span>
                <span>18:00</span>
                <span>22:00</span>
              </div>

              {barTip && (
                <div
                  className="tip tpl-bar-tip"
                  style={{
                    display: 'block',
                    position: 'absolute',
                    left: `${barTip.left}px`,
                    top: `${barTip.top}px`,
                    maxWidth: 'calc(100% - 8px)'
                  }}
                >
                  <b>{scopeLabel} · 异常事件</b>
                  <div className="tpl-bar-tip-row">
                    <span>时间桶</span>
                    <span className="mono">{barTip.time}</span>
                  </div>
                  <div className="tpl-bar-tip-row">
                    <span>合计</span>
                    <span className="mono">{barTip.value} 条</span>
                  </div>
                  <div className="tpl-bar-tip-sub">
                    {barTip.breakdown}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 环形图：中心数字与说明紧挨居中 + 垂直居中图例 */}
        <div className="card">
          <div className="card-h" style={{ justifyContent: 'space-between', gap: 8 }}>
            <div>
              <h3>节点健康分布</h3>
              <div className="hint" style={{ marginTop: 2 }}>
                {activeDonutSlice
                  ? `${activeDonutSlice.name} · ${activeDonutSlice.count} 个（${(
                      (activeDonutSlice.count / Math.max(donutData.total, 1)) *
                      100
                    ).toFixed(1)}%）`
                  : `${scopeLabel} · 共 ${donutData.total} 个节点`}
              </div>
            </div>
          </div>

          <div className="card-b" style={{ display: 'flex', alignItems: 'center', minHeight: 210 }}>
            <div className="tpl-donut-layout">
              <div className="donut tpl-donut-ring">
                <svg viewBox="0 0 36 36" aria-label="节点健康分布环形图">
                  {(() => {
                    let offset = 25
                    return donutData.slices.map((slice) => {
                      const pct = (slice.count / Math.max(donutData.total, 1)) * 100
                      const curOffset = offset
                      offset -= pct
                      const isHi = hoverSlice === slice.key
                      return (
                        <circle
                          key={slice.key}
                          cx="18"
                          cy="18"
                          r="15.915"
                          fill="transparent"
                          stroke={slice.color}
                          strokeWidth={isHi ? '4.5' : '3.6'}
                          strokeDasharray={`${pct} ${100 - pct}`}
                          strokeDashoffset={curOffset}
                          style={{ cursor: 'pointer', transition: 'stroke-width 0.14s' }}
                          onMouseEnter={() => setHoverSlice(slice.key)}
                          onMouseLeave={() => setHoverSlice(null)}
                        />
                      )
                    })
                  })()}
                </svg>
                <div className="tpl-donut-center">
                  <span className="mono">
                    {activeDonutSlice ? activeDonutSlice.count : donutData.total}
                  </span>
                  <small>{activeDonutSlice ? activeDonutSlice.name : '纳管节点'}</small>
                </div>
              </div>

              <div className="tpl-donut-legend">
                {donutData.slices.map((slice) => {
                  const pct = ((slice.count / Math.max(donutData.total, 1)) * 100).toFixed(1)
                  const isHi = hoverSlice === slice.key
                  return (
                    <div
                      key={slice.key}
                      className={`tpl-legend-row ${isHi ? 'on' : ''}`}
                      onMouseEnter={() => setHoverSlice(slice.key)}
                      onMouseLeave={() => setHoverSlice(null)}
                    >
                      <span className="tpl-fixed-dot" style={{ background: slice.color }} />
                      <span className="tpl-legend-name">{slice.name}</span>
                      <b className="mono">{slice.count}</b>
                      <span className="mono hint" style={{ width: 44, textAlign: 'right' }}>
                        {pct}%
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 最近动态紧凑单行列表：严格单行、省略带 title、固定尺寸状态点、右对齐等宽时间 */}
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between' }}>
          <h3>最近关键事件</h3>
          <span className="hint" style={{ fontSize: 12 }}>
            按触发时间倒序 · 共 {visibleEvents.length} 条
          </span>
        </div>
        <div className="card-b" style={{ paddingTop: 10 }}>
          <div className="tpl-compact-list">
            {visibleEvents.map((ev) => (
              <div key={ev.id} className="tpl-compact-row">
                <span
                  className="tpl-fixed-dot"
                  style={{
                    background:
                      ev.level === 'err'
                        ? 'var(--error)'
                        : ev.level === 'warn'
                          ? 'var(--warn)'
                          : 'var(--ok)'
                  }}
                />
                <span className="tpl-compact-sys">{ev.systemLabel}</span>
                <span className="tpl-compact-text" title={ev.summary}>
                  {ev.summary}
                </span>
                <span className="mono tpl-compact-num">{ev.duration}</span>
                <span className="mono hint tpl-compact-time">{ev.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
