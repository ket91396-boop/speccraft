import React from 'react';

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
