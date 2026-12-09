import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ESC_PRIORITIES, useEscLayer } from './useEscStack';

export interface RowActionItem {
  key: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  disabledReason?: string;
}

export interface RowOverflowItem extends RowActionItem {
  danger?: boolean;
  dividerBefore?: boolean;
}

export interface RowActionsProps {
  /** At most 1 primary brand-emphasized action (forbidden: "详情" / "查看") */
  primary?: RowActionItem;
  /** At most 1 secondary neutral action (forbidden: "详情" / "查看") */
  secondary?: RowActionItem;
  /** Remaining low-frequency & destructive actions collapsed into the 28x28 `···` menu */
  more?: RowOverflowItem[];
}

/**
 * Helper for `<tr data-sc-row-trigger>` onClick handlers:
 * Prevents accidental drawer opening when interacting with checkboxes, switches, buttons, links, or row actions.
 */
export function isNoRowClickTarget(target: EventTarget | null, rowEl?: HTMLElement | null): boolean {
  let cur = target as HTMLElement | null;
  while (cur && cur !== rowEl) {
    const tag = cur.tagName?.toLowerCase();
    const role = cur.getAttribute?.('role');
    if (
      cur.hasAttribute?.('data-sc-no-row-click') ||
      cur.hasAttribute?.('data-sc-row-actions') ||
      cur.hasAttribute?.('data-sc-copy') ||
      tag === 'input' ||
      tag === 'select' ||
      tag === 'textarea' ||
      tag === 'label' ||
      tag === 'a' ||
      role === 'switch' ||
      role === 'checkbox' ||
      role === 'menuitem' ||
      cur.classList?.contains('switch')
    ) {
      return true;
    }
    if (tag === 'button' && !cur.hasAttribute?.('data-sc-row-trigger')) {
      return true;
    }
    cur = cur.parentElement;
  }
  return false;
}

/**
 * SpecCraft converged table row actions contract:
 * - Max 1 primary + 1 secondary + 28x28 `···` overflow menu (R019)
 * - Strictly 3-tier visual hierarchy (R021)
 * - Marks `[data-sc-row-actions]` and `[data-sc-no-row-click]` (R023)
 * - Mutual-exclusive overflow menu closed via EscStack (`popover` priority)
 */
export function RowActions({ primary, secondary, more = [] }: RowActionsProps) {
  const uid = useId();
  const moreBtnRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0 });

  const closeMenu = useCallback(() => setOpen(false), []);

  useEscLayer(open, {
    id: `sc-row-pop-${uid}`,
    layer: 'popover',
    priority: ESC_PRIORITIES.popover,
    close: closeMenu
  });

  useEffect(() => {
    const onGlobalClose = () => setOpen(false);
    window.addEventListener('speccraft:close-popovers', onGlobalClose);
    return () => window.removeEventListener('speccraft:close-popovers', onGlobalClose);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDocDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (moreBtnRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', onDocDown, true);
    return () => document.removeEventListener('mousedown', onDocDown, true);
  }, [open]);

  const toggleMenu = () => {
    if (open) {
      setOpen(false);
      return;
    }
    window.dispatchEvent(new CustomEvent('speccraft:close-popovers'));
    if (moreBtnRef.current) {
      const rect = moreBtnRef.current.getBoundingClientRect();
      setPos({
        left: Math.max(8, Math.min(rect.right - 156, window.innerWidth - 168)),
        top: rect.bottom + 6
      });
    }
    setOpen(true);
  };

  return (
    <div data-sc-row-actions data-sc-no-row-click className="inline-flex items-center justify-end gap-1 whitespace-nowrap">
      {primary && (
        <button
          type="button"
          disabled={primary.disabled}
          title={primary.disabled ? primary.disabledReason : primary.label}
          onClick={primary.onClick}
          className="px-2 py-1 min-h-7 text-xs font-medium text-[var(--brand)] hover:text-[var(--brand-d)] hover:bg-[var(--brand-bg)] rounded disabled:opacity-40"
        >
          {primary.label}
        </button>
      )}
      {secondary && (
        <button
          type="button"
          disabled={secondary.disabled}
          title={secondary.disabled ? secondary.disabledReason : secondary.label}
          onClick={secondary.onClick}
          className="px-2 py-1 min-h-7 text-xs font-medium text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--hover)] rounded disabled:opacity-40"
        >
          {secondary.label}
        </button>
      )}
      {more.length > 0 && (
        <button
          ref={moreBtnRef}
          type="button"
          aria-label="更多操作"
          title="更多操作"
          aria-expanded={open}
          onClick={toggleMenu}
          className="inline-flex items-center justify-center w-7 h-7 text-base leading-none text-[var(--ink-3)] hover:text-[var(--ink)] hover:bg-[var(--hover)] rounded flex-none"
        >
          ···
        </button>
      )}
      {open &&
        createPortal(
          <div
            ref={menuRef}
            data-sc-layer="popover"
            role="menu"
            style={{ position: 'fixed', left: `${pos.left}px`, top: `${pos.top}px`, zIndex: 1420 }}
            className="min-w-[148px] bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] rounded-[var(--radius-md,8px)] p-1 flex flex-col gap-0.5"
          >
            {more.map((item) => (
              <React.Fragment key={item.key}>
                {item.dividerBefore && <hr className="my-1 border-[var(--line-2)]" />}
                <button
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  title={item.disabled ? item.disabledReason : undefined}
                  onClick={() => {
                    setOpen(false);
                    item.onClick();
                  }}
                  className={`w-full text-left px-2.5 py-1.5 text-xs rounded whitespace-nowrap disabled:opacity-40 ${
                    item.danger
                      ? 'text-[var(--error)] hover:bg-[var(--error-bg)]'
                      : 'text-[var(--ink-2)] hover:text-[var(--ink)] hover:bg-[var(--hover)]'
                  }`}
                >
                  {item.label}
                </button>
              </React.Fragment>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
}
