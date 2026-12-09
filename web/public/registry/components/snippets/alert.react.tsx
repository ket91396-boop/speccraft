import React from 'react';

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
    <div role="alert" className={`flex items-start justify-between gap-3 px-3.5 py-2.5 rounded-[var(--radius-md,10px)] border text-[13px] ${toneClass}`}>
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
