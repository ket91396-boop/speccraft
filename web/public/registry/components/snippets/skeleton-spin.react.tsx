import React from 'react';

export function ScSkeletonBlock({ rows = 3 }: { rows?: number }) {
  return (
    <div role="status" aria-label="内容加载中" className="flex flex-col gap-2.5 p-4 rounded-[var(--radius-md,12px)] border border-[var(--line-2)] bg-[var(--surface)]">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="h-4 rounded bg-[var(--fill)] animate-pulse"
          style={{ width: idx === 0 ? '42%' : idx === rows - 1 ? '68%' : '100%' }}
        />
      ))}
    </div>
  );
}
