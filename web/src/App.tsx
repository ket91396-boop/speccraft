import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { Copy, Menu, Package, Search, X } from 'lucide-react'
import { resolveCanonicalComponentId } from './data/componentsCatalog'
import { RULE_MODULES } from './data/rules'
import { getAccentPreset, getStyleById, isDefaultAccentPreset } from './data/styles'
import { applyThemeStyle, getInitialAccentId, getInitialStyleId } from './utils/themeEngine'
import { usePresenceStats } from './services/presence'
import { useEscLayer, useGlobalEscListener } from './hooks/useEscStack'
import { CommandPalette } from './components/CommandPalette'
import { StyleSwitcher } from './components/StyleSwitcher'
import { ToastProvider, useToast } from './components/ToastProvider'
import {
  ALL_RULE_MODULES,
  buildCombinedPrompt,
  resolveRuleModuleById
} from './utils/promptBuilder'
import { BuilderShareConfig, parseBuilderHashParams } from './utils/builderConfig'
import { HomePage, RouteTarget } from './pages/HomePage'
import { PAGE_TEMPLATES, TemplateId } from './data/templates'
import type { ComponentsLibraryView } from './pages/ComponentsPage'
import {
  findCanonicalIdForStagingKey,
  getStagingSystemInfo,
  STAGING_SYSTEMS,
  StagingSystemId
} from './utils/stagingLoader'

// 二级页面按需懒加载，显著压缩首屏入口 JS
const ComponentsPage = lazy(() =>
  import('./pages/ComponentsPage').then((m) => ({ default: m.ComponentsPage }))
)
const ComponentDetailPage = lazy(() =>
  import('./pages/ComponentDetailPage').then((m) => ({ default: m.ComponentDetailPage }))
)
const StyleGuidePage = lazy(() =>
  import('./pages/StyleGuidePage').then((m) => ({ default: m.StyleGuidePage }))
)
const MotionLabPage = lazy(() =>
  import('./pages/MotionLabPage').then((m) => ({ default: m.MotionLabPage }))
)
const BuilderPage = lazy(() =>
  import('./pages/BuilderPage').then((m) => ({ default: m.BuilderPage }))
)
const VerificationPage = lazy(() =>
  import('./pages/VerificationPage').then((m) => ({ default: m.VerificationPage }))
)
const TemplatesPage = lazy(() =>
  import('./pages/TemplatesPage').then((m) => ({ default: m.TemplatesPage }))
)
const GlobalRulesPage = lazy(() =>
  import('./pages/GlobalRulesPage').then((m) => ({ default: m.GlobalRulesPage }))
)

interface ParsedHashResult {
  target: RouteTarget
  redirectStyleId?: string
  builderConfig?: BuilderShareConfig
}

