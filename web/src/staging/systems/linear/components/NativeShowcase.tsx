
import { useRef, useState } from 'react';
import { Circle, CircleDashed, CircleDot, SignalHigh, SignalLow, SignalMedium } from 'lucide-react';
import './NativeShowcase.css';
type Issue = {
    id: number;
    title: string;
    status: string;
    priority: number;
    label: string;
};
const initial: Issue[] = [{ id: 241, title: '改进客户续约看板的加载性能', status: '进行中', priority: 1, label: '性能' }, { id: 242, title: '补齐客户分群筛选条件', status: '待处理', priority: 2, label: '功能' }, { id: 243, title: '设计空状态与错误恢复路径', status: '已完成', priority: 3, label: '设计' }];
export default function NativeShowcase() {
    const [issues, setIssues] = useState(initial), [active, setActive] = useState(241), [menu, setMenu] = useState<'create' | 'label' | 'status' | null>(null), [title, setTitle] = useState(''), [query, setQuery] = useState(''), [view, setView] = useState('全部 Issue'), [cursor, setCursor] = useState(0), [message, setMessage] = useState('');
    const root = useRef<HTMLElement>(null);
    const selected = issues.find(i => i.id === active);
    const choices = menu === 'label' ? ['性能', '功能', '设计', '缺陷'] : ['待处理', '进行中', '已完成'];
    const choose = (value: string) => { setIssues(issues.map(i => i.id === active ? { ...i, [menu === 'label' ? 'label' : 'status']: value } : i)); setMenu(null); setMessage(`ENG-${active} 已更新为 ${value}`); };
    return <section ref={root} tabIndex={0} className="stg-linear" onKeyDown={e => { if ((e.target as HTMLElement).matches('input,textarea'))
        return; if (e.key === 'Escape')
        setMenu(null); if (['c', 'l', 's'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        setMenu(e.key.toLowerCase() === 'c' ? 'create' : e.key.toLowerCase() === 'l' ? 'label' : 'status');
        setCursor(0);
    } }}><aside><strong>◈ 工作空间</strong><small>WORKSPACE</small>{['全部 Issue', '我的任务', '项目', '已完成'].map(v => <button key={v} aria-current={view === v ? 'page' : undefined} onClick={() => setView(v)}>{v}</button>)}<footer>林悦 · 产品团队</footer></aside><main><header><span>工程团队 <b>/</b> {view}</span><button onClick={() => setMenu('create')}>＋ 创建 Issue <kbd>C</kbd></button></header><div className="stg-linear-toolbar"><h2>客户数据平台</h2><input aria-label="搜索 Issue" placeholder="Filter issues…" value={query} onChange={e => setQuery(e.target.value)}/></div><div className="stg-linear-issues" role="listbox" aria-label="Issue 列表" tabIndex={0} onKeyDown={e => { const rows = issues.filter(i => i.title.includes(query)); if (['ArrowDown', 'ArrowUp'].includes(e.key) && rows.length) {
        e.preventDefault();
        const index = rows.findIndex(i => i.id === active);
        setActive(rows[(index + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length].id);
    } if (e.key === 'Enter')
        setMenu('status'); }}>{issues.filter(i => i.title.includes(query) && (view !== '已完成' || i.status === '已完成')).map(i => { const Status = i.status === '已完成' ? CircleDot : i.status === '进行中' ? CircleDashed : Circle; const Priority = i.priority === 1 ? SignalHigh : i.priority === 2 ? SignalMedium : SignalLow; return <button role="option" aria-selected={i.id === active} key={i.id} onClick={() => setActive(i.id)}><Priority size={14}/><code>ENG-{i.id}</code><Status size={15} className="stg-linear-status"/><span>{i.title}</span><small>{i.label}</small><span className="stg-linear-avatar">林</span></button>; })}{!issues.some(i => i.title.includes(query) && (view !== '已完成' || i.status === '已完成')) && <p className="stg-linear-empty">没有匹配的 Issue<button onClick={() => { setQuery(''); setView('全部 Issue'); }}>清除过滤</button></p>}</div><div className="stg-linear-inspector"><h3>{selected?.title}</h3><div><button onClick={() => { setMenu('status'); setCursor(0); }}>{selected?.status}<kbd>S</kbd></button><button onClick={() => { setMenu('label'); setCursor(0); }}>{selected?.label}<kbd>L</kbd></button><button onClick={() => { setIssues(initial); setActive(241); setMessage('已恢复默认任务'); }}>重置</button></div><p>通过键盘 C 创建、L 修改标签、S 更新状态，↑↓ 选择 Issue。</p></div><p role="status">{message}</p></main>{menu && <div className="stg-linear-scrim" onClick={e => e.target === e.currentTarget && setMenu(null)}><div className="stg-linear-dialog" role="dialog" aria-modal="true" aria-label={menu === 'create' ? '创建 Issue' : '更新 Issue'} onKeyDown={e => { if (e.key === 'Escape')
        setMenu(null); if (menu !== 'create' && ['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'Enter')
            choose(choices[cursor]);
        else
            setCursor((cursor + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length);
    } }}>{menu === 'create' ? <form onSubmit={e => { e.preventDefault(); const id = Math.max(...issues.map(i => i.id)) + 1; setIssues([...issues, { id, title, status: '待处理', priority: 2, label: '功能' }]); setActive(id); setTitle(''); setMenu(null); setMessage('Issue 已创建'); }}><h3>新建 Issue</h3><input autoFocus required aria-label="Issue 标题" placeholder="Issue title" value={title} onChange={e => setTitle(e.target.value)}/><footer><button type="button" onClick={() => setMenu(null)}>取消</button><button className="stg-linear-primary">创建 Issue</button></footer></form> : <><h3>{menu === 'label' ? '设置标签' : '更新状态'}</h3>{choices.map((c, i) => <button autoFocus={i === 0} aria-selected={cursor === i} key={c} onMouseEnter={() => setCursor(i)} onClick={() => choose(c)}>{c}</button>)}<button onClick={() => setMenu(null)}>取消 Esc</button></>}</div></div>}</section>;
}
