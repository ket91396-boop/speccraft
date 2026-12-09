import './foundation.css';
import { useEffect, useRef, useState } from 'react';
import { CalendarDays, X } from 'lucide-react';
import './DatePicker.css';
const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const date = (s: string) => new Date(`${s}T12:00:00`);
export default function DatePicker() {
    const [open, setOpen] = useState(false), [month, setMonth] = useState(new Date(2026, 11, 1)), [range, setRange] = useState<[
        string,
        string
    ]>(['2026-12-03', '2026-12-10']), [draft, setDraft] = useState<[
        string,
        string
    ]>(range), [hover, setHover] = useState(''), [choosing, setChoosing] = useState(false), [message, setMessage] = useState(''), [needConfirm, setNeedConfirm] = useState(false);
    const root = useRef<HTMLElement>(null), trigger = useRef<HTMLButtonElement>(null);
    useEffect(() => { if (!open)
        return; const close = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) {
        setOpen(false);
        setDraft(range);
        setChoosing(false);
    } }; document.addEventListener('pointerdown', close); return () => document.removeEventListener('pointerdown', close); }, [open, range]);
    const commit = (next: [
        string,
        string
    ]) => { setRange(next); setMessage(`已选择 ${next[0]} 至 ${next[1]}`); setOpen(false); setChoosing(false); trigger.current?.focus(); };
    const pick = (value: string) => { if (!choosing) {
        setDraft([value, '']);
        setHover('');
        setChoosing(true);
    }
    else {
        const next = [draft[0], value].sort() as [
            string,
            string
        ];
        setDraft(next);
        setChoosing(false);
        if (!needConfirm)
            commit(next);
    } };
    const previewEnd = choosing ? hover : draft[1], low = [draft[0], previewEnd].filter(Boolean).sort()[0], high = [draft[0], previewEnd].filter(Boolean).sort().at(-1);
    const move = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
    const keyboard = (e: React.KeyboardEvent<HTMLButtonElement>, value: string) => { const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }; if (e.key in offsets) {
        e.preventDefault();
        const d = date(value);
        d.setDate(d.getDate() + offsets[e.key]);
        const next = key(d);
        if (d.getMonth() !== date(value).getMonth())
            setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
        requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(`[data-date="${next}"]`)?.focus());
        setHover(next);
    } };
    return <section className="stg-antd stg-antd-date" ref={root}><header><h3>日期范围</h3><label><input type="checkbox" checked={needConfirm} onChange={e => setNeedConfirm(e.target.checked)}/>需要确认</label></header><div className="stg-antd-range-input"><button ref={trigger} aria-haspopup="dialog" aria-expanded={open} onClick={() => { setDraft(range); setChoosing(false); setOpen(!open); }}><span>{range[0] || '开始日期'}</span><span>→</span><span>{range[1] || '结束日期'}</span><CalendarDays size={14}/></button>{range[0] && <button aria-label="清除日期" onClick={() => { setRange(['', '']); setDraft(['', '']); setMessage('日期已清除'); }}><X size={12}/></button>}</div>{open && <div className="stg-antd-date-popup" role="dialog" aria-label="日期范围选择" onKeyDown={e => { if (e.key === 'Escape') {
        setOpen(false);
        setDraft(range);
        trigger.current?.focus();
    } }}><aside>{[['最近 7 天', -6, 0], ['最近 30 天', -29, 0], ['本月', 0, 30]].map(([label, a, b]) => <button key={label} onClick={() => { const start = new Date(2026, 11, 3), end = new Date(start); if (label === '本月') {
        start.setDate(1);
        end.setMonth(end.getMonth() + 1, 0);
    }
    else {
        start.setDate(start.getDate() + Number(a));
        end.setDate(end.getDate() + Number(b));
    } const next: [
        string,
        string
    ] = [key(start), key(end)]; setDraft(next); setMonth(new Date(start.getFullYear(), start.getMonth(), 1)); if (!needConfirm)
        commit(next); }}>{label}</button>)}</aside><div><div className="stg-antd-month-panels">{[0, 1].map(offset => { const m = new Date(month.getFullYear(), month.getMonth() + offset, 1), first = new Date(m); first.setDate(1 - first.getDay()); return <div className="stg-antd-month" key={offset}><header><button aria-label={offset ? '下一年' : '上一年'} onClick={() => move(offset ? 12 : -12)}>{offset ? '»' : '«'}</button><button aria-label={offset ? '下一月' : '上一月'} onClick={() => move(offset ? 1 : -1)}>{offset ? '›' : '‹'}</button><strong>{m.getFullYear()} 年 {m.getMonth() + 1} 月</strong></header><table role="grid" aria-label={`${m.getFullYear()}年${m.getMonth() + 1}月`}><thead><tr>{['日', '一', '二', '三', '四', '五', '六'].map(v => <th key={v}>{v}</th>)}</tr></thead><tbody>{Array.from({ length: 6 }, (_, week) => <tr key={week}>{Array.from({ length: 7 }, (_, day) => { const d = new Date(first); d.setDate(d.getDate() + week * 7 + day); const value = key(d), outside = d.getMonth() !== m.getMonth(); return <td key={day} data-between={!!previewEnd && value > low && value < high!} data-edge={draft.includes(value)} data-preview={choosing && !!hover && value >= low && value <= high!}><button data-date={value} aria-label={value} aria-pressed={draft.includes(value)} data-outside={outside} onMouseEnter={() => choosing && setHover(value)} onFocus={() => choosing && setHover(value)} onKeyDown={e => keyboard(e, value)} onClick={() => pick(value)}>{d.getDate()}</button></td>; })}</tr>)}</tbody></table></div>; })}</div><footer><span>{choosing ? '请选择结束日期' : draft.join(' → ')}</span><button onClick={() => { const today = key(new Date()); setMonth(new Date(new Date().getFullYear(), new Date().getMonth(), 1)); setDraft([today, '']); setChoosing(true); }}>今天</button>{needConfirm && <button className="stg-antd-primary" disabled={!draft[0] || !draft[1]} onClick={() => commit(draft)}>确定</button>}</footer></div></div>}<p role="status">{message || '双月联动 · 左侧快捷范围 · 悬停预览选区'}</p></section>;
}
