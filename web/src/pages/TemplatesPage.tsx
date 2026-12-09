import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Monitor,
  Smartphone
} from 'lucide-react'
import {
  buildTemplateStarterPrompt,
  getTemplateById,
  PAGE_TEMPLATES,
  TemplateId
} from '../data/templates'
import { getAccentPreset, getStyleById, STYLE_THEMES } from '../data/styles'
import { CustomSelect } from '../components/CustomSelect'
import { CatalogFilterBar } from '../components/CatalogFilterBar'
import { useToast } from '../components/ToastProvider'
import { TemplateThumbnail } from '../components/templates/TemplateThumbnail'
import { ListDetailTemplate } from '../components/templates/ListDetailTemplate'
import { OpsDashboardTemplate } from '../components/templates/OpsDashboardTemplate'
import { AiCopilotTemplate } from '../components/templates/AiCopilotTemplate'
import { RuleConfigFormTemplate } from '../components/templates/RuleConfigFormTemplate'
import { SettingsRbacTemplate } from '../components/templates/SettingsRbacTemplate'
import { WorkflowKanbanTemplate } from '../components/templates/WorkflowKanbanTemplate'
import type { RouteTarget } from './HomePage'
import '../styles/templates.css'

interface TemplatesPageProps {
  templateId?: TemplateId
  styleId: string
  accentId: string
  onSelectStyle: (id: string) => void
  onSelectAccent: (accentId: string) => void
  onOpenTemplate: (id: TemplateId) => void
  onBackToList: () => void
  onNavigate: (target: RouteTarget) => void
}

const TEMPLATE_SHORT_LABELS: Record<TemplateId, string> = {
  'list-detail-workbench': '列表详情',
  'ops-monitoring-dashboard': '数据看板',
  'ai-copilot-workspace': 'AI 助手',
  'rule-config-form': '规则表单',
  'settings-rbac-center': '权限中心',
  'workflow-approval-kanban': '审批看板'
}

