import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { COMPONENTS_CATALOG } from '../data/componentsCatalog'
import { BUILTIN_GLOBAL_RULES } from '../data/globalRules'
import { PAGE_TEMPLATES } from '../data/templates'
import { STYLE_THEMES } from '../data/styles'
import { useEscLayer } from '../hooks/useEscStack'
import type { RouteTarget } from '../pages/HomePage'

interface CommandPaletteProps {
  open: boolean
  styleId: string
  onClose: () => void
  onNavigate: (target: RouteTarget) => void
  onSelectStyle: (id: string) => void
}

export function CommandPalette({ open, onClose, onNavigate, onSelectStyle }: CommandPaletteProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  useEscLayer(open, { id: 'global-command-palette', priority: 80, close: onClose })
  useEffect(() => {
    if (open) { setQuery(''); setIndex(0); inputRef.current?.focus() }
  }, [open])
  const items = useMemo(() => [
    ...([
      ['首页', { page: 'home' }], ['风格与样板', { page: 'styles' }],
      ['规范与体检', { page: 'rules' }], ['静态 HTML 体检', { page: 'verify' }], ['自有组件', { page: 'components' }]
    ] as [string, RouteTarget][]).map(([title, target]) => ({ id: title, title, kind: '页面', search: title, run: () => onNavigate(target) })),
    ...STYLE_THEMES.map((style) => ({ id: style.id, title: style.name, kind: '风格', search: `${style.id} ${style.name}`, run: () => { onSelectStyle(style.id); onNavigate({ page: 'styles' }) } })),
    ...PAGE_TEMPLATES.map((item) => ({ id: item.id, title: item.title, kind: '样板', search: `${item.title} ${item.summary}`, run: () => onNavigate({ page: 'templates', templateId: item.id }) })),
    ...COMPONENTS_CATALOG.map((item) => ({ id: item.id, title: item.title, kind: '组件', search: `${item.id} ${item.title} ${item.subtitle}`, run: () => onNavigate({ page: 'component-detail', componentId: item.id }) })),
    ...BUILTIN_GLOBAL_RULES.map((rule) => ({ id: rule.id, title: `${rule.code} ${rule.title}`, kind: '规则', search: `${rule.code} ${rule.title} ${rule.rule}`, run: () => onNavigate({ page: 'rules' }) }))
  ], [onNavigate, onSelectStyle])
  const results = items.filter((item) => item.search.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 10)
  if (!open) return null
  return (
    <div className="cmdk-backdrop" role="dialog" aria-modal="true" aria-label="全局搜索" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <div className="cmdk-modal">
        <div className="cmdk-input-row"><div className="cmdk-input-wrap"><Search className="i" />
          <input ref={inputRef} aria-label="搜索规范、风格、样板与组件" placeholder="搜索 106 条规则、3 套风格、6 套样板与自有组件" value={query} onChange={(event) => { setQuery(event.target.value); setIndex(0) }} onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); setIndex((value) => results.length ? (value + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length : 0) }
            if (event.key === 'Enter' && results[index]) { results[index].run(); onClose() }
          }} />
        </div><button type="button" className="iconbtn" aria-label="关闭搜索" onClick={onClose}><X className="i" /></button></div>
        <div className="cmdk-body">{results.length ? results.map((item, i) => <button key={`${item.kind}-${item.id}`} type="button" className={`cmdk-result-item ${index === i ? 'hi' : ''}`} onMouseEnter={() => setIndex(i)} onClick={() => { item.run(); onClose() }}><span className="tag">{item.kind}</span><b style={{ flex: 1, textAlign: 'left' }}>{item.title}</b><ArrowUpRight className="i" /></button>) : <div className="empty"><b>没有匹配结果</b><button type="button" className="btn sm" onClick={() => setQuery('')}>清空搜索</button></div>}</div>
      </div>
    </div>
  )
}
