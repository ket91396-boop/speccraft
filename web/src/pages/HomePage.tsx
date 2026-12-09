import { useMemo } from 'react'
import { ArrowRight, ArrowUpRight, Copy } from 'lucide-react'
import {
  COMPONENTS_CATALOG,
  ComponentId,
  getComponentCatalogById
} from '../data/componentsCatalog'
import { getAccentPreset, getStyleById, isDefaultAccentPreset, STYLE_THEMES } from '../data/styles'
import { MOTION_ITEMS } from '../data/motions'
import {
  buildComponentPrompt,
  buildStyleInitPrompt,
  getRuleModuleForComponent
} from '../utils/promptBuilder'
import { ComponentPreviewCard } from '../components/ComponentPreviewCard'
import { StyleNativeForm, StyleNativeTable } from '../components/StyleNativePrimitives'
import { AiToolSetupSection } from '../components/AiToolSetupSection'
import { AiEngineCompareStage } from '../components/AiEngineCompareStage'
import { useToast } from '../components/ToastProvider'
import { PresenceStats } from '../services/presence'
import { ComponentsLibraryView } from './ComponentsPage'
import { buildTemplateStarterPrompt, PAGE_TEMPLATES, TemplateId } from '../data/templates'
import { TemplateThumbnail } from '../components/templates/TemplateThumbnail'

export type RouteTarget =
  | { page: 'home' }
  | { page: 'rules' }
  | { page: 'components'; view?: ComponentsLibraryView; componentId?: ComponentId }
  | { page: 'component-detail'; componentId: ComponentId }
  | { page: 'templates'; templateId?: TemplateId }
  | { page: 'styles' }
  | { page: 'motions'; motionId?: string }
  | { page: 'builder' }
  | { page: 'verify' }

interface HomePageProps {
  styleId: string
  accentId: string
  selectedRuleIds: string[]
  presence: PresenceStats
  onNavigate: (target: RouteTarget) => void
  onSelectStyle: (id: string) => void
  onSelectAccent: (accentId: string) => void
}

const CURATED_COMPONENT_IDS: ComponentId[] = [
  'table',
  'form',
  'button',
  'select',
  'ai-chat',
  'ai-approval'
]

const CURATED_MOTION_IDS = ['floating-drawer', 'border-beam', 'number-ticker', 'pulse-tabular-kpi'] as const

function shortStyleLabel(name: string): string {
  return name.includes(' · ') ? name.split(' · ')[1] : name
}

function renderMotionVignette(id: string) {
  if (id === 'floating-drawer') {
    return (
      <div className="ed-vignette ed-vg-drawer" aria-hidden="true">
        <div className="ed-vg-canvas" />
        <div className="ed-vg-panel">
          <span className="ed-vg-bar" style={{ width: '54%' }} />
          <span className="ed-vg-line" style={{ width: '82%' }} />
          <span className="ed-vg-line" style={{ width: '64%' }} />
        </div>
      </div>
    )
  }
  if (id === 'border-beam') {
    return (
      <div className="ed-vignette ed-vg-beam" aria-hidden="true">
        <div className="ed-vg-beam-card">
          <span className="ed-vg-beam-arc" />
          <span className="ed-vg-beam-chip">AI Task</span>
          <span className="ed-vg-line" style={{ width: '74%' }} />
        </div>
      </div>
    )
  }
  if (id === 'number-ticker') {
    return (
      <div className="ed-vignette ed-vg-ticker" aria-hidden="true">
        <div className="ed-vg-kpi">
          <span className="ed-vg-kpi-label">SLA 达成率</span>
          <b className="mono">99.94%</b>
        </div>
        <div className="ed-vg-bars">
          <i style={{ height: '42%' }} />
          <i style={{ height: '65%' }} />
          <i style={{ height: '54%' }} />
          <i style={{ height: '86%' }} />
          <i style={{ height: '94%' }} />
        </div>
      </div>
    )
  }
  return (
    <div className="ed-vignette ed-vg-beacon" aria-hidden="true">
      <div className="ed-vg-beacon-pill">
        <span className="ed-vg-beacon-dot" />
        <span>实时采集 · 延迟 18ms</span>
      </div>
    </div>
  )
}

