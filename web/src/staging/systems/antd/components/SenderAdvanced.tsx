import './foundation.css';
import { useEffect, useRef, useState } from 'react';
import './SenderAdvanced.css';
const commands = [{ name: '总结', text: '请总结本季度销售表现，突出风险与机会。' }, { name: '分析', text: '请分析华东客户的续约趋势。' }, { name: '写作', text: '请为产品发布生成一份中文说明。' }];
export default function SenderAdvanced() {
    const [text, setText] = useState(''), [skill, setSkill] = useState('深度分析'), [recording, setRecording] = useState(false), [seconds, setSeconds] = useState(0), [status, setStatus] = useState(''), [active, setActive] = useState(0), [sending, setSending] = useState(false);
    const input = useRef<HTMLTextAreaElement>(null);
    const options = text.startsWith('/') ? commands.filter(c => c.name.includes(text.slice(1))) : [];
    useEffect(() => { if (!recording)
        return; const timer = window.setInterval(() => setSeconds(s => s + 1), 1000); return () => clearInterval(timer); }, [recording]);
    useEffect(() => { if (!sending)
        return; const timer = window.setTimeout(() => { setSending(false); setStatus('已生成本地任务：客户增长分析报告'); setText(''); }, 900); return () => clearTimeout(timer); }, [sending]);
    const send = () => { if (text.trim() && text.length <= 300) {
        setSending(true);
        setStatus('正在处理任务…');
    } };
    const stop = () => { setRecording(false); setText(t => `${t}${t ? '\n' : ''}请分析本季度客户续约情况。`.slice(0, 300)); setStatus(`已结束 ${seconds} 秒语音录入并完成转写`); };
    return <section className="stg-antd stg-antd-sender"><div className="stg-antd-skill-slot"><select aria-label="选择技能" value={skill} onChange={e => setSkill(e.target.value)}>{['深度分析', '联网搜索', '文案写作'].map(v => <option key={v}>{v}</option>)}</select><span>技能 · {skill}</span></div><div className="stg-antd-relative"><textarea ref={input} aria-label="任务描述" maxLength={300} value={text} disabled={sending} placeholder="描述任务，输入 / 使用快捷指令" onChange={e => { setText(e.target.value); setActive(0); }} onKeyDown={e => { if (options.length && ['ArrowDown', 'ArrowUp', 'Enter', 'Escape'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'Escape')
            setText('');
        else if (e.key === 'Enter')
            setText(options[active % options.length].text);
        else
            setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length);
    }
    else if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        send();
    } }}/>{text.startsWith('/') && <div className="stg-antd-command" role="listbox">{options.map((c, i) => <button role="option" aria-selected={i === active} key={c.name} onMouseEnter={() => setActive(i)} onClick={() => { setText(c.text); input.current?.focus(); }}>/{c.name}<small>{c.text}</small></button>)}{!options.length && <p>无匹配指令</p>}</div>}</div><footer><button aria-pressed={recording} onClick={() => { if (recording)
        stop();
    else {
        setRecording(true);
        setSeconds(0);
    } }}>{recording ? `■ 停止 ${seconds}s` : '◉ 语音输入'}</button><span>{text.length}/300</span><button onClick={() => { setText(''); setStatus(''); }}>清空</button><button className="stg-antd-primary" disabled={!text.trim() || sending || recording} onClick={send}>{sending ? '处理中…' : '发送 ↑'}</button></footer><p role="status">{status || 'Enter 发送 · Shift + Enter 换行'}</p></section>;
}
