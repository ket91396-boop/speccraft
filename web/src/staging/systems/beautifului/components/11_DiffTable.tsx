import './foundation.css';
// Adapted from publicly distributed Beautiful UI registry: https://www.beautifului.dev/
import { buClass } from './runtime';
"use client";
import { useEffect, useState } from "react";
import { Button } from "./Button";
/* ─────────────────────────────────────────────────────────
 * DIFF TABLE
 * The proposed edit plays once and rests on the completed
 * diff. Each changed row is the control: click it to include
 * or exclude that specific addition/removal before applying.
 * ───────────────────────────────────────────────────────── */
function useStage(steps: number[]) {
    const [stage, setStage] = useState(0);
    useEffect(() => {
        if (stage >= steps.length)
            return;
        const t = setTimeout(() => setStage((s) => s + 1), steps[stage]);
        return () => clearTimeout(t);
    }, [stage, steps]);
    return stage;
}
const STAGE_DELAYS = [180, 260];
export type DiffRow = {
    key: string;
    id: string;
    dept: string;
    email: string;
    removed: boolean;
};
const ROWS: DiffRow[] = [
    { key: "rocky", id: "Rocky Road", dept: "Classic", email: "aurora-scoops", removed: true },
    { key: "bubblegum", id: "Bubblegum", dept: "Retro", email: "kumo-creamery", removed: true },
    { key: "mint", id: "Mint Chip", dept: "Classic", email: "maple-orbit", removed: false },
];
const DOT: Record<string, string> = {
    Classic: "bg-accent",
    Retro: "bg-ink-3",
    Seasonal: "bg-orange",
};
function IncludedMark({ included, tone }: {
    included: boolean;
    tone: "red" | "green";
}) {
    return (<span aria-hidden className={buClass(`flex size-4.5 shrink-0 items-center justify-center rounded-[5px] transition-[background-color,color,transform] duration-150 ${included
        ? tone === "red" ? "bg-red text-white" : "bg-green text-white"
        : "bg-inset text-ink-3 shadow-hairline"}`)} style={{ transform: included ? "scale(1)" : "scale(0.92)" }}>
      {included ? (<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>) : null}
    </span>);
}
function DiffTable({ rows = ROWS, }: {
    rows?: DiffRow[];
    variant?: string;
} = {}) {
    const stage = useStage(STAGE_DELAYS);
    // 0 plain · 1 removals · 2 completed diff
    const tinted = stage >= 1;
    const settled = stage >= 2;
    const [accepted, setAccepted] = useState(false);
    const [edits, setEdits] = useState<Record<string, boolean>>({ rocky: true, bubblegum: true, pistachio: true });
    const removals = ["rocky", "bubblegum"].filter((key) => edits[key]).length;
    const additions = edits.pistachio ? 1 : 0;
    const showAdded = settled && (!accepted || edits.pistachio);
    const toggleEdit = (key: string) => setEdits((current) => ({ ...current, [key]: !current[key] }));
    return (<div className={buClass("w-full max-w-95")}>
      <div className={buClass("relative overflow-hidden rounded-card bg-surface shadow-card")}>
        <div className={buClass("primitive-card-bar flex items-center justify-between border-b border-line")}>
          <span className={buClass("text-[12.5px] font-medium text-ink")}>Proposed menu cleanup</span>
          {settled && !accepted && <span className={buClass("text-[11px] text-ink-3")}>Click changed rows to toggle</span>}
        </div>

        <table className={buClass("w-full table-fixed border-collapse text-left")}>
          <colgroup>
            <col className={buClass("w-[34%]")}/>
            <col className={buClass("w-[30%]")}/>
            <col className={buClass("w-[36%]")}/>
          </colgroup>
          <thead>
            <tr className={buClass("border-b border-line")}>
              {["Flavor", "Category", "Supplier"].map((h) => (<th key={h} className={buClass("primitive-table-cell text-[12px] font-medium text-ink-3")}>
                  {h}
                </th>))}
            </tr>
          </thead>
          <tbody>
            {rows.filter(row => !(accepted && row.removed && edits[row.key])).map((row) => {
            const out = !accepted && row.removed && tinted && edits[row.key];
            const interactive = row.removed && settled && !accepted;
            return (<tr key={row.key} tabIndex={interactive ? 0 : undefined} aria-selected={row.removed ? edits[row.key] : undefined} onClick={interactive ? () => toggleEdit(row.key) : undefined} onKeyDown={interactive ? (event) => {
                    if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        toggleEdit(row.key);
                    }
                } : undefined} className={buClass(`border-b border-line transition-[background-color,filter,opacity] duration-150 last:border-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-accent ${interactive ? "cursor-pointer hover:brightness-[0.985]" : ""}`)} style={{ background: out ? "var(--stg-bu-red-tint)" : undefined }}>
                  <td className={buClass("primitive-table-cell text-[13px] font-medium tabular-nums transition-colors duration-200")} style={{ color: out ? "var(--stg-bu-red)" : "var(--stg-bu-ink)" }}>
                    {row.id}
                  </td>
                  <td className={buClass("primitive-table-cell")}>
                    <span className={buClass("inline-flex h-5.5 items-center gap-1.5 rounded-full bg-inset px-2 text-[11.5px] font-medium shadow-hairline transition-opacity duration-200")} style={{ opacity: out ? 0.55 : 1 }}>
                      <span className={buClass(`size-1.5 rounded-full ${DOT[row.dept]}`)}/>
                      <span className={buClass("text-ink-2")}>{row.dept}</span>
                    </span>
                  </td>
                  <td className={buClass("primitive-table-cell text-[12.5px] whitespace-nowrap transition-colors duration-200")} style={{
                    color: out ? "var(--stg-bu-red)" : "var(--stg-bu-ink-2)",
                    textDecorationLine: out ? "line-through" : "none",
                    textDecorationColor: "color-mix(in srgb, var(--stg-bu-red) 50%, transparent)",
                }}>
                    <span className={buClass("flex items-center justify-between gap-2")}>
                      <span className={buClass("min-w-0 truncate")}>{row.email}</span>
                      {row.removed && settled && <IncludedMark included={edits[row.key]} tone="red"/>}
                    </span>
                  </td>
                </tr>);
        })}
            {/* added row */}
            <tr>
              <td colSpan={3} className={buClass("p-0")}>
                <div className={buClass("grid transition-[grid-template-rows,opacity] duration-200")} style={{
            gridTemplateRows: showAdded ? "1fr" : "0fr",
            opacity: showAdded ? 1 : 0,
            transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
        }}>
                  <div className={buClass("overflow-hidden")}>
                    <div role="checkbox" tabIndex={accepted ? -1 : 0} aria-checked={edits.pistachio} aria-label="Include adding Pistachio" onClick={accepted ? undefined : () => toggleEdit("pistachio")} onKeyDown={accepted ? undefined : (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleEdit("pistachio");
            }
        }} className={buClass(`grid grid-cols-[34%_30%_36%] items-center border-t border-line transition-[background-color,filter,opacity] duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-accent ${accepted ? "" : "cursor-pointer hover:brightness-[0.985]"}`)} style={{ background: edits.pistachio ? "var(--stg-bu-green-tint)" : undefined }}>
                      <span className={buClass("primitive-table-cell text-[13px] font-medium tabular-nums transition-colors duration-200")} style={{ color: edits.pistachio ? "var(--stg-bu-green)" : "var(--stg-bu-ink-3)" }}>
                        Pistachio
                      </span>
                      <span className={buClass("primitive-table-cell")}>
                        <span className={buClass("inline-flex h-5.5 items-center gap-1.5 rounded-full bg-surface px-2 text-[11.5px] font-medium shadow-hairline")}>
                          <span className={buClass("size-1.5 rounded-full bg-green")}/>
                          <span className={buClass("text-ink-2")}>Seasonal</span>
                        </span>
                      </span>
                      <span className={buClass("primitive-table-cell text-[13px] transition-colors duration-200")} style={{ color: edits.pistachio ? "var(--stg-bu-green)" : "var(--stg-bu-ink-3)" }}>
                        <span className={buClass("flex items-center justify-between gap-2")}>
                          <span className={buClass("min-w-0 truncate")}>maple-orbit</span>
                          <IncludedMark included={edits.pistachio} tone="green"/>
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        {/* footer — the summary follows the row-level selection */}
        {settled && (<div className={buClass("primitive-card-footer flex min-h-11 items-center justify-between border-t border-line")} style={{ animation: "stg-bu-fade-up 180ms cubic-bezier(0.23,1,0.32,1) both" }}>
            {accepted ? (<span className={buClass("inline-flex items-center gap-1.5 rounded-full bg-green-tint py-1 pr-2.5 pl-1 text-[12.5px] font-medium text-green")} style={{ animation: "stg-bu-pop-in 180ms cubic-bezier(0.23,1,0.32,1) both" }}>
                <span className={buClass("flex size-4.5 items-center justify-center rounded-full bg-green text-white")}>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                </span>
                {removals + additions} {removals + additions === 1 ? "edit" : "edits"} applied
                <button type="button" className={buClass('text-[12px] text-accent ml-2')} onClick={() => setAccepted(false)}>撤销</button>
              </span>) : (<>
                <span className={buClass("text-[11.5px] tabular-nums text-ink-3")}>
                  {removals} {removals === 1 ? "removal" : "removals"} · {additions} {additions === 1 ? "addition" : "additions"}
                </span>
                <span className={buClass("flex items-center gap-1.5")}>
                  <Button variant="accent" size="sm" disabled={removals + additions === 0} onClick={() => {
                    setAccepted(true);
                }} className={buClass("text-[12px]")}>
                    Apply {removals + additions} {removals + additions === 1 ? "change" : "changes"}
                  </Button>
                </span>
              </>)}
          </div>)}
      </div>
    </div>);
}

import { BeautifulDemo } from './runtime';
import './11_DiffTable.css';
export { DiffTable as DiffTablePrimitive };
import source from './11_DiffTable.tsx?raw';
export default function DiffTableDemo() { return <BeautifulDemo name="DiffTable" source={source}><DiffTable /></BeautifulDemo>; }
