import { useMemo, useState } from 'react'
import { CatalogFilterBar } from '../components/CatalogFilterBar'
import { COMPONENTS_CATALOG, type ComponentId } from '../data/componentsCatalog'
import { getAccentPreset, getStyleById } from '../data/styles'
import { buildComponentPrompt, getRuleModuleForComponent } from '../utils/promptBuilder'
import { ComponentPreviewCard } from '../components/ComponentPreviewCard'
import { UnifiedComponentViewport } from '../components/unified'
import { useToast } from '../components/ToastProvider'

interface ComponentsPageProps {
  styleId: string
  accentId: string
  initialComponentId?: ComponentId
  onOpenDetail: (id: ComponentId) => void
}

const CATEGORIES = ['全部', '通用基础', '导航与布局', '表单录入', '数据展示', '反馈与可视化', 'AI 原生'] as const

export function ComponentsPage({ styleId, accentId, initialComponentId, onOpenDetail }: ComponentsPageProps) {
  const { showToast } = useToast()
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('全部')
  const [keyword, setKeyword] = useState('')
  const style = getStyleById(styleId)
  const accent = getAccentPreset(style, accentId)
  const filtered = useMemo(() => {
    const query = keyword.trim().toLowerCase()
    return COMPONENTS_CATALOG.filter((item) =>
      (category === '全部' || item.category === category) &&
      (!query || `${item.title} ${item.id} ${item.subtitle}`.toLowerCase().includes(query))
    )
  }, [category, keyword])

  const copyPrompt = async (id: string, title: string) => {
    const item = COMPONENTS_CATALOG.find((entry) => entry.id === id || entry.ruleId === id)
    if (!item) return
    try {
      await navigator.clipboard.writeText(buildComponentPrompt({
        rule: getRuleModuleForComponent(item), styleId, accentId: accent.id, intent: 'refactor', withStyleTokens: true
      }))
      showToast(`已复制「${title}」Prompt`)
    } catch {
      showToast('复制失败，请进入组件详情手动复制')
    }
  }

  return (
    <div className="site-container page-body section-stack">
      <div className="page-hero" style={{ marginBottom: 0 }}>
        <div><span className="page-eyebrow">{COMPONENTS_CATALOG.length} 项自有统一组件 · 当前风格：{style.name}</span><h1>SpecCraft 自有组件</h1><p>统一实现、统一交互，不再混用外部设计系统演示。</p></div>
      </div>
      {initialComponentId && <UnifiedComponentViewport componentId={initialComponentId} styleId={styleId} inheritAccent />}
      <CatalogFilterBar
        tabs={CATEGORIES.map((id) => ({ id, label: id, count: id === '全部' ? COMPONENTS_CATALOG.length : COMPONENTS_CATALOG.filter((item) => item.category === id).length }))}
        activeTab={category}
        onTabChange={(id) => setCategory(id as (typeof CATEGORIES)[number])}
        tabsAriaLabel="组件分类筛选"
        searchValue={keyword}
        onSearchChange={setKeyword}
        searchPlaceholder="搜索自有组件"
        searchAriaLabel="搜索组件"
      />
      {filtered.length ? (
        <section className="swiss-section"><div className="swiss-grid">
          {filtered.map((item) => <ComponentPreviewCard key={item.id} item={item} styleId={styleId} onOpen={onOpenDetail} onQuickCopy={copyPrompt} />)}
        </div></section>
      ) : (
        <div className="empty"><b>没有匹配的组件</b><button type="button" className="btn sm" onClick={() => { setCategory('全部'); setKeyword('') }}>重置筛选</button></div>
      )}
    </div>
  )
}
