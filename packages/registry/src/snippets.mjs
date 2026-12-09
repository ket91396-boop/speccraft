/**
 * Lightweight React + Tailwind v4 + `data-sc-*` reference snippets for core architectural components.
 * Each emitted snippet is written to `dist/components/snippets/<id>.react.tsx` and linked via
 * `reactSnippetPath` in `dist/manifest.json`.
 */
export const REACT_COMPONENT_SNIPPETS = {
  button: `import React from 'react';

export interface ScButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  loading?: boolean;
}

export function ScButton({ variant = 'secondary', loading = false, disabled, children, className = '', ...rest }: ScButtonProps) {
  const variantClass =
    variant === 'primary'
      ? 'bg-[var(--btn-primary-bg,var(--brand))] text-white border-[var(--btn-primary-line,var(--brand))]'
      : variant === 'danger'
        ? 'bg-transparent text-[var(--error)] border-[var(--error-line,var(--error))]'
        : 'bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:bg-[var(--hover)]';

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={\`inline-flex items-center justify-center gap-1.5 h-[34px] px-3.5 text-[13px] font-medium border transition active:translate-y-[0.5px] disabled:opacity-50 \${variantClass} \${className}\`}
      {...rest}
    >
      {loading ? <span aria-hidden="true">…</span> : null}
      {children}
    </button>
  );
}
`,

  table: `import React from 'react';

export interface RowAction {
  key: string;
  label: string;
  onClick: () => void;
}

export function RowActions({
  primary,
  secondary,
  onMoreClick
}: {
  primary?: RowAction;
  secondary?: RowAction;
  onMoreClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <div data-sc-row-actions data-sc-no-row-click className="inline-flex items-center justify-end gap-1 whitespace-nowrap">
      {primary ? (
        <button type="button" onClick={primary.onClick} className="px-2 py-1 text-xs font-medium text-[var(--brand-d)] hover:bg-[var(--brand-bg)] rounded">
          {primary.label}
        </button>
      ) : null}
      {secondary ? (
        <button type="button" onClick={secondary.onClick} className="px-2 py-1 text-xs text-[var(--ink-2)] hover:bg-[var(--hover)] rounded">
          {secondary.label}
        </button>
      ) : null}
      {onMoreClick ? (
        <button
          type="button"
          aria-label="更多操作"
          title="更多操作"
          onClick={onMoreClick}
          className="inline-flex items-center justify-center w-7 h-7 text-[var(--ink-2)] hover:bg-[var(--hover)] rounded"
        >
          ···
        </button>
      ) : null}
    </div>
  );
}

export function handleRowClick(e: React.MouseEvent, onOpenDetail: () => void) {
  const target = e.target as HTMLElement | null;
  if (target?.closest('[data-sc-no-row-click], input, button, a, select, [role="switch"]')) return;
  onOpenDetail();
}
`,

  filter: `import React from 'react';

export interface ActiveFilterChip {
  key: string;
  label: string;
  onRemove: () => void;
}

export function ScFilterBar({
  tabs,
  activeFilters,
  onClearAll,
  searchSlot,
  rightSlot
}: {
  tabs?: React.ReactNode;
  activeFilters: ActiveFilterChip[];
  onClearAll: () => void;
  searchSlot: React.ReactNode;
  rightSlot?: React.ReactNode;
}) {
  return (
    <section data-sc-filter-bar className="flex flex-col gap-2.5">
      {tabs ? <div className="flex items-center gap-4 border-b border-[var(--line)] overflow-x-auto">{tabs}</div> : null}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">{searchSlot}</div>
        {rightSlot ? <div className="flex items-center gap-2">{rightSlot}</div> : null}
      </div>
      {activeFilters.length > 0 ? (
        <div data-sc-active-filters className="flex flex-wrap items-center gap-1.5">
          {activeFilters.map((chip) => (
            <span key={chip.key} className="inline-flex items-center gap-1 px-2.5 h-[26px] text-xs bg-[var(--brand-bg)] text-[var(--brand-d)] border border-[var(--brand-line)] rounded-full">
              {chip.label}
              <button type="button" aria-label={\`清除\${chip.label}\`} title="清除此项" onClick={chip.onRemove} className="hover:opacity-75">
                ×
              </button>
            </span>
          ))}
          <button type="button" onClick={onClearAll} className="px-2 h-[26px] text-xs text-[var(--ink-2)] hover:text-[var(--ink)]">
            清除全部
          </button>
        </div>
      ) : null}
    </section>
  );
}
`,

  select: `import React, { useEffect, useRef, useState } from 'react';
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
                  className={\`w-full flex items-center justify-between px-2.5 py-1.5 text-left text-[13px] rounded hover:bg-[var(--hover)] \${
                    opt.value === value ? 'text-[var(--brand-d)] font-semibold bg-[var(--brand-bg)]' : 'text-[var(--ink)]'
                  }\`}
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
`,

  form: `import React, { useState } from 'react';

export function IfThenRuleForm({
  onSubmit
}: {
  onSubmit: (payload: { metric: string; autoEscalate: boolean; waitMinutes?: number }) => void;
}) {
  const [metric, setMetric] = useState('error_rate');
  const [autoEscalate, setAutoEscalate] = useState(false);
  const [waitMinutes, setWaitMinutes] = useState(15);
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ metric, autoEscalate, ...(autoEscalate ? { waitMinutes } : {}) });
      }}
      className="flex flex-col gap-4 max-w-[680px]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <fieldset className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-[var(--radius-md,10px)]">
          <legend className="px-1 text-xs font-semibold text-[var(--ink-2)]">如果 · 触发条件</legend>
          <label className="block text-xs text-[var(--ink-2)] mb-1">监控指标</label>
          <input value={metric} onChange={(e) => setMetric(e.target.value)} className="w-full h-[34px] px-2.5 bg-[var(--surface-2,var(--surface))] border border-[var(--line)] rounded" />
        </fieldset>
        <fieldset className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-[var(--radius-md,10px)]">
          <legend className="px-1 text-xs font-semibold text-[var(--ink-2)]">则 · 执行动作</legend>
          <label className="inline-flex items-center gap-2 text-[13px] text-[var(--ink)]">
            <input type="checkbox" checked={autoEscalate} onChange={(e) => setAutoEscalate(e.target.checked)} />
            超时未响应自动升级
          </label>
          {autoEscalate ? (
            <div className="mt-3">
              <label className="block text-xs text-[var(--ink-2)] mb-1">等待时长（分钟）</label>
              <input type="number" min={1} max={1440} value={waitMinutes} onChange={(e) => setWaitMinutes(Number(e.target.value))} className="w-full h-[34px] px-2.5 border border-[var(--line)] rounded" />
            </div>
          ) : null}
        </fieldset>
      </div>
      <div className="border border-[var(--line)] rounded-[var(--radius-md,10px)] bg-[var(--surface)]">
        <button type="button" onClick={() => setShowAdvanced((v) => !v)} className="w-full flex items-center justify-between px-4 py-2.5 text-[13px] font-medium text-[var(--ink)]">
          <span>高级配置</span>
          <span className="text-xs text-[var(--ink-3)]">{showAdvanced ? '收起' : '默认折叠 · 静默窗口 5m'}</span>
        </button>
        {showAdvanced ? <div className="px-4 pb-4 text-xs text-[var(--ink-2)]">去重抑制与外部 Webhook 扩展项</div> : null}
      </div>
      <div className="flex justify-end">
        <button type="submit" className="h-[34px] px-4 text-[13px] font-medium text-white bg-[var(--btn-primary-bg,var(--brand))] rounded">
          保存策略
        </button>
      </div>
    </form>
  );
}
`,

  modal: `import React from 'react';

export function ConfirmDeleteModal({
  open,
  targetName,
  onCancel,
  onConfirm
}: {
  open: boolean;
  targetName: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div data-sc-layer="modal" role="dialog" aria-modal="true" className="fixed inset-0 z-[1250] flex items-center justify-center bg-[var(--scrim)] p-4">
      <div className="w-full max-w-[420px] max-h-[calc(100vh-40px)] flex flex-col bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] rounded-[var(--radius-lg,14px)]">
        <header className="px-5 py-3.5 border-b border-[var(--line)] font-semibold text-[15px] text-[var(--ink)]">
          确认删除「{targetName}」？
        </header>
        <div className="px-5 py-4 overflow-y-auto text-[13px] text-[var(--ink-2)]">
          删除后相关策略规则将立即失效且不可恢复，请确认是否继续。
        </div>
        <footer className="px-5 py-3 border-t border-[var(--line)] flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="h-[32px] px-3 text-[13px] bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded">
            取消
          </button>
          <button type="button" onClick={onConfirm} className="h-[32px] px-3 text-[13px] font-medium text-white bg-[var(--error)] rounded">
            确认删除
          </button>
        </footer>
      </div>
    </div>
  );
}
`,

  drawer: `import React from 'react';

export function ScDrawer({
  open,
  isTop = true,
  title,
  onClose,
  children
}: {
  open: boolean;
  isTop?: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <aside
      data-sc-layer="drawer"
      aria-label={title}
      className={\`drawer on show \${isTop ? 'is-top' : ''} fixed top-3 right-3 bottom-3 w-[480px] max-w-[calc(100vw-24px)] z-[1050] flex flex-col bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] rounded-[var(--radius-lg,14px)]\`}
    >
      <header className="px-5 py-3.5 border-b border-[var(--line)] flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-[var(--ink)] truncate">{title}</h2>
        <button type="button" aria-label="关闭抽屉" title="关闭" onClick={onClose} className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[var(--hover)] text-[var(--ink-2)]">
          ×
        </button>
      </header>
      <div className="flex-1 overflow-y-auto p-5">{children}</div>
    </aside>
  );
}
`,

  chart: `import React, { useRef, useState } from 'react';

export interface ChartPoint {
  label: string;
  value: number | null;
}

export function ClampedBarChart({ title, subtitle, data }: { title: string; subtitle: string; data: ChartPoint[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<{ label: string; value: number | null; x: number; y: number } | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value ?? 0));

  return (
    <section data-sc-chart className="relative p-4 bg-[var(--surface)] border border-[var(--line)] rounded-[var(--radius-lg,14px)]">
      <div className="mb-3">
        <h3 className="text-[14px] font-semibold text-[var(--ink)]">{title}</h3>
        <p className="text-xs text-[var(--ink-3)]">{subtitle}</p>
      </div>
      <div ref={containerRef} className="relative h-40 flex items-end gap-1.5">
        {data.map((pt) => (
          <div
            key={pt.label}
            data-sc-chart-item
            tabIndex={0}
            onMouseEnter={(e) => {
              const host = containerRef.current?.getBoundingClientRect();
              const bar = e.currentTarget.getBoundingClientRect();
              if (!host) return;
              const rawX = bar.left - host.left + bar.width / 2 - 70;
              const clampedX = Math.max(0, Math.min(rawX, host.width - 150));
              setHover({ label: pt.label, value: pt.value, x: clampedX, y: 8 });
            }}
            onMouseLeave={() => setHover(null)}
            style={{ height: pt.value === null ? '4px' : \`\${Math.round((pt.value / max) * 100)}%\` }}
            className="flex-1 min-w-0 bg-[var(--brand)]/80 hover:bg-[var(--brand)] rounded-t transition"
          />
        ))}
        {hover ? (
          <div
            data-sc-chart-tooltip
            style={{ left: hover.x, top: hover.y, pointerEvents: 'none', zIndex: 1450 }}
            className="absolute w-[150px] px-2.5 py-2 text-xs bg-[var(--tip-bg)] text-white rounded shadow-lg"
          >
            <div className="font-medium truncate">{title}</div>
            <div className="opacity-75">{hover.label}</div>
            <div className="tabular-nums font-semibold">{hover.value === null ? '—（暂无样本）' : hover.value}</div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
`,

  'tooltip-popover': `import React, { useState } from 'react';

export function ScPopover({ triggerLabel, children }: { triggerLabel: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative inline-block">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="h-7 px-2.5 text-xs border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded"
      >
        {triggerLabel}
      </button>
      {open ? (
        <div
          data-sc-layer="popover"
          role="dialog"
          className="absolute right-0 mt-1.5 z-[1420] min-w-[200px] p-3 bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] rounded-[var(--radius-md,10px)]"
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
`,

  'layout-savebar': `import React from 'react';

export function DirtySaveBar({
  dirty,
  saving = false,
  onDiscard,
  onSave
}: {
  dirty: boolean;
  saving?: boolean;
  onDiscard: () => void;
  onSave: () => void;
}) {
  if (!dirty) return null;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-4 py-2.5 bg-[var(--tip-bg)] text-white shadow-[var(--shadow-lg)] rounded-full">
      <span className="text-xs">存在未保存的配置更改</span>
      <button type="button" onClick={onDiscard} className="px-2.5 py-1 text-xs bg-white/15 hover:bg-white/25 rounded-full">
        放弃更改
      </button>
      <button type="button" disabled={saving} onClick={onSave} className="px-3 py-1 text-xs font-medium bg-[var(--brand)] rounded-full disabled:opacity-60">
        {saving ? '保存中…' : '保存'}
      </button>
    </div>
  );
}
`,

  'ai-chat': `import React from 'react';

export function AiMessageActions({
  onCopy,
  onRegenerate,
  feedback,
  onFeedback
}: {
  onCopy: () => void;
  onRegenerate: () => void;
  feedback?: 'up' | 'down' | null;
  onFeedback: (next: 'up' | 'down') => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 mt-1.5 text-xs text-[var(--ink-3)]">
      <button type="button" data-sc-copy aria-label="复制回答" title="复制回答" onClick={onCopy} className="w-7 h-7 rounded hover:bg-[var(--hover)]">
        ⧉
      </button>
      <button type="button" aria-label="重新生成" title="重新生成" onClick={onRegenerate} className="w-7 h-7 rounded hover:bg-[var(--hover)]">
        ↻
      </button>
      <button type="button" aria-label="有帮助" title="有帮助" onClick={() => onFeedback('up')} className={\`w-7 h-7 rounded \${feedback === 'up' ? 'text-[var(--brand-d)] bg-[var(--brand-bg)]' : 'hover:bg-[var(--hover)]'}\`}>
        ↑
      </button>
      <button type="button" aria-label="无帮助" title="无帮助" onClick={() => onFeedback('down')} className={\`w-7 h-7 rounded \${feedback === 'down' ? 'text-[var(--error)] bg-[var(--error-bg)]' : 'hover:bg-[var(--hover)]'}\`}>
        ↓
      </button>
    </div>
  );
}
`,

  'ai-thought': `import React, { useState } from 'react';

export interface ThoughtStep {
  id: string;
  label: string;
  status: 'done' | 'running' | 'error';
}

export function ThoughtChain({ durationLabel, steps }: { durationLabel: string; steps: ThoughtStep[] }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="border border-[var(--line)] bg-[var(--surface-2,var(--surface))] rounded-[var(--radius-md,10px)]">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-3 py-2 text-xs text-[var(--ink-2)]"
      >
        <span className="inline-flex items-center gap-2">
          <span data-sc-dot className="inline-block w-[7px] h-[7px] min-w-[7px] max-w-[7px] rounded-full bg-[var(--ok)] flex-none" />
          <span>思考过程（{steps.length} 步 · {durationLabel}）</span>
        </span>
        <span>{expanded ? '收起' : '展开'}</span>
      </button>
      {expanded ? (
        <ul className="px-3 pb-2.5 flex flex-col gap-1.5 border-t border-[var(--line-2)] pt-2">
          {steps.map((s) => (
            <li key={s.id} className="flex items-center gap-2 text-xs text-[var(--ink-2)]">
              <span data-sc-dot className={\`inline-block w-[7px] h-[7px] min-w-[7px] max-w-[7px] rounded-full flex-none \${s.status === 'error' ? 'bg-[var(--error)]' : 'bg-[var(--ok)]'}\`} />
              <span className="min-w-0 truncate">{s.label}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
`,

  input: `import React from 'react';

export interface ScInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function ScInput({ label, error, id, className = '', ...rest }: ScInputProps) {
  const inputId = id || React.useId();
  return (
    <div className="flex flex-col gap-1.5 max-w-[640px]">
      <label htmlFor={inputId} className="text-xs font-medium text-[var(--ink-2)]">{label}</label>
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        className={\`h-[34px] px-3 text-[13px] rounded-[var(--radius-sm,8px)] border bg-[var(--surface)] text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-ring)] \${error ? 'border-[var(--error)]' : 'border-[var(--line)] focus:border-[var(--brand)]'} \${className}\`}
        {...rest}
      />
      {error ? <p className="text-xs text-[var(--error)]">{error}</p> : null}
    </div>
  );
}
`,

  'search-bar': `import React from 'react';

export function ScSearchBar({
  value,
  placeholder = '按名称或编号筛选',
  onChange
}: {
  value: string;
  placeholder?: string;
  onChange: (next: string) => void;
}) {
  return (
    <div className="relative inline-flex items-center w-full max-w-[320px]">
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full h-[34px] pl-3 pr-8 text-[13px] rounded-[var(--radius-sm,8px)] border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] focus:border-[var(--brand)] focus:outline-none"
      />
      {value ? (
        <button
          type="button"
          aria-label="清空搜索"
          title="清空搜索"
          onClick={() => onChange('')}
          className="absolute right-1.5 w-6 h-6 inline-flex items-center justify-center rounded text-[var(--ink-3)] hover:bg-[var(--hover)] hover:text-[var(--ink)]"
        >
          ×
        </button>
      ) : null}
    </div>
  );
}
`,

  'tabs-segmented': `import React from 'react';

export interface SegmentItem {
  value: string;
  label: string;
  count?: number;
}

export function ScSegmentedTabs({
  value,
  items,
  onChange
}: {
  value: string;
  items: SegmentItem[];
  onChange: (next: string) => void;
}) {
  return (
    <div role="tablist" className="inline-flex items-center gap-1 p-1 rounded-[var(--radius-md,10px)] border border-[var(--line)] bg-[var(--surface-2,var(--surface))]">
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            className={\`h-7 px-3 rounded-[var(--radius-sm,7px)] text-xs font-medium whitespace-nowrap transition \${active ? 'bg-[var(--surface)] text-[var(--brand-d)] shadow-[var(--sh-sm)]' : 'text-[var(--ink-2)] hover:text-[var(--ink)]'}\`}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? <span className="ml-1.5 font-mono opacity-75 tabular-nums">{item.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
`,

  pagination: `import React from 'react';

export function ScPagination({
  page,
  pageSize,
  total,
  onPageChange
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (nextPage: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="flex items-center justify-between gap-3 pt-3 text-xs text-[var(--ink-2)]">
      <span className="font-mono tabular-nums">共 {total} 条</span>
      {totalPages > 1 ? (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="h-7 px-2.5 rounded border border-[var(--line)] bg-[var(--surface)] disabled:opacity-40"
          >
            上一页
          </button>
          <span className="px-2 font-mono tabular-nums">{page} / {totalPages}</span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="h-7 px-2.5 rounded border border-[var(--line)] bg-[var(--surface)] disabled:opacity-40"
          >
            下一页
          </button>
        </div>
      ) : null}
    </div>
  );
}
`,

  'tag-chip': `import React from 'react';

export type ScTagTone = 'neutral' | 'brand' | 'ok' | 'warn' | 'error';

const TONE_MAP: Record<ScTagTone, string> = {
  neutral: 'bg-[var(--fill)] text-[var(--ink-2)] border-[var(--line)]',
  brand: 'bg-[var(--brand-bg)] text-[var(--brand-d)] border-[var(--brand-line,var(--brand))]',
  ok: 'bg-[var(--ok-bg)] text-[var(--ok)] border-[var(--ok-line,var(--ok))]',
  warn: 'bg-[var(--warn-bg)] text-[var(--warn-ink,var(--warn))] border-[var(--warn-line,var(--warn))]',
  error: 'bg-[var(--error-bg)] text-[var(--error-ink,var(--error))] border-[var(--error-line,var(--error))]'
};

export function ScStatusTag({ tone = 'neutral', showDot = true, children }: { tone?: ScTagTone; showDot?: boolean; children: React.ReactNode }) {
  return (
    <span className={\`inline-flex items-center gap-1.5 h-6 px-2 rounded-full border text-xs font-medium whitespace-nowrap flex-none \${TONE_MAP[tone]}\`}>
      {showDot ? <span data-sc-dot className="inline-block w-[7px] h-[7px] min-w-[7px] max-w-[7px] rounded-full bg-current flex-none" /> : null}
      <span>{children}</span>
    </span>
  );
}
`,

  alert: `import React from 'react';

export function ScAlert({
  tone = 'info',
  title,
  onClose,
  children
}: {
  tone?: 'info' | 'warn' | 'error' | 'ok';
  title?: string;
  onClose?: () => void;
  children: React.ReactNode;
}) {
  const toneClass =
    tone === 'error'
      ? 'bg-[var(--error-bg)] border-[var(--error-line,var(--error))] text-[var(--error-ink,var(--error))]'
      : tone === 'warn'
        ? 'bg-[var(--warn-bg)] border-[var(--warn-line,var(--warn))] text-[var(--warn-ink,var(--warn))]'
        : tone === 'ok'
          ? 'bg-[var(--ok-bg)] border-[var(--ok-line,var(--ok))] text-[var(--ok)]'
          : 'bg-[var(--brand-bg)] border-[var(--brand-line,var(--brand))] text-[var(--brand-d)]';

  return (
    <div role="alert" className={\`flex items-start justify-between gap-3 px-3.5 py-2.5 rounded-[var(--radius-md,10px)] border text-[13px] \${toneClass}\`}>
      <div className="min-w-0">
        {title ? <b className="mr-2 font-semibold">{title}</b> : null}
        <span>{children}</span>
      </div>
      {onClose ? (
        <button type="button" aria-label="关闭提示" title="关闭提示" onClick={onClose} className="w-7 h-7 flex-none rounded hover:bg-[var(--tint)]">
          ×
        </button>
      ) : null}
    </div>
  );
}
`,

  'empty-result': `import React from 'react';

export function ScEmptyState({
  title,
  reason,
  actionLabel,
  onAction
}: {
  title: string;
  reason: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 px-6 rounded-[var(--radius-md,12px)] border border-dashed border-[var(--line)] bg-[var(--surface-2,var(--surface))]">
      <b className="text-sm font-semibold text-[var(--ink)]">{title}</b>
      <p className="mt-1.5 max-w-[380px] text-xs text-[var(--ink-3)]">{reason}</p>
      <button type="button" onClick={onAction} className="mt-4 h-8 px-3.5 rounded-[var(--radius-sm,8px)] bg-[var(--btn-primary-bg,var(--brand))] text-white text-xs font-medium">
        {actionLabel}
      </button>
    </div>
  );
}
`,

  'skeleton-spin': `import React from 'react';

export function ScSkeletonBlock({ rows = 3 }: { rows?: number }) {
  return (
    <div role="status" aria-label="内容加载中" className="flex flex-col gap-2.5 p-4 rounded-[var(--radius-md,12px)] border border-[var(--line-2)] bg-[var(--surface)]">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="h-4 rounded bg-[var(--fill)] animate-pulse"
          style={{ width: idx === 0 ? '42%' : idx === rows - 1 ? '68%' : '100%' }}
        />
      ))}
    </div>
  );
}
`,

  statistic: `import React from 'react';

export function ScKpiCard({
  label,
  value,
  unit,
  baselineNote
}: {
  label: string;
  value: string;
  unit?: string;
  baselineNote?: string;
}) {
  return (
    <div className="p-4 rounded-[var(--radius-md,12px)] border border-[var(--line)] bg-[var(--surface)]">
      <div className="text-xs text-[var(--ink-3)]">{label}</div>
      <div className="mt-1.5 flex items-baseline gap-1 font-mono text-2xl font-semibold text-[var(--ink)] tabular-nums">
        <span>{value}</span>
        {unit ? <small className="text-xs font-normal text-[var(--ink-3)]">{unit}</small> : null}
      </div>
      {baselineNote ? <div className="mt-1 text-[11.5px] text-[var(--ink-2)]">{baselineNote}</div> : null}
    </div>
  );
}
`,

  descriptions: `import React from 'react';

export interface DescriptionEntry {
  label: string;
  value: React.ReactNode;
}

export function ScDescriptions({ items }: { items: DescriptionEntry[] }) {
  return (
    <dl className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-x-6 gap-y-3 p-4 rounded-[var(--radius-md,12px)] border border-[var(--line-2)] bg-[var(--surface)]">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <dt className="text-xs text-[var(--ink-3)]">{item.label}</dt>
          <dd className="mt-0.5 text-[13px] font-medium text-[var(--ink)] break-words">{item.value || '—'}</dd>
        </div>
      ))}
    </dl>
  );
}
`,

  'ai-approval': `import React from 'react';

export function AiApprovalCard({
  actionName,
  targetSummary,
  riskNote,
  onApprove,
  onReject
}: {
  actionName: string;
  targetSummary: string;
  riskNote: string;
  onApprove: () => void;
  onReject: () => void;
}) {
  return (
    <section className="p-4 rounded-[var(--radius-md,12px)] border border-[var(--warn-line,var(--line))] bg-[var(--surface)]">
      <div className="flex items-center justify-between gap-2">
        <b className="text-sm text-[var(--ink)]">高风险动作审批：{actionName}</b>
        <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--warn-bg)] text-[var(--warn-ink,var(--warn))]">待人工确认</span>
      </div>
      <p className="mt-2 text-xs text-[var(--ink-2)]">作用对象：{targetSummary}</p>
      <p className="mt-1 text-xs text-[var(--ink-3)]">{riskNote}</p>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button type="button" onClick={onReject} className="h-8 px-3 rounded-[var(--radius-sm,8px)] border border-[var(--line)] bg-[var(--surface)] text-xs text-[var(--ink)]">
          拒绝执行
        </button>
        <button type="button" onClick={onApprove} className="h-8 px-3 rounded-[var(--radius-sm,8px)] bg-[var(--error)] text-white text-xs font-medium">
          确认批准
        </button>
      </div>
    </section>
  );
}
`,

  'ai-code-block': `import React, { useState } from 'react';

export function AiCodeBlock({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-[var(--radius-md,10px)] border border-[var(--line)] bg-[var(--surface-2,var(--surface))] overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-[var(--line-2)] text-xs text-[var(--ink-3)]">
        <span className="font-mono">{language}</span>
        <button type="button" data-sc-copy aria-label="复制代码" onClick={handleCopy} className="px-2 py-0.5 rounded hover:bg-[var(--hover)] text-[var(--ink-2)]">
          {copied ? '已复制' : '复制'}
        </button>
      </div>
      <pre className="p-3 m-0 overflow-x-auto text-xs font-mono text-[var(--ink)] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
`
};
