import './foundation.css';
import { useRef, useState } from 'react';
import './ScheduleCalendar.css';
type Event = {
    id: number;
    title: string;
    start: string;
    end: string;
    time: string;
};
const dateKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export default function ScheduleCalendar() {
    const [anchor, setAnchor] = useState(new Date(2026, 11, 3)), [view, setView] = useState('月'), [events, setEvents] = useState<Event[]>([{ id: 1, title: '客户访谈与调研', start: '2026-12-02', end: '2026-12-04', time: '10:00' }, { id: 2, title: '设计评审', start: '2026-12-08', end: '2026-12-08', time: '14:00' }]), [draft, setDraft] = useState<Event | null>(null), [message, setMessage] = useState('');
    const sequence = useRef(3);
    const start = new Date(anchor.getFullYear(), anchor.getMonth(), view === '月' ? 1 : anchor.getDate());
    start.setDate(start.getDate() - (start.getDay() + 6) % 7);
    const days = Array.from({ length: view === '月' ? 42 : 7 }, (_, i) => { const d = new Date(start); d.setDate(d.getDate() + i); return d; });
    const navigate = (direction: number) => setAnchor(new Date(anchor.getFullYear(), anchor.getMonth() + (view === '月' ? direction : 0), anchor.getDate() + (view === '周' ? direction * 7 : 0)));
    const create = (key: string) => setDraft({ id: sequence.current++, title: '', start: key, end: key, time: '09:00' });
    return <section className="stg-td stg-td-calendar"><header><h3>{anchor.getFullYear()} 年 {anchor.getMonth() + 1} 月</h3><button aria-label="上一周期" onClick={() => navigate(-1)}>‹</button><button onClick={() => setAnchor(new Date())}>今天</button><button aria-label="下一周期" onClick={() => navigate(1)}>›</button><div>{['月', '周'].map(v => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}</div><button className="stg-td-primary" onClick={() => create(dateKey(anchor))}>＋ 新建日程</button></header><div className="stg-td-calendar-grid" data-view={view}>{['一', '二', '三', '四', '五', '六', '日'].map(d => <strong key={d}>周{d}</strong>)}{days.map(day => { const key = dateKey(day); return <div className="stg-td-day" key={key} data-muted={day.getMonth() !== anchor.getMonth()}><button aria-label={`${key} 新建日程`} onClick={() => create(key)}>{day.getDate()}</button>{events.filter(e => e.start <= key && e.end >= key).map(event => <button className="stg-td-event" key={event.id} data-start={key === event.start} data-end={key === event.end} onClick={() => setDraft({ ...event })}>{key === event.start || day.getDay() === 1 ? `${event.time} ${event.title}` : `↳ ${event.title}`}</button>)}</div>; })}</div>{draft && <div className="stg-td-modal-backdrop" onClick={e => e.target === e.currentTarget && setDraft(null)}><form className="stg-td-modal" role="dialog" aria-modal="true" aria-label="编辑日程" onKeyDown={e => e.key === 'Escape' && setDraft(null)} onSubmit={e => { e.preventDefault(); if (draft.start > draft.end)
        return; setEvents([...events.filter(v => v.id !== draft.id), draft]); setMessage('日程已保存'); setDraft(null); }}><h3>日程详情</h3><label>标题<input autoFocus required value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })}/></label><label>开始日期<input type="date" required value={draft.start} onChange={e => setDraft({ ...draft, start: e.target.value })}/></label><label>结束日期<input type="date" required min={draft.start} value={draft.end} onChange={e => setDraft({ ...draft, end: e.target.value })}/></label><label>时间<input type="time" required value={draft.time} onChange={e => setDraft({ ...draft, time: e.target.value })}/></label><footer>{events.some(v => v.id === draft.id) && <button type="button" onClick={() => { setEvents(events.filter(v => v.id !== draft.id)); setDraft(null); setMessage('日程已删除'); }}>删除</button>}<button type="button" onClick={() => setDraft(null)}>取消</button><button className="stg-td-primary">保存</button></footer></form></div>}<p role="status">{message || '点击日期新建；连续日程会贯穿开始和结束日期。'}</p></section>;
}
