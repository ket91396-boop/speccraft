import { useCallback, useEffect, useMemo, useState } from 'react'
import { Check, Code2, Copy, Sparkles, X } from 'lucide-react'
import { CatalogFilterBar } from '../components/CatalogFilterBar'
import {
  buildMotionPrompt,
  getMotionById,
  MOTION_CATEGORIES,
  MOTION_ITEMS,
  MotionCategory,
  MotionItem
} from '../data/motions'
import { getAccentPreset, getStyleById } from '../data/styles'
import { useEscLayer } from '../hooks/useEscStack'
import { MotionPreviewStage } from '../components/motions'
import { useToast } from '../components/ToastProvider'
import '../styles/motions.css'

interface MotionLabPageProps {
  styleId: string
  accentId: string
  initialMotionId?: string
}

export function MotionLabPage({ styleId, accentId, initialMotionId }: MotionLabPageProps) {
  const { showToast } = useToast()
  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)

  const [category, setCategory] = useState<'全部' | MotionCategory>('全部')
  const [keyword, setKeyword] = useState('')

  // 全屏深色数字大屏
  const [bigscreenOpen, setBigscreenOpen] = useState(false)
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString('zh-CN', { hour12: false })
  )

  // 右侧抽屉：查看指定动效的代码与 AI 提示词
  const [activeMotion, setActiveMotion] = useState<MotionItem | null>(() =>
    getMotionById(initialMotionId) ?? null
  )
  const [drawerShow, setDrawerShow] = useState(() => Boolean(getMotionById(initialMotionId)))
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    const matched = getMotionById(initialMotionId)
    if (matched) {
      setActiveMotion(matched)
      window.setTimeout(() => setDrawerShow(true), 16)
    }
  }, [initialMotionId])

  const closeMotionDrawer = useCallback(() => {
    setDrawerShow(false)
    window.setTimeout(() => setActiveMotion(null), 260)
  }, [])

  const closeBigscreen = useCallback(() => setBigscreenOpen(false), [])

  useEscLayer(bigscreenOpen, {
    id: 'motion-bigscreen',
    priority: 55,
    close: closeBigscreen
  })

  useEscLayer(Boolean(activeMotion), {
    id: 'motion-detail-drawer',
    priority: 52,
    close: closeMotionDrawer
  })

  const openMotionDrawer = (item: MotionItem) => {
    setActiveMotion(item)
    window.setTimeout(() => setDrawerShow(true), 16)
  }

  useEffect(() => {
    if (!bigscreenOpen) return
    const timer = window.setInterval(() => {
      setClockText(new Date().toLocaleTimeString('zh-CN', { hour12: false }))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [bigscreenOpen])

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase()
    return MOTION_ITEMS.filter((item) => {
      if (category !== '全部' && item.category !== category) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.englishTitle.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      )
    })
  }, [category, keyword])

  const copyText = async (text: string, msg: string, key?: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(msg)
      if (key) {
        setCopiedId(key)
        window.setTimeout(() => setCopiedId(null), 1600)
      }
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  const drawerPrompt = useMemo(() => {
    if (!activeMotion) return ''
    return buildMotionPrompt(activeMotion, styleId, accentId)
  }, [activeMotion, styleId, accentId])

  return (
    <div className="site-container page-body section-stack">
      <div className="page-hero" style={{ marginBottom: 0 }}>
        <div>
          <span className="page-eyebrow">
            {MOTION_ITEMS.length} 组高质感微交互 · 实时跟随「{activeStyle.name} · {activeAccent.name}」
          </span>
          <h1>动效与质感实验室</h1>
        </div>
      </div>

      {/* 统一筛选栏：Row 1 下划线分类 Tab + Row 2 左搜右复位 */}
      <CatalogFilterBar
        tabs={[
          { id: '全部', label: '全部', count: MOTION_ITEMS.length },
          ...MOTION_CATEGORIES.map((cat) => ({
            id: cat,
            label: cat,
            count: MOTION_ITEMS.filter((m) => m.category === cat).length
          }))
        ]}
        activeTab={category}
        onTabChange={(id) => setCategory(id as '全部' | MotionCategory)}
        tabsAriaLabel="动效分类筛选"
        searchValue={keyword}
        onSearchChange={setKeyword}
        searchPlaceholder="搜索动效名称、场景或标签…"
        searchAriaLabel="搜索动效"
        rightSlot={
          category !== '全部' || keyword.trim() ? (
            <div className="row" style={{ gap: 8 }}>
              <span className="hint mono" style={{ fontSize: 12 }}>
                命中 {filtered.length} 组
              </span>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => {
                  setCategory('全部')
                  setKeyword('')
                }}
              >
                重置筛选
              </button>
            </div>
          ) : undefined
        }
      />

      {filtered.length === 0 ? (
        <div className="card">
          <div className="empty">
            <b>没有匹配的动效卡片</b>
            <span>尝试清空关键词或切回全部分类</span>
            <button
              type="button"
              className="btn sm"
              style={{ marginTop: 8 }}
              onClick={() => {
                setCategory('全部')
                setKeyword('')
              }}
            >
              重置筛选
            </button>
          </div>
        </div>
      ) : (
        <div className="motion-lab-grid">
          {filtered.map((item) => (
            <article key={item.id} className="motion-card">
              <div className="motion-card-head">
                <div className="motion-card-title">
                  <span className="showcase-code">{item.code}</span>
                  <h3>{item.title}</h3>
                  <span className="tag brand" style={{ height: 21, fontSize: 11 }}>
                    {item.badge}
                  </span>
                </div>
                <div className="row" style={{ gap: 6, flex: 'none' }}>
                  <button
                    type="button"
                    className="btn ghost sm"
                    title="直接复制 AI 提示词"
                    onClick={() =>
                      copyText(
                        buildMotionPrompt(item, styleId, accentId),
                        `已复制「${item.title}」AI 实现提示词`,
                        item.id
                      )
                    }
                  >
                    {copiedId === item.id ? (
                      <Check className="i" style={{ color: 'var(--ok)' }} />
                    ) : (
                      <Copy className="i" />
                    )}
                    <span>{copiedId === item.id ? '已复制' : 'Prompt'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => openMotionDrawer(item)}
                  >
                    <Code2 className="i" />
                    <span>详情与 CSS</span>
                  </button>
                </div>
              </div>

              <div className="motion-card-body">
                <div className="motion-stage-box">
                  <MotionPreviewStage
                    motionId={item.id}
                    onOpenBigscreen={() => setBigscreenOpen(true)}
                  />
                </div>

                <p style={{ fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  {item.summary}
                </p>

                <div className="motion-card-foot">
                  <span className="motion-meta-pill">
                    {item.category} · {item.duration}
                  </span>
                  <span className="hint" style={{ fontSize: 11.5 }}>
                    {item.inspiration}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 全屏数字大屏 */}
      <div
        className={`bigscreen ${bigscreenOpen ? 'on' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="数字大屏态势"
      >
        <div className="bh">
          <h1>CORE SYSTEM · 全局运行态势大屏</h1>
          <span className="clock">{clockText}</span>
          <button type="button" className="exit" onClick={closeBigscreen}>
            退出大屏（Esc）
          </button>
        </div>

        <div className="bs-k">
          <div><small>日吞吐总量</small><b>4.82B</b></div>
          <div><small>实时 QPS</small><b>38,420</b></div>
          <div><small>严重告警</small><b className="r">2</b></div>
          <div><small>警告事件</small><b>17</b></div>
          <div><small>采集在线率</small><b>99.94%</b></div>
          <div><small>平均耗时</small><b>19.4ms</b></div>
          <div><small>规则命中数</small><b>1,204</b></div>
        </div>

        <div className="grid g-2">
          <div className="bs-p">
            <h3>重点服务吞吐与健康度</h3>
            {[
              { name: '订单交易网关', pct: 92, color: 'var(--ok)' },
              { name: '账户风控中心', pct: 76, color: 'var(--brand)' },
              { name: '支付清算引擎', pct: 64, color: 'var(--error)' },
              { name: '异步消息队列', pct: 88, color: 'var(--info)' }
            ].map((row) => (
              <div key={row.name} className="bs-row">
                <span style={{ flex: 1 }}>{row.name}</span>
                <span className="pbar">
                  <i style={{ width: `${row.pct}%`, background: row.color }} />
                </span>
                <span className="mono" style={{ width: 46, textAlign: 'right' }}>
                  {row.pct}%
                </span>
              </div>
            ))}
          </div>
          <div className="bs-p">
            <h3>最新处置动态</h3>
            <div className="bs-row">
              <span className="mono" style={{ color: 'var(--bs-h3)' }}>10:18:04</span>
              <span>支付清算引擎连接池自动扩容完成（16 → 24 节点）</span>
            </div>
            <div className="bs-row">
              <span className="mono" style={{ color: 'var(--bs-h3)' }}>10:15:39</span>
              <span>核心交易系统慢查询告警已降级并派发给值班 SRE</span>
            </div>
            <div className="bs-row">
              <span className="mono" style={{ color: 'var(--bs-h3)' }}>10:12:11</span>
              <span>日志归档任务完成冷备校验，耗时 18.2s</span>
            </div>
          </div>
        </div>
      </div>

      {/* 动效代码与提示词右侧悬浮抽屉 */}
      <div
        className={`scrim ${activeMotion ? 'on' : ''} ${drawerShow ? 'show' : ''}`}
        onClick={closeMotionDrawer}
      />
      <aside
        className={`drawer wide ${activeMotion ? 'on is-top' : ''} ${drawerShow ? 'show' : ''}`}
        aria-label="动效代码与提示词"
      >
        {activeMotion && (
          <>
            <div className="dr-h">
              <h2>
                {activeMotion.code} {activeMotion.title}
              </h2>
              <span className="tag brand">{activeMotion.category}</span>
              <button
                type="button"
                className="iconbtn"
                aria-label="关闭抽屉"
                onClick={closeMotionDrawer}
              >
                <X className="i" />
              </button>
            </div>
            <div className="dr-b section-stack">
              <div>
                <div className="sect" style={{ marginTop: 0 }}>适用场景与参数规格</div>
                <p style={{ color: 'var(--ink-2)', lineHeight: 1.7 }}>{activeMotion.summary}</p>
                <p className="hint" style={{ marginTop: 6 }}>
                  常见用途：{activeMotion.scenario} · 时长/曲线：{activeMotion.duration}（{activeMotion.easing}）· 参考：{activeMotion.inspiration}
                </p>
              </div>

              <div>
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
                  <div className="sect" style={{ margin: 0 }}>
                    <Sparkles className="i" style={{ color: 'var(--brand)' }} />
                    <span>给 AI 的自包含实现 Prompt（已融合「{activeStyle.name}」）</span>
                  </div>
                  <button
                    type="button"
                    className="btn primary sm"
                    onClick={() =>
                      copyText(drawerPrompt, `已复制「${activeMotion.title}」完整提示词`)
                    }
                  >
                    <Copy className="i" />
                    <span>复制提示词</span>
                  </button>
                </div>
                <div className="codebox codebox-sm">{drawerPrompt}</div>
              </div>

              <div>
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
                  <div className="sect" style={{ margin: 0 }}>核心 CSS 片段</div>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => copyText(activeMotion.cssSnippet, '已复制核心 CSS 片段')}
                  >
                    <Copy className="i" />
                    <span>复制 CSS</span>
                  </button>
                </div>
                <div className="codebox">{activeMotion.cssSnippet}</div>
              </div>
            </div>
            <div className="dr-f">
              <button type="button" className="btn" onClick={closeMotionDrawer}>
                关闭
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={() =>
                  copyText(drawerPrompt, `已复制「${activeMotion.title}」完整提示词`)
                }
              >
                <Copy className="i" />
                <span>一键复制提示词</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
