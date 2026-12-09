import { useEffect, useState } from 'react'
import { AlertTriangle, Bell, Check, Info, Play, RefreshCw, Trash2, X } from 'lucide-react'

export function UnifiedModalDemo() {
  const [open, setOpen] = useState(false)
  const [dangerOpen, setDangerOpen] = useState(false)
  const [status, setStatus] = useState('点击按钮体验居中短流程弹窗与红实心二次确认')

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>Modal 短流程弹窗</b>
        <div className="uni-row">
          <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setOpen(true)}>新建规则弹窗</button>
          <button type="button" className="uni-btn uni-btn-danger sm" onClick={() => setDangerOpen(true)}>删除确认弹窗</button>
        </div>
      </div>
      <div className="uni-subcard">{status}</div>

      {open && (
        <div className="uni-pop uni-stack" style={{ borderColor: 'var(--u-brand-line)' }}>
          <div className="uni-between"><b>新建限流规则</b><button type="button" className="uni-btn uni-btn-ghost sm" onClick={() => setOpen(false)}>×</button></div>
          <input className="uni-input sm" defaultValue="checkout-rate-limit" />
          <div className="uni-row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="uni-btn sm" onClick={() => setOpen(false)}>取消</button>
            <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => { setOpen(false); setStatus('已创建「checkout-rate-limit」') }}>确认创建</button>
          </div>
        </div>
      )}

      {dangerOpen && (
        <div className="uni-pop uni-stack" style={{ borderColor: 'var(--u-err)' }}>
          <b style={{ color: 'var(--u-err)' }}>确认彻底删除该集群配置？</b>
          <div className="uni-muted">删除后关联 3 条告警规则将失效且无法撤销。</div>
          <div className="uni-row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="uni-btn sm" onClick={() => setDangerOpen(false)}>取消</button>
            <button type="button" className="uni-btn uni-btn-danger solid sm" onClick={() => { setDangerOpen(false); setStatus('已执行删除二次确认') }}>确认删除</button>
          </div>
        </div>
      )}
    </div>
  )
}

export function UnifiedDrawerDemo() {
  const [open, setOpen] = useState(true)
  const [idx, setIdx] = useState(0)
  const items = ['pay-gateway-01', 'order-worker-02', 'risk-scorer-03']

  return (
    <div className="uni-card" style={{ position: 'relative', minHeight: 158, overflow: 'hidden' }}>
      <div className="uni-between">
        <div>
          <b>右侧悬浮详情抽屉</b>
        </div>
        <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setOpen((v) => !v)}>{open ? '收起抽屉' : '打开抽屉'}</button>
      </div>
      {open && (
        <div
          className="uni-pop uni-stack"
          style={{ marginTop: 10, marginLeft: 'auto', width: 'min(340px, 100%)', borderColor: 'var(--u-brand-line)' }}
        >
          <div className="uni-between">
            <b>详情 · {items[idx]}</b>
            <div className="uni-row" style={{ gap: 4 }}>
              <button type="button" className="uni-btn sm" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>↑</button>
              <button type="button" className="uni-btn sm" disabled={idx === items.length - 1} onClick={() => setIdx((i) => i + 1)}>↓</button>
              <button type="button" className="uni-btn uni-btn-ghost sm" onClick={() => setOpen(false)}>×</button>
            </div>
          </div>
          <div className="uni-muted">节点状态：在线健康 · 最近心跳 3 秒前</div>
          <div className="uni-row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="uni-btn sm" onClick={() => setOpen(false)}>关闭</button>
            <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setOpen(false)}>保存变更</button>
          </div>
        </div>
      )}
    </div>
  )
}

export function UnifiedBottomSheetDemo() {
  const [level, setLevel] = useState<'closed' | 'half' | 'full'>('half')
  return (
    <div className="uni-card uni-stack" style={{ paddingBottom: 0, overflow: 'hidden' }}>
      <div className="uni-between" style={{ paddingBottom: level === 'closed' ? 14 : 6 }}>
        <b>BottomSheet 底部滑出面板</b>
        <div className="uni-seg">
          {([['closed', '收起'], ['half', '半屏'], ['full', '展开']] as const).map(([k, l]) => (
            <button key={k} type="button" className={level === k ? 'on' : ''} onClick={() => setLevel(k)}>{l}</button>
          ))}
        </div>
      </div>
      {level !== 'closed' && (
        <div
          className="uni-subcard uni-stack"
          style={{
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
            minHeight: level === 'full' ? 120 : 72,
            borderColor: 'var(--u-line-h)'
          }}
        >
          <div style={{ width: 32, height: 4, borderRadius: 999, background: 'var(--u-line-h)', margin: '0 auto' }} />
          <b>批量操作选项</b>
          <div className="uni-muted">{level === 'full' ? '全高视图 · 14 条批处理日志' : '半屏视图 · 快捷导出'}</div>
        </div>
      )}
    </div>
  )
}

