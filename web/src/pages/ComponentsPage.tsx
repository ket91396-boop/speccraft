import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Check, Columns2, Grid3x3, Layers, LayoutGrid } from 'lucide-react'
import { CatalogFilterBar } from '../components/CatalogFilterBar'
import {
  COMPONENTS_CATALOG,
  ComponentId,
  getComponentCatalogById
} from '../data/componentsCatalog'
import { getAccentPreset, getStyleById, isDefaultAccentPreset, STYLE_THEMES } from '../data/styles'
import { buildComponentPrompt, getRuleModuleForComponent } from '../utils/promptBuilder'
import {
  getStyleCoverageStats,
  hasNativeImplForStyle
} from '../utils/stagingLoader'
import { ComponentPreviewCard } from '../components/ComponentPreviewCard'
import { SystemNativeStage } from '../components/SystemNativeStage'
import { useToast } from '../components/ToastProvider'

export type ComponentsLibraryView = 'gallery' | 'workbench' | 'matrix'

interface ComponentsPageProps {
  styleId: string
  accentId?: string
  initialView?: ComponentsLibraryView
  initialComponentId?: ComponentId
  onSelectStyle: (styleId: string) => void
  onOpenDetail: (id: ComponentId) => void
}

const CATEGORIES = [
  '全部',
  '通用基础',
  '导航与布局',
  '表单录入',
  '数据展示',
  '反馈与可视化',
  'AI 原生'
] as const

