import React, { useState } from 'react';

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
              <span data-sc-dot className={`inline-block w-[7px] h-[7px] min-w-[7px] max-w-[7px] rounded-full flex-none ${s.status === 'error' ? 'bg-[var(--error)]' : 'bg-[var(--ok)]'}`} />
              <span className="min-w-0 truncate">{s.label}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