export function UnifiedAlertDemo() {
  const [visible, setVisible] = useState([true, true, true])
  const list = [
    { tone: 'ok', icon: Check, title: '全部 12 项核心服务健康检查通过', desc: '延迟维持在 32ms 以内' },
    { tone: 'warn', icon: AlertTriangle, title: '华东日志集群磁盘已达 85%', desc: '建议开启 30 天冷备归档策略' },
    { tone: 'err', icon: Info, title: '第三方支付回调成功率下降至 92.1%', desc: '影响 3 个支付渠道' }
  ] as const

  return (
    <div className="uni-card uni-stack">
      {list.map((a, idx) => visible[idx] && (
        <div key={a.title} className={`uni-alert ${a.tone} uni-between`}>
          <div className="uni-row" style={{ alignItems: 'flex-start' }}>
            <a.icon style={{ width: 15, height: 15, marginTop: 2, flex: 'none' }} />
            <div>
              <b>{a.title}</b>
              <div style={{ opacity: 0.85, fontSize: 12 }}>{a.desc}</div>
            </div>
          </div>
          <button type="button" style={{ border: 0, background: 'none', color: 'inherit', cursor: 'pointer' }} onClick={() => setVisible((p) => p.map((x, i) => i === idx ? false : x))}>
            <X style={{ width: 13, height: 13 }} />
          </button>
        </div>
      ))}
      {visible.some((v) => !v) && <button type="button" className="uni-btn sm" style={{ alignSelf: 'flex-start' }} onClick={() => setVisible([true, true, true])}>恢复已关闭横幅</button>}
    </div>
  )
}

