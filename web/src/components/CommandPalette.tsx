import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowUpRight, Copy, Layers, LayoutTemplate, Palette, Search, Sparkles, Wand2, X } from 'lucide-react'
import { COMPONENTS_CATALOG } from '../data/componentsCatalog'
import { MOTION_ITEMS } from '../data/motions'
import { PAGE_TEMPLATES } from '../data/templates'
import { getStyleById, STYLE_THEMES } from '../data/styles'
import { useEscLayer } from '../hooks/useEscStack'
import { RouteTarget } from '../pages/HomePage'
import { useToast } from './ToastProvider'

interface CommandPaletteProps {
  open: boolean
  styleId: string
  onClose: () => void
  onNavigate: (target: RouteTarget) => void
  onSelectStyle: (id: string) => void
}

interface SearchHit {
  id: string
  kind: '组件' | '样板' | '风格' | '动效' | '色板' | '页面'
  title: string
  subtitle: string
  run: () => void
}

const SUGGESTIONS = ['样板', '工作台', '看板', 'AI 助手', '表格', '下拉', '深色', '规则表单']

export function CommandPalette({
  open,
  styleId,
  onClose,
  onNavigate,
  onSelectStyle
}: CommandPaletteProps) {
  const { showToast } = useToast()
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [query, setQuery] = useState('')
  const [hiIndex, setHiIndex] = useState(0)
  const activeStyle = getStyleById(styleId)

  useEscLayer(open, {
    id: 'global-command-palette',
    priority: 80,
    close: onClose
  })

  useEffect(() => {
    if (open) {
      setQuery('')
      setHiIndex(0)
      window.setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [open])

  const allItems = useMemo<SearchHit[]>(() => {
    const pages: SearchHit[] = [
      {
        id: 'page-templates',
        kind: '页面',
        title: `整页样板 · Templates (${PAGE_TEMPLATES.length} 套完整骨架)`,
        subtitle: '列表与详情工作台、运营监控看板、AI 智能助手、规则配置表单，一键复制整页开局 Prompt',
        run: () => {
          onNavigate({ page: 'templates' })
          onClose()
        }
      },
      {
        id: 'page-workbench',
        kind: '页面',
        title: `高保真组件交互工作台 (${COMPONENTS_CATALOG.length} 项 × ${STYLE_THEMES.length} 风格)`,
        subtitle: '按目录浏览全部组件，随时切换 15 套视觉风格或双风格并排对比',
        run: () => {
          onNavigate({ page: 'components', view: 'workbench' })
          onClose()
        }
      },
      {
        id: 'page-matrix',
        kind: '页面',
        title: `15×${COMPONENTS_CATALOG.length} 风格全景矩阵`,
        subtitle: '查看 15 套视觉风格下 95 项组件的「体系原版 / 风格适配」全景分布',
        run: () => {
          onNavigate({ page: 'components', view: 'matrix' })
          onClose()
        }
      },
      {
        id: 'page-builder',
        kind: '页面',
        title: 'Prompt 打包台',
        subtitle: '自由组合规范模块并导出开局 Prompt',
        run: () => {
          onNavigate({ page: 'builder' })
          onClose()
        }
      },
      {
        id: 'page-styles',
        kind: '页面',
        title: `风格体系 · ${activeStyle.name}`,
        subtitle: '棋盘格组件展台、Brand Data 规格与 tokens.css 源码',
        run: () => {
          onNavigate({ page: 'styles' })
          onClose()
        }
      },
      {
        id: 'page-verify',
        kind: '页面',
        title: '交付验收清单',
        subtitle: '目视核对表与高频 AI 踩坑对照',
        run: () => {
          onNavigate({ page: 'verify' })
          onClose()
        }
      }
    ]

    const components: SearchHit[] = COMPONENTS_CATALOG.map((c) => ({
      id: `comp-${c.id}`,
      kind: '组件',
      title: `${c.code} ${c.title}`,
      subtitle: `${c.id} · ${c.subtitle}`,
      run: () => {
        onNavigate({ page: 'component-detail', componentId: c.id })
        onClose()
      }
    }))

    const motions: SearchHit[] = MOTION_ITEMS.map((m) => ({
      id: `motion-${m.id}`,
      kind: '动效',
      title: `${m.code} ${m.title}`,
      subtitle: `${m.category} · ${m.duration} · ${m.inspiration}`,
      run: () => {
        onNavigate({ page: 'motions', motionId: m.id })
        onClose()
      }
    }))

    const colors: SearchHit[] = activeStyle.swatches.map((s) => ({
      id: `color-${s.variable}`,
      kind: '色板',
      title: `${s.name} · var(${s.variable})`,
      subtitle: `${s.hex} — 点击直接复制变量`,
      run: async () => {
        try {
          await navigator.clipboard.writeText(`var(${s.variable})`)
          showToast(`已复制 var(${s.variable})`)
        } catch {
          showToast('复制失败')
        }
        onClose()
      }
    }))

    const styles: SearchHit[] = STYLE_THEMES.map((s) => ({
      id: `style-${s.id}`,
      kind: '风格',
      title: `切换风格 · ${s.name}`,
      subtitle: `${s.badge} — ${s.tagline}`,
      run: () => {
        onSelectStyle(s.id)
        onClose()
      }
    }))

    const templates: SearchHit[] = PAGE_TEMPLATES.map((t) => ({
      id: `tpl-${t.id}`,
      kind: '样板',
      title: `${t.code} ${t.title}`,
      subtitle: `${t.category} · ${t.summary}`,
      run: () => {
        onNavigate({ page: 'templates', templateId: t.id })
        onClose()
      }
    }))

    return [...templates, ...components, ...styles, ...pages, ...motions, ...colors]
  }, [activeStyle, onClose, onNavigate, onSelectStyle, showToast])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems.slice(0, 8)
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 10)
  }, [allItems, query])

  if (!open) return null

  return (
    <div
      className="cmdk-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="全局搜索"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="cmdk-modal">
        <div className="cmdk-input-row">
          <div className="cmdk-input-wrap">
            <Search className="i" style={{ color: 'var(--brand-d)' }} />
            <input
              ref={inputRef}
              placeholder={`搜索 ${PAGE_TEMPLATES.length} 套整页样板、${COMPONENTS_CATALOG.length} 项组件、15 套风格或色板…`}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setHiIndex(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setHiIndex((i) => (results.length ? (i + 1) % results.length : 0))
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setHiIndex((i) =>
                    results.length ? (i - 1 + results.length) % results.length : 0
                  )
                } else if (e.key === 'Enter' && results[hiIndex]) {
                  e.preventDefault()
                  results[hiIndex].run()
                }
              }}
            />
          </div>
          <button type="button" className="iconbtn" aria-label="关闭搜索" onClick={onClose}>
            <X className="i" />
          </button>
        </div>

        <div className="cmdk-body">
          {!query.trim() && (
            <>
              <div>
                <div className="cmdk-group-title">快速入口</div>
                <div className="chip-row">
                  <button
                    type="button"
                    className="chip"
                    onClick={() => {
                      onNavigate({ page: 'templates' })
                      onClose()
                    }}
                  >
                    <LayoutTemplate className="i" style={{ width: 13, height: 13 }} />
                    <span>整页样板 ({PAGE_TEMPLATES.length})</span>
                  </button>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => {
                      onNavigate({ page: 'components', view: 'workbench' })
                      onClose()
                    }}
                  >
                    <Layers className="i" style={{ width: 13, height: 13 }} />
                    <span>组件工作台</span>
                  </button>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => {
                      onNavigate({ page: 'styles' })
                      onClose()
                    }}
                  >
                    <Palette className="i" style={{ width: 13, height: 13 }} />
                    <span>风格与 Brand Data</span>
                  </button>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => {
                      onNavigate({ page: 'motions' })
                      onClose()
                    }}
                  >
                    <Sparkles className="i" style={{ width: 13, height: 13 }} />
                    <span>动效实验室</span>
                  </button>
                  <button
                    type="button"
                    className="chip"
                    onClick={() => {
                      onNavigate({ page: 'builder' })
                      onClose()
                    }}
                  >
                    <Wand2 className="i" style={{ width: 13, height: 13 }} />
                    <span>Prompt 打包台</span>
                  </button>
                </div>
              </div>

              <div>
                <div className="cmdk-group-title">建议搜索</div>
                <div className="chip-row">
                  {SUGGESTIONS.map((word) => (
                    <button
                      key={word}
                      type="button"
                      className="chip"
                      onClick={() => setQuery(word)}
                    >
                      {word}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div>
            <div className="cmdk-group-title">
              {query.trim() ? `匹配结果 (${results.length})` : '推荐直达'}
            </div>

            {results.length === 0 ? (
              <div className="empty" style={{ padding: '24px 12px' }}>
                <b>未找到匹配资产</b>
                <span>试试搜索“表格”“下拉”“抽屉”或“brand”</span>
              </div>
            ) : (
              <div>
                {results.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmdk-result-item ${idx === hiIndex ? 'hi' : ''}`}
                    onMouseEnter={() => setHiIndex(idx)}
                    onClick={item.run}
                  >
                    <span
                      className={`tag ${item.kind === '组件' || item.kind === '样板' ? 'brand' : ''}`}
                      style={{ height: 22, fontSize: 11 }}
                    >
                      {item.kind}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <b style={{ display: 'block', fontSize: 13, color: 'var(--ink)' }}>
                        {item.title}
                      </b>
                      <span
                        className="hint"
                        style={{
                          display: 'block',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {item.subtitle}
                      </span>
                    </div>
                    {item.kind === '色板' ? (
                      <Copy className="i" style={{ color: 'var(--ink-3)', width: 14, height: 14 }} />
                    ) : (
                      <ArrowUpRight className="i" style={{ color: 'var(--ink-3)', width: 15, height: 15 }} />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
