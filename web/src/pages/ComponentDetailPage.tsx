import { lazy, Suspense } from 'react'
import { ArrowLeft, ArrowRight, Check, Copy, Plus, X } from 'lucide-react'
import { COMPONENTS_CATALOG, ComponentId, getComponentCatalogById } from '../data/componentsCatalog'
import { buildComponentPrompt, getRuleModuleForComponent } from '../utils/promptBuilder'
import { ComponentPreviewCard } from '../components/ComponentPreviewCard'
import { PromptCopyPanel } from '../components/PromptCopyPanel'
import { SystemNativeStage } from '../components/SystemNativeStage'
import { useToast } from '../components/ToastProvider'
import type { ComponentsLibraryView } from './ComponentsPage'

// 按需懒加载 7 项含深层机制验证的专项沙盒（集成至顶部交互台「规范专项验证」页签）
const FormVerifyLab = lazy(() =>
  import('./components/FormSpecTab').then((m) => ({ default: m.FormVerifyLab }))
)
const TableVerifyLab = lazy(() =>
  import('./components/TableSpecTab').then((m) => ({ default: m.TableVerifyLab }))
)
const SelectVerifyLab = lazy(() =>
  import('./components/SelectSpecTab').then((m) => ({ default: m.SelectVerifyLab }))
)
const OverlayVerifyLab = lazy(() =>
  import('./components/OverlaySpecTab').then((m) => ({ default: m.OverlayVerifyLab }))
)
const FilterVerifyLab = lazy(() =>
  import('./components/FilterListSpecTab').then((m) => ({ default: m.FilterVerifyLab }))
)
const ChartVerifyLab = lazy(() =>
  import('./components/ChartSpecTab').then((m) => ({ default: m.ChartVerifyLab }))
)
const TooltipPopoverVerifyLab = lazy(() =>
  import('./components/TooltipPopoverSpecTab').then((m) => ({
    default: m.TooltipPopoverVerifyLab
  }))
)

interface ComponentDetailPageProps {
  componentId: ComponentId
  styleId: string
  accentId: string
  selectedRuleIds: string[]
  onToggleBundle: (ruleId: string) => void
  onSelectStyle: (styleId: string) => void
  onOpenLibrary: (view: ComponentsLibraryView, componentId?: ComponentId) => void
  onBack: () => void
  onSelectComponent: (id: ComponentId) => void
}

function VerifyLabFallback() {
  return (
    <div className="section-stack" style={{ gap: 10 }}>
      <div className="skel" style={{ width: '36%', height: 18 }} />
      <div className="skel" style={{ width: '100%', height: 120 }} />
      <div className="skel" style={{ width: '78%', height: 16 }} />
    </div>
  )
}

function renderVerifyLab(specKey: string): React.ReactNode | undefined {
  switch (specKey) {
    case 'table':
      return (
        <Suspense fallback={<VerifyLabFallback />}>
          <TableVerifyLab />
        </Suspense>
      )
    case 'form':
      return (
        <Suspense fallback={<VerifyLabFallback />}>
          <FormVerifyLab />
        </Suspense>
      )
    case 'select':
      return (
        <Suspense fallback={<VerifyLabFallback />}>
          <SelectVerifyLab />
        </Suspense>
      )
    case 'overlay':
      return (
        <Suspense fallback={<VerifyLabFallback />}>
          <OverlayVerifyLab />
        </Suspense>
      )
    case 'filter':
      return (
        <Suspense fallback={<VerifyLabFallback />}>
          <FilterVerifyLab />
        </Suspense>
      )
    case 'chart':
      return (
        <Suspense fallback={<VerifyLabFallback />}>
          <ChartVerifyLab />
        </Suspense>
      )
    case 'tooltip-popover':
      return (
        <Suspense fallback={<VerifyLabFallback />}>
          <TooltipPopoverVerifyLab />
        </Suspense>
      )
    default:
      return undefined
  }
}

