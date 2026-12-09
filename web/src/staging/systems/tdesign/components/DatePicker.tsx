import './foundation.css';
import { useEffect, useRef, useState } from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import './DatePicker.css';
const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export default function DatePicker() {
    const [open, setOpen] = useState(false), [month, setMonth] = useState(new Date(2026, 11, 1)), [draft, setDraft] = useState('2026-12-03'), [time, setTime] = useState([9, 30, 0]), [value, setValue] = useState('2026-12-03 09:30:00'), [showTime, setShowTime] = useState(false), [message, setMessage] = useState('');
    const root = useRef<HTMLElement>(null), trigger = useRef<HTMLButtonElement>(null);
    useEffect(() => { if (!open)
        return; const close = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node))
        setOpen(false); }; document.addEventListener('pointerdown', close); return () => document.removeEventListener('pointerdown', close); }, [open]);
    const start = new Date(month);
    start.setDate(1 - (start.getDay() + 6) % 7);
    const select = (date: string) => setDraft(date);
    const formatted = time.map(v => String(v).padStart(2, '0')).join(':');
    return <section className="stg-td stg-td-date" ref={root}><h3>日期时间选择器</h3><button ref={trigger} className="stg-td-date-trigger" aria-expanded={open} onClick={() => setOpen(!open)}>{value || '请选择日期时间'}<CalendarDays size={16}/></button><button className="stg-td-date-clear" aria-label="清除日期时间" onClick={() => { setValue(''); setMessage('已清除'); }}>×</button>{open && <div className="stg-td-date-popup" role="dialog" aria-label="日期时间选择" onKeyDown={e => { if (e.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
    } }}><aside>{['今天', '明天', '一周后', '本月最后一天'].map((name, i) => <button key={name} onClick={() => { const d = new Date(); if (i === 3)
        d.setMonth(d.getMonth() + 1, 0);
    else
        d.setDate(d.getDate() + [0, 1, 7][i]); setDraft(key(d)); setMonth(new Date(d.getFullYear(), d.getMonth(), 1)); }}>{name}</button>)}</aside><div className="stg-td-date-main"><header><button aria-label="上一月" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>‹</button><select aria-label="年份" value={month.getFullYear()} onChange={e => setMonth(new Date(+e.target.value, month.getMonth(), 1))}>{Array.from({ length: 21 }, (_, i) => 2020 + i).map(y => <option key={y}>{y}</option>)}</select><select aria-label="月份" value={month.getMonth()} onChange={e => setMonth(new Date(month.getFullYear(), +e.target.value, 1))}>{Array.from({ length: 12 }, (_, i) => <option key={i} value={i}>{i + 1}月</option>)}</select><button aria-label="下一月" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>›</button></header><div className="stg-td-date-body"><table role="grid"><thead><tr>{['一', '二', '三', '四', '五', '六', '日'].map(v => <th key={v}>{v}</th>)}</tr></thead><tbody>{Array.from({ length: 6 }, (_, w) => <tr key={w}>{Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(d.getDate() + w * 7 + i); const v = key(d); return <td key={i}><button data-day={v} data-muted={d.getMonth() !== month.getMonth()} aria-label={v} aria-pressed={draft === v} onClick={() => select(v)} onKeyDown={e => { const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }; if (e.key in map) {
        e.preventDefault();
        const next = new Date(d);
        next.setDate(next.getDate() + map[e.key]);
        if (next.getMonth() !== month.getMonth())
            setMonth(new Date(next.getFullYear(), next.getMonth(), 1));
        requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>(`[data-day="${key(next)}"]`)?.focus());
    } }}>{d.getDate()}</button></td>; })}</tr>)}</tbody></table>{showTime && <div className="stg-td-time-columns" aria-label="时间列">{[24, 60, 60].map((count, column) => <div key={column} role="listbox" aria-label={['小时', '分钟', '秒'][column]} tabIndex={0} onKeyDown={e => { if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        setTime(time.map((v, i) => i === column ? (v + (e.key === 'ArrowDown' ? 1 : -1) + count) % count : v));
    } }}>{Array.from({ length: count }, (_, i) => <button role="option" aria-selected={time[column] === i} key={i} onClick={() => setTime(time.map((v, c) => c === column ? i : v))}>{String(i).padStart(2, '0')}</button>)}</div>)}</div>}</div><footer><button aria-pressed={showTime} onClick={() => setShowTime(!showTime)}><Clock size={14}/>{showTime ? formatted : '选择时间'}</button><span>{draft}</span><button className="stg-td-primary" disabled={!draft} onClick={() => { const next = `${draft} ${formatted}`; setValue(next); setMessage(`已确认 ${next}`); setOpen(false); trigger.current?.focus(); }}>确定</button></footer></div></div>}<p role="status">{message || '选择日期、展开时分秒列，最后点击确定提交。'}</p></section>;
}
