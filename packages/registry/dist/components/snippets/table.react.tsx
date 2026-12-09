import React from 'react';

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