function parseHashRoute(): ParsedHashResult {
  const rawHash = window.location.hash.replace(/^#/, '') || '/'
  const [pathPart, queryPart] = rawHash.split('?')
  const params = new URLSearchParams(queryPart ?? '')

  if (pathPart === '/' || pathPart === '') return { target: { page: 'home' } }

  if (pathPart === '/components') {
    const viewParam = params.get('view')
    const view: ComponentsLibraryView | undefined =
      viewParam === 'workbench' || viewParam === 'matrix' || viewParam === 'gallery'
        ? viewParam
        : undefined
    const rawId = params.get('id')
    const componentId = rawId ? resolveCanonicalComponentId(rawId) : undefined
    return { target: { page: 'components', view, componentId } }
  }

  if (pathPart.startsWith('/components/')) {
    const raw = pathPart.slice('/components/'.length)
    const id = resolveCanonicalComponentId(raw)
    if (id) {
      return { target: { page: 'component-detail', componentId: id } }
    }
    return { target: { page: 'components' } }
  }

  // 兼容旧 #/systems 或 #/systems/:sys/:key 路由，平滑映射进组件库
  if (pathPart === '/systems' || pathPart.startsWith('/systems/')) {
    const parts = pathPart.slice('/systems'.length).split('/').filter(Boolean)
    const rawSys = parts[0] as StagingSystemId | undefined
    const sysValid = rawSys && STAGING_SYSTEMS.some((s) => s.systemId === rawSys) ? rawSys : undefined
    const info = sysValid ? getStagingSystemInfo(sysValid) : undefined
    const componentId =
      sysValid && parts[1]
        ? findCanonicalIdForStagingKey(sysValid, parts[1])
        : parts[1]
        ? resolveCanonicalComponentId(parts[1])
        : undefined
    return {
      target: { page: 'components', view: 'workbench', componentId },
      redirectStyleId: info?.styleId
    }
  }

  if (pathPart === '/templates') return { target: { page: 'templates' } }
  if (pathPart.startsWith('/templates/')) {
    const rawTpl = pathPart.slice('/templates/'.length) as TemplateId
    const valid = PAGE_TEMPLATES.some((t) => t.id === rawTpl) ? rawTpl : undefined
    return { target: { page: 'templates', templateId: valid } }
  }

  if (pathPart === '/styles') return { target: { page: 'styles' } }
  if (pathPart === '/motions') return { target: { page: 'motions' } }
  if (pathPart.startsWith('/motions/')) {
    const rawMotion = pathPart.slice('/motions/'.length)
    return { target: { page: 'motions', motionId: rawMotion || undefined } }
  }
  if (pathPart === '/builder') {
    return {
      target: { page: 'builder' },
      builderConfig: parseBuilderHashParams(params)
    }
  }
  if (pathPart === '/rules') return { target: { page: 'rules' } }
  if (pathPart === '/verify') return { target: { page: 'verify' } }
  return { target: { page: 'home' } }
}

function toHashPath(target: RouteTarget): string {
  switch (target.page) {
    case 'home':
      return '#/'
    case 'rules':
      return '#/rules'
    case 'components': {
      const sp = new URLSearchParams()
      if (target.view && target.view !== 'gallery') sp.set('view', target.view)
      if (target.componentId) sp.set('id', target.componentId)
      const q = sp.toString()
      return q ? `#/components?${q}` : '#/components'
    }
    case 'component-detail':
      return `#/components/${target.componentId}`
    case 'templates':
      return target.templateId ? `#/templates/${target.templateId}` : '#/templates'
    case 'styles':
      return '#/styles'
    case 'motions':
      return target.motionId ? `#/motions/${target.motionId}` : '#/motions'
    case 'builder':
      return '#/builder'
    case 'verify':
      return '#/verify'
  }
}

function RouteFallback() {
  return (
    <div className="site-container page-body section-stack">
      <div className="card">
        <div className="card-b section-stack" style={{ gap: 12 }}>
          <div className="skel" style={{ width: '32%', height: 22 }} />
          <div className="skel" style={{ width: '64%', height: 14 }} />
          <div className="skel" style={{ width: '100%', height: 180 }} />
        </div>
      </div>
    </div>
  )
}

function AppShell() {
  useGlobalEscListener()
  const { showToast } = useToast()
  const presence = usePresenceStats()

  const initialParsed = useMemo(() => parseHashRoute(), [])
  const [route, setRoute] = useState<RouteTarget>(initialParsed.target)
  const [styleId, setStyleId] = useState<string>(
    () => initialParsed.builderConfig?.styleId ?? initialParsed.redirectStyleId ?? getInitialStyleId()
  )
  const [accentId, setAccentId] = useState<string>(() => {
    const targetStyleId =
      initialParsed.builderConfig?.styleId ?? initialParsed.redirectStyleId ?? getInitialStyleId()
    const targetStyle = getStyleById(targetStyleId)
    if (initialParsed.builderConfig?.accentId) {
      return getAccentPreset(targetStyle, initialParsed.builderConfig.accentId).id
    }
    return getInitialAccentId(targetStyleId)
  })
  const [selectedRuleIds, setSelectedRuleIds] = useState<string[]>(() => {
    if (initialParsed.builderConfig?.selectedRuleIds) {
      return initialParsed.builderConfig.selectedRuleIds
    }
    return RULE_MODULES.filter((m) => m.defaultSelected).map((m) => m.id)
  })
  const [restoredShareBanner, setRestoredShareBanner] = useState<boolean>(
    () => Boolean(initialParsed.builderConfig)
  )

  const [cmdkOpen, setCmdkOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [bundleDrawerOpen, setBundleDrawerOpen] = useState(false)
  const [bundleDrawerShow, setBundleDrawerShow] = useState(false)

  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)
  const isDefaultAccent = isDefaultAccentPreset(activeStyle, activeAccent.id)

  useEffect(() => {
    applyThemeStyle(styleId, accentId)
  }, [styleId, accentId])

  const handleSelectStyle = useCallback(
    (nextId: string) => {
      const target = getStyleById(nextId)
      const defaultAccent = target.accentPresets[0].id
      setStyleId(target.id)
      setAccentId(defaultAccent)
      showToast(`已切换风格体系：${target.name}`)
    },
    [showToast]
  )

  const handleSelectAccent = useCallback(
    (nextAccentId: string) => {
      const preset = getAccentPreset(activeStyle, nextAccentId)
      setAccentId(preset.id)
      showToast(`已切换主题色：${preset.name}`)
    },
    [activeStyle, showToast]
  )

  const navigate = useCallback((target: RouteTarget) => {
    const nextHash = toHashPath(target)
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash
    }
    setRoute(target)
    setMobileNavOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleApplyStyleAndAccent = useCallback((nextStyleId: string, nextAccentId?: string) => {
    const target = getStyleById(nextStyleId)
    const accent = getAccentPreset(target, nextAccentId)
    setStyleId(target.id)
    setAccentId(accent.id)
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute()
      setRoute(parsed.target)
      if (parsed.builderConfig) {
        const cfg = parsed.builderConfig
        const targetStyle = cfg.styleId ? getStyleById(cfg.styleId) : undefined
        if (targetStyle) {
          setStyleId(targetStyle.id)
          setAccentId(getAccentPreset(targetStyle, cfg.accentId).id)
        } else if (cfg.accentId) {
          setAccentId(cfg.accentId)
        }
        if (cfg.selectedRuleIds) {
          setSelectedRuleIds(cfg.selectedRuleIds)
        }
        setRestoredShareBanner(true)
      } else if (parsed.redirectStyleId) {
        const t = getStyleById(parsed.redirectStyleId)
        setStyleId(t.id)
        setAccentId(t.accentPresets[0].id)
      }
      setMobileNavOpen(false)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdkOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeBundleDrawer = useCallback(() => {
    setBundleDrawerShow(false)
    window.setTimeout(() => setBundleDrawerOpen(false), 260)
  }, [])

  useEscLayer(bundleDrawerOpen, {
    id: 'global-bundle-drawer',
    priority: 54,
    close: closeBundleDrawer
  })

  const openBundleDrawer = () => {
    setBundleDrawerOpen(true)
    window.setTimeout(() => setBundleDrawerShow(true), 16)
  }

  const toggleRule = (id: string) => {
    setSelectedRuleIds((prev) => {
      const exists = prev.includes(id)
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id]
      const target = resolveRuleModuleById(id)
      if (target) {
        showToast(exists ? `已从打包袋移除「${target.title}」` : `已加入打包袋「${target.title}」`)
      }
      return next
    })
  }

  const bundlePrompt = useMemo(
    () =>
      buildCombinedPrompt({
        styleId,
        accentId: activeAccent.id,
        selectedRuleIds,
        mode: 'standalone',
        projectName: '',
        requirement: '',
        includeTokensCss: true
      }),
    [styleId, activeAccent.id, selectedRuleIds]
  )

  const copyBundlePrompt = async () => {
    const styleLabel = isDefaultAccent
      ? activeStyle.name
      : `${activeStyle.name} · ${activeAccent.name}`
    try {
      await navigator.clipboard.writeText(bundlePrompt)
      showToast(`已复制 ${selectedRuleIds.length} 项规范的完整 Prompt（${styleLabel}）`)
    } catch {
      showToast('复制失败，请手动选中复制')
    }
  }

  const navItems: { label: string; active: boolean; target: RouteTarget }[] = [
    {
      label: '组件',
      active: route.page === 'components' || route.page === 'component-detail',
      target: { page: 'components' }
    },
    { label: '样板', active: route.page === 'templates', target: { page: 'templates' } },
    { label: '风格', active: route.page === 'styles', target: { page: 'styles' } },
    { label: '动效', active: route.page === 'motions', target: { page: 'motions' } },
    {
      label: '规范',
      active: route.page === 'rules' || route.page === 'verify',
      target: { page: 'rules' }
    },
    { label: '打包', active: route.page === 'builder', target: { page: 'builder' } }
  ]

  // 打包抽屉展示：把已勾选的项（包含内联 specRules 组件）置前便于立即核对与取消勾选，再接完整目录
  const bundleDrawerRules = useMemo(() => {
    const selectedSet = new Set(selectedRuleIds)
    const selectedList = ALL_RULE_MODULES.filter((m) => selectedSet.has(m.id))
    const unselectedList = ALL_RULE_MODULES.filter((m) => !selectedSet.has(m.id))
    return [...selectedList, ...unselectedList]
  }, [selectedRuleIds])

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-container site-header-inner">
          <a
            href="#/"
            className="site-brand"
            title="SpecCraft · 返回首页"
            onClick={(e) => {
              e.preventDefault()
              navigate({ page: 'home' })
            }}
          >
            <div className="logo" aria-hidden="true">
              <svg viewBox="0 0 36 36">
                <defs>
                  <linearGradient id="sc-g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="var(--brand-2, #22D3B6)" />
                    <stop offset="100%" stopColor="var(--brand, #0E9F8E)" />
                  </linearGradient>
                </defs>
                <rect width="36" height="36" rx="10" fill="url(#sc-g)" />
                <path
                  d="M11 13h14M11 18h9M11 23h14"
                  stroke="#fff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="24.5" cy="18" r="2.2" fill="#fff" />
              </svg>
            </div>
            <div className="site-brand-text">
              <b>SpecCraft</b>
            </div>
          </a>

          <nav className="site-nav" aria-label="主导航">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={toHashPath(item.target)}
                className={item.active ? 'on' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  navigate(item.target)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header-right">
            <StyleSwitcher
              styleId={styleId}
              accentId={accentId}
              onSelectStyle={handleSelectStyle}
              onSelectAccent={handleSelectAccent}
            />

            <button
              type="button"
              className="cmdk-trigger"
              aria-label="搜索全站规范"
              onClick={() => setCmdkOpen(true)}
            >
              <Search style={{ width: 14, height: 14 }} />
              <kbd>⌘K</kbd>
            </button>

            <button
              type="button"
              className="header-bundle-btn"
              onClick={openBundleDrawer}
            >
              <Package style={{ width: 14, height: 14 }} />
              <span>打包袋</span>
              <span className="header-bundle-count mono">{selectedRuleIds.length}</span>
            </button>

            <button
              type="button"
              className="iconbtn mobile-menu-btn"
              aria-label="展开导航菜单"
              onClick={() => setMobileNavOpen((v) => !v)}
            >
              {mobileNavOpen ? <X className="i" /> : <Menu className="i" />}
            </button>
          </div>
        </div>

        <div className={`mobile-nav-drawer ${mobileNavOpen ? 'on' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={toHashPath(item.target)}
              className={item.active ? 'on' : ''}
              onClick={(e) => {
                e.preventDefault()
                navigate(item.target)
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <main className="site-main">
        {route.page === 'home' && (
          <HomePage
            styleId={styleId}
            accentId={accentId}
            selectedRuleIds={selectedRuleIds}
            presence={presence}
            onNavigate={navigate}
            onSelectStyle={handleSelectStyle}
            onSelectAccent={handleSelectAccent}
          />
        )}

        <Suspense fallback={<RouteFallback />}>
          {route.page === 'components' && (
            <ComponentsPage
              styleId={styleId}
              accentId={accentId}
              initialView={route.view}
              initialComponentId={route.componentId}
              onSelectStyle={handleSelectStyle}
              onOpenDetail={(id) => navigate({ page: 'component-detail', componentId: id })}
            />
          )}

          {route.page === 'component-detail' && (
            <ComponentDetailPage
              componentId={route.componentId}
              styleId={styleId}
              accentId={accentId}
              selectedRuleIds={selectedRuleIds}
              onToggleBundle={toggleRule}
              onSelectStyle={handleSelectStyle}
              onOpenLibrary={(view, componentId) =>
                navigate({ page: 'components', view, componentId })
              }
              onBack={() => navigate({ page: 'components' })}
              onSelectComponent={(id) => navigate({ page: 'component-detail', componentId: id })}
            />
          )}

          {route.page === 'templates' && (
          <TemplatesPage
            templateId={route.templateId}
            styleId={styleId}
            accentId={accentId}
            onSelectStyle={handleSelectStyle}
            onSelectAccent={handleSelectAccent}
            onOpenTemplate={(id) => navigate({ page: 'templates', templateId: id })}
            onBackToList={() => navigate({ page: 'templates' })}
          />
        )}

        {route.page === 'styles' && (
            <StyleGuidePage
              styleId={styleId}
              accentId={accentId}
              onSelectStyle={handleSelectStyle}
              onSelectAccent={handleSelectAccent}
            />
          )}

          {route.page === 'motions' && (
            <MotionLabPage
              styleId={styleId}
              accentId={accentId}
              initialMotionId={route.motionId}
            />
          )}

          {route.page === 'builder' && (
            <BuilderPage
              styleId={styleId}
              accentId={accentId}
              onStyleChange={handleSelectStyle}
              onAccentChange={handleSelectAccent}
              onApplyStyleAndAccent={handleApplyStyleAndAccent}
              selectedRuleIds={selectedRuleIds}
              onToggleRule={toggleRule}
              onSetRules={setSelectedRuleIds}
              restoredFromShare={restoredShareBanner}
              onDismissRestoredBanner={() => setRestoredShareBanner(false)}
            />
          )}

          {route.page === 'rules' && (
            <GlobalRulesPage styleId={styleId} accentId={accentId} onNavigate={navigate} />
          )}

          {route.page === 'verify' && <VerificationPage onNavigate={navigate} />}
        </Suspense>
      </main>

      <footer className="site-footer">
        <div className="site-container site-footer-inner">
          <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
            <b style={{ fontSize: 13.5, letterSpacing: '-0.02em' }}>SpecCraft</b>
            <span className="hint" style={{ fontSize: 12 }}>
              面向 AI 原型设计与产品经理的组件规范库
            </span>
            <span className="pill-stat" style={{ height: 22, padding: '0 8px', fontSize: 11 }}>
              <span className="dot-live" />
              <span className="mono">
                在线 {presence.onlineCount} · 累计 {presence.totalVisits.toLocaleString()}
              </span>
            </span>
          </div>

          <div className="site-footer-links">
            <a
              href="#/components"
              onClick={(e) => {
                e.preventDefault()
                navigate({ page: 'components' })
              }}
            >
              组件
            </a>
            <a
              href="#/templates"
              onClick={(e) => {
                e.preventDefault()
                navigate({ page: 'templates' })
              }}
            >
              样板
            </a>
            <a
              href="#/styles"
              onClick={(e) => {
                e.preventDefault()
                navigate({ page: 'styles' })
              }}
            >
              风格
            </a>
            <a
              href="#/motions"
              onClick={(e) => {
                e.preventDefault()
                navigate({ page: 'motions' })
              }}
            >
              动效
            </a>
            <a
              href="#/rules"
              onClick={(e) => {
                e.preventDefault()
                navigate({ page: 'rules' })
              }}
            >
              全局规则
            </a>
            <a
              href="#/verify"
              onClick={(e) => {
                e.preventDefault()
                navigate({ page: 'verify' })
              }}
            >
              验收工具
            </a>
          </div>
        </div>
      </footer>

      <CommandPalette
        open={cmdkOpen}
        styleId={styleId}
        onClose={() => setCmdkOpen(false)}
        onNavigate={navigate}
        onSelectStyle={handleSelectStyle}
      />

      <div
        className={`scrim ${bundleDrawerOpen ? 'on' : ''} ${bundleDrawerShow ? 'show' : ''}`}
        onClick={closeBundleDrawer}
      />
      <aside
        className={`drawer wide ${bundleDrawerOpen ? 'on is-top' : ''} ${
          bundleDrawerShow ? 'show' : ''
        }`}
        aria-label="当前打包清单"
      >
        <div className="dr-h">
          <h2>当前 Prompt 打包袋</h2>
          <span className="tag brand">
            {activeStyle.name}
            {isDefaultAccent ? '' : ` · ${activeAccent.name}`} · {selectedRuleIds.length} 项规范
          </span>
          <button
            type="button"
            className="iconbtn"
            aria-label="关闭抽屉"
            onClick={closeBundleDrawer}
          >
            <X className="i" />
          </button>
        </div>

        <div className="dr-b section-stack">
          <div>
            <div className="sect" style={{ marginTop: 0 }}>
              已选规范模块（已勾选 {selectedRuleIds.length} / {ALL_RULE_MODULES.length}）
            </div>
            <div className="chk-list">
              {bundleDrawerRules.map((m) => {
                const selected = selectedRuleIds.includes(m.id)
                return (
                  <label key={m.id} className="chk" style={{ height: 30, fontSize: 12 }}>
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={() => toggleRule(m.id)}
                    />
                    <span>{m.title}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <div>
            <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
              <div className="sect" style={{ margin: 0 }}>合成后的完整提示词</div>
              <button type="button" className="btn primary sm" onClick={copyBundlePrompt}>
                <Copy className="i" />
                <span>一键复制全部</span>
              </button>
            </div>
            <div className="codebox codebox-scroll">{bundlePrompt}</div>
          </div>
        </div>

        <div className="dr-f">
          <button
            type="button"
            className="btn"
            onClick={() => {
              closeBundleDrawer()
              navigate({ page: 'builder' })
            }}
          >
            前往工作台细调
          </button>
          <button type="button" className="btn primary" onClick={copyBundlePrompt}>
            <Copy className="i" />
            <span>复制完整提示词</span>
          </button>
        </div>
      </aside>
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <AppShell />
    </ToastProvider>
  )
}