export function ComponentDetailPage({
  componentId,
  styleId,
  accentId,
  selectedRuleIds,
  onToggleBundle,
  onSelectStyle,
  onOpenLibrary,
  onBack,
  onSelectComponent
}: ComponentDetailPageProps) {
  const { showToast } = useToast()
  const item = getComponentCatalogById(componentId)
  const itemRule = getRuleModuleForComponent(item)
  const relatedItems = COMPONENTS_CATALOG.filter((c) => c.id !== item.id && c.category === item.category)
    .concat(COMPONENTS_CATALOG.filter((c) => c.id !== item.id && c.category !== item.category))
    .slice(0, 3)
  const inBundle = selectedRuleIds.includes(item.ruleId)

  const copyPromptForItem = async (targetId: string, title: string) => {
    const targetItem = getComponentCatalogById(targetId)
    const targetRule = getRuleModuleForComponent(targetItem)
    const text = buildComponentPrompt({
      rule: targetRule,
      styleId,
      accentId,
      intent: 'refactor',
      withStyleTokens: true
    })
    try {
      await navigator.clipboard.writeText(text)
      showToast(`已复制「${title}」改造提示词`)
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  const specKey = item.legacySpecId ?? item.id
  const verifyLab = renderVerifyLab(specKey)

  return (
    <div className="site-container page-body section-stack">
      <div className="detail-topbar" style={{ marginBottom: 0 }}>
        <button type="button" className="btn ghost sm" onClick={onBack}>
          <ArrowLeft className="i" />
          <span>返回组件库</span>
        </button>

        <div className="row" style={{ gap: 8 }}>
          <button
            type="button"
            className={`btn sm ${inBundle ? 'on' : ''}`}
            onClick={() => onToggleBundle(item.ruleId)}
          >
            {inBundle ? <Check className="i" /> : <Plus className="i" />}
            <span>{inBundle ? '已在打包袋' : '加入打包袋'}</span>
          </button>
          <button
            type="button"
            className="btn primary sm"
            onClick={() => copyPromptForItem(item.id, item.title)}
          >
            <Copy className="i" />
            <span>一键复制改造 Prompt</span>
          </button>
        </div>
      </div>

      <div className="page-hero" style={{ marginBottom: 0 }}>
        <div>
          <span className="page-eyebrow">
            {item.code} · {item.category} · {item.highlights.join(' · ')}
          </span>
          <h1>{item.title}</h1>
          <p>{item.subtitle}</p>
        </div>
      </div>

      {/* Section 1: 唯一交互预览台（含 15 风格单/双对照，7 类复杂组件附带第 3 页签「规范专项验证」） */}
      <SystemNativeStage
        componentId={item.id}
        activeStyleId={styleId}
        onSelectStyle={onSelectStyle}
        onOpenLibrary={onOpenLibrary}
        title="多风格交互预览"
        verifyLab={verifyLab}
      />

      {/* Section 2 & 3: 统一 Don't / Do 正反红线对比 + AI 改造 Prompt 面板 */}
      <div className="section-stack">
        <div className="compare-grid">
          <div className="compare-card dont">
            <div className="cc-head">
              <X className="i" />
              <span>Don&apos;t · 反例警示</span>
            </div>
            <div className="cc-body section-stack" style={{ gap: 10 }}>
              <div className="hint" style={{ color: 'var(--ink-2)', lineHeight: 1.75 }}>
                {item.dontText ?? `忽略「${item.title}」的状态反馈与键盘可访问性，直接套用静态占位布局。`}
              </div>
              {specKey === 'table' && (
                <div
                  className="row"
                  style={{
                    gap: 6,
                    flexWrap: 'wrap',
                    padding: '8px 10px',
                    borderRadius: 8,
                    background: 'var(--surface-2)',
                    border: '1px solid var(--line-2)'
                  }}
                >
                  <span className="btn sm">详情</span>
                  <span className="btn sm">编辑</span>
                  <span className="btn sm">转派</span>
                  <span className="btn sm">复制</span>
                  <span className="btn sm">删除</span>
                </div>
              )}
              {specKey === 'form' && (
                <div
                  style={{
                    padding: 10,
                    borderRadius: 10,
                    background: 'var(--surface-2)',
                    border: '1px dashed var(--line)',
                    fontSize: 12,
                    color: 'var(--ink-3)'
                  }}
                >
                  [指标输入框] → [阈值] → [升级开关(关)] → [灰置超时框] → [灰置接收人框] → [Webhook 全展开] → [保存] [应用] 两个实心主按钮
                </div>
              )}
            </div>
          </div>

          <div className="compare-card do">
            <div className="cc-head">
              <Check className="i" />
              <span>Do · 规范要点</span>
            </div>
            <div className="cc-body">
              <ul style={{ paddingLeft: 18, color: 'var(--ink-2)', lineHeight: 1.75, fontSize: 12.5 }}>
                {itemRule.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <PromptCopyPanel
          rule={itemRule}
          styleId={styleId}
          accentId={accentId}
          inBundle={inBundle}
          onToggleBundle={onToggleBundle}
        />
      </div>

      <section className="ed-section" style={{ marginTop: 18 }}>
        <div className="ed-section-head">
          <div>
            <span className="ed-eyebrow">MORE COMPONENTS</span>
            <h2>继续浏览</h2>
          </div>
          <button type="button" className="ed-link" onClick={onBack}>
            <span>全部 {COMPONENTS_CATALOG.length} 项</span>
            <ArrowRight className="i" />
          </button>
        </div>
        <div className="swiss-section">
          <div className="swiss-grid">
            {relatedItems.map((rel) => (
              <ComponentPreviewCard
                key={rel.id}
                item={rel}
                styleId={styleId}
                onOpen={onSelectComponent}
                onQuickCopy={copyPromptForItem}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
