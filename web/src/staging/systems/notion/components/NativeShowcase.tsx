
import { useRef, useState } from 'react';
import './NativeShowcase.css';
type Block = {
    id: number;
    type: string;
    text: string;
    checked: boolean;
};
const initial: Block[] = [{ id: 1, type: 'h2', text: '把客户洞察变成下一步行动', checked: false }, { id: 2, type: 'text', text: '这里记录团队的研究结论、项目进展与待办。每一行都是可编辑、可移动的内容块。', checked: false }, { id: 3, type: 'todo', text: '完成十二月客户访谈计划', checked: true }];
const kinds = [{ key: 'text', title: '文本' }, { key: 'h2', title: '二级标题' }, { key: 'todo', title: '待办事项' }, { key: 'quote', title: '引用' }];
export default function NativeShowcase() {
    const [blocks, setBlocks] = useState(initial), [menu, setMenu] = useState<{
        id: number;
        action: boolean;
    } | null>(null), [cursor, setCursor] = useState(0), [view, setView] = useState('Table'), [title, setTitle] = useState('客户增长 · 团队空间'), [message, setMessage] = useState('');
    const next = useRef(4), dragged = useRef<number | null>(null);
    const [rows, setRows] = useState([{ id: 1, name: '客户访谈', status: '进行中', owner: '林悦' }, { id: 2, name: '续约模型', status: '待开始', owner: '陈晓' }, { id: 3, name: '体验优化', status: '已完成', owner: '沈安' }]);
    const update = (id: number, data: Partial<Block>) => setBlocks(blocks.map(b => b.id === id ? { ...b, ...data } : b));
    const transform = (kind: string) => { if (!menu)
        return; update(menu.id, { type: kind, text: blocks.find(b => b.id === menu.id)?.text.startsWith('/') ? '' : blocks.find(b => b.id === menu.id)?.text ?? '' }); setMenu(null); };
    return <section className="stg-notion"><header><span>工作区 / 客户增长</span><div><button onClick={() => setMessage('已保存变更')}>保存</button><button onClick={() => { setBlocks(initial); setTitle('客户增长 · 团队空间'); setMessage('内容已重置'); }}>重置</button></div></header><main><div className="stg-notion-page-icon">▧</div><input className="stg-notion-title" aria-label="页面标题" value={title} onChange={e => setTitle(e.target.value)}/><div className="stg-notion-blocks">{blocks.map(block => <div key={block.id} className="stg-notion-block" data-type={block.type} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); const from = blocks.findIndex(b => b.id === dragged.current), to = blocks.findIndex(b => b.id === block.id); if (from < 0)
        return; const list = [...blocks]; const [moved] = list.splice(from, 1); list.splice(to, 0, moved); setBlocks(list); dragged.current = null; }}><div className="stg-notion-handles"><button aria-label="插入内容块" onClick={() => { const id = next.current++; const index = blocks.findIndex(b => b.id === block.id); setBlocks([...blocks.slice(0, index + 1), { id, type: 'text', text: '', checked: false }, ...blocks.slice(index + 1)]); setMenu({ id, action: false }); }}>＋</button><button draggable aria-label="移动或管理内容块" onDragStart={() => { dragged.current = block.id; }} onDragEnd={() => { dragged.current = null; }} onClick={() => { setMenu({ id: block.id, action: true }); setCursor(0); }}>⋮⋮</button></div>{block.type === 'todo' && <input type="checkbox" aria-label="完成待办" checked={block.checked} onChange={e => update(block.id, { checked: e.target.checked })}/>}<textarea aria-label={`${block.type}内容块`} rows={block.type === 'text' ? 2 : 1} value={block.text} placeholder="输入文字，或输入 / 插入内容块" data-checked={block.checked} onChange={e => { update(block.id, { text: e.target.value }); if (e.target.value.startsWith('/')) {
        setMenu({ id: block.id, action: false });
        setCursor(0);
    } }} onKeyDown={e => { if (!menu || menu.id !== block.id)
        return; if (e.key === 'Escape')
        setMenu(null); if (['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key) && !menu.action) {
        e.preventDefault();
        if (e.key === 'Enter')
            transform(kinds[cursor].key);
        else
            setCursor((cursor + (e.key === 'ArrowDown' ? 1 : -1) + kinds.length) % kinds.length);
    } }}/>{menu?.id === block.id && <div className="stg-notion-menu" role="menu">{menu.action ? <>{['复制', '上移', '删除'].map(action => <button key={action} role="menuitem" onClick={() => { const index = blocks.findIndex(b => b.id === block.id); if (action === '删除')
        setBlocks(blocks.filter(b => b.id !== block.id)); if (action === '复制')
        setBlocks([...blocks.slice(0, index + 1), { ...block, id: next.current++ }, ...blocks.slice(index + 1)]); if (action === '上移' && index > 0) {
        const list = [...blocks];
        [list[index - 1], list[index]] = [list[index], list[index - 1]];
        setBlocks(list);
    } setMenu(null); }}>{action}</button>)}</> : kinds.map((kind, i) => <button role="menuitem" key={kind.key} data-active={i === cursor} onMouseEnter={() => setCursor(i)} onClick={() => transform(kind.key)}>{kind.title}</button>)}<button onClick={() => setMenu(null)}>关闭 Esc</button></div>}</div>)}</div>{!blocks.length && <button onClick={() => setBlocks([{ id: next.current++, type: 'text', text: '', checked: false }])}>＋ 添加第一块</button>}<h3>项目数据库</h3><nav aria-label="数据库视图">{['Table', 'Board', 'List'].map(v => <button key={v} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}<button onClick={() => setRows([...rows, { id: Math.max(0, ...rows.map(r => r.id)) + 1, name: '新项目', status: '待开始', owner: '林悦' }])}>＋ New</button></nav>{view === 'Table' ? <table><thead><tr><th>名称</th><th>状态</th><th>负责人</th></tr></thead><tbody>{rows.map(r => <tr key={r.id}><td><input aria-label="项目名称" value={r.name} onChange={e => setRows(rows.map(v => v.id === r.id ? { ...v, name: e.target.value } : v))}/></td><td><select aria-label="项目状态" value={r.status} onChange={e => setRows(rows.map(v => v.id === r.id ? { ...v, status: e.target.value } : v))}>{['待开始', '进行中', '已完成'].map(v => <option key={v}>{v}</option>)}</select></td><td>{r.owner}</td></tr>)}</tbody></table> : view === 'Board' ? <div className="stg-notion-board">{['待开始', '进行中', '已完成'].map(status => <div key={status} onDragOver={e => e.preventDefault()} onDrop={e => { const id = +e.dataTransfer.getData('text/plain'); setRows(rows.map(r => r.id === id ? { ...r, status } : r)); }}><strong>{status}</strong>{rows.filter(r => r.status === status).map(r => <article draggable key={r.id} onDragStart={e => e.dataTransfer.setData('text/plain', String(r.id))}>{r.name}<small>{r.owner}</small></article>)}</div>)}</div> : <ul>{rows.map(r => <li key={r.id}><span>{r.name}</span><small>{r.status} · {r.owner}</small></li>)}</ul>}<footer role="status">{message || '悬停内容块显示操作句柄 · 拖动句柄可调整顺序'}</footer></main></section>;
}
