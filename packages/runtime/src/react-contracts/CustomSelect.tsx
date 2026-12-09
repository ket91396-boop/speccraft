import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ESC_PRIORITIES, useEscLayer } from './useEscStack';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface CustomSelectProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  size?: 'md' | 'sm';
  className?: string;
  ariaLabel?: string;
  placeholder?: string;
}

/**
 * SpecCraft CustomSelect React + Tailwind v4 reference contract:
 * - Zero native browser select popup; portals `[data-sc-select-menu][data-sc-layer="select"]` to `document.body`
 * - Auto-flips upward near viewport bottom, minWidth >= trigger width, max-height 320px scroll
 * - Closes ONLY on real viewport resize (ignores empty resize events) and external scroll
 * - Full keyboard navigation: ArrowUp / ArrowDown / Enter / Space / Tab / Esc (via EscStack)
 */
export function CustomSelect({
  value,
  options,
  onChange,
  size = 'md',
  className = '',
  ariaLabel,
  placeholder = '请选择'
}: CustomSelectProps) {
  const uid = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);

  const selectedOption = useMemo(
    () => options.find((o) => o.value === value) ?? options[0],
    [options, value]
  );

  const [hiIndex, setHiIndex] = useState<number>(() =>
    Math.max(0, options.findIndex((o) => o.value === value && !o.disabled))
  );

  const [coords, setCoords] = useState({
    left: 0,
    top: 0,
    minWidth: 160,
    flipUp: false
  });

  const closeMenu = useCallback(() => setOpen(false), []);

  useEscLayer(open, {
    id: `sc-select-${uid}`,
    layer: 'select',
    priority: ESC_PRIORITIES.select,
    close: closeMenu
  });

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const estimatedH = Math.min(320, options.length * 34 + 12);
    const flipUp = spaceBelow < Math.min(180, estimatedH) && rect.top > spaceBelow;
    const left = Math.min(rect.left, window.innerWidth - Math.max(rect.width, 160) - 8);
    const top = flipUp
      ? Math.max(8, rect.top - Math.min(estimatedH, rect.top - 10) - 4)
      : rect.bottom + 4;

    setCoords({
      left: Math.max(8, left),
      top,
      minWidth: rect.width,
      flipUp
    });
  }, [options.length]);

  const openMenu = useCallback(() => {
    window.dispatchEvent(new CustomEvent('speccraft:close-popovers'));
    setHiIndex(Math.max(0, options.findIndex((o) => o.value === value && !o.disabled)));
    updatePosition();
    setOpen(true);
  }, [options, updatePosition, value]);

  useEffect(() => {
    if (!open) return;
    let lastW = window.innerWidth;
    let lastH = window.innerHeight;

    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth !== lastW || window.innerHeight !== lastH) {
        lastW = window.innerWidth;
        lastH = window.innerHeight;
        setOpen(false);
      }
    };

    const onScroll = (e: Event) => {
      if (menuRef.current && e.target instanceof Node && menuRef.current.contains(e.target)) return;
      setOpen(false);
    };

    document.addEventListener('mousedown', onMouseDown, true);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('mousedown', onMouseDown, true);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [open]);

  const enabledIndices = useMemo(
    () => options.map((opt, idx) => (!opt.disabled ? idx : -1)).filter((i) => i >= 0),
    [options]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    if (e.key === 'Tab') {
      setOpen(false);
      return;
    }

    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (enabledIndices.length === 0) return;
      const pos = enabledIndices.indexOf(hiIndex);
      const nextPos =
        e.key === 'ArrowDown'
          ? (pos + 1) % enabledIndices.length
          : (pos - 1 + enabledIndices.length) % enabledIndices.length;
      setHiIndex(enabledIndices[nextPos]);
      return;
    }

    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const picked = options[hiIndex];
      if (picked && !picked.disabled) {
        onChange(picked.value);
        setOpen(false);
      }
    }
  };

  return (
    <div data-sc-select className={`relative inline-block ${className}`.trim()}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleKeyDown}
        className={`inline-flex items-center justify-between gap-2 bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-[var(--radius-md,8px)] px-3 transition ${
          size === 'sm' ? 'h-7 text-xs min-w-[120px]' : 'h-[34px] text-[13px] min-w-[148px]'
        } ${open ? 'border-[var(--brand)] ring-2 ring-[var(--brand-ring)]' : 'hover:border-[var(--line-h)]'}`}
      >
        <span className="truncate">{selectedOption?.label ?? placeholder}</span>
        <svg className="w-3 h-3 text-[var(--ink-3)] flex-none" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="m3 4.5 3 3 3-3" />
        </svg>
      </button>

      <select
        tabIndex={-1}
        aria-hidden="true"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="sr-only"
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
            data-sc-select-menu
            data-sc-layer="select"
            role="listbox"
            style={{
              position: 'fixed',
              left: `${coords.left}px`,
              top: `${coords.top}px`,
              minWidth: `${coords.minWidth}px`,
              maxHeight: 'min(320px, 60vh)',
              zIndex: 1450,
              transformOrigin: coords.flipUp ? 'bottom center' : 'top center'
            }}
            className="overflow-y-auto bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] rounded-[var(--radius-md,10px)] p-1"
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === hiIndex;
              return (
                <div
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => {
                    if (!opt.disabled) setHiIndex(idx);
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    if (opt.disabled) return;
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-[var(--radius-sm,6px)] text-[13px] cursor-pointer whitespace-nowrap ${
                    opt.disabled ? 'opacity-40 pointer-events-none' : ''
                  } ${isSelected ? 'text-[var(--brand-d)] font-semibold' : 'text-[var(--ink)]'} ${
                    isHighlighted ? 'bg-[var(--hover)]' : ''
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && <span aria-hidden="true" className="text-[var(--brand)] text-xs">✓</span>}
                </div>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
}
