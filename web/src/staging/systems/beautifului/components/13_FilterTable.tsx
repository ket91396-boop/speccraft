import './foundation.css';
// Adapted from publicly distributed Beautiful UI registry: https://www.beautifului.dev/
import { buClass } from './runtime';
"use client";
import { useState } from "react";
/* ─────────────────────────────────────────────────────────
 * FILTER TABLE
 * Status chips directly filter the task table.
 * ───────────────────────────────────────────────────────── */
type Status = "todo" | "progress" | "done";
export type TableRow = {
    task: string;
    date: string;
    status: Status;
    owner: string;
};
export type FilterTableLabels = {
    columns: {
        task: string;
        date: string;
        status: string;
        owner: string;
    };
};
const FILTERS: {
    key: "all" | Status;
    label: string;
    dot?: string;
    count: number;
}[] = [
    { key: "all", label: "All", count: 5 },
    { key: "todo", label: "To do", dot: "#f09a2f", count: 2 },
    { key: "progress", label: "In Progress", dot: "#16a6c7", count: 2 },
    { key: "done", label: "Completed", dot: "#25a878", count: 1 },
];
const ROWS: TableRow[] = [
    { task: "整理客户访谈记录", date: "Dec 03", status: "todo", owner: "林悦" },
    { task: "分析续约风险", date: "Sep 22", status: "progress", owner: "陈晓" },
    { task: "完善客户联系方式", date: "Jan 02", status: "todo", owner: "周宁" },
    { task: "执行产品体验回访", date: "Nov 08", status: "progress", owner: "沈安" },
    { task: "确认重点客户续约", date: "Apr 14", status: "done", owner: "苏晴" },
];
const LABELS: FilterTableLabels = {
    columns: { task: "任务名称", date: "Date", status: "Status", owner: "负责人" },
};
const PILLS: Record<Status, {
    label: string;
    cls: string;
}> = {
    todo: { label: "To do", cls: "filter-status-todo" },
    progress: { label: "In Progress", cls: "filter-status-progress" },
    done: { label: "Completed", cls: "filter-status-done" },
};
function FilterTable({ rows = ROWS, labels = LABELS, }: {
    rows?: TableRow[];
    labels?: FilterTableLabels;
    variant?: string;
} = {}) {
    const [filter, setFilter] = useState<"all" | Status>("all");
    return (<div className={buClass("w-full max-w-105")}>
      {/* filter chips */}
      <div className={buClass("-mx-1 mb-1 flex items-center gap-1 overflow-x-auto px-1 py-1")} style={{ scrollbarWidth: "none" }}>
        {FILTERS.map((f) => {
            const active = filter === f.key;
            return (<button key={f.key} type="button" aria-pressed={active} onClick={() => setFilter(f.key)} className={buClass(`flex h-6.5 shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px]
                font-medium transition-[background-color,box-shadow,color] duration-200
                ${active ? "bg-surface text-ink shadow-btn" : "text-ink-2 hover:bg-hover"}`)}>
              {f.dot && <span className={buClass("size-1.5 rounded-full")} style={{ background: f.dot }}/>}
              {f.label}
              <span className={buClass(`rounded-[4px] px-1 text-[10.5px] tabular-nums
                  ${active ? "bg-field text-ink-2" : "text-ink-3"}`)}>
                {f.count}
              </span>
            </button>);
        })}
      </div>

      {/* table */}
      <div aria-label="Scrollable task table" className={buClass("overflow-x-auto rounded-card bg-surface shadow-card")} role="region" tabIndex={0} style={{ scrollbarWidth: "none" }}>
        <div className={buClass("min-w-[420px]")}>
          <div className={buClass("grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.6fr)_minmax(0,0.95fr)_minmax(0,0.9fr)] border-b border-[var(--stg-bu-grid-line)] text-[12.5px] font-medium text-ink-2")}>
            <span className={buClass("border-r border-[var(--stg-bu-grid-line)] px-3 py-2")}>{labels.columns.task}</span>
            <span className={buClass("border-r border-[var(--stg-bu-grid-line)] px-3 py-2")}>{labels.columns.date}</span>
            <span className={buClass("border-r border-[var(--stg-bu-grid-line)] px-3 py-2")}>{labels.columns.status}</span>
            <span className={buClass("px-3 py-2")}>{labels.columns.owner}</span>
          </div>
          {rows.map((row) => {
            const shown = filter === "all" || row.status === filter;
            const pill = PILLS[row.status];
            return (<div key={row.task} className={buClass("grid transition-[grid-template-rows,opacity] duration-300")} style={{
                    gridTemplateRows: shown ? "1fr" : "0fr",
                    opacity: shown ? 1 : 0,
                    transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                }}>
                <div className={buClass("overflow-hidden")}>
                  <div className={buClass("grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.6fr)_minmax(0,0.95fr)_minmax(0,0.9fr)] border-b\n                      border-[var(--stg-bu-grid-line)] text-[13px] transition-colors duration-100 hover:bg-hover")}>
                    <span className={buClass("flex min-w-0 items-center border-r border-[var(--stg-bu-grid-line)] px-3 py-2")}>
                      <span className={buClass("truncate font-medium text-ink")}>{row.task}</span>
                    </span>
                    <span className={buClass("flex items-center whitespace-nowrap border-r border-[var(--stg-bu-grid-line)] px-3 py-2 text-ink-2 tabular-nums")}>
                      {row.date}
                    </span>
                    <span className={buClass("flex items-center border-r border-[var(--stg-bu-grid-line)] px-3 py-2")}>
                      <span className={buClass(`inline-flex h-[23px] shrink-0 items-center whitespace-nowrap rounded-[8px] border px-[7px]
                          text-[13px] font-medium ${pill.cls}`)}>
                        {pill.label}
                      </span>
                    </span>
                    <span className={buClass("flex min-w-0 items-center px-3 py-2 text-ink-2")}>
                      <span className={buClass("truncate")}>{row.owner}</span>
                    </span>
                  </div>
                </div>
              </div>);
        })}
        </div>
      </div>
    </div>);
}

import { BeautifulDemo } from './runtime';
import './13_FilterTable.css';
export { FilterTable as FilterTablePrimitive };
import source from './13_FilterTable.tsx?raw';
export default function FilterTableDemo() { return <BeautifulDemo name="FilterTable" source={source}><FilterTable /></BeautifulDemo>; }
