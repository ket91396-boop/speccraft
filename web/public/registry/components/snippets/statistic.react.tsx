import React from 'react';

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
