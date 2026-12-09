import './foundation.css';
import { useEffect, useRef, useState } from 'react';
import './AttachmentsBar.css';
type Attachment = {
    id: number;
    name: string;
    size: number;
    progress: number;
    url?: string;
    failed: boolean;
};
export default function AttachmentsBar() {
    const [items, setItems] = useState<Attachment[]>([{ id: 1, name: '华东客户调研.pdf', size: 2840000, progress: 100, failed: false }, { id: 2, name: '季度销售明细.csv', size: 42000, progress: 36, failed: false }]);
    const [drag, setDrag] = useState(false), [message, setMessage] = useState('');
    const input = useRef<HTMLInputElement>(null), sequence = useRef(3), urls = useRef<string[]>([]);
    useEffect(() => { const timer = window.setInterval(() => setItems(current => current.map(item => item.failed || item.progress >= 100 ? item : { ...item, progress: Math.min(100, item.progress + 8) })), 180); return () => clearInterval(timer); }, []);
    useEffect(() => () => urls.current.forEach(url => URL.revokeObjectURL(url)), []);
    const add = (files: FileList | null) => { if (!files)
        return; setItems(current => [...current, ...Array.from(files).map(file => { const url = file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined; if (url)
            urls.current.push(url); return { id: sequence.current++, name: file.name, size: file.size, progress: 0, url, failed: file.size > 10 * 1024 * 1024 }; })]); setMessage('已添加到待上传队列'); };
    return <section className="stg-antd stg-antd-attachments" data-drag={drag} onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={e => { if (!e.currentTarget.contains(e.relatedTarget as Node))
        setDrag(false); }} onDrop={e => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}><header><h3>附件</h3><button onClick={() => input.current?.click()}>＋ 添加文件</button><input ref={input} type="file" multiple hidden onChange={e => { add(e.target.files); e.target.value = ''; }}/></header><div className="stg-antd-attachment-track">{items.map(item => <article key={item.id}>{item.url ? <img src={item.url} alt={item.name}/> : <span className="stg-antd-file-icon">{item.name.split('.').at(-1)?.toUpperCase()}</span>}<div><strong title={item.name}>{item.name}</strong><small>{(item.size / 1024).toFixed(0)} KB · {item.failed ? '超过 10 MB 限制' : item.progress === 100 ? '上传完成' : `上传中 ${item.progress}%`}</small></div>{item.failed ? <button aria-label="重试附件" onClick={() => { setItems(items.map(v => v.id === item.id ? { ...v, failed: false, progress: 0 } : v)); setMessage('已重新提交上传'); }}>重试</button> : item.progress < 100 && <svg viewBox="0 0 32 32" width="32" height="32" aria-label={`上传进度 ${item.progress}%`}><circle cx="16" cy="16" r="12" fill="none" stroke="var(--stg-antd-line,#d9d9d9)" strokeWidth="3"/><circle cx="16" cy="16" r="12" fill="none" stroke="var(--stg-antd-brand,#1677ff)" strokeWidth="3" strokeDasharray={`${item.progress * .754} 75.4`} transform="rotate(-90 16 16)"/></svg>}<button aria-label={`移除 ${item.name}`} onClick={() => setItems(items.filter(v => v.id !== item.id))}>×</button></article>)}{!items.length && <p>暂无附件。添加文件或将图片拖入此处。</p>}</div><footer role="status">{drag ? '松开鼠标添加附件' : message || '支持图片与文档 · 单文件 10 MB'}</footer></section>;
}