export function HomePage({
  styleId,
  accentId,
  selectedRuleIds,
  onNavigate,
  onSelectStyle,
  onSelectAccent
}: HomePageProps) {
  const { showToast } = useToast()
  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)

  const curatedComponents = useMemo(
    () =>
      CURATED_COMPONENT_IDS.map((id) => COMPONENTS_CATALOG.find((c) => c.id === id)).filter(
        (c): c is NonNullable<typeof c> => Boolean(c)
      ),
    []
  )

  const curatedMotions = useMemo(
    () =>
      CURATED_MOTION_IDS.map((id) => MOTION_ITEMS.find((m) => m.id === id)).filter(
        (m): m is NonNullable<typeof m> => Boolean(m)
      ),
    []
  )

  const handleQuickCopyComponent = async (ruleIdOrId: string, title: string) => {
    const item = getComponentCatalogById(ruleIdOrId)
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

  const copyTemplateStarter = async (tplId: TemplateId, title: string) => {
    const tpl = PAGE_TEMPLATES.find((t) => t.id === tplId)
    if (!tpl) return
    const text = buildTemplateStarterPrompt({
      template: tpl,
      styleId,
      accentId,
      includeTokensCss: true
    })
    try {
      await navigator.clipboard.writeText(text)
      showToast(`已复制「${title}」（${activeStyle.name}）整页 Prompt`)
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  const copyStyleInit = async () => {
    const text = buildStyleInitPrompt(activeStyle.id, activeAccent.id)
    const accentLabel = isDefaultAccentPreset(activeStyle, activeAccent.id)
      ? activeStyle.name
      : `${activeStyle.name} · ${activeAccent.name}`
    try {
      await navigator.clipboard.writeText(text)
      showToast(`已复制「${accentLabel}」视觉初始化 Prompt`)
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  return (
    <div className="site-container">
      {/* Editorial Hero */}
      <section className="editorial-hero">
        <div className="hero-eyebrow">
          <span className="dot-live" />
          <span className="mono">
            CLI + Agent Skills · {COMPONENTS_CATALOG.length} 组件 · {STYLE_THEMES.length} 风格 ·{' '}
            {PAGE_TEMPLATES.length} 样板
          </span>
        </div>

        <h1>
          好的规范，
          <br />
          <span className="eh-accent">让 AI 工程与原型</span>一次做对。
        </h1>

        <p className="eh-sub">
          一句话让 Claude Code / WorkBuddy / Codex 安装 SpecCraft Skill & CLI：支持单文件 HTML 原型与 React / Tailwind Tokens 双线交付，并自带无头浏览器真机审计门禁。
        </p>

        <div className="eh-actions">
          <button
            type="button"
            className="btn-ink"
            onClick={() => {
              const el = document.getElementById('ai-setup-section')
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >
            <span>一键接入 Agent Skill & CLI</span>
            <ArrowRight className="i" />
          </button>

          <button
            type="button"
            className="btn-pill"
            onClick={() => onNavigate({ page: 'components' })}
          >
            <span>浏览组件库</span>
          </button>

          <button
            type="button"
            className="btn-pill"
            onClick={() => onNavigate({ page: 'builder' })}
          >
            <span>Prompt & Token 打包台</span>
          </button>
        </div>

        {/* 轻量风格切换条：一行完成全站 15 套风格与主题色实时预览 */}
        <div className="home-theme-dock" aria-label="快速切换全站视觉风格">
          <div className="home-theme-pills">
            {STYLE_THEMES.map((theme) => {
              const isActive = theme.id === activeStyle.id
              return (
                <button
                  key={theme.id}
                  type="button"
                  title={theme.name}
                  className={`home-theme-pill ${isActive ? 'on' : ''}`}
                  onClick={() => onSelectStyle(theme.id)}
                >
                  <span
                    className="home-theme-swatch"
                    style={{ background: theme.previewPalette.brand }}
                  />
                  <span>{shortStyleLabel(theme.name)}</span>
                </button>
              )
            })}
          </div>

          <div className="home-theme-meta">
            {activeStyle.accentPresets.length > 1 && (
              <span className="accent-dots" aria-label="切换当前风格主题色">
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
            )}
            <button
              type="button"
              className="ed-link"
              style={{ fontSize: 12.5 }}
              onClick={() => onNavigate({ page: 'styles' })}
            >
              <span>风格源码与 Tokens</span>
              <ArrowRight style={{ width: 13, height: 13 }} />
            </button>
          </div>
        </div>
      </section>

      <div className="ed-stack">
        {/* 0. AI 引擎大厅：普通 AI 直出 vs SpecCraft 引擎同屏真实对比 */}
        <AiEngineCompareStage
          styleId={styleId}
          accentId={accentId}
          onSelectStyle={onSelectStyle}
          onSelectAccent={onSelectAccent}
          onNavigate={onNavigate}
        />

        {/* 1. 单焦点实时风格预览舞台 */}
        <section className="ed-section">
          <div className="ed-section-head">
            <div>
              <span className="ed-eyebrow">LIVE PREVIEW</span>
              <h2>所见即所得 · {activeStyle.name}</h2>
              <p className="ed-sub">{activeStyle.nativeSignature.interactionNote}</p>
            </div>
            <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn sm" onClick={copyStyleInit}>
                <Copy className="i" />
                <span>复制初始化 Prompt</span>
              </button>
              <button
                type="button"
                className="ed-link"
                onClick={() => onNavigate({ page: 'components', view: 'workbench' })}
              >
                <span>进入 15×95 工作台</span>
                <ArrowRight className="i" />
              </button>
            </div>
          </div>

          <div className="ed-surface-card ed-stage-card">
            <div className="g2" style={{ gap: 22, marginBottom: 0 }}>
              <div className="section-stack" style={{ gap: 8 }}>
                <div className="ed-mini-label">{activeStyle.nativeSignature.tableLabel}</div>
                <StyleNativeTable key={activeStyle.id} styleId={activeStyle.id} compact />
              </div>
              <div className="section-stack" style={{ gap: 8 }}>
                <div className="ed-mini-label">{activeStyle.nativeSignature.formLabel}</div>
                <StyleNativeForm key={activeStyle.id} styleId={activeStyle.id} />
              </div>
            </div>
          </div>
        </section>

        {/* 2. 精选 6 项核心组件画廊 */}
        <section className="ed-section">
          <div className="ed-section-head">
            <div>
              <span className="ed-eyebrow">COMPONENTS</span>
              <h2>精选组件规范</h2>
            </div>
            <button
              type="button"
              className="ed-link"
              onClick={() => onNavigate({ page: 'components' })}
            >
              <span>浏览全部 {COMPONENTS_CATALOG.length} 项</span>
              <ArrowRight className="i" />
            </button>
          </div>

          <div className="swiss-section">
            <div className="swiss-grid">
              {curatedComponents.map((item) => (
                <ComponentPreviewCard
                  key={item.id}
                  item={item}
                  styleId={styleId}
                  onOpen={(id) => onNavigate({ page: 'component-detail', componentId: id })}
                  onQuickCopy={handleQuickCopyComponent}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3. 整页原型样板（6 套完整骨架） */}
        <section className="ed-section">
          <div className="ed-section-head">
            <div>
              <span className="ed-eyebrow">TEMPLATES</span>
              <h2>整页原型样板</h2>
            </div>
            <button
              type="button"
              className="ed-link"
              onClick={() => onNavigate({ page: 'templates' })}
            >
              <span>进入样板库 ({PAGE_TEMPLATES.length})</span>
              <ArrowRight className="i" />
            </button>
          </div>

          <div className="swiss-section">
            <div className="swiss-grid">
              {PAGE_TEMPLATES.map((tpl) => (
                <article
                  key={tpl.id}
                  className="swiss-cell"
                  tabIndex={0}
                  role="link"
                  onClick={() => onNavigate({ page: 'templates', templateId: tpl.id })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      onNavigate({ page: 'templates', templateId: tpl.id })
                    }
                  }}
                >
                  <div className="swiss-cell-top">
                    <span className="swiss-badge">
                      <em>{tpl.code}</em>
                      <span>·</span>
                      <span>{tpl.category}</span>
                    </span>
                    <div className="swiss-cell-ops">
                      <button
                        type="button"
                        className="swiss-copy-icon"
                        title="一键复制整页开局 Prompt"
                        aria-label={`复制 ${tpl.title} 整页 Prompt`}
                        onClick={(e) => {
                          e.stopPropagation()
                          copyTemplateStarter(tpl.id, tpl.title)
                        }}
                      >
                        <Copy style={{ width: 14, height: 14 }} />
                      </button>
                      <span className="swiss-hover-arrow" aria-hidden="true">
                        <ArrowUpRight style={{ width: 15, height: 15 }} />
                      </span>
                    </div>
                  </div>

                  <div className="swiss-stage" style={{ padding: 12 }}>
                    <div className="swiss-stage-inner" style={{ height: '100%' }}>
                      <TemplateThumbnail templateId={tpl.id} />
                    </div>
                  </div>

                  <h3 className="swiss-cell-title">{tpl.title}</h3>
                  <p className="swiss-cell-sub">{tpl.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 动效与微交互精选（2×2 轻量可视化卡片） */}
        <section className="ed-section">
          <div className="ed-section-head">
            <div>
              <span className="ed-eyebrow">MOTION LAB</span>
              <h2>动效与质感实验室</h2>
            </div>
            <button
              type="button"
              className="ed-link"
              onClick={() => onNavigate({ page: 'motions' })}
            >
              <span>探索全部 {MOTION_ITEMS.length} 组</span>
              <ArrowRight className="i" />
            </button>
          </div>

          <div className="ed-motion-grid">
            {curatedMotions.map((m) => (
              <article
                key={m.id}
                className="ed-motion-card"
                tabIndex={0}
                role="link"
                onClick={() => onNavigate({ page: 'motions', motionId: m.id })}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onNavigate({ page: 'motions', motionId: m.id })
                  }
                }}
              >
                {renderMotionVignette(m.id)}
                <div className="ed-motion-info">
                  <div className="ed-motion-top">
                    <span className="swiss-badge">
                      <em>{m.code}</em>
                      <span>·</span>
                      <span>{m.category}</span>
                    </span>
                    <span className="mono hint" style={{ fontSize: 11.5 }}>
                      {m.duration}
                    </span>
                  </div>
                  <h3>{m.title}</h3>
                  <p>{m.scenario}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. 极简 AI 接入卡 */}
        <div id="ai-setup-section">
          <AiToolSetupSection
            styleId={styleId}
            accentId={accentId}
            selectedRuleIds={selectedRuleIds}
          />
        </div>
      </div>
    </div>
  )
}
