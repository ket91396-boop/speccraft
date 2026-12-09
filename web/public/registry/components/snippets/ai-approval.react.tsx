import React from 'react';

export function AiApprovalCard({
  actionName,
  targetSummary,
  riskNote,
  onApprove,
  onReject
}: {
  actionName: string;
  targetSummary: string;
  riskNote: string;
  onApprove: () => void;
  onReject: () => void;
}) {
  return (
    <section className="p-4 rounded-[var(--radius-md,12px)] border border-[var(--warn-line,var(--line))] bg-[var(--surface)]">
      <div className="flex items-center justify-between gap-2">
        <b className="text-sm text-[var(--ink)]">高风险动作审批：{actionName}</b>
        <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--warn-bg)] text-[var(--warn-ink,var(--warn))]">待人工确认</span>
      </div>
      <p className="mt-2 text-xs text-[var(--ink-2)]">作用对象：{targetSummary}</p>
      <p className="mt-1 text-xs text-[var(--ink-3)]">{riskNote}</p>
      <div className="mt-3 flex items-center justify-end gap-2">
        <button type="button" onClick={onReject} className="h-8 px-3 rounded-[var(--radius-sm,8px)] border border-[var(--line)] bg-[var(--surface)] text-xs text-[var(--ink)]">
          拒绝执行
        </button>
        <button type="button" onClick={onApprove} className="h-8 px-3 rounded-[var(--radius-sm,8px)] bg-[var(--error)] text-white text-xs font-medium">
          确认批准
        </button>
      </div>
    </section>
  );
}
