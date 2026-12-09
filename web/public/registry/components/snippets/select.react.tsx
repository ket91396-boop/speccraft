import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface SelectOption {
  value: string;
  label: string;
}

export function CustomSelect({
  value,
  options,
  onChange,
  placeholder = '请选择'
}: {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState({ left: 0, top: 0, width: 160 });
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    setPos({ left: rect.left, top: rect.bottom + 4, width: rect.width });
    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    const onResize = () => {
      if (window.innerWidth !== lastW || window.innerHeight !== lastH) {
        lastW = window.innerWidth;
        lastH = window.innerHeight;
        setOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  return (
    <div data-sc-select className="inline-block">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-between gap-2 h-[34px] min-w-[140px] px-3 text-[13px] bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-[var(--radius-md,8px)]"
      >
        <span className="truncate">{selected?.label ?? placeholder}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open
        ? createPortal(
            <div
              data-sc-select-menu
              data-sc-layer="select"
              role="listbox"
              style={{ position: 'fixed', left: pos.left, top: pos.top, minWidth: pos.width, zIndex: 1450, maxHeight: 320 }}
              className="overflow-y-auto bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] p-1 rounded-[var(--radius-md,8px)]"
            >
              {options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={opt.value === value}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 text-left text-[13px] rounded hover:bg-[var(--hover)] ${
                    opt.value === value ? 'text-[var(--brand-d)] font-semibold bg-[var(--brand-bg)]' : 'text-[var(--ink)]'
                  }`}
                >
                  <span>{opt.label}</span>
                  {opt.value === value ? <span aria-hidden="true">✓</span> : null}
                </button>
              ))}
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
