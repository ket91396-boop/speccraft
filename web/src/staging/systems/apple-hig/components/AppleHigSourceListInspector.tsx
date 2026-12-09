
import { useState } from 'react';
import { Bell, Folder, Lock, Palette, Search, Users } from 'lucide-react';
import './AppleHigSourceListInspector.css';
const sections = [{ title: '通用', icon: Folder, color: '#8e8e93' }, { title: '外观', icon: Palette, color: '#af52de' }, { title: '团队', icon: Users, color: '#007aff' }, { title: '通知', icon: Bell, color: '#ff3b30' }, { title: '隐私与安全', icon: Lock, color: '#34c759' }];
export default function AppleHigSourceListInspector() {
    const [active, setActive] = useState('通用'), [query, setQuery] = useState(''), [name, setName] = useState('客户增长工作区'), [sync, setSync] = useState(true), [notify, setNotify] = useState(true), [theme, setTheme] = useState('自动'), [context, setContext] = useState<{
        x: number;
        y: number;
        title: string;
    } | null>(null), [message, setMessage] = useState('');
    return <section className="stg-apple" onClick={() => context && setContext(null)} onKeyDown={e => e.key === 'Escape' && setContext(null)}><header className="stg-apple-titlebar"><span /><span /><span /><strong>工作区设置</strong></header><div className="stg-apple-window"><aside><label className="stg-apple-search"><Search size={14}/><input aria-label="搜索设置" value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索"/></label><small>工作区</small><nav aria-label="设置分类">{sections.filter(s => s.title.includes(query)).map(({ title, icon: Icon, color }) => <button key={title} aria-current={active === title ? 'page' : undefined} onClick={() => setActive(title)} onContextMenu={e => { e.preventDefault(); const r = e.currentTarget.closest('.stg-apple')!.getBoundingClientRect(); setContext({ x: Math.min(e.clientX - r.left, r.width - 190), y: Math.min(e.clientY - r.top, r.height - 140), title }); }}><span style={{ background: color }}><Icon size={14}/></span>{title}</button>)}{!sections.some(s => s.title.includes(query)) && <p>无匹配设置</p>}</nav></aside><main><h2>{active}</h2><div className="stg-apple-group"><div><label htmlFor="stg-apple-name">工作区名称</label><input id="stg-apple-name" value={name} onChange={e => setName(e.target.value)}/></div><div><span>外观</span><select aria-label="外观" value={theme} onChange={e => { setTheme(e.target.value); setMessage(`外观偏好已设为${e.target.value}`); }}>{['自动', '浅色', '深色'].map(t => <option key={t}>{t}</option>)}</select></div></div><p>界面与工作区偏好已保存。</p><div className="stg-apple-group"><div><span>跨设备同步</span><button className="stg-apple-switch" role="switch" aria-checked={sync} aria-label="跨设备同步" onClick={() => setSync(!sync)}><span /></button></div><div><span>允许通知</span><button className="stg-apple-switch" role="switch" aria-checked={notify} aria-label="允许通知" onClick={() => setNotify(!notify)}><span /></button></div><div><span>默认负责人</span><span className="stg-apple-secondary">林悦</span></div></div><footer><button onClick={() => { setName('客户增长工作区'); setSync(true); setNotify(true); setTheme('自动'); setMessage('偏好已恢复默认'); }}>恢复默认</button><button className="stg-apple-primary" disabled={!name.trim()} onClick={() => setMessage(`已应用「${name}」的设置`)}>完成</button></footer><p role="status">{message || '在左侧分类上右键查看上下文菜单。'}</p></main></div>{context && <div className="stg-apple-menu" role="menu" style={{ left: context.x, top: context.y }} onClick={e => e.stopPropagation()}>{['打开', '在新窗口查看', '复制设置链接'].map(action => <button role="menuitem" key={action} onClick={async () => { if (action === '复制设置链接') {
        try {
            await navigator.clipboard.writeText(`workspace://settings/${context.title}`);
            setMessage('设置链接已复制');
        }
        catch {
            setMessage('复制失败');
        }
    }
    else {
        setActive(context.title);
        setMessage(`${action}：${context.title}（本地预览）`);
    } setContext(null); }}>{action}</button>)}</div>}</section>;
}
