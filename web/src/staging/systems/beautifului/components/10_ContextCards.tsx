import './foundation.css';
// Adapted from publicly distributed Beautiful UI registry: https://www.beautifului.dev/
import { buClass } from './runtime';
"use client";
import { useEffect, useState } from "react";
/* ─────────────────────────────────────────────────────────
 * CONTEXT CARDS
 * Retrieved chunks enter once, then remain available.
 * ───────────────────────────────────────────────────────── */
export type ContextChunk = {
    id?: string;
    title: string;
    chars: string;
    body: string;
    source: string;
    badge: string;
    tone: string;
};
export type ContextCardsLabels = {
    header: string;
    count: string;
};
const DEFAULT_LABELS: ContextCardsLabels = {
    header: "All chunks",
    count: "32",
};
const CHUNKS: ContextChunk[] = [
    {
        title: "Vendor onboarding rule",
        chars: "290 characters",
        body: "Cold-chain certification must be verified before a new dairy can be added to the reorder workflow.",
        source: "Dairy Onboarding SOP.pdf",
        badge: "PDF",
        tone: "bg-red",
    },
    {
        title: "Seasonal demand row",
        chars: "1,250 characters",
        body: "Q4 velocity table: pistachio +18%, vanilla +6%, rocky road -11%; retire flavors below 40 scoops weekly.",
        source: "Sales Velocity Export.csv",
        badge: "CSV",
        tone: "bg-green",
    },
];
function ContextCards({ chunks = CHUNKS, labels, className, highlightedKey, highlightTerms = ['客户', '续约', '风险', '增长'], hideHeader = false, onSelectSource, }: {
    /** Accepted for gallery/registry parity; ContextCards has no visual variants. */
    variant?: string;
    chunks?: ContextChunk[];
    labels?: Partial<ContextCardsLabels>;
    className?: string;
    highlightedKey?: string | null;
    highlightTerms?: string[];
    hideHeader?: boolean;
    onSelectSource?: (chunk: ContextChunk) => void;
} = {}) {
    const [chipsShown, setChipsShown] = useState(false);
    const [expanded, setExpanded] = useState<Set<string>>(new Set());
    const [source, setSource] = useState('');
    const copy = { ...DEFAULT_LABELS, ...labels };
    const highlightRe = highlightTerms.length > 0
        ? new RegExp(`(${highlightTerms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g')
        : null;
    useEffect(() => {
        const chips = setTimeout(() => setChipsShown(true), 700);
        return () => clearTimeout(chips);
    }, []);
    return (<div className={buClass(`flex w-full max-w-95 flex-col gap-2${className ? ` ${className}` : ""}`)}>
      {!hideHeader && (<div className={buClass("flex items-center gap-2 px-0.5")} style={{ animation: "stg-bu-fade-in 400ms ease-out both" }}>
        <span className={buClass("text-[13px] font-semibold text-ink")}>{copy.header}</span>
        <span className={buClass("inline-flex h-5 items-center rounded-md bg-inset px-1.5 text-[11.5px] font-medium text-ink-2 shadow-hairline tabular-nums")}>
          {copy.count}
        </span>
      </div>)}

      {chunks.map((chunk, i) => {
        const chunkKey = chunk.id ?? chunk.title;
        const isHi = highlightedKey === chunkKey;
        const bodySlice = expanded.has(chunk.title) ? chunk.body : chunk.body.slice(0, 96);
        return (<div key={chunkKey} className={buClass(`min-w-0 overflow-hidden rounded-card bg-surface shadow-card${isHi ? ' stg-bu-highlight-chunk' : ''}`)} style={{
                animation: `stg-bu-fade-up 400ms cubic-bezier(0.23,1,0.32,1) ${i * 100}ms both`,
            }}>
          <div className={buClass("primitive-card-bar flex items-center gap-2.5 border-b border-line")}>
            <span className={buClass("flex min-w-0 items-center gap-1.5 text-[13px] font-medium text-ink")}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={buClass("shrink-0")}><path d="M4 6h16M4 12h16M4 18h10"/></svg>
              <span className={buClass("truncate")} title={chunk.title}>{chunk.title}</span>
            </span>
            <span className={buClass("ml-auto shrink-0 text-[12px] text-ink-3 tabular-nums")}>{chunk.chars}</span>
          </div>
          <p className={buClass("min-w-0 px-3 pt-2 pb-1 text-[12.5px] leading-relaxed text-ink-2 break-words [overflow-wrap:anywhere]")}>
            {(highlightRe ? bodySlice.split(highlightRe) : [bodySlice]).map((part, index) => highlightRe && highlightTerms.includes(part) ? <mark key={index} style={{ background: 'color-mix(in srgb, var(--stg-bu-accent) 12%, transparent)', color: 'var(--stg-bu-accent-ink)', fontWeight: 500, borderRadius: 3, padding: '0 3px' }}>{part}</mark> : part)}{!expanded.has(chunk.title) && chunk.body.length > 96 ? '…' : ''}
            {chunk.body.length > 96 && <button type="button" aria-expanded={expanded.has(chunk.title)} onClick={() => setExpanded(current => { const next = new Set(current); if (next.has(chunk.title)) next.delete(chunk.title); else next.add(chunk.title); return next; })} style={{ display: 'block', marginTop: 6, color: 'var(--stg-bu-accent)', fontSize: 11 }}>{expanded.has(chunk.title) ? '收起全文' : '展开全文'}</button>}
          </p>
          <div className={buClass("px-3 pb-3")}>
            <button type="button" onClick={() => { if (onSelectSource) { onSelectSource(chunk); } else { setSource(`已打开来源：${chunk.source} · 当前命中 ${chunk.chars}`); } }} className={buClass("inline-flex max-w-full h-6 items-center gap-1.5 rounded-full bg-inset px-2\n                text-[12px] font-medium text-ink-2 shadow-btn\n                transition-[opacity,transform,background-color] duration-300 hover:bg-hover")} style={{
                opacity: chipsShown ? 1 : 0,
                transform: chipsShown ? "scale(1)" : "scale(0.95)",
                transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)",
                transitionDelay: `${i * 80}ms`,
            }}>
              <span className={buClass(`flex size-3.5 shrink-0 items-center justify-center rounded-[4px] ${chunk.tone} text-[7px] font-bold text-white`)}>
                {chunk.badge}
              </span>
              <span className={buClass("min-w-0 truncate")} title={chunk.source}>{chunk.source}</span>
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={buClass("shrink-0")}><path d="M7 17L17 7M7 7h10v10"/></svg>
            </button>
          </div>
        </div>);
      })}
      {!onSelectSource && source && <p role="status" className={buClass('text-[11px] text-ink-3 px-1')}>{source}</p>}
    </div>);
}

import { BeautifulDemo } from './runtime';
import './10_ContextCards.css';
export { ContextCards as ContextCardsPrimitive };
import source from './10_ContextCards.tsx?raw';
export default function ContextCardsDemo() { return <BeautifulDemo name="ContextCards" source={source}><ContextCards /></BeautifulDemo>; }
