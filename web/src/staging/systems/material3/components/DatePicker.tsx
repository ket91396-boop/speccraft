
import { useRef, useState } from 'react';
import { CalendarDays, Pencil, X } from 'lucide-react';
import './DatePicker.css';
const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export default function DatePicker() {
    const [open, setOpen] = useState(false), [mode, setMode] = useState('calendar'), [rangeMode, setRangeMode] = useState(false), [value, setValue] = useState('2026-12-03'), [end, setEnd] = useState('2026-12-10'), [draft, setDraft] = useState(value), [draftEnd, setDraftEnd] = useState(end), [month, setMonth] = useState(new Date(2026, 11, 1)), [choosingEnd, setChoosingEnd] = useState(false), [years, setYears] = useState(false), [error, setError] = useState('');
    const opener = useRef<HTMLButtonElement>(null), root = useRef<HTMLElement>(null);
    const start = new Date(month);
    start.setDate(1 - start.getDay());
    const close = () => { setOpen(false); setError(''); opener.current?.focus(); };
    const select = (v: string) => { if (rangeMode) {
        if (!choosingEnd) {
            setDraft(v);
            setDraftEnd('');
            setChoosingEnd(true);
        }
        else {
            const pair = [draft, v].sort();
            setDraft(pair[0]);
            setDraftEnd(pair[1]);
            setChoosingEnd(false);
        }
    }
    else
        setDraft(v); };
    return <section className="stg-m3-date" ref={root}><header><h3>Material 3 日期选择</h3><label><input type="checkbox" checked={rangeMode} onChange={e => setRangeMode(e.target.checked)}/>区间模式</label></header><button ref={opener} className="stg-m3-date-trigger" onClick={() => { setDraft(value); setDraftEnd(end); setMode('calendar'); setOpen(true); }}><CalendarDays size={18}/>{value}{rangeMode && ` — ${end}`}</button>{open && <div className="stg-m3-date-scrim" onClick={e => e.target === e.currentTarget && close()}><div className="stg-m3-date-dialog" role="dialog" aria-modal="true" aria-label="选择日期" onKeyDown={e => { if (e.key === 'Escape')
        close(); }}><header><small>{rangeMode ? '选择日期范围' : '选择日期'}</small><div><strong>{draft ? new Date(draft + 'T12:00:00').toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' }) : '未选择'}{rangeMode && draftEnd ? ` – ${new Date(draftEnd + 'T12:00:00').getDate()}日` : ''}</strong><button aria-label={mode === 'calendar' ? '切换键盘输入' : '切换日历选择'} onClick={() => { setMode(mode === 'calendar' ? 'input' : 'calendar'); setYears(false); }}>{mode === 'calendar' ? <Pencil size={20}/> : <CalendarDays size={20}/>}</button></div></header>{mode === 'input' ? <div className="stg-m3-date-inputs"><label>开始日期<input autoFocus type="date" value={draft} onChange={e => setDraft(e.target.value)}/></label>{rangeMode && <label>结束日期<input type="date" value={draftEnd} min={draft} onChange={e => setDraftEnd(e.target.value)}/></label>}<p>输入完整日期，然后点击确定。</p></div> : <div className="stg-m3-date-calendar"><div className="stg-m3-date-month"><button onClick={() => setYears(!years)}>{month.getFullYear()}年 {month.getMonth() + 1}月 ⌄</button><button aria-label="上一月" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>‹</button><button aria-label="下一月" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>›</button></div>{years ? <div className="stg-m3-date-years">{Array.from({ length: 24 }, (_, i) => 2016 + i).map(y => <button key={y} aria-pressed={month.getFullYear() === y} onClick={() => { setMonth(new Date(y, month.getMonth(), 1)); setYears(false); }}>{y}</button>)}</div> : <table role="grid"><thead><tr>{['日', '一', '二', '三', '四', '五', '六'].map(d => <th key={d}>{d}</th>)}</tr></thead><tbody>{Array.from({ length: 6 }, (_, w) => <tr key={w}>{Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(d.getDate() + w * 7 + i); const v = key(d), outside = d.getMonth() !== month.getMonth(); return <td key={i} data-band={rangeMode && !!draftEnd && v > draft && v < draftEnd}><button data-day={v} disabled={outside} aria-label={v} aria-pressed={draft === v || rangeMode && draftEnd === v} data-today={v === key(new Date())} onClick={() => select(v)} onKeyDown={e => { const move: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }; if (e.key in move) {
        e.preventDefault();
        const next = new Date(d);
        next.setDate(next.getDate() + move[e.key]);
        if (next.getMonth() !== month.getMonth())
            setMonth(new Date(next.getFullYear(), next.getMonth(), 1));
        requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(`[data-day="${key(next)}"]`)?.focus());
    } }}>{outside ? '' : d.getDate()}</button></td>; })}</tr>)}</tbody></table>}</div>}<p className="stg-m3-date-error" role="alert">{error}</p><footer><button aria-label="清除已选日期" onClick={() => { setDraft(''); setDraftEnd(''); setChoosingEnd(false); }}><X size={15}/>清除</button><button onClick={close}>取消</button><button onClick={() => { if (!draft || rangeMode && (!draftEnd || draftEnd < draft)) {
        setError('请选择有效的日期或日期范围');
        return;
    } setValue(draft); setEnd(draftEnd); close(); }}>确定</button></footer></div></div>}<p role="status">已选：{value || '无'}{rangeMode && ` 至 ${end || '无'}`} · 日历 / 键盘输入双模式</p></section>;
}
