import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Copy, Menu, Package, Search, X } from 'lucide-react'
import { resolveCanonicalComponentId } from './data/componentsCatalog'
import { RULE_MODULES } from './data/rules'
import { getAccentPreset, getStyleById } from './data/styles'
import { applyThemeStyle, getInitialAccentId, getInitialStyleId } from './utils/themeEngine'
import { useEscLayer, useGlobalEscListener } from './hooks/useEscStack'
import { CommandPalette } from './components/CommandPalette'
import { StyleSwitcher } from './components/StyleSwitcher'
import { ToastProvider, useToast } from './components/ToastProvider'
import { ALL_RULE_MODULES, buildCombinedPrompt } from './utils/promptBuilder'
import { HomePage, type RouteTarget } from './pages/HomePage'
import { PAGE_TEMPLATES, type TemplateId } from './data/templates'

const ComponentsPage = lazy(() => import('./pages/ComponentsPage').then((m) => ({ default: m.ComponentsPage })))
const ComponentDetailPage = lazy(() => import('./pages/ComponentDetailPage').then((m) => ({ default: m.ComponentDetailPage })))
const StyleGuidePage = lazy(() => import('./pages/StyleGuidePage').then((m) => ({ default: m.StyleGuidePage })))
const TemplatesPage = lazy(() => import('./pages/TemplatesPage').then((m) => ({ default: m.TemplatesPage })))
const GlobalRulesPage = lazy(() => import('./pages/GlobalRulesPage').then((m) => ({ default: m.GlobalRulesPage })))
const VerificationPage = lazy(() => import('./pages/VerificationPage').then((m) => ({ default: m.VerificationPage })))

function parseHashRoute(): RouteTarget {
  const [path, query] = (window.location.hash.slice(1) || '/').split('?')
  if (path === '/components') {
    const id = new URLSearchParams(query).get('id')
    return { page: 'components', componentId: id ? resolveCanonicalComponentId(id) : undefined }
  }
  if (path.startsWith('/components/')) {
    const componentId = resolveCanonicalComponentId(path.slice('/components/'.length))
    return componentId ? { page: 'component-detail', componentId } : { page: 'components' }
  }
  if (path === '/systems' || path.startsWith('/systems/') || path === '/motions' || path.startsWith('/motions/')) return { page: 'components' }
  if (path === '/templates' || path.startsWith('/templates/')) {
    const id = path.slice('/templates/'.length) as TemplateId
    return { page: 'templates', templateId: PAGE_TEMPLATES.some((item) => item.id === id) ? id : undefined }
  }
  if (path === '/styles') return { page: 'styles' }
  if (path === '/rules') return { page: 'rules' }
  if (path === '/verify') return { page: 'verify' }
  return { page: 'home' }
}

function toHashPath(target: RouteTarget): string {
  switch (target.page) {
    case 'home': return '#/'
    case 'components': return target.componentId ? `#/components?id=${target.componentId}` : '#/components'
    case 'component-detail': return `#/components/${target.componentId}`
    case 'templates': return target.templateId ? `#/templates/${target.templateId}` : '#/templates'
    default: return `#/${target.page}`
  }
}