export function ComponentsPage({
  styleId,
  accentId,
  initialView,
  initialComponentId,
  onSelectStyle,
  onOpenDetail
}: ComponentsPageProps) {
  const { showToast } = useToast()
  const [view, setView] = useState<ComponentsLibraryView>(initialView ?? 'gallery')
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('全部')
  const [sourceFilter, setSourceFilter] = useState<'all' | 'native' | 'adapted'>('all')
  const [keyword, setKeyword] = useState('')
  const [workbenchId, setWorkbenchId] = useState<ComponentId>(initialComponentId ?? 'button')
  const [matrixCompareId, setMatrixCompareId] = useState<ComponentId | null>(null)

  useEffect(() => {
    if (initialView) setView(initialView)
  }, [initialView])

  useEffect(() => {
    if (initialComponentId) setWorkbenchId(initialComponentId)
  }, [initialComponentId])

  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)

  const styleStats = useMemo(
    () =>
      Object.fromEntries(
        STYLE_THEMES.map((t) => [t.id, getStyleCoverageStats(t.id)])
      ) as Record<string, { total: number; nativeCount: number; adaptedCount: number }>,
    []
  )

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase()
    return COMPONENTS_CATALOG.filter((item) => {
      if (category !== '全部' && item.category !== category) return false
      if (sourceFilter !== 'all') {
        const isNative = hasNativeImplForStyle(styleId, item.id)
        if (sourceFilter === 'native' && !isNative) return false
        if (sourceFilter === 'adapted' && isNative) return false
      }
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.highlights.some((h) => h.toLowerCase().includes(q))
      )
    })
  }, [category, sourceFilter, keyword, styleId])

  const activeWorkbenchItem = useMemo(
    () =>
      filtered.find((x) => x.id === workbenchId) ??
      filtered[0] ??
      getComponentCatalogById(workbenchId),
    [filtered, workbenchId]
  )

  const handleQuickCopy = async (itemIdOrRuleId: string, title: string) => {
    const item =
      COMPONENTS_CATALOG.find((c) => c.ruleId === itemIdOrRuleId || c.id === itemIdOrRuleId) ??
      COMPONENTS_CATALOG[0]
    const rule = getRuleModuleForComponent(item)
    const text = buildComponentPrompt({
      rule,
      styleId,
      accentId: activeAccent.id,
      intent: 'refactor',
      withStyleTokens: true
    })
    const accentLabel = isDefaultAccentPreset(activeStyle, activeAccent.id)
      ? activeStyle.name
      : `${activeStyle.name} · ${activeAccent.name}`
    try {
      await navigator.clipboard.writeText(text)
      showToast(`已复制「${title}」（${accentLabel}）Prompt`)
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  const curStats = styleStats[activeStyle.id]

  return (
    <div className="site-container page-body section-stack">
      {/* 顶部标题 + 视图切换 */}
      <div className="page-hero" style={{ marginBottom: 0 }}>
        <div>
          <span className="page-eyebrow">
            {COMPONENTS_CATALOG.length} 项组件 · {STYLE_THEMES.length} 套视觉体系 ·{' '}
            {curStats.nativeCount > 0
              ? `当前「${activeStyle.badge}」含 ${curStats.nativeCount} 项原版`
              : `当前「${activeStyle.badge}」`}
          </span>
          <h1>高保真组件库</h1>
        </div>

        <div className="seg" role="tablist" aria-label="组件库视图切换">
          <button
            type="button"
            className={view === 'gallery' ? 'on' : ''}
            onClick={() => setView('gallery')}
          >
            <LayoutGrid style={{ width: 13, height: 13 }} />
            <span>组件画廊 ({COMPONENTS_CATALOG.length})</span>
          </button>
          <button
            type="button"
            className={view === 'workbench' ? 'on' : ''}
            onClick={() => setView('workbench')}
          >
            <Layers style={{ width: 13, height: 13 }} />
            <span>交互工作台</span>
          </button>
          <button
            type="button"
            className={view === 'matrix' ? 'on' : ''}
            onClick={() => setView('matrix')}
          >
            <Grid3x3 style={{ width: 13, height: 13 }} />
            <span>15×{COMPONENTS_CATALOG.length} 风格矩阵</span>
          </button>
        </div>
      </div>

      {/* 15 套风格快速切换条 */}
      <div className="uni-styles-strip">
        {STYLE_THEMES.map((theme) => {
          const isSelected = theme.id === activeStyle.id
          const st = styleStats[theme.id]
          return (
            <button
              key={theme.id}
              type="button"
              className={`stg-system-tile ${isSelected ? 'on' : ''}`}
              onClick={() => onSelectStyle(theme.id)}
            >
              <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
                <span className="row" style={{ gap: 7, minWidth: 0 }}>
                  <span
                    className="stg-sys-dot"
                    style={{ background: theme.previewPalette.brand, width: 9, height: 9 }}
                  />
                  <b style={{ fontSize: 12.5, color: 'var(--ink)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {theme.badge}
                  </b>
                </span>
                <span className="mono" style={{ fontSize: 11, color: 'var(--brand-d)', fontWeight: 700, flex: 'none' }}>
                  {st.total}/{st.total}
                </span>
              </div>
              <div className="row" style={{ justifyContent: 'space-between', width: '100%', marginTop: 4 }}>
                <span className="hint" style={{ fontSize: 10.5 }}>
                  {st.nativeCount > 0 ? `${st.nativeCount} 体系原版 · ${st.adaptedCount} 风格适配` : `${st.total} 项风格专属`}
                </span>
                {isSelected && (
                  <Check style={{ width: 12, height: 12, color: 'var(--brand)', flex: 'none' }} />
                )}
              </div>
            </button>
          )
        })}
      </div>

      {/* 统一筛选栏：Row 1 下划线分类 Tab + Row 2 左搜索框、右来源分段切换 */}
      <CatalogFilterBar
        tabs={CATEGORIES.map((cat) => ({
          id: cat,
          label: cat,
          count:
            cat === '全部'
              ? COMPONENTS_CATALOG.length
              : COMPONENTS_CATALOG.filter((c) => c.category === cat).length
        }))}
        activeTab={category}
        onTabChange={(id) => setCategory(id as (typeof CATEGORIES)[number])}
        tabsAriaLabel="组件分类筛选"
        searchValue={keyword}
        onSearchChange={setKeyword}
        searchPlaceholder="搜索组件名、编号或键名…"
        searchAriaLabel="搜索组件"
        segments={
          view !== 'matrix'
            ? [
                { id: 'all', label: `全部 (${COMPONENTS_CATALOG.length})` },
                { id: 'native', label: `体系原版 (${curStats.nativeCount})` },
                { id: 'adapted', label: `风格适配 (${curStats.adaptedCount})` }
              ]
            : undefined
        }
        activeSegment={sourceFilter}
        onSegmentChange={(id) => setSourceFilter(id as 'all' | 'native' | 'adapted')}
        segmentsAriaLabel="按组件来源筛选"
      />

      {/* 视图 1：95 项全量画廊 */}
      {view === 'gallery' && (
        filtered.length === 0 ? (
          <div className="card">
            <div className="empty">
              <b>没有匹配的组件规范</b>
              <span>试试清空搜索词或切换分类 / 来源过滤</span>
              <button
                type="button"
                className="btn sm"
                style={{ marginTop: 8 }}
                onClick={() => {
                  setCategory('全部')
                  setSourceFilter('all')
                  setKeyword('')
                }}
              >
                重置筛选
              </button>
            </div>
          </div>
        ) : (
          <section className="swiss-section">
            <div className="swiss-grid">
              {filtered.map((item) => (
                <ComponentPreviewCard
                  key={item.id}
                  item={item}
                  styleId={styleId}
                  onOpen={onOpenDetail}
                  onQuickCopy={handleQuickCopy}
                />
              ))}
            </div>
          </section>
        )
      )}

      {/* 视图 2：交互工作台 */}
      {view === 'workbench' && (
        <div className="card">
          <div className="card-b">
            <div className="stg-master-detail">
              <div className="stg-catalog-rail">
                <div className="stg-catalog-rail-head">
                  <span>组件目录</span>
                  <span className="mono">{filtered.length} / {COMPONENTS_CATALOG.length}</span>
                </div>
                <div className="stg-catalog-scroll">
                  {filtered.length === 0 ? (
                    <div className="hint" style={{ padding: 16, textAlign: 'center', fontSize: 12 }}>
                      当前过滤条件下无匹配组件
                    </div>
                  ) : (
                    filtered.map((entry) => {
                      const isActive = activeWorkbenchItem.id === entry.id
                      const native = hasNativeImplForStyle(styleId, entry.id)
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          className={`stg-rail-item ${isActive ? 'on' : ''}`}
                          onClick={() => setWorkbenchId(entry.id)}
                        >
                          <div className="row" style={{ justifyContent: 'space-between', width: '100%', gap: 6 }}>
                            <b style={{ fontSize: 12.5 }}>{entry.code} {entry.title}</b>
                            <span
                              className={`tag ${native ? 'brand' : ''}`}
                              style={{ height: 16, fontSize: 9.5, padding: '0 5px', flex: 'none' }}
                            >
                              {native ? '体系原版' : '风格适配'}
                            </span>
                          </div>
                          <div className="row" style={{ justifyContent: 'space-between', width: '100%', gap: 6 }}>
                            <code className="mono" style={{ fontSize: 10.5, opacity: 0.72 }}>{entry.id}</code>
                            <span className="hint" style={{ fontSize: 10.5 }}>{entry.category}</span>
                          </div>
                        </button>
                      )
                    })
                  )}
                </div>
              </div>

              <div className="stg-detail-pane section-stack" style={{ gap: 14 }}>
                <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                  <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                    <span className="showcase-code">{activeWorkbenchItem.code}</span>
                    <h3 style={{ fontSize: 16 }}>{activeWorkbenchItem.title}</h3>
                    <span className="tag">{activeWorkbenchItem.category}</span>
                  </div>
                  <div className="row" style={{ gap: 8 }}>
                    <button
                      type="button"
                      className="btn sm"
                      onClick={() => handleQuickCopy(activeWorkbenchItem.ruleId, activeWorkbenchItem.title)}
                    >
                      复制 Prompt
                    </button>
                    <button
                      type="button"
                      className="btn primary sm"
                      onClick={() => onOpenDetail(activeWorkbenchItem.id)}
                    >
                      <span>进入规范详情页</span>
                      <ArrowUpRight style={{ width: 13, height: 13 }} />
                    </button>
                  </div>
                </div>

                <SystemNativeStage
                  componentId={activeWorkbenchItem.id}
                  activeStyleId={styleId}
                  onSelectStyle={onSelectStyle}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 视图 3：15 × 95 多风格全景矩阵 */}
      {view === 'matrix' && (
        <div className="section-stack">
          {matrixCompareId && (
            <SystemNativeStage
              componentId={matrixCompareId}
              activeStyleId={styleId}
              onSelectStyle={onSelectStyle}
              title={`多风格即时对比 · ${getComponentCatalogById(matrixCompareId).title}`}
            />
          )}

          <div className="card">
            <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3>{STYLE_THEMES.length} 套视觉风格 × {COMPONENTS_CATALOG.length} 项组件全景矩阵（当前显示 {filtered.length} 项）</h3>
                <div className="hint" style={{ marginTop: 2 }}>
                  ● 体系原版 · ◆ 风格适配
                </div>
              </div>
              <span className="tag ok mono">15 套风格全部可用</span>
            </div>

            <div className="card-b" style={{ padding: 0, overflowX: 'auto' }}>
              <table className="stg-matrix-table">
                <thead>
                  <tr>
                    <th className="stg-sticky-col">组件规范（{filtered.length}）</th>
                    {STYLE_THEMES.map((theme) => (
                      <th key={theme.id}>
                        <div className="stg-mx-head" title={theme.name}>
                          <i style={{ background: theme.previewPalette.brand }} />
                          <span>{theme.badge}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id}>
                      <td className="stg-sticky-col">
                        <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                          <button
                            type="button"
                            style={{ border: 0, background: 'none', textAlign: 'left', cursor: 'pointer', padding: 0 }}
                            onClick={() => onOpenDetail(item.id)}
                          >
                            <b style={{ fontSize: 12, color: 'var(--ink)' }}>{item.code} {item.title}</b>
                            <div>
                              <code className="mono hint" style={{ fontSize: 10 }}>{item.id} · {item.category}</code>
                            </div>
                          </button>
                          <button
                            type="button"
                            className="btn ghost sm"
                            style={{ height: 22, padding: '0 6px', fontSize: 10.5 }}
                            onClick={() => setMatrixCompareId(item.id)}
                          >
                            <Columns2 style={{ width: 11, height: 11 }} />
                            <span>对比</span>
                          </button>
                        </div>
                      </td>
                      {STYLE_THEMES.map((theme) => {
                        const native = hasNativeImplForStyle(theme.id, item.id)
                        return (
                          <td key={theme.id} style={{ textAlign: 'center' }}>
                            <button
                              type="button"
                              className={`stg-mx-cell ${native ? 'native' : 'adapted'}`}
                              style={{ color: native ? theme.previewPalette.brand : 'var(--ink-3)' }}
                              title={`${theme.name} · ${item.title}（${native ? '设计体系原版参考' : '视觉风格适配'}）`}
                              onClick={() => {
                                onSelectStyle(theme.id)
                                setWorkbenchId(item.id)
                                setView('workbench')
                              }}
                            >
                              {native ? '●' : '◆'}
                            </button>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