export function UnifiedToastMessageDemo() {
  const [queue, setQueue] = useState<{ id: number; text: string; tone: string }[]>([
    { id: 1, text: '已保存告警策略（支持撤销）', tone: 'ok' }
  ])

  const push = (text: string, tone: string) =>
    setQueue((p) => [...p.slice(-2), { id: Date.now(), text, tone }])

  return (
    <div className="uni-card uni-stack">
      <div className="uni-row">
        <button type="button" className="uni-btn sm" onClick={() => push('操作成功并已同步集群', 'ok')}>触发成功 Toast</button>
        <button type="button" className="uni-btn sm" onClick={() => push('请求超时，请检查网关节点', 'err')}>触发失败 Toast</button>
      </div>
      <div className="uni-stack" style={{ gap: 6, alignItems: 'center' }}>
        {queue.map((t) => (
          <div key={t.id} className="uni-row" style={{ padding: '7px 14px', borderRadius: 999, background: '#141B26', color: '#fff', fontSize: 12 }}>
            <span style={{ color: t.tone === 'err' ? '#FCA5A5' : '#6EE7B7' }}>{t.tone === 'err' ? '!' : '✓'}</span>
            <span>{t.text}</span>
            <button type="button" style={{ border: 0, background: 'none', color: '#93C5FD', cursor: 'pointer', fontSize: 11.5 }} onClick={() => setQueue((p) => p.filter((x) => x.id !== t.id))}>关闭</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UnifiedNotificationDemo() {
  const [cards, setCards] = useState([
    { id: 1, title: '值班告警已自动升级', desc: '订单网关 5xx 持续超过 5 分钟，已同步呼叫值班人李运维。', time: '刚刚' },
    { id: 2, title: '周度性能报告已生成', desc: '点击立即查看本周 P99 延迟趋势变化与优化建议。', time: '5 分钟前' }
  ])

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>右上角富通知卡片 ({cards.length})</b>
        <button type="button" className="uni-btn sm" onClick={() => setCards((p) => [...p, { id: Date.now(), title: '新镜像构建完成', desc: 'prod-v4.12.2 已推送到华东仓库。', time: '刚刚' }])}>
          <Bell style={{ width: 12, height: 12 }} />
          <span>推新通知</span>
        </button>
      </div>
      {cards.map((c) => (
        <div key={c.id} className="uni-pop uni-stack" style={{ gap: 6 }}>
          <div className="uni-between">
            <b>{c.title}</b>
            <button type="button" style={{ border: 0, background: 'none', cursor: 'pointer', color: 'var(--u-ink-3)' }} onClick={() => setCards((p) => p.filter((x) => x.id !== c.id))}>×</button>
          </div>
          <div className="uni-muted">{c.desc}</div>
          <div className="uni-between"><span className="uni-muted">{c.time}</span><button type="button" className="uni-btn uni-btn-primary sm">查看详情</button></div>
        </div>
      ))}
    </div>
  )
}

export function UnifiedTooltipPopoverDemo() {
  const [tipShow, setTipShow] = useState(true)
  const [popOpen, setPopOpen] = useState(true)

  return (
    <div className="uni-card" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
      <div className="uni-subcard uni-stack" style={{ alignItems: 'center' }}>
        <button type="button" className="uni-btn sm" onMouseEnter={() => setTipShow(true)} onClick={() => setTipShow((v) => !v)}>悬停/点击 Tooltip</button>
        {tipShow && <div style={{ padding: '4px 9px', borderRadius: 6, background: '#111827', color: '#fff', fontSize: 11.5 }}>快捷键 ⌘K 打开检索</div>}
      </div>
      <div className="uni-subcard uni-stack" style={{ alignItems: 'center' }}>
        <button type="button" className="uni-btn sm" onClick={() => setPopOpen((v) => !v)}>点击交互 Popover</button>
        {popOpen && (
          <div className="uni-pop uni-stack" style={{ width: '100%', gap: 6 }}>
            <b>节点健康快照</b>
            <span className="uni-muted">32 / 32 Pods 正常在线</span>
            <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setPopOpen(false)}>知道了</button>
          </div>
        )}
      </div>
    </div>
  )
}

export function UnifiedPopconfirmDemo() {
  const [confirmOpen, setConfirmOpen] = useState(true)
  const [archived, setArchived] = useState(false)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <span>策略状态：<span className={`uni-tag ${archived ? 'warn' : 'ok'}`}>{archived ? '已归档' : '运行中'}</span></span>
        {archived ? (
          <button type="button" className="uni-btn sm" onClick={() => { setArchived(false); setConfirmOpen(true) }}>撤销归档</button>
        ) : (
          <button type="button" className="uni-btn uni-btn-danger sm" onClick={() => setConfirmOpen((v) => !v)}>
            <Trash2 style={{ width: 12, height: 12 }} />
            <span>归档策略</span>
          </button>
        )}
      </div>
      {confirmOpen && !archived && (
        <div className="uni-pop uni-stack" style={{ alignSelf: 'flex-end', width: 250, gap: 8 }}>
          <div className="uni-row"><AlertTriangle style={{ width: 14, height: 14, color: 'var(--u-warn)' }} /><b>确认就地归档该条策略？</b></div>
          <div className="uni-row" style={{ justifyContent: 'flex-end' }}>
            <button type="button" className="uni-btn sm" onClick={() => setConfirmOpen(false)}>取消</button>
            <button type="button" className="uni-btn uni-btn-danger solid sm" onClick={() => { setArchived(true); setConfirmOpen(false) }}>确认</button>
          </div>
        </div>
      )}
    </div>
  )
}

export function UnifiedProgressDemo() {
  const [pct, setPct] = useState(86)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    if (!running) return
    const t = window.setInterval(() => setPct((p) => (p >= 100 ? 15 : p + 5)), 350)
    return () => window.clearInterval(t)
  }, [running])

  const color = pct >= 85 ? 'var(--u-warn)' : 'var(--u-brand)'

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>存储水位同步进度（&gt;85% 预警变色）</b>
        <div className="uni-row">
          <button type="button" className="uni-btn sm" onClick={() => setRunning((v) => !v)}>{running ? '暂停' : '推进'}</button>
          <button type="button" className="uni-btn sm" onClick={() => setPct((p) => Math.max(20, (p + 20) % 105))}>步进 +20%</button>
        </div>
      </div>
      <div className="uni-row" style={{ gap: 14 }}>
        <div style={{ flex: 1 }}>
          <div className="uni-between" style={{ marginBottom: 4 }}>
            <span className="uni-muted">集群快照进度</span>
            <b className="uni-mono" style={{ color }}>{pct}%</b>
          </div>
          <div className="uni-progress"><i style={{ width: `${pct}%`, background: color }} /></div>
        </div>
        <svg width={44} height={44} viewBox="0 0 36 36" style={{ flex: 'none' }}>
          <circle cx="18" cy="18" r="15" fill="none" stroke="var(--u-fill)" strokeWidth="4" />
          <circle cx="18" cy="18" r="15" fill="none" stroke={color} strokeWidth="4" strokeDasharray={`${pct * 0.94} 100`} transform="rotate(-90 18 18)" />
        </svg>
      </div>
    </div>
  )
}

