import React from 'react';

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
              <button type="button" aria-label={`清除${chip.label}`} title="清除此项" onClick={chip.onRemove} className="hover:opacity-75">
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
