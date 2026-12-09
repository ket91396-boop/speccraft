import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check } from 'lucide-react'
import { useEscLayer } from '../hooks/useEscStack'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface CustomSelectProps {
  value: string
  options: SelectOption[]
  onChange: (value: string) => void
  size?: 'md' | 'sm'
  className?: string
  style?: React.CSSProperties
  ariaLabel?: string
}

/**
 * 全站统一自绘下拉组件：
 * - 保留原生 <select class="select"> 语义
 * - 通过 Portal 渲染 .selmenu（z-index: 75，高于弹窗与抽屉）
 * - 支持上下自动翻转、最大 320px 滚动、键盘 ↑↓ / Enter / Space / Esc / Tab
 * - 只在窗口尺寸真正变化或外部区域滚动时关闭，忽略无变化的 resize 事件
 */
export function CustomSelect({
  value,
  options,
  onChange,
  size = 'md',
  className = '',
  style,
  ariaLabel
}: CustomSelectProps) {
  const uid = useId()
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const [open, setOpen] = useState(false)
  const selectedOption = useMemo(
    () => options.find((o) => o.value === value) ?? options[0],
    [options, value]
  )
  const [hiIndex, setHiIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((o) => o.value === value)
    )
  )
  const [coords, setCoords] = useState<{
    left: number
    top: number
    minWidth: number
    flipUp: boolean
  }>({ left: 0, top: 0, minWidth: 160, flipUp: false })

  const closeMenu = useCallback(() => setOpen(false), [])

  useEscLayer(open, {
    id: `selmenu-${uid}`,
    priority: 75,
    close: closeMenu
  })

  const updatePosition = useCallback(() => {
    const el = triggerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const spaceBelow = window.innerHeight - rect.bottom - 12
    const estimatedH = Math.min(320, options.length * 34 + 12)
    const flipUp = spaceBelow < Math.min(180, estimatedH) && rect.top > spaceBelow
    const left = Math.min(rect.left, window.innerWidth - Math.max(rect.width, 160) - 8)
    const top = flipUp ? Math.max(8, rect.top - Math.min(estimatedH, rect.top - 10) - 4) : rect.bottom + 4

    setCoords({
      left: Math.max(8, left),
      top,
      minWidth: rect.width,
      flipUp
    })
  }, [options.length])

  const openMenu = useCallback(() => {
    // 通知其他气泡/浮层关闭自身，避免视觉叠加
    window.dispatchEvent(new CustomEvent('speccraft:close-popovers'))
    const idx = Math.max(
      0,
      options.findIndex((o) => o.value === value && !o.disabled)
    )
    setHiIndex(idx)
    updatePosition()
    setOpen(true)
  }, [options, updatePosition, value])

  useEffect(() => {
    if (!open) return
    let lastW = window.innerWidth
    let lastH = window.innerHeight

    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) {
        return
      }
      setOpen(false)
    }

    const onResize = () => {
      if (window.innerWidth !== lastW || window.innerHeight !== lastH) {
        lastW = window.innerWidth
        lastH = window.innerHeight
        setOpen(false)
      }
    }

    const onScroll = (e: Event) => {
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) {
        return
      }
      setOpen(false)
    }

    document.addEventListener('mousedown', onMouseDown, true)
    window.addEventListener('resize', onResize)
    window.addEventListener('scroll', onScroll, true)
    return () => {
      document.removeEventListener('mousedown', onMouseDown, true)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('scroll', onScroll, true)
    }
  }, [open])

  const enabledIndices = useMemo(
    () => options.map((opt, idx) => (!opt.disabled ? idx : -1)).filter((i) => i >= 0),
    [options]
  )

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        openMenu()
      }
      return
    }

    if (e.key === 'Tab') {
      setOpen(false)
      return
    }

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (enabledIndices.length === 0) return
      const pos = enabledIndices.indexOf(hiIndex)
      const nextPos =
        e.key === 'ArrowDown'
          ? (pos + 1) % enabledIndices.length
          : (pos - 1 + enabledIndices.length) % enabledIndices.length
      setHiIndex(enabledIndices[nextPos])
      return
    }

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      const picked = options[hiIndex]
      if (picked && !picked.disabled) {
        onChange(picked.value)
        setOpen(false)
      }
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        aria-expanded={open}
        className={`select ${size === 'sm' ? 'sm' : ''} ${open ? 'open' : ''} ${className}`.trim()}
        style={style}
        onClick={() => {
          if (open) {
            setOpen(false)
          } else {
            openMenu()
          }
        }}
        onKeyDown={handleKeyDown}
      >
        <span>{selectedOption?.label ?? ''}</span>
      </button>

      {/* 保留原生 select 作为规范约定的取值载体，视觉完全由自绘触发器与 .selmenu 接管 */}
      <select
        className="sr-only-select"
        tabIndex={-1}
        aria-hidden="true"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} disabled={opt.disabled}>
            {opt.label}
          </option>
        ))}
      </select>

      {open &&
        createPortal(
          <div
            ref={menuRef}
            className={`selmenu on ${size === 'sm' ? 'sm' : ''}`}
            role="listbox"
            style={{
              left: `${coords.left}px`,
              top: `${coords.top}px`,
              minWidth: `${coords.minWidth}px`,
              transformOrigin: coords.flipUp ? 'bottom center' : 'top center'
            }}
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value
              const isHighlighted = idx === hiIndex
              return (
                <div
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  className={`si ${isSelected ? 'on' : ''} ${isHighlighted ? 'hi' : ''} ${
                    opt.disabled ? 'dis' : ''
                  }`}
                  onMouseEnter={() => {
                    if (!opt.disabled) setHiIndex(idx)
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault()
                    if (opt.disabled) return
                    onChange(opt.value)
                    setOpen(false)
                  }}
                >
                  <span>{opt.label}</span>
                  {isSelected && <Check className="i" />}
                </div>
              )
            })}
          </div>,
          document.body
        )}
    </>
  )
}
