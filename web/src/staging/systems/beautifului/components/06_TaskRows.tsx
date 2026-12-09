import './foundation.css';
// Adapted from publicly distributed Beautiful UI registry: https://www.beautifului.dev/
import { buClass } from './runtime';
"use client";
import { useEffect, useState } from "react";
/* ─────────────────────────────────────────────────────────
 * TASK ROWS
 *
 *     0ms   rows enter staggered (80ms apart)
 *   600ms   row 1 ring sweeps 0 → 66%
 *  1500ms   row 1 expands — detail steps drop down
 *  3900ms   row 1 collapses; row 2 flips to Failed + retry
 *  5300ms   row 2 resolves to Completed
 * The status run completes once; task details stay clickable.
 * ───────────────────────────────────────────────────────── */
const TICKS = [600, 900, 2400, 1400, 2400, 600];
function useTick(intervals: number[]) {
    const [tick, setTick] = useState(0);
    useEffect(() => {
        if (tick >= intervals.length - 1)
            return;
        const t = setTimeout(() => setTick((x) => x + 1), intervals[tick]);
        return () => clearTimeout(t);
    }, [tick, intervals]);
    return tick;
}
function SpinnerRing({ active, children }: {
    active?: boolean;
    children?: React.ReactNode;
}) {
    const size = 24, stroke = 2;
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    return (<span className={buClass("relative inline-flex shrink-0 items-center justify-center")} style={{ width: size, height: size }}>
      <svg width={size} height={size} className={buClass("absolute inset-0")} style={active ? { animation: "stg-bu-spin 1.1s linear infinite" } : undefined}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--stg-bu-line)" strokeWidth={stroke}/>
        {active && (<circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--stg-bu-ink-3)" strokeWidth={stroke} strokeLinecap="round" strokeDasharray={`${c * 0.28} ${c * 0.72}`}/>)}
      </svg>
      <span className={buClass("relative text-[10.5px] font-semibold tabular-nums text-ink")}>{children}</span>
    </span>);
}
function Badge({ tone, children }: {
    tone: "red" | "green";
    children: React.ReactNode;
}) {
    return (<span className={buClass(`flex size-5.5 shrink-0 items-center justify-center rounded-full text-white
        ${tone === "red" ? "bg-red" : "bg-green"}`)} style={{ animation: "stg-bu-pop-in 300ms cubic-bezier(0.23,1,0.32,1) both" }}>
      {children}
    </span>);
}
const XIcon = (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>);
const CheckIcon = (<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>);
const RetryIcon = (<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36M21 3v6h-6"/></svg>);
/* One detail line shown when a task row is expanded. */
export type TaskDetail = {
    label: string;
    meta: string;
};
/* A single task row.
 *  - "done"     → green check badge + completed pill (static)
 *  - "running"  → active spinner showing `step`, no pill (static)
 *  - "sequence" → animation-driven: pending spinner → failed → completed
 */
export type TaskRow = {
    key: string;
    label: string;
    amount: string;
    status: "done" | "running" | "sequence";
    step?: number;
    details: TaskDetail[];
};
export type TaskRowsLabels = {
    completed: string;
    failed: string;
};
const DEFAULT_LABELS: TaskRowsLabels = {
    completed: "Completed",
    failed: "Failed",
};
const TASK_ROWS: TaskRow[] = [
    {
        key: "verify",
        label: "校验客户档案",
        amount: "12 家客户",
        status: "done",
        details: [
            { label: "匹配客户编号与联系人", meta: "12/12" },
            { label: "标记失效联系方式", meta: "0" },
        ],
    },
    {
        key: "index",
        label: "生成客户回访任务",
        amount: "7 个项目",
        status: "running",
        step: 2,
        details: [
            { label: "读取 CRM 导出", meta: "3 份文件" },
            { label: "评估续约风险", meta: "68%" },
        ],
    },
    {
        key: "draft",
        label: "起草客户回访邮件",
        amount: "2 封邮件",
        status: "sequence",
        step: 3,
        details: [
            { label: "重点客户价值回顾", meta: "draft" },
            { label: "高意向客户续约提醒", meta: "draft" },
        ],
    },
];
function TaskRows({ variant = "Capsules", rows = TASK_ROWS, labels, className, onToggleRow, }: {
    variant?: string;
    rows?: TaskRow[];
    labels?: Partial<TaskRowsLabels>;
    className?: string;
    onToggleRow?: (key: string, open: boolean) => void;
}) {
    const tick = useTick(TICKS);
    const [manualOpen, setManualOpen] = useState<Record<string, boolean>>({});
    const [retried, setRetried] = useState(false);
    const [retrying, setRetrying] = useState(false);
    useEffect(() => { if (!retrying) return; const timer = setTimeout(() => { setRetrying(false); setRetried(true); }, 900); return () => clearTimeout(timer); }, [retrying]);
    const row2: "pending" | "failed" | "done" = tick < 3 || retrying ? "pending" : retried ? "done" : "failed";
    const copy = { ...DEFAULT_LABELS, ...labels };
    const badgeFor = (row: TaskRow) => {
        if (row.status === "done")
            return <Badge tone="green">{CheckIcon}</Badge>;
        if (row.status === "running")
            return <SpinnerRing active>{row.step}</SpinnerRing>;
        return row2 === "pending" ? (<SpinnerRing>{row.step}</SpinnerRing>) : row2 === "failed" ? (<Badge tone="red">{XIcon}</Badge>) : (<Badge tone="green">{CheckIcon}</Badge>);
    };
    const pillFor = (row: TaskRow) => {
        if (row.status === "done")
            return (<span className={buClass("inline-flex h-5.5 items-center rounded-full bg-green-tint px-2 text-[11.5px] font-medium text-green")}>
          {copy.completed}
        </span>);
        if (row.status === "running")
            return null;
        return row2 === "failed" ? (<span className={buClass("inline-flex h-5.5 items-center gap-1.5 rounded-full bg-red-tint px-2 text-[11.5px] font-medium text-red")} style={{ animation: "stg-bu-fade-in 200ms ease-out both" }}>
        {copy.failed} <span style={{ animation: "stg-bu-spin 1.2s linear infinite" }} className={buClass("flex")}>{RetryIcon}</span>
      </span>) : row2 === "done" ? (<span className={buClass("inline-flex h-5.5 items-center gap-1.5 rounded-full bg-green-tint px-2 text-[11.5px] font-medium text-green")} style={{ animation: "stg-bu-fade-in 200ms ease-out both" }}>
        {copy.completed}
      </span>) : null;
    };
    const list = variant === "List";
    return (<div className={buClass(`flex w-full max-w-110 flex-col ${list ? "gap-0 self-start overflow-hidden rounded-card bg-surface shadow-card" : "min-h-[196px] gap-2"}${className ? ` ${className}` : ""}`)}>
      {rows.map((row, i) => {
            const open = manualOpen[row.key] ?? (row.key === "index" && tick === 2);
            return (<div key={row.key} className={buClass(`self-stretch overflow-hidden transition-[border-radius,background-color] duration-300 hover:bg-inset ${list ? "border-b border-line last:border-0" : "bg-surface shadow-card"}`)} style={{
                    borderRadius: list ? 0 : open ? 14 : 22,
                    animation: `stg-bu-fade-up 450ms cubic-bezier(0.23,1,0.32,1) ${i * 80}ms both`,
                }}>
            <button type="button" aria-expanded={open} onClick={() => {
                    setManualOpen((current) => ({ ...current, [row.key]: !open }));
                    onToggleRow?.(row.key, !open);
                }} className={buClass("flex h-11 w-full items-center gap-2.5 px-2.5 text-left")}>
              <span className={buClass("flex size-6 shrink-0 items-center justify-center")}>
                {badgeFor(row)}
              </span>
              <span className={buClass("min-w-0 flex-1 truncate text-[13px] font-medium text-ink")}>
                {row.label}
              </span>
              <span className={buClass("text-[12.5px] text-ink-2 tabular-nums")}>{row.amount}</span>
              {pillFor(row)}
              <span aria-hidden="true" className={buClass("-ml-2 flex size-7 shrink-0 items-center justify-center rounded-full text-ink-3")}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={buClass("transition-transform duration-300")} style={{ transform: open ? "rotate(180deg)" : "rotate(0)" }}>
                  <path d="M6 9l6 6 6-6"/>
                </svg>
              </span>
            </button>

            {/* dropdown detail — same expandable grammar as Chain of Thought */}
            <div className={buClass("grid transition-[grid-template-rows,opacity] duration-300")} style={{
                    gridTemplateRows: open ? "1fr" : "0fr",
                    opacity: open ? 1 : 0,
                    transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                }}>
                <div className={buClass("overflow-hidden")}>
                  <div className={buClass("mb-2.5 grid grid-cols-[24px_1fr] gap-2.5 px-2.5")}>
                    <span aria-hidden className={buClass("mx-auto h-full w-px bg-line")}/>
                    <div className={buClass("flex flex-col gap-1.5")}>
                      {row.details.map((d, j) => (<div key={d.label} className={buClass("flex items-center justify-between")} style={open
                        ? { animation: `stg-bu-fade-up 300ms cubic-bezier(0.23,1,0.32,1) ${120 + j * 100}ms both` }
                        : undefined}>
                          <span className={buClass("text-[12px] text-ink-2")}>{d.label}</span>
                          <span className={buClass("font-mono text-[11.5px] text-ink-3 tabular-nums")}>
                            {d.meta}
                          </span>
                        </div>))}
                    </div>
                  </div>
                </div>
              </div>
          </div>);
        })}
      {row2 === 'failed' && <button type="button" className={buClass('text-[12px] text-accent py-2')} onClick={() => setRetrying(true)}>重试失败任务</button>}
      {retrying && <span role="status" className={buClass('text-[12px] text-ink-2 py-2')}>正在重试供应商邮件生成…</span>}
    </div>);
}

import { BeautifulDemo } from './runtime';
import './06_TaskRows.css';
export { TaskRows as TaskRowsPrimitive };
import source from './06_TaskRows.tsx?raw';
export default function TaskRowsDemo() { return <BeautifulDemo name="TaskRows" source={source}><TaskRows /></BeautifulDemo>; }
