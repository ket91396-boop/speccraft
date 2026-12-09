import './foundation.css';
import { useRef, useState } from 'react';
import { Clock, X } from 'lucide-react';
import './TimePicker.css';
export default function TimePicker() { const [open, setOpen] = useState(false), [draft, setDraft] = useState([9, 30, 0]), [value, setValue] = useState('09:30:00'), [range, setRange] = useState(false), [end, setEnd] = useState('18:00:00'), [active, setActive] = useState('start'), [message, setMessage] = useState(''); const root = useRef<HTMLElement>(null); const text = draft.map(v => String(v).padStart(2, '0')).join(':'); const show = (which: string) => { setActive(which); setDraft((which === 'start' ? value : end || '00:00:00').split(':').map(Number)); setOpen(true); }; return <section ref={root} className="stg-td stg-td-time"><header><h3>TimePicker 时间选择器</h3><label><input type="checkbox" checked={range} onChange={e => setRange(e.target.checked)}/>时间区间</label></header><div className="stg-td-time-input"><button aria-expanded={open && active === 'start'} onClick={() => show('start')}>{value || '开始时间'}</button>{range && <><span>—</span><button aria-expanded={open && active === 'end'} onClick={() => show('end')}>{end || '结束时间'}</button></>}<Clock size={16}/><button aria-label="清空时间" onClick={() => { setValue(''); setEnd(''); }}><X size={12}/></button></div>{open && <div className="stg-td-time-panel" role="dialog" aria-label="选择时间" onKeyDown={e => e.key === 'Escape' && setOpen(false)}><header>{text}</header><div className="stg-td-time-list-columns">{[24, 60, 60].map((count, column) => <div key={column} role="listbox" aria-label={['小时', '分钟', '秒'][column]} tabIndex={0} onKeyDown={e => { if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    setDraft(draft.map((v, i) => i === column ? (v + (e.key === 'ArrowDown' ? 1 : -1) + count) % count : v));
} }}>{Array.from({ length: count }, (_, i) => <button role="option" aria-selected={draft[column] === i} key={i} onClick={() => setDraft(draft.map((v, c) => c === column ? i : v))}>{String(i).padStart(2, '0')}</button>)}</div>)}</div><footer><button onClick={() => { const now = new Date(); setDraft([now.getHours(), now.getMinutes(), now.getSeconds()]); }}>此刻</button><button className="stg-td-primary" onClick={() => { if (range && ((active === 'start' && end && text > end) || (active === 'end' && value && text < value))) {
    setMessage('结束时间不能早于开始时间');
    return;
} if (active === 'start')
    setValue(text);
else
    setEnd(text); setMessage(`已确认 ${text}`); setOpen(false); }}>确定</button></footer></div>}<p role="status">{message || `${value || '未选择'}${range ? ' — ' + (end || '未选择') : ''}`}</p></section>; }
