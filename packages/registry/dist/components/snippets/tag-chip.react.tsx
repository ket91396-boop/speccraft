import React from 'react';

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
    <span className={`inline-flex items-center gap-1.5 h-6 px-2 rounded-full border text-xs font-medium whitespace-nowrap flex-none ${TONE_MAP[tone]}`}>
      {showDot ? <span data-sc-dot className="inline-block w-[7px] h-[7px] min-w-[7px] max-w-[7px] rounded-full bg-current flex-none" /> : null}
      <span>{children}</span>
    </span>
  );
}
