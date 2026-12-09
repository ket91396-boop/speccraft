import './foundation.css';
import { useId, useRef, useState } from 'react';
import { ChevronDown, Home, MoreHorizontal, Plus, X } from 'lucide-react';
import './Navigation.css';
export function BreadcrumbDemo() { const [path, setPath] = useState(['工作台', '客户管理', '华东客户']); const [message, setMessage] = useState(''); return <section className="stg-antd stg-antd-navigation"><h3>Breadcrumb 面包屑</h3><nav className="stg-antd-breadcrumb" aria-label="面包屑"><Home size={14}/><ol>{path.map((item, i) => <li key={item}>{i > 0 && <span>/</span>}{i === path.length - 1 ? <strong aria-current="page">{item}</strong> : <button onClick={() => { setPath(path.slice(0, i + 1)); setMessage(`已导航至${item}`); }}>{item}</button>}</li>)}</ol></nav><button onClick={() => setPath(['工作台', '客户管理', '华东客户'])}>恢复路径</button><p role="status">{message}</p></section>; }
export function DropdownDemo() { const [open, setOpen] = useState(false), [value, setValue] = useState(''), [selected, setSelected] = useState(0); const options = ['查看客户详情', '复制客户编号', '归档客户']; const items = useRef<(HTMLButtonElement | null)[]>([]); return <section className="stg-antd stg-antd-navigation"><h3>Dropdown 下拉菜单</h3><div className="stg-antd-dropdown-anchor"><button aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)} onKeyDown={e => { if (e.key === 'ArrowDown') {
    e.preventDefault();
    setOpen(true);
    requestAnimationFrame(() => items.current[0]?.focus());
} }}>客户操作 <ChevronDown size={14}/></button>{open && <div className="stg-antd-dropdown-menu" role="menu" onKeyDown={e => { if (e.key === 'Escape')
    setOpen(false); if (['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
    e.preventDefault();
    if (e.key === 'Enter') {
        setValue(`${options[selected]}已执行`);
        setOpen(false);
    }
    else {
        const next = (selected + (e.key === 'ArrowDown' ? 1 : -1) + 3) % 3;
        setSelected(next);
        items.current[next]?.focus();
    }
} }}>{options.map((v, i) => <button ref={el => { items.current[i] = el; }} role="menuitem" key={v} data-danger={i === 2} onMouseEnter={() => setSelected(i)} onClick={() => { setValue(`${v}已执行`); setOpen(false); }}>{v}</button>)}</div>}</div><p role="status">{value}</p></section>; }
export function MenuDemo() { const [collapsed, setCollapsed] = useState(false), [open, setOpen] = useState(true), [selected, setSelected] = useState('客户列表'); return <section className="stg-antd stg-antd-navigation"><h3>Menu 导航菜单</h3><div className="stg-antd-menu-layout"><nav className="stg-antd-native-menu" data-collapsed={collapsed} aria-label="业务导航"><button aria-current={selected === '工作台' ? 'page' : undefined} onClick={() => setSelected('工作台')}><Home size={16}/>{!collapsed && '工作台'}</button><button aria-expanded={open} onClick={() => setOpen(!open)}><MoreHorizontal size={16}/>{!collapsed && <>客户管理<ChevronDown size={12}/></>}</button>{open && !collapsed && ['客户列表', '商机看板', '回访记录'].map(v => <button className="stg-antd-menu-child" aria-current={selected === v ? 'page' : undefined} key={v} onClick={() => setSelected(v)}>{v}</button>)}<button onClick={() => setCollapsed(!collapsed)}>{collapsed ? '›' : '‹ 收起导航'}</button></nav><div><h4>{selected}</h4><p>当前目的地：{selected}。折叠导航仅隐藏标签，不改变已选业务状态。</p></div></div></section>; }
export function TabsDemo() { const id = useId(); const [tabs, setTabs] = useState([{ id: 1, title: '客户概览' }, { id: 2, title: '回访记录' }, { id: 3, title: '关联商机' }]), [active, setActive] = useState(1), [mode, setMode] = useState('line'); const add = () => { const n = Math.max(0, ...tabs.map(t => t.id)) + 1; setTabs([...tabs, { id: n, title: `分析视图 ${n}` }]); setActive(n); }; return <section className="stg-antd stg-antd-navigation"><header><h3>Tabs / Segmented</h3><div className="stg-antd-segmented">{['line', 'card'].map(v => <button key={v} aria-pressed={mode === v} onClick={() => setMode(v)}>{v}</button>)}</div></header><div className="stg-antd-native-tabs" data-mode={mode} role="tablist" aria-label="客户详情">{tabs.map((t, i) => <div key={t.id}><button role="tab" aria-selected={active === t.id} id={`${id}-${t.id}`} aria-controls={`${id}-panel`} tabIndex={active === t.id ? 0 : -1} onClick={() => setActive(t.id)} onKeyDown={e => { if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
    setActive(next.id);
    document.getElementById(`${id}-${next.id}`)?.focus();
} }}>{t.title}</button>{mode === 'card' && <button className="stg-antd-tab-close" aria-label={`关闭${t.title}`} disabled={tabs.length === 1} onClick={() => { setTabs(tabs.filter(v => v.id !== t.id)); if (active === t.id)
    setActive(tabs.find(v => v.id !== t.id)!.id); }}><X size={12}/></button>}</div>)}<button aria-label="新增视图" onClick={add}><Plus size={14}/></button></div><div className="stg-antd-tab-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${active}`}><h4>{tabs.find(t => t.id === active)?.title}</h4><p>负责人 林悦 · 客户数 60 · 本周完成 12 次回访。</p><button onClick={add}>添加分析视图</button></div></section>; }
