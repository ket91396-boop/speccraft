import React from 'react';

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