function AppShell() {
  useGlobalEscListener()
  const { showToast } = useToast()
  const [route, setRoute] = useState<RouteTarget>(parseHashRoute)
  const [styleId, setStyleId] = useState(getInitialStyleId)
  const [accentId, setAccentId] = useState(() => getInitialAccentId(getInitialStyleId()))
  const [selectedRuleIds, setSelectedRuleIds] = useState(() => RULE_MODULES.filter((item) => item.defaultSelected).map((item) => item.id))
  const [cmdkOpen, setCmdkOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [bundleOpen, setBundleOpen] = useState(false)
  const activeStyle = getStyleById(styleId)

  useEffect(() => applyThemeStyle(styleId, accentId), [styleId, accentId])
  useEscLayer(bundleOpen, { id: 'global-bundle-drawer', priority: 54, close: () => setBundleOpen(false) })

  const navigate = useCallback((target: RouteTarget) => {
    window.location.hash = toHashPath(target)
    setRoute(target)
    setMobileNavOpen(false)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  useEffect(() => {
    const onHashChange = () => {
      const target = parseHashRoute()
      setRoute(target)
      const canonical = toHashPath(target)
      if (window.location.hash !== canonical) window.history.replaceState(null, '', canonical)
      setMobileNavOpen(false)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    onHashChange()
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCmdkOpen((open) => !open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const selectStyle = useCallback((id: string) => {
    const style = getStyleById(id)
    setStyleId(style.id)
    setAccentId(style.accentPresets[0].id)
  }, [])
  const selectAccent = (id: string) => setAccentId(getAccentPreset(activeStyle, id).id)
  const toggleRule = (id: string) => setSelectedRuleIds((ids) => ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id])
  const bundlePrompt = buildCombinedPrompt({ styleId, accentId, selectedRuleIds, mode: 'standalone', projectName: '', requirement: '', includeTokensCss: true })
  const copyBundle = async () => {
    try { await navigator.clipboard.writeText(bundlePrompt); showToast('已复制所选规范 Prompt') }
    catch { showToast('复制失败，请手动选中复制') }
  }
  const navItems: { label: string; active: boolean; target: RouteTarget }[] = [
    { label: '首页', active: route.page === 'home', target: { page: 'home' } },
    { label: '风格与样板', active: route.page === 'styles' || route.page === 'templates', target: { page: 'styles' } },
    { label: '规范与体检', active: route.page === 'rules' || route.page === 'verify', target: { page: 'rules' } },
    { label: '自有组件', active: route.page === 'components' || route.page === 'component-detail', target: { page: 'components' } }
  ]

  return (
    <div className="site-shell">
      <header className="site-header"><div className="site-container site-header-inner">
        <a href="#/" className="site-brand" title="SpecCraft · 返回首页" onClick={(event) => { event.preventDefault(); navigate({ page: 'home' }) }}>
          <div className="logo" aria-hidden="true"><svg viewBox="0 0 36 36"><rect width="36" height="36" rx="10" fill="var(--brand)" /><path d="M11 13h14M11 18h9M11 23h14" stroke="var(--btn-primary-ink, white)" strokeWidth="2.4" strokeLinecap="round" /></svg></div>
          <div className="site-brand-text"><b>SpecCraft</b></div>
        </a>
        <nav className="site-nav" aria-label="主导航">{navItems.map((item) => <a key={item.label} href={toHashPath(item.target)} className={item.active ? 'on' : ''} aria-current={item.active ? 'page' : undefined} onClick={(event) => { event.preventDefault(); navigate(item.target) }}>{item.label}</a>)}</nav>
        <div className="site-header-right">
          <StyleSwitcher styleId={styleId} accentId={accentId} onSelectStyle={selectStyle} onSelectAccent={selectAccent} />
          <button type="button" className="cmdk-trigger" aria-label="搜索全站规范" onClick={() => setCmdkOpen(true)}><Search className="i" /><kbd>⌘K</kbd></button>
          <button type="button" className="header-bundle-btn" onClick={() => setBundleOpen(true)}><Package className="i" /><span>规范袋</span><span className="header-bundle-count mono">{selectedRuleIds.length}</span></button>
          <button type="button" className="iconbtn mobile-menu-btn" aria-label="展开导航菜单" aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen((open) => !open)}>{mobileNavOpen ? <X className="i" /> : <Menu className="i" />}</button>
        </div>
      </div><div className={`mobile-nav-drawer ${mobileNavOpen ? 'on' : ''}`}>{navItems.map((item) => <a key={item.label} href={toHashPath(item.target)} className={item.active ? 'on' : ''} onClick={(event) => { event.preventDefault(); navigate(item.target) }}>{item.label}</a>)}</div></header>
      <main className="site-main">
        {route.page === 'home' && <HomePage styleId={styleId} accentId={accentId} onNavigate={navigate} onSelectStyle={selectStyle} onSelectAccent={selectAccent} />}
        <Suspense fallback={<div className="site-container page-body" role="status">正在载入…</div>}>
          {route.page === 'components' && <ComponentsPage styleId={styleId} accentId={accentId} initialComponentId={route.componentId} onOpenDetail={(componentId) => navigate({ page: 'component-detail', componentId })} />}
          {route.page === 'component-detail' && <ComponentDetailPage componentId={route.componentId} styleId={styleId} accentId={accentId} selectedRuleIds={selectedRuleIds} onToggleBundle={toggleRule} onBack={() => navigate({ page: 'components' })} onSelectComponent={(componentId) => navigate({ page: 'component-detail', componentId })} />}
          {route.page === 'styles' && <StyleGuidePage styleId={styleId} accentId={accentId} onSelectStyle={selectStyle} onSelectAccent={selectAccent} onNavigate={navigate} />}
          {route.page === 'templates' && <TemplatesPage templateId={route.templateId} styleId={styleId} accentId={accentId} onSelectStyle={selectStyle} onSelectAccent={selectAccent} onOpenTemplate={(templateId) => navigate({ page: 'templates', templateId })} onBackToList={() => navigate({ page: 'templates' })} onNavigate={navigate} />}
          {route.page === 'rules' && <GlobalRulesPage styleId={styleId} accentId={accentId} onNavigate={navigate} />}
          {route.page === 'verify' && <VerificationPage onNavigate={navigate} />}
        </Suspense>
      </main>
      <footer className="site-footer"><div className="site-container site-footer-inner">
        <div><b>SpecCraft</b><span className="hint" style={{ marginLeft: 12 }}>面向 AI 的 B 端界面质量编译器与真机自愈门禁</span></div>
        <div className="site-footer-links">{navItems.map((item) => <a key={item.label} href={toHashPath(item.target)} onClick={(event) => { event.preventDefault(); navigate(item.target) }}>{item.label}</a>)}</div>
      </div></footer>
      <CommandPalette open={cmdkOpen} styleId={styleId} onClose={() => setCmdkOpen(false)} onNavigate={navigate} onSelectStyle={selectStyle} />
      {bundleOpen && <>
        <div className="scrim on show" onClick={() => setBundleOpen(false)} />
        <aside className="drawer wide on is-top show" role="dialog" aria-modal="true" aria-label="所选规范">
          <div className="dr-h"><h2>所选规范 · {selectedRuleIds.length} 项</h2><button type="button" className="iconbtn" aria-label="关闭规范袋" onClick={() => setBundleOpen(false)}><X className="i" /></button></div>
          <div className="dr-b section-stack"><div className="chk-list">{ALL_RULE_MODULES.map((item) => <label key={item.id} className="chk"><input type="checkbox" checked={selectedRuleIds.includes(item.id)} onChange={() => toggleRule(item.id)} /><span>{item.title}</span></label>)}</div><div className="codebox codebox-scroll">{bundlePrompt}</div></div>
          <div className="dr-f"><button type="button" className="btn primary" onClick={copyBundle}><Copy className="i" />复制所选规范</button></div>
        </aside>
      </>}
    </div>
  )
}

export default function App() {
  return <ToastProvider><AppShell /></ToastProvider>
}
