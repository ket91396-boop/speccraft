import React from 'react';

export function ScPagination({
  page,
  pageSize,
  total,
  onPageChange
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (nextPage: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="flex items-center justify-between gap-3 pt-3 text-xs text-[var(--ink-2)]">
      <span className="font-mono tabular-nums">共 {total} 条</span>
      {totalPages > 1 ? (
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="h-7 px-2.5 rounded border border-[var(--line)] bg-[var(--surface)] disabled:opacity-40"
          >
            上一页
          </button>
          <span className="px-2 font-mono tabular-nums">{page} / {totalPages}</span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="h-7 px-2.5 rounded border border-[var(--line)] bg-[var(--surface)] disabled:opacity-40"
          >
            下一页
          </button>
        </div>
      ) : null}
    </div>
  );
}