export function UnifiedSkeletonSpinDemo() {
  const [mode, setMode] = useState<'skel' | 'spin' | 'ready'>('skel')
  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>加载占位模式</b>
        <div className="uni-seg">
          <button type="button" className={mode === 'skel' ? 'on' : ''} onClick={() => setMode('skel')}>Skeleton</button>
          <button type="button" className={mode === 'spin' ? 'on' : ''} onClick={() => setMode('spin')}>Spin 遮罩</button>
          <button type="button" className={mode === 'ready' ? 'on' : ''} onClick={() => setMode('ready')}>加载完成</button>
        </div>
      </div>
      {mode === 'skel' ? (
        <div className="uni-stack" style={{ gap: 8 }}>
          <div className="uni-skel" style={{ height: 14, width: '48%' }} />
          <div className="uni-skel" style={{ height: 12, width: '88%' }} />
          <div className="uni-skel" style={{ height: 12, width: '72%' }} />
        </div>
      ) : mode === 'spin' ? (
        <div className="uni-subcard" style={{ textAlign: 'center', padding: 18 }}>
          <RefreshCw style={{ width: 18, height: 18, color: 'var(--u-brand)', animation: 'spin 1s linear infinite' }} />
          <div className="uni-muted" style={{ marginTop: 6 }}>正在同步集群配置…</div>
        </div>
      ) : (
        <div className="uni-subcard"><b>华东主集群</b><div className="uni-muted">32 个运行实例全部加载完成。</div></div>
      )}
    </div>
  )
}

export function UnifiedEmptyResultDemo() {
  const [kind, setKind] = useState<'empty' | 'ok' | '403'>('empty')
  return (
    <div className="uni-card uni-stack">
      <div className="uni-seg" style={{ alignSelf: 'flex-start' }}>
        <button type="button" className={kind === 'empty' ? 'on' : ''} onClick={() => setKind('empty')}>空数据</button>
        <button type="button" className={kind === 'ok' ? 'on' : ''} onClick={() => setKind('ok')}>提交成功</button>
        <button type="button" className={kind === '403' ? 'on' : ''} onClick={() => setKind('403')}>403 无权限</button>
      </div>
      <div className="uni-subcard" style={{ textAlign: 'center', padding: '18px 14px' }}>
        {kind === 'empty' && <><b>暂无符合条件的告警记录</b><div className="uni-muted" style={{ margin: '4px 0 10px' }}>尝试放宽时间范围或新建监控规则</div><button type="button" className="uni-btn uni-btn-primary sm">新建告警规则</button></>}
        {kind === 'ok' && <><b style={{ color: 'var(--u-ok)' }}>✓ 发布任务提交成功</b><div className="uni-muted" style={{ margin: '4px 0 10px' }}>工单编号 REL-20261205 已进入灰度队列</div><button type="button" className="uni-btn sm">查看执行进度</button></>}
        {kind === '403' && <><b style={{ color: 'var(--u-err)' }}>403 · 缺少集群管理权限</b><div className="uni-muted" style={{ margin: '4px 0 10px' }}>请联系管理员授予生产环境只读或运维角色</div><button type="button" className="uni-btn sm">申请权限</button></>}
      </div>
    </div>
  )
}

export function UnifiedTourDemo() {
  const [step, setStep] = useState(0)
  const [active, setActive] = useState(true)
  const targets = [
    { name: '① 风格切换器', desc: '顶部随时切换 15 套高保真或线框风格，组件形态同步重塑。' },
    { name: '② 条件筛选栏', desc: '组合维度快速过滤列表，清空后自动折叠零占位。' },
    { name: '③ 导出报告', desc: '将当前视图配置与统计数据一键打包交付团队。' }
  ]

  return (
    <div className="uni-card uni-stack">
      <div className="uni-row">
        {targets.map((t, i) => (
          <div
            key={t.name}
            className="uni-subcard"
            style={{
              flex: 1,
              borderColor: active && step === i ? 'var(--u-brand)' : 'var(--u-line)',
              boxShadow: active && step === i ? '0 0 0 3px var(--u-brand-ring)' : 'none'
            }}
          >
            {t.name}
          </div>
        ))}
      </div>
      {active ? (
        <div className="uni-pop uni-between">
          <div>
            <b>{targets[step].name} ({step + 1}/{targets.length})</b>
            <div className="uni-muted">{targets[step].desc}</div>
          </div>
          <div className="uni-row">
            <button type="button" className="uni-btn uni-btn-ghost sm" onClick={() => setActive(false)}>跳过</button>
            {step > 0 && <button type="button" className="uni-btn sm" onClick={() => setStep((s) => s - 1)}>上一步</button>}
            <button
              type="button"
              className="uni-btn uni-btn-primary sm"
              onClick={() => (step === targets.length - 1 ? setActive(false) : setStep((s) => s + 1))}
            >
              {step === targets.length - 1 ? '完成体验' : '下一步'}
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="uni-btn sm" style={{ alignSelf: 'flex-start' }} onClick={() => { setStep(0); setActive(true) }}>
          <Play style={{ width: 12, height: 12 }} />
          <span>重新开启漫游引导</span>
        </button>
      )}
    </div>
  )
}