export function TemplatesPage({
  templateId,
  styleId,
  accentId,
  onSelectStyle,
  onSelectAccent,
  onOpenTemplate,
  onBackToList,
  onNavigate
}: TemplatesPageProps) {
  const { showToast } = useToast()
  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)

  const [viewportMode, setViewportMode] = useState<'desktop' | 'narrow'>('desktop')
  const [specOpen, setSpecOpen] = useState(false)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [categoryFilter, setCategoryFilter] = useState<string>('全部')

  const listCategories = ['全部', ...Array.from(new Set(PAGE_TEMPLATES.map((t) => t.category)))]
  const filteredTemplates = useMemo(
    () =>
      categoryFilter === '全部'
        ? PAGE_TEMPLATES
        : PAGE_TEMPLATES.filter((t) => t.category === categoryFilter),
    [categoryFilter]
  )

  const currentTemplate = useMemo(
    () => (templateId ? getTemplateById(templateId) : null),
    [templateId]
  )

  const starterPrompt = useMemo(() => {
    if (!currentTemplate) return ''
    return buildTemplateStarterPrompt({
      template: currentTemplate,
      styleId,
      accentId,
      includeTokensCss: true
    })
  }, [currentTemplate, styleId, accentId])

  const copyPrompt = async (tplId: TemplateId) => {
    const tpl = getTemplateById(tplId)
    const prompt = buildTemplateStarterPrompt({
      template: tpl,
      styleId,
      accentId,
      includeTokensCss: true
    })
    try {
      await navigator.clipboard.writeText(prompt)
      setCopiedKey(tplId)
      showToast(`已复制「${tpl.title}」（${activeStyle.name}）整页开局 Prompt`)
      window.setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      showToast('复制失败，请展开提示词手动复制')
    }
  }

  /* ==================== 列表页：宽画幅精致缩略卡片 ==================== */
  if (!currentTemplate) {
    return (
      <div className="site-container page-body section-stack">
        <nav className="row" aria-label="风格与样板" style={{ gap: 16 }}>
          <a href="#/styles" onClick={(event) => { event.preventDefault(); onNavigate({ page: 'styles' }) }}>王牌风格</a>
          <a href="#/templates" aria-current="page">6 套交互样板</a>
        </nav>
        <div className="page-hero" style={{ marginBottom: 0 }}>
          <div>
            <span className="page-eyebrow">
              {PAGE_TEMPLATES.length} 套整页骨架 · 实时跟随「{activeStyle.name} · {activeAccent.name}」
            </span>
            <h1>整页原型样板</h1>
          </div>

          <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
            <div style={{ width: 204 }}>
              <CustomSelect
                ariaLabel="切换预览风格"
                size="sm"
                value={activeStyle.id}
                onChange={onSelectStyle}
                options={STYLE_THEMES.map((s) => ({
                  value: s.id,
                  label: `${s.name}${s.isDark ? ' · 深色' : ''}`
                }))}
              />
            </div>
            <span className="accent-dots">
              {activeStyle.accentPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  title={preset.name}
                  aria-label={`切换主题色 ${preset.name}`}
                  className={`accent-dot ${preset.id === activeAccent.id ? 'on' : ''}`}
                  style={{ background: preset.brand }}
                  onClick={() => onSelectAccent(preset.id)}
                />
              ))}
            </span>
          </div>
        </div>

        <CatalogFilterBar
          tabs={listCategories.map((cat) => ({
            id: cat,
            label: cat,
            count:
              cat === '全部'
                ? PAGE_TEMPLATES.length
                : PAGE_TEMPLATES.filter((t) => t.category === cat).length
          }))}
          activeTab={categoryFilter}
          onTabChange={setCategoryFilter}
          tabsAriaLabel="样板分类筛选"
        />

        <div className="tpl-gallery-grid tpl-gallery-grid--canvas">
            {filteredTemplates.map((tpl) => (
              <article
                key={tpl.id}
                className="tpl-gallery-card"
                onClick={() => onOpenTemplate(tpl.id)}
              >
                <div className="tpl-gallery-top">
                  <span className="swiss-badge">
                    <em>{tpl.code}</em>
                    <span>·</span>
                    <span>{tpl.category}</span>
                  </span>
                  <div
                    className="row"
                    style={{ gap: 6 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      className="btn ghost sm"
                      onClick={() => copyPrompt(tpl.id)}
                    >
                      {copiedKey === tpl.id ? (
                        <Check style={{ width: 13, height: 13, color: 'var(--ok)' }} />
                      ) : (
                        <Copy style={{ width: 13, height: 13 }} />
                      )}
                      <span>{copiedKey === tpl.id ? '已复制' : '复制 Prompt'}</span>
                    </button>
                    <span className="swiss-hover-arrow" aria-hidden="true">
                      <ArrowUpRight style={{ width: 15, height: 15 }} />
                    </span>
                  </div>
                </div>

                {/* 宽画幅交互结构缩略画布 */}
                <div className="tpl-gallery-stage">
                  <TemplateThumbnail templateId={tpl.id} />
                </div>

                <div className="tpl-gallery-info">
                  <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                    <h3>{tpl.title}</h3>
                    <span className="mono hint" style={{ fontSize: 11.5 }}>
                      {tpl.englishTitle}
                    </span>
                  </div>
                  <p>{tpl.summary}</p>
                  <div className="tpl-gallery-tags">
                    {tpl.highlights.map((h) => (
                      <span key={h} className="showcase-tag">
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
      </div>
    )
  }

  /* ==================== 独立样板预览页 ==================== */
  return (
    <div className="site-container" style={{ paddingTop: 22, paddingBottom: 68 }}>
      <div className="section-stack" style={{ gap: 16 }}>
        {/* 顶部控制条：返回列表 + 单行样板切换 + 桌面/窄屏切换 + 3 套风格切换 + 一键复制整页开局 Prompt */}
        <div className="tpl-preview-toolbar">
          <div className="tpl-preview-left">
            <button
              type="button"
              className="btn sm"
              onClick={onBackToList}
            >
              <ArrowLeft className="i" />
              <span>样板库</span>
            </button>

            <div className="tpl-preview-tabs" role="tablist" aria-label="切换整页样板">
              {PAGE_TEMPLATES.map((tpl) => {
                const on = tpl.id === currentTemplate.id
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    role="tab"
                    title={tpl.title}
                    aria-selected={on}
                    className={`tpl-preview-tab ${on ? 'on' : ''}`}
                    onClick={() => onOpenTemplate(tpl.id)}
                  >
                    <span className="mono">{tpl.code}</span>
                    <span>{TEMPLATE_SHORT_LABELS[tpl.id] ?? tpl.title}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="tpl-preview-controls">
            {/* 桌面 / 窄屏预览宽度切换 */}
            <div className="seg" aria-label="预览视口宽度">
              <button
                type="button"
                className={viewportMode === 'desktop' ? 'on' : ''}
                title="桌面宽度预览"
                onClick={() => setViewportMode('desktop')}
              >
                <Monitor style={{ width: 13, height: 13, marginRight: 4, verticalAlign: '-2px' }} />
                桌面
              </button>
              <button
                type="button"
                className={viewportMode === 'narrow' ? 'on' : ''}
                title="窄屏宽度预览 (540px)"
                onClick={() => setViewportMode('narrow')}
              >
                <Smartphone style={{ width: 13, height: 13, marginRight: 4, verticalAlign: '-2px' }} />
                窄屏
              </button>
            </div>

            {/* 3 套全站风格实时切换 */}
            <div style={{ width: 196 }}>
              <CustomSelect
                ariaLabel="切换全站 3 套视觉风格"
                size="sm"
                value={activeStyle.id}
                onChange={onSelectStyle}
                options={STYLE_THEMES.map((s) => ({
                  value: s.id,
                  label: `${s.name}${s.isDark ? ' · 深色' : ''}`
                }))}
              />
            </div>

            {/* 当前风格主题色快速点选 */}
            <span className="accent-dots">
              {activeStyle.accentPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  title={`主题色：${preset.name}`}
                  aria-label={`切换主题色 ${preset.name}`}
                  className={`accent-dot ${preset.id === activeAccent.id ? 'on' : ''}`}
                  style={{ background: preset.brand }}
                  onClick={() => onSelectAccent(preset.id)}
                />
              ))}
            </span>

            {/* 一键复制整页开局 Prompt */}
            <button
              type="button"
              className="btn primary sm"
              onClick={() => copyPrompt(currentTemplate.id)}
            >
              {copiedKey === currentTemplate.id ? (
                <Check className="i" />
              ) : (
                <Copy className="i" />
              )}
              <span>
                {copiedKey === currentTemplate.id ? '已复制开局 Prompt' : '复制整页开局 Prompt'}
              </span>
            </button>
          </div>
        </div>

        {/* 实时交互样板舞台（跟随桌面/窄屏宽度与全站 3 套风格换肤） */}
        <div className={`tpl-stage-shell ${viewportMode === 'narrow' ? 'is-narrow' : ''}`}>
          <div className="tpl-stage-chrome">
            <div className="tpl-chrome-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="tpl-chrome-meta mono">
              <span>
                {currentTemplate.code} {currentTemplate.title}
              </span>
              <span>·</span>
              <span>
                {activeStyle.name} ({activeAccent.name})
              </span>
              <span>·</span>
              <span>{viewportMode === 'desktop' ? '100% 桌面视口' : '540px 窄屏视口'}</span>
            </div>
          </div>

          <div className="tpl-stage-canvas">
            {currentTemplate.id === 'list-detail-workbench' && (
              <ListDetailTemplate narrow={viewportMode === 'narrow'} />
            )}
            {currentTemplate.id === 'ops-monitoring-dashboard' && (
              <OpsDashboardTemplate narrow={viewportMode === 'narrow'} />
            )}
            {currentTemplate.id === 'ai-copilot-workspace' && (
              <AiCopilotTemplate narrow={viewportMode === 'narrow'} />
            )}
            {currentTemplate.id === 'rule-config-form' && (
              <RuleConfigFormTemplate narrow={viewportMode === 'narrow'} />
            )}
            {currentTemplate.id === 'settings-rbac-center' && (
              <SettingsRbacTemplate narrow={viewportMode === 'narrow'} />
            )}
            {currentTemplate.id === 'workflow-approval-kanban' && (
              <WorkflowKanbanTemplate narrow={viewportMode === 'narrow'} />
            )}
          </div>
        </div>

        {/* 可折叠的整页规范与开局 Prompt 源码区（默认收起，保持页面清爽） */}
        <section className="card">
          <button
            type="button"
            className="tpl-adv-toggle"
            aria-expanded={specOpen}
            onClick={() => setSpecOpen((v) => !v)}
          >
            {specOpen ? (
              <ChevronDown style={{ width: 15, height: 15 }} />
            ) : (
              <ChevronRight style={{ width: 15, height: 15 }} />
            )}
            <b>查看完整布局规格与整页开局 Prompt（已融合「{activeStyle.name}」Tokens 与视觉红线）</b>
            <span className="hint" style={{ marginLeft: 'auto', fontSize: 12 }}>
              {currentTemplate.modules.join(' · ')}
            </span>
          </button>

          {specOpen && (
            <div className="card-b section-stack" style={{ paddingTop: 4 }}>
              <div className="g2" style={{ marginBottom: 0 }}>
                <div className="tpl-spec-block">
                  <h4>布局与交互约束</h4>
                  <ul>
                    {currentTemplate.layoutSpec.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="tpl-spec-block">
                  <h4>交付自检清单</h4>
                  <ul>
                    {currentTemplate.verifyChecks.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontWeight: 650, fontSize: 13 }}>
                    整页开局 Prompt（可直接粘贴给 Cursor / Claude / v0）
                  </span>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => copyPrompt(currentTemplate.id)}
                  >
                    <Copy className="i" />
                    <span>复制全部</span>
                  </button>
                </div>
                <div className="codebox codebox-scroll">{starterPrompt}</div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
