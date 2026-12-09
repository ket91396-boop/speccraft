import './foundation.css';
// Adapted from publicly distributed Beautiful UI registry: https://www.beautifului.dev/
import { buClass } from './runtime';
"use client";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
/* ─────────────────────────────────────────────────────────
 * THINKING — expandable agent trace, four variants
 *
 *   Steps      step list with spinner → muted checks
 *   Reasoning  prose reasoning that expands, then settles
 *   Search     web-search trace: query + sources read
 *   Coding     tool trace: files read, edits, commands
 *
 * The trace runs once, settles, and remains expandable.
 * ───────────────────────────────────────────────────────── */
const STAGES = [800, 600, 1800, 2600, 1600];
function useSequence(steps: number[], initialStage = 0) {
    const [stage, setStage] = useState(initialStage);
    useEffect(() => {
        if (stage >= steps.length - 1)
            return;
        const t = setTimeout(() => setStage((s) => s + 1), steps[stage]);
        return () => clearTimeout(t);
    }, [stage, steps]);
    return stage;
}
type Row = {
    primary: string;
    secondary?: string;
    mono?: boolean;
    add?: number;
    del?: number;
    href?: string;
};
const VARIANTS: Record<string, {
    active: string;
    done: string;
    rows: Row[];
    query?: string;
}> = {
    Steps: {
        active: "Thinking",
        done: "Thought for 4 seconds",
        rows: [
            { primary: "阅读客户研究简报" },
            { primary: "检索客户回访清单" },
            { primary: "比较客户价值反馈", secondary: "60 位客户" },
            { primary: "整理续约行动建议" },
        ],
    },
    Reasoning: {
        active: "Thinking",
        done: "Thought for 4 seconds",
        rows: [
            { primary: "华东客户在十二月集中进入续约周期，需要优先比较活跃度与合同到期时间。" },
            { primary: "应先检查客户价值认同与产品使用情况，再安排商业续约沟通。" },
        ],
    },
    Search: {
        active: "Searching the web",
        done: "Searched the web",
        query: "企业客户续约价值回顾方法",
        rows: [
            { primary: "Joy Cone", secondary: "joycone.com", href: "https://joycone.com/fs_products/waffle-cones/" },
            { primary: "WebstaurantStore", secondary: "webstaurantstore.com", href: "https://www.webstaurantstore.com/ice-cream-shop-supplies.html" },
            { primary: "The Konery", secondary: "thekonery.com", href: "https://www.thekonery.com/" },
        ],
    },
    Coding: {
        active: "Running tools",
        done: "Ran 3 tools",
        rows: [
            { primary: "Read", secondary: "flavors.ts", mono: true },
            { primary: "Edit", secondary: "ChurnSchedule.tsx", mono: true, add: 74, del: 41 },
            { primary: "Run", secondary: "npm run freeze", mono: true },
        ],
    },
};
function Dot({ tone }: {
    tone: string;
}) {
    return (<span className={buClass(`flex size-3.5 shrink-0 items-center justify-center rounded-full text-white ${tone}`)}>
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <circle cx="12" cy="12" r="9"/>
        <path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
      </svg>
    </span>);
}
const TONES = ["bg-accent", "bg-orange", "bg-green"];
function ThinkingState({ variant = "Steps", onSettled, rows, active, done, icon, settled = false, }: {
    variant?: string;
    onSettled?: () => void;
    /** override the built-in trace content (keeps the primitive reusable) */
    rows?: Row[];
    active?: string;
    done?: string;
    /** override the header glyph (defaults to the sparkle) */
    icon?: ReactNode;
    /** start in the settled collapsed state without replaying animation or reserving 176px min-height */
    settled?: boolean;
}) {
    const stage = useSequence(STAGES, settled ? STAGES.length - 1 : 0);
    const [manualExpanded, setManualExpanded] = useState<boolean | null>(null);
    const [selectedTool, setSelectedTool] = useState<string | null>(null);
    const base = VARIANTS[variant] ?? VARIANTS.Steps;
    const v = {
        ...base,
        rows: rows ?? base.rows,
        active: active ?? base.active,
        done: done ?? base.done,
    };
    const autoExpanded = stage >= 1 && stage < 4;
    const expanded = manualExpanded ?? autoExpanded;
    const working = stage < 3;
    const visible = stage < 2 ? 0 : stage === 2 ? Math.min(2, v.rows.length) : v.rows.length;
    const traceRef = useRef<HTMLDivElement>(null);
    const [lineHeight, setLineHeight] = useState(0);
    useLayoutEffect(() => {
        if (traceRef.current)
            setLineHeight(traceRef.current.offsetHeight);
    }, [visible, expanded, variant, stage]);
    /* let embedders sequence content after the trace settles */
    const settledRef = useRef(false);
    useEffect(() => {
        if (working || settledRef.current)
            return;
        settledRef.current = true;
        onSettled?.();
    }, [working, onSettled]);
    return (<div key={variant} className={buClass("flex w-full max-w-95 flex-col")} style={{
            minHeight: working || expanded ? 176 : undefined,
            transition: "min-height 400ms cubic-bezier(0.23,1,0.32,1)",
        }}>
      {/* header — shared across variants */}
      <button type="button" aria-expanded={expanded} onClick={() => setManualExpanded((current) => !(current ?? autoExpanded))} className={buClass("-mx-1.5 flex w-fit items-center gap-2 rounded-control px-1.5 py-1\n          transition-colors duration-100 hover:bg-hover-2")}>
        {icon ? (<span className={buClass("flex shrink-0 transition-colors duration-200")} style={{ color: working ? "var(--stg-bu-ink-2)" : "var(--stg-bu-ink-3)" }}>
            {icon}
          </span>) : (<svg width="16" height="16" viewBox="0 0 24 24" fill={working ? "var(--stg-bu-ink-2)" : "var(--stg-bu-ink-3)"}>
            <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z"/>
          </svg>)}
        <span role="status" className={buClass("contents")}>
          {working ? (<span className={buClass("bg-clip-text text-[13px] font-medium whitespace-nowrap text-transparent")} style={{
                backgroundImage: "linear-gradient(90deg, var(--stg-bu-ink-3) 35%, var(--stg-bu-ink) 50%, var(--stg-bu-ink-3) 65%)",
                backgroundSize: "200% 100%",
                animation: "stg-bu-shimmer-text 1.4s linear infinite",
            }}>
              {v.active}
            </span>) : (<span className={buClass("text-[13px] font-medium whitespace-nowrap text-ink-2")} style={{ animation: "stg-bu-fade-in 350ms ease-out both" }}>
              {v.done}
            </span>)}
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--stg-bu-ink-3)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={buClass("transition-transform duration-300")} style={{ transform: expanded ? "rotate(180deg)" : "rotate(0)" }}>
          <path d="M6 9l6 6 6-6"/>
        </svg>
      </button>

      {/* expandable trace */}
      <div className={buClass("grid transition-[grid-template-rows,opacity] duration-400")} style={{
            gridTemplateRows: expanded ? "1fr" : "0fr",
            opacity: expanded ? 1 : 0,
            transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
        }}>
        <div className={buClass("overflow-hidden")}>
          <div className={buClass("relative mt-1 ml-[5px] pl-4")}>
            <span aria-hidden className={buClass("absolute left-[3px] w-px bg-line")} style={{ top: -8, height: lineHeight ? lineHeight - 2 : 0, transition: "height 500ms cubic-bezier(0.23,1,0.32,1)" }}/>
            <div ref={traceRef} className={buClass("flex flex-col gap-1 py-1")}>
            {v.query && (<div className={buClass("flex h-6 items-center gap-2 px-1.5")} style={{ animation: expanded ? "stg-bu-fade-up 300ms cubic-bezier(0.23,1,0.32,1) both" : undefined }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--stg-bu-ink-3)" strokeWidth="2" strokeLinecap="round" className={buClass("shrink-0")}>
                  <circle cx="11" cy="11" r="7"/>
                  <path d="M21 21l-4.3-4.3"/>
                </svg>
                <span className={buClass("text-[12.5px] text-ink-2")}>{v.query}</span>
              </div>)}
            {v.rows.slice(0, visible).map((row, i) => {
            const content = (<>
                {variant === "Search" && <Dot tone={TONES[i % 3]}/>}
                {variant === "Steps" && (i < visible - 1 || !working ? (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--stg-bu-ink-3)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={buClass("shrink-0")}>
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>) : (<span className={buClass("size-3 shrink-0 rounded-full border-[1.5px] border-line-strong border-t-ink-2")} style={{ animation: "stg-bu-spin 700ms linear infinite" }}/>))}
                <span className={buClass(`min-w-0 truncate text-[12.5px] ${variant === "Reasoning" ? "whitespace-normal leading-relaxed text-ink-2" : "font-medium text-ink"} ${variant === "Search" ? "animated-underline" : ""}`)}>
                  {row.primary}
                </span>
                {row.secondary && (<span className={buClass(`shrink-0 text-[11.5px] text-ink-3 ${row.mono ? "font-mono" : ""}`)}>
                    {row.secondary}
                  </span>)}
                {row.add !== undefined && (<span className={buClass("shrink-0 font-mono text-[11px] tabular-nums")}>
                    <span className={buClass("text-green")}>+{row.add}</span>{" "}
                    <span className={buClass("text-red")}>−{row.del}</span>
                  </span>)}
                </>);
            const rowClass = "flex min-h-7 w-full items-center gap-2 rounded-[6px] px-1.5 py-0.5 text-left";
            const animation = { animation: `stg-bu-fade-up 320ms cubic-bezier(0.23,1,0.32,1) ${i * 120}ms both` };
            if (variant === "Search") {
                return (<a key={row.primary} href={row.href} target="_blank" rel="noreferrer" className={buClass(`${rowClass} transition-colors duration-150 hover:bg-hover`)} style={animation}>
                    {content}
                  </a>);
            }
            if (variant === "Coding") {
                const selected = selectedTool === row.primary;
                return (<button key={row.primary} type="button" aria-pressed={selected} onClick={() => setSelectedTool(selected ? null : row.primary)} className={buClass(`${rowClass} transition-colors duration-150 ${selected ? "bg-inset" : "hover:bg-hover"}`)} style={animation}>
                    {content}
                  </button>);
            }
            return (<div key={row.primary} className={buClass(rowClass)} style={animation}>
                  {content}
                </div>);
        })}
            {variant === "Search" && stage >= 3 && (<span className={buClass("text-[12px] text-ink-3")} style={{ animation: "stg-bu-fade-in 300ms ease-out both" }}>
                +7 more
              </span>)}
            </div>
          </div>
        </div>
      </div>
    </div>);
}

import { BeautifulDemo } from './runtime';
import './02_Thinking.css';
export { ThinkingState as ThinkingPrimitive };
import source from './02_Thinking.tsx?raw';
export default function ThinkingDemo() { return <BeautifulDemo name="Thinking" source={source}><ThinkingState /></BeautifulDemo>; }
