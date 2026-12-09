
import { useEffect, useRef, useState } from 'react';
import { Archive, Edit3, Inbox, Send, Star, X } from 'lucide-react';
import './Material3NavigationAndSheet.css';
const navigation = [{ name: '收件箱', icon: Inbox }, { name: '已加星标', icon: Star }, { name: '已发送', icon: Send }, { name: '归档', icon: Archive }];
export default function Material3NavigationAndSheet() {
    const [active, setActive] = useState('收件箱'), [segment, setSegment] = useState('全部'), [sheet, setSheet] = useState(false), [name, setName] = useState(''), [email, setEmail] = useState(''), [message, setMessage] = useState(''), [sent, setSent] = useState<string[]>([]);
    const opener = useRef<HTMLButtonElement>(null), dialog = useRef<HTMLDivElement>(null), drag = useRef<number | null>(null), [offset, setOffset] = useState(0);
    useEffect(() => { if (sheet)
        dialog.current?.querySelector<HTMLInputElement>('input')?.focus(); }, [sheet]);
    const close = () => { setSheet(false); setOffset(0); opener.current?.focus(); };
    return <section className="stg-m3"><nav className="stg-m3-rail" aria-label="邮件导航"><span className="stg-m3-brand">M</span><button ref={opener} className="stg-m3-fab" aria-label="撰写邮件" onClick={() => setSheet(true)}><Edit3 size={22}/></button>{navigation.map(({ name: title, icon: Icon }) => <button key={title} aria-current={active === title ? 'page' : undefined} onClick={() => setActive(title)}><span><Icon size={22}/></span><small>{title}</small></button>)}</nav><main><header><h2>{active}</h2><button className="stg-m3-extended" onClick={() => setSheet(true)}><Edit3 size={18}/> 撰写邮件</button></header><div className="stg-m3-segment" role="group" aria-label="邮件筛选">{['全部', '未读', '重要'].map(v => <button key={v} aria-pressed={segment === v} onClick={() => setSegment(v)}>{segment === v && '✓ '}{v}</button>)}</div><div className="stg-m3-mail-list">{(active === '已发送' ? sent : ['客户增长项目周报', '设计系统评审邀请', '十二月交付计划']).filter((_, i) => segment === '全部' || (segment === '未读' ? i < 2 : i === 0)).map((title, i) => <button key={title + i} onClick={() => setMessage(`已阅读「${title}」`)}><span className="stg-m3-avatar">{['林', '陈', '周'][i % 3]}</span><div><strong>{title}</strong><small>{active === '已发送' ? '发送成功' : '请查收最新业务进展与待确认事项。'}</small></div><time>09:{20 + i * 10}</time></button>)}{active === '已发送' && !sent.length && <p>尚无已发送邮件，点击撰写开始。</p>}</div><p role="status">{message}</p></main>{sheet && <div className="stg-m3-scrim" onClick={e => e.target === e.currentTarget && close()}><div ref={dialog} className="stg-m3-sheet" role="dialog" aria-modal="true" aria-label="撰写邮件" style={{ transform: `translateY(${offset}px)` }} onKeyDown={e => { if (e.key === 'Escape')
        close(); if (e.key === 'Tab') {
        const controls = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('button,input'));
        const i = controls.indexOf(document.activeElement as HTMLElement);
        if ((e.shiftKey && i === 0) || (!e.shiftKey && i === controls.length - 1)) {
            e.preventDefault();
            controls[e.shiftKey ? controls.length - 1 : 0].focus();
        }
    } }}><div className="stg-m3-handle" aria-hidden="true" onPointerDown={e => { drag.current = e.clientY; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={e => { if (drag.current !== null)
        setOffset(Math.max(0, e.clientY - drag.current)); }} onPointerUp={() => { if (offset > 100)
        close();
    else
        setOffset(0); drag.current = null; }} onPointerCancel={() => { drag.current = null; setOffset(0); }}><span /></div><header><h2>新建邮件</h2><button aria-label="关闭" onClick={close}><X size={20}/></button></header><form onSubmit={e => { e.preventDefault(); setSent([...sent, name]); setMessage(`已向 ${email} 发送「${name}」`); close(); setName(''); setEmail(''); }}><label className="stg-m3-filled"><input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder=" "/><span>收件人邮箱</span></label><label className="stg-m3-filled"><input required value={name} onChange={e => setName(e.target.value)} placeholder=" "/><span>邮件主题</span></label><p>此演示不接入邮箱，仅展示 Material 3 输入与弹层状态。</p><button className="stg-m3-send" type="submit">发送邮件 <Send size={18}/></button></form></div></div>}</section>;
}
