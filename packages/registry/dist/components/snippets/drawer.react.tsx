import React from 'react';

export function ScDrawer({
  open,
  isTop = true,
  title,
  onClose,
  children
}: {
  open: boolean;
  isTop?: boolean;
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <aside
      data-sc-layer="drawer"
      aria-label={title}
      className={`drawer on show ${isTop ? 'is-top' : ''} fixed top-3 right-3 bottom-3 w-[480px] max-w-[calc(100vw-24px)] z-[1050] flex flex-col bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] rounded-[var(--radius-lg,14px)]`}
    >
      <header className="px-5 py-3.5 border-b border-[var(--line)] flex items-center justify-between">
        <h2 className="text-[15px] font-semibold text-[var(--ink)] truncate">{title}</h2>
        <button type="button" aria-label="关闭抽屉" title="关闭" onClick={onClose} className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-[var(--hover)] text-[var(--ink-2)]">
          ×
        </button>
      </header>
      <div className="flex-1 overflow-y-auto p-5">{children}</div>
    </aside>
  );
}
