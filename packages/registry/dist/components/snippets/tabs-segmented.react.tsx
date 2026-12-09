import React from 'react';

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
            className={`h-7 px-3 rounded-[var(--radius-sm,7px)] text-xs font-medium whitespace-nowrap transition ${active ? 'bg-[var(--surface)] text-[var(--brand-d)] shadow-[var(--sh-sm)]' : 'text-[var(--ink-2)] hover:text-[var(--ink)]'}`}
          >
            <span>{item.label}</span>
            {item.count !== undefined ? <span className="ml-1.5 font-mono opacity-75 tabular-nums">{item.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
