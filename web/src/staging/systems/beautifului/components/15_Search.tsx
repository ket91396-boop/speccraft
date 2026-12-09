import './foundation.css';
// Adapted from publicly distributed Beautiful UI registry: https://www.beautifului.dev/
import { buClass } from './runtime';
"use client";
import { useState } from "react";
import GlideMenu from "./GlideMenu";
/* ─────────────────────────────────────────────────────────
 * SEARCH — command search with live filtering.
 * The field, clear action, and results are directly usable.
 * ───────────────────────────────────────────────────────── */
export type SearchItem = string;
export type SearchListLabels = {
    placeholder: string;
    ariaLabel: string;
    emptyTitle: string;
    emptyHint: string;
};
const ITEMS: SearchItem[] = [
    "预测客户续约需求",
    "查找华东重点客户",
    "比较区域增长趋势",
    "起草客户增长计划",
    "检查项目交付状态",
    "核对项目预算",
    "归档失效客户档案",
];
const LABELS: SearchListLabels = {
    placeholder: "搜索客户、项目与文档…",
    ariaLabel: "检索客户、项目与文档",
    emptyTitle: "没有匹配结果",
    emptyHint: "调整关键词后重试",
};
function SearchList({ items = ITEMS, labels = LABELS, }: {
    items?: SearchItem[];
    labels?: SearchListLabels;
    variant?: string;
} = {}) {
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const [selected, setSelected] = useState("");
    const results = query
        ? items.filter((i) => i.toLowerCase().includes(query.toLowerCase()))
        : items.slice(0, 5);
    const empty = results.length === 0;
    return (<div className={buClass("flex min-h-[248px] w-full max-w-72 flex-col items-stretch")}>
      <div className={buClass("w-full self-start overflow-hidden rounded-card bg-surface shadow-raised")}>
        {/* input row */}
        <div className={buClass("flex h-10 items-center gap-2 border-b border-line px-3 transition-colors duration-100 hover:bg-hover")}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--stg-bu-ink-3)" strokeWidth="2" strokeLinecap="round" className={buClass("shrink-0")}>
            <circle cx="11" cy="11" r="7"/>
            <path d="M21 21l-4.3-4.3"/>
          </svg>
          <input value={query} onChange={(event) => { setQuery(event.target.value); setActive(0); setSelected(''); }} onKeyDown={event => { if (event.key === 'Escape') { setQuery(''); setActive(0); } if (results.length && ['ArrowDown', 'ArrowUp', 'Enter'].includes(event.key)) { event.preventDefault(); if (event.key === 'Enter') { setSelected(results[active % results.length]); setQuery(results[active % results.length]); } else setActive((active + (event.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length); } }} placeholder={labels.placeholder} aria-label={labels.ariaLabel} className={buClass("min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-3")}/>
          {query && (<button aria-label="Clear search" type="button" onClick={() => setQuery("")} className={buClass("flex size-6 items-center justify-center rounded-full text-ink-3\n                transition-colors duration-100 hover:bg-line/70 hover:text-ink")} style={{ animation: "stg-bu-fade-in 150ms ease-out both" }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12"/>
              </svg>
            </button>)}
        </div>

        {/* results / empty state */}
        {empty ? (<div className={buClass("flex flex-col items-center justify-center gap-1 px-4 py-8")} style={{ animation: "stg-bu-fade-in 250ms ease-out both" }}>
            <span className={buClass("mb-1.5 flex size-8 items-center justify-center rounded-control bg-inset text-ink-3 shadow-hairline")}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="11" cy="11" r="7"/>
                <path d="M21 21l-4.3-4.3"/>
              </svg>
            </span>
            <span className={buClass("text-[13px] font-medium text-ink")}>{labels.emptyTitle}</span>
            <span className={buClass("text-[12px] text-ink-3")}>{labels.emptyHint}</span>
          </div>) : (<div className={buClass("p-1")}>
            <GlideMenu className={buClass("flex flex-col gap-px")} highlightClassName="inset-x-0 rounded-[6px] bg-hover">
              {results.map((item, index) => (<button key={item} data-menu-row type="button" aria-selected={index === active} onMouseEnter={() => setActive(index)} onClick={() => { setQuery(item); setSelected(item); }} className={buClass("relative z-10 flex h-8 w-full items-center rounded-[6px] px-2 text-left text-[13px] text-ink")} style={{ animation: "stg-bu-fade-in 200ms ease-out both" }}>
                  {item}
                </button>))}
            </GlideMenu>
          </div>)}
      </div>
      {selected && <p role="status" className={buClass('mt-2 text-[12px] text-ink-2')}>已选择：{selected}</p>}
    </div>);
}

import { BeautifulDemo } from './runtime';
import './15_Search.css';
export { SearchList as SearchPrimitive };
import source from './15_Search.tsx?raw';
export default function SearchDemo() { return <BeautifulDemo name="Search" source={source}><SearchList /></BeautifulDemo>; }