export function PaginationDemo() { const [page, setPage] = useState(1), [size, setSize] = useState(10), [jump, setJump] = useState(''); const total = 85, pages = Math.ceil(total / size); return <section className="stg-antd stg-antd-navigation"><h3>Pagination 分页</h3><ul className="stg-antd-page-records">{Array.from({ length: Math.min(size, total - (page - 1) * size) }, (_, i) => <li key={i}>客户档案 {String((page - 1) * size + i + 1).padStart(3, '0')}<span>华东区域 · 待跟进</span></li>)}</ul><nav className="stg-antd-pagination" aria-label="分页"><span>共 {total} 条</span><button aria-label="上一页" disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button>{Array.from({ length: pages }, (_, i) => i + 1).filter(n => n === 1 || n === pages || Math.abs(n - page) <= 1).map((n, i, list) => <span key={n}>{i > 0 && n - list[i - 1] > 1 && <span className="stg-antd-page-ellipsis">•••</span>}<button aria-current={n === page ? 'page' : undefined} onClick={() => setPage(n)}>{n}</button></span>)}<button aria-label="下一页" disabled={page === pages} onClick={() => setPage(page + 1)}>›</button><select aria-label="每页条数" value={size} onChange={e => { setSize(+e.target.value); setPage(1); }}>{[10, 20, 50].map(n => <option value={n} key={n}>{n} 条/页</option>)}</select><label>跳至 <input aria-label="跳转页码" inputMode="numeric" value={jump} onChange={e => setJump(e.target.value.replace(/\D/g, ''))} onKeyDown={e => { if (e.key === 'Enter') {
    setPage(Math.max(1, Math.min(pages, +jump || 1)));
    setJump('');
} }}/> 页</label></nav></section>; }
export function StepsDemo() { const [step, setStep] = useState(1), [failed, setFailed] = useState(false), [done, setDone] = useState(false); return <section className="stg-antd stg-antd-navigation"><h3>Steps 步骤条</h3><ol className="stg-antd-native-steps">{['配置数据源', '校验客户数据', '完成导入'].map((v, i) => <li key={v} data-state={i < step || done ? 'done' : i === step ? failed ? 'error' : 'active' : 'wait'}><button aria-current={i === step ? 'step' : undefined} disabled={i > step} onClick={() => { setStep(i); setDone(false); setFailed(false); }}><span>{i < step || done ? '✓' : i === step && failed ? '×' : i + 1}</span><div><strong>{v}</strong><small>{['连接 CRM 与团队空间', '检查重复记录及缺失字段', '将有效客户加入项目'][i]}</small></div></button><i /></li>)}</ol><div className="stg-antd-step-content"><h4>{done ? '客户数据已导入' : failed ? '校验失败，请重试' : ['配置数据源', '校验客户数据', '确认导入'][step]}</h4><p>{done ? '已导入 60 条客户档案，可重置再次体验。' : '请检查当前步骤的业务信息，再继续下一步。'}</p></div><footer><button disabled={step === 0 || done} onClick={() => { setStep(step - 1); setFailed(false); }}>上一步</button><button className="stg-antd-primary" onClick={() => { if (done) {
    setStep(0);
    setDone(false);
}
else if (failed)
    setFailed(false);
else if (step === 2)
    setDone(true);
else
    setStep(step + 1); }}>{done ? '重置' : failed ? '重试' : step === 2 ? '完成' : '下一步'}</button>{!done && <button onClick={() => setFailed(!failed)}>{failed ? '清除错误' : '触发校验异常'}</button>}</footer></section>; }
export function LayoutGridDemo() { const [collapsed, setCollapsed] = useState(false), [gutter, setGutter] = useState(16), [columns, setColumns] = useState(3), [split, setSplit] = useState(30); const drag = useRef(false); return <section className="stg-antd stg-antd-navigation"><h3>Layout / Grid / Flex / Splitter / Masonry</h3><div className="stg-antd-demo-toolbar"><label>栅格列数 <select value={columns} onChange={e => setColumns(+e.target.value)}>{[2, 3, 4].map(n => <option key={n}>{n}</option>)}</select></label><label>间隔 <input type="range" min="0" max="32" step="4" value={gutter} onChange={e => setGutter(+e.target.value)}/>{gutter}px</label></div><div className="stg-antd-layout-demo"><aside data-collapsed={collapsed}><button onClick={() => setCollapsed(!collapsed)}>{collapsed ? '›' : '‹ 收起'}</button>{!collapsed && <span>客户管理</span>}</aside><div><header>项目工作台</header><div className="stg-antd-grid-demo" style={{ gridTemplateColumns: `repeat(${columns},1fr)`, gap: gutter }}>{['客户 60', '商机 28', '回访 12', '续约 36', '风险 4', '项目 8'].map(v => <span key={v}>{v}</span>)}</div></div></div><div className="stg-antd-splitter-demo" onPointerMove={e => { if (drag.current) {
    const r = e.currentTarget.getBoundingClientRect();
    setSplit(Math.max(15, Math.min(75, (e.clientX - r.left) / r.width * 100)));
} }} onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}><div style={{ width: `${split}%` }}>项目导航</div><button role="separator" aria-label="调整分栏宽度" aria-orientation="vertical" aria-valuenow={Math.round(split)} onPointerDown={e => { drag.current = true; e.currentTarget.parentElement?.setPointerCapture(e.pointerId); }} onKeyDown={e => { if (e.key === 'ArrowLeft')
    setSplit(Math.max(15, split - 5)); if (e.key === 'ArrowRight')
    setSplit(Math.min(75, split + 5)); }}/><div>客户详情与分析内容</div></div></section>; }
