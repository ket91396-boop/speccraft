import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronDown } from 'lucide-react'
import { getAccentPreset, getStyleById, STYLE_THEMES } from '../data/styles'
import { useEscLayer } from '../hooks/useEscStack'

interface StyleSwitcherProps {
  styleId: string
  accentId: string
  onSelectStyle: (id: string) => void
  onSelectAccent: (accentId: string) => void
}

export function StyleSwitcher({
  styleId,
  accentId,
  onSelectStyle,
  onSelectAccent
}: StyleSwitcherProps) {
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const popRef = useRef<HTMLDivElement | null>(null)
  const [open, setOpen] = useState(false)
  const [coords, setCoords] = useState({ top: 56, right: 20 })
  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)

  const close = useCallback(() => setOpen(false), [])

  useEscLayer(open, {
    id: 'header-style-switcher',
    priority: 72,
    close
  })

  const openMenu = () => {
    const el = triggerRef.current
    if (el) {
      const rect = el.getBoundingClientRect()
      setCoords({
        top: rect.bottom + 8,
        right: Math.max(12, window.innerWidth - rect.right)
      })
    }
    setOpen((v) => !v)
  }

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node
      if (triggerRef.current?.contains(t) || popRef.current?.contains(t)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onDown, true)
    return () => document.removeEventListener('mousedown', onDown, true)
  }, [open])

  return (
    <div className="style-switcher-wrap">
      <button
        ref={triggerRef}
        type="button"
        className="style-switcher-btn"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="切换网站风格"
        title={activeStyle.name}
        onClick={openMenu}
      >
        <span
          className="style-switcher-dot"
          style={{ background: activeAccent.brand }}
        />
        <span className="style-switcher-label">
          {activeStyle.name.includes(' · ')
            ? activeStyle.name.split(' · ')[0]
            : activeStyle.name}
        </span>
        <ChevronDown style={{ width: 13, height: 13, opacity: 0.65, flex: 'none' }} />
      </button>

      {open &&
        createPortal(
          <div
            ref={popRef}
            className="style-popover"
            role="menu"
            style={{ top: `${coords.top}px`, right: `${coords.right}px` }}
          >
            <div className="style-popover-head">
              <div>切换结构体系（共 {STYLE_THEMES.length} 套 · 组件结构各异）</div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: 8,
                  paddingTop: 8,
                  borderTop: '1px solid var(--line-2)'
                }}
              >
                <span style={{ color: 'var(--ink-2)', fontWeight: 500 }}>
                  主题色：{activeAccent.name}
                </span>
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
            {STYLE_THEMES.map((theme) => {
              const selected = theme.id === activeStyle.id
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  className={`style-pop-item ${selected ? 'on' : ''}`}
                  onClick={() => {
                    onSelectStyle(theme.id)
                    setOpen(false)
                  }}
                >
                  <span className="style-swatch-trio" aria-hidden="true">
                    <i style={{ background: theme.previewPalette.sideBg }} />
                    <i style={{ background: theme.previewPalette.panelBg }} />
                    <i style={{ background: theme.previewPalette.brand }} />
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <b style={{ fontSize: 13, color: 'var(--ink)' }}>{theme.name}</b>
                      <span
                        className="showcase-tag"
                        style={{ height: 18, padding: '0 6px', fontSize: 10.5 }}
                      >
                        {theme.badge}
                      </span>
                    </div>
                    <div
                      className="hint"
                      style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        fontSize: 11.5
                      }}
                    >
                      {theme.nativeSignature.tableLabel}
                    </div>
                  </div>
                  {selected && <Check className="i" style={{ color: 'var(--brand)' }} />}
                </button>
              )
            })}
          </div>,
          document.body
        )}
    </div>
  )
}
