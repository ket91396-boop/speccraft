import React from 'react';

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
      <button type="button" aria-label="有帮助" title="有帮助" onClick={() => onFeedback('up')} className={`w-7 h-7 rounded ${feedback === 'up' ? 'text-[var(--brand-d)] bg-[var(--brand-bg)]' : 'hover:bg-[var(--hover)]'}`}>
        ↑
      </button>
      <button type="button" aria-label="无帮助" title="无帮助" onClick={() => onFeedback('down')} className={`w-7 h-7 rounded ${feedback === 'down' ? 'text-[var(--error)] bg-[var(--error-bg)]' : 'hover:bg-[var(--hover)]'}`}>
        ↓
      </button>
    </div>
  );
}
