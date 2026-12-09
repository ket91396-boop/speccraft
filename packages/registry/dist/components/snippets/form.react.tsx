import React, { useState } from 'react';

export function IfThenRuleForm({
  onSubmit
}: {
  onSubmit: (payload: { metric: string; autoEscalate: boolean; waitMinutes?: number }) => void;
}) {
  const [metric, setMetric] = useState('error_rate');
  const [autoEscalate, setAutoEscalate] = useState(false);
  const [waitMinutes, setWaitMinutes] = useState(15);
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ metric, autoEscalate, ...(autoEscalate ? { waitMinutes } : {}) });
      }}
      className="flex flex-col gap-4 max-w-[680px]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <fieldset className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-[var(--radius-md,10px)]">
          <legend className="px-1 text-xs font-semibold text-[var(--ink-2)]">如果 · 触发条件</legend>
          <label className="block text-xs text-[var(--ink-2)] mb-1">监控指标</label>
          <input value={metric} onChange={(e) => setMetric(e.target.value)} className="w-full h-[34px] px-2.5 bg-[var(--surface-2,var(--surface))] border border-[var(--line)] rounded" />
        </fieldset>
        <fieldset className="p-4 bg-[var(--surface)] border border-[var(--line)] rounded-[var(--radius-md,10px)]">
          <legend className="px-1 text-xs font-semibold text-[var(--ink-2)]">则 · 执行动作</legend>
          <label className="inline-flex items-center gap-2 text-[13px] text-[var(--ink)]">
            <input type="checkbox" checked={autoEscalate} onChange={(e) => setAutoEscalate(e.target.checked)} />
            超时未响应自动升级
          </label>
          {autoEscalate ? (
            <div className="mt-3">
              <label className="block text-xs text-[var(--ink-2)] mb-1">等待时长（分钟）</label>
              <input type="number" min={1} max={1440} value={waitMinutes} onChange={(e) => setWaitMinutes(Number(e.target.value))} className="w-full h-[34px] px-2.5 border border-[var(--line)] rounded" />
            </div>
          ) : null}
        </fieldset>
      </div>
      <div className="border border-[var(--line)] rounded-[var(--radius-md,10px)] bg-[var(--surface)]">
        <button type="button" onClick={() => setShowAdvanced((v) => !v)} className="w-full flex items-center justify-between px-4 py-2.5 text-[13px] font-medium text-[var(--ink)]">
          <span>高级配置</span>
          <span className="text-xs text-[var(--ink-3)]">{showAdvanced ? '收起' : '默认折叠 · 静默窗口 5m'}</span>
        </button>
        {showAdvanced ? <div className="px-4 pb-4 text-xs text-[var(--ink-2)]">去重抑制与外部 Webhook 扩展项</div> : null}
      </div>
      <div className="flex justify-end">
        <button type="submit" className="h-[34px] px-4 text-[13px] font-medium text-white bg-[var(--btn-primary-bg,var(--brand))] rounded">
          保存策略
        </button>
      </div>
    </form>
  );
}