export function UnifiedWatermarkDemo() {
  const [text, setText] = useState('内部评审机密 · 王产品')
  const [opacity, setOpacity] = useState(0.14)
  const [clicks, setClicks] = useState(0)

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <input className="uni-input sm" style={{ width: 180 }} value={text} onChange={(e) => setText(e.target.value)} />
        <div className="uni-row">
          <span className="uni-muted">透明度 {Math.round(opacity * 100)}%</span>
          <input type="range" min={0.05} max={0.3} step={0.01} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} style={{ width: 80 }} />
        </div>
      </div>
      <div className="uni-subcard" style={{ position: 'relative', overflow: 'hidden', minHeight: 88 }}>
        <div
          style={{
            position: 'absolute',
            inset: -20,
            pointerEvents: 'none',
            userSelect: 'none',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 12,
            transform: 'rotate(-18deg)',
            opacity
          }}
        >
          {Array.from({ length: 6 }).map((_, i) => <span key={i} style={{ fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' }}>{text}</span>)}
        </div>
        <div className="uni-between" style={{ position: 'relative', zIndex: 1 }}>
          <div><b>核心交易对账明细</b><div className="uni-muted">水印图层 pointer-events: none，不拦截下方交互</div></div>
          <button type="button" className="uni-btn uni-btn-primary sm" onClick={() => setClicks((c) => c + 1)}>穿透点击 ({clicks})</button>
        </div>
      </div>
    </div>
  )
}

export function UnifiedChartDemo() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(4)
  const bars = [
    { tm: '09:00', val: 28 },
    { tm: '10:00', val: 42 },
    { tm: '11:00', val: 36 },
    { tm: '12:00', val: 58 },
    { tm: '13:00', val: 92 },
    { tm: '14:00', val: 66 },
    { tm: '15:00', val: 74 }
  ]

  return (
    <div className="uni-card uni-stack">
      <div className="uni-between">
        <b>错误分布趋势（容器钳制三段式 Tooltip）</b>
        <span className="uni-tag">横轴 5 刻度</span>
      </div>
      <div className="uni-chart-area" style={{ position: 'relative', height: 112, display: 'flex', alignItems: 'flex-end', gap: 6, paddingTop: 22 }}>
        {bars.map((b, i) => {
          const isPeak = b.val >= 90
          return (
            <div
              key={b.tm}
              style={{ flex: 1, height: '100%', display: 'flex', alignItems: 'flex-end', cursor: 'pointer' }}
              onMouseEnter={() => setHoverIdx(i)}
            >
              <div
                style={{
                  width: '100%',
                  height: `${b.val}%`,
                  borderRadius: '4px 4px 1px 1px',
                  background: isPeak ? 'var(--u-err)' : 'var(--u-brand)',
                  opacity: hoverIdx === i ? 1 : 0.72,
                  transition: 'opacity .12s'
                }}
              />
            </div>
          )
        })}
        {hoverIdx !== null && (
          <div
            style={{
              position: 'absolute',
              top: 4,
              right: hoverIdx > 3 ? 6 : undefined,
              left: hoverIdx <= 3 ? 6 : undefined,
              background: '#111827',
              color: '#fff',
              padding: '5px 9px',
              borderRadius: 6,
              fontSize: 11,
              pointerEvents: 'none'
            }}
          >
            <div><b>pay-gateway</b></div>
            <div className="uni-mono">{bars[hoverIdx].tm} · {bars[hoverIdx].val} 次</div>
          </div>
        )}
      </div>
      <div className="uni-between uni-muted uni-mono" style={{ fontSize: 10.5 }}>
        <span>09:00</span><span>10:30</span><span>12:00</span><span>13:30</span><span>15:00</span>
      </div>
    </div>
  )
}
