import './foundation.css';
import { useEffect, useRef, useState } from 'react';
import './MentionAutoComplete.css';
const people = ['林悦 · 产品经理', '陈晓 · 数据分析师', '周宁 · 研发负责人', '沈安 · 客户成功'];
const projects = ['华东增长', '客户续约', '产品体验', '数据治理'];
export default function MentionAutoComplete() {
    const [value, setValue] = useState('请 '), [query, setQuery] = useState<{
        trigger: string;
        term: string;
        start: number;
    } | null>(null), [results, setResults] = useState<string[]>([]), [loading, setLoading] = useState(false), [active, setActive] = useState(0), [error, setError] = useState(false), [retry, setRetry] = useState(0), [message, setMessage] = useState('');
    const input = useRef<HTMLTextAreaElement>(null);
    useEffect(() => { if (!query) {
        setResults([]);
        setLoading(false);
        return;
    } setLoading(true); setError(false); const timer = window.setTimeout(() => { if (query.term === '失败' && retry === 0) {
        setError(true);
        setResults([]);
    }
    else
        setResults((query.trigger === '@' ? people : projects).filter(v => v.includes(query.term === '失败' ? '' : query.term))); setActive(0); setLoading(false); }, 350); return () => clearTimeout(timer); }, [query, retry]);
    const update = (text: string, cursor: number) => { setValue(text); const match = text.slice(0, cursor).match(/([@#])([^\s@#]*)$/); setQuery(match ? { trigger: match[1], term: match[2], start: cursor - match[0].length } : null); };
    const choose = (item: string) => { if (!query)
        return; const end = input.current?.selectionStart ?? value.length; const replacement = `${query.trigger}${item.split(' · ')[0]} `; setValue(value.slice(0, query.start) + replacement + value.slice(end)); setQuery(null); input.current?.focus(); };
    return <section className="stg-antd stg-antd-mention"><h3>协作提及</h3><p>@ 选择成员，# 关联项目；输入 @失败 可验证失败重试。</p><textarea ref={input} aria-label="协作消息" value={value} onChange={e => update(e.target.value, e.target.selectionStart)} onClick={e => update(e.currentTarget.value, e.currentTarget.selectionStart)} onKeyDown={e => { if (!query)
        return; if (e.key === 'Escape')
        setQuery(null); if (results.length && ['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'Enter')
            choose(results[active]);
        else
            setActive((active + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length);
    } }}/>{query && <div className="stg-antd-pop" role="listbox" aria-label="提及候选">{loading ? <p role="status">正在检索…</p> : error ? <p role="alert">联想加载失败<button onClick={() => setRetry(retry + 1)}>重试</button></p> : results.length ? results.map((r, i) => <button role="option" aria-selected={i === active} key={r} onMouseEnter={() => setActive(i)} onClick={() => choose(r)}><span>{query.trigger === '@' ? r[0] : '#'}</span>{r}</button>) : <p>没有匹配项<button onClick={() => setQuery(null)}>关闭</button></p>}</div>}<footer><button onClick={() => { setValue(''); setQuery(null); setMessage(''); }}>重置</button><button className="stg-antd-primary" disabled={!value.trim()} onClick={() => { setMessage(`已发布本地消息：${value}`); setValue(''); setQuery(null); }}>发布</button></footer><p role="status">{message}</p></section>;
}
