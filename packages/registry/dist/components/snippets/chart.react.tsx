import React, { useRef, useState } from 'react';

export interface ChartPoint {
  label: string;
  value: number | null;
}

export function ClampedBarChart({ title, subtitle, data }: { title: string; subtitle: string; data: ChartPoint[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<{ label: string; value: number | null; x: number; y: number } | null>(null);
  const max = Math.max(1, ...data.map((d) => d.value ?? 0));

  return (
    <section data-sc-chart className="relative p-4 bg-[var(--surface)] border border-[var(--line)] rounded-[var(--radius-lg,14px)]">
      <div className="mb-3">
        <h3 className="text-[14px] font-semibold text-[var(--ink)]">{title}</h3>
        <p className="text-xs text-[var(--ink-3)]">{subtitle}</p>
      </div>
      <div ref={containerRef} className="relative h-40 flex items-end gap-1.5">
        {data.map((pt) => (
          <div
            key={pt.label}
            data-sc-chart-item
            tabIndex={0}
            onMouseEnter={(e) => {
              const host = containerRef.current?.getBoundingClientRect();
              const bar = e.currentTarget.getBoundingClientRect();
              if (!host) return;
              const rawX = bar.left - host.left + bar.width / 2 - 70;
              const clampedX = Math.max(0, Math.min(rawX, host.width - 150));
              setHover({ label: pt.label, value: pt.value, x: clampedX, y: 8 });
            }}
            onMouseLeave={() => setHover(null)}
            style={{ height: pt.value === null ? '4px' : `${Math.round((pt.value / max) * 100)}%` }}
            className="flex-1 min-w-0 bg-[var(--brand)]/80 hover:bg-[var(--brand)] rounded-t transition"
          />
        ))}
        {hover ? (
          <div
            data-sc-chart-tooltip
            style={{ left: hover.x, top: hover.y, pointerEvents: 'none', zIndex: 1450 }}
            className="absolute w-[150px] px-2.5 py-2 text-xs bg-[var(--tip-bg)] text-white rounded shadow-lg"
          >
            <div className="font-medium truncate">{title}</div>
            <div className="opacity-75">{hover.label}</div>
            <div className="tabular-nums font-semibold">{hover.value === null ? '—（暂无样本）' : hover.value}</div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
