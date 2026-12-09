import React from 'react';

export function ConfirmDeleteModal({
  open,
  targetName,
  onCancel,
  onConfirm
}: {
  open: boolean;
  targetName: string;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  if (!open) return null;
  return (
    <div data-sc-layer="modal" role="dialog" aria-modal="true" className="fixed inset-0 z-[1250] flex items-center justify-center bg-[var(--scrim)] p-4">
      <div className="w-full max-w-[420px] max-h-[calc(100vh-40px)] flex flex-col bg-[var(--surface)] border border-[var(--line)] shadow-[var(--shadow-lg)] rounded-[var(--radius-lg,14px)]">
        <header className="px-5 py-3.5 border-b border-[var(--line)] font-semibold text-[15px] text-[var(--ink)]">
          确认删除「{targetName}」？
        </header>
        <div className="px-5 py-4 overflow-y-auto text-[13px] text-[var(--ink-2)]">
          删除后相关策略规则将立即失效且不可恢复，请确认是否继续。
        </div>
        <footer className="px-5 py-3 border-t border-[var(--line)] flex justify-end gap-2">
          <button type="button" onClick={onCancel} className="h-[32px] px-3 text-[13px] bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded">
            取消
          </button>
          <button type="button" onClick={onConfirm} className="h-[32px] px-3 text-[13px] font-medium text-white bg-[var(--error)] rounded">
            确认删除
          </button>
        </footer>
      </div>
    </div>
  );
}
