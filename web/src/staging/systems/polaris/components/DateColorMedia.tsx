import './SemanticFields.css';
import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Image as ImageIcon, X } from 'lucide-react';
import './DateColorMedia.css';
const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function DatePickerDemo() { const [month, setMonth] = useState(new Date(2026, 11, 1)), [date, setDate] = useState('2026-12-03'), [end, setEnd] = useState('2026-12-10'), [range, setRange] = useState(true), [choosing, setChoosing] = useState(false), [open, setOpen] = useState(true), [saved, setSaved] = useState('2026-12-03 → 2026-12-10'); const start = new Date(month); start.setDate(1 - start.getDay()); return <section className="stg-polaris-native"><h2>销售日期范围</h2><div className="stg-polaris-native-actions"><label className="stg-polaris-choice"><input type="checkbox" checked={range} onChange={e => setRange(e.target.checked)}/>日期区间</label><input aria-label="日期字段" type="date" value={date} onChange={e => setDate(e.target.value)}/><button onClick={() => setOpen(!open)}>{open ? '关闭日历' : '打开日历'}</button></div>{open && <div className="stg-polaris-datepicker"><header><button aria-label="上个月" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}>‹</button><strong>{month.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' })}</strong><button aria-label="下个月" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>›</button></header><table role="grid"><thead><tr>{['日', '一', '二', '三', '四', '五', '六'].map(v => <th key={v}>{v}</th>)}</tr></thead><tbody>{Array.from({ length: 6 }, (_, w) => <tr key={w}>{Array.from({ length: 7 }, (_, i) => { const d = new Date(start); d.setDate(d.getDate() + w * 7 + i); const value = key(d); return <td key={i} data-range={range && value > date && value < end}><button aria-label={value} aria-pressed={value === date || range && value === end} data-outside={d.getMonth() !== month.getMonth()} onClick={() => { if (range) {
    if (!choosing) {
        setDate(value);
        setEnd('');
        setChoosing(true);
    }
    else {
        const next = [date, value].sort();
        setDate(next[0]);
        setEnd(next[1]);
        setChoosing(false);
    }
}
else
    setDate(value); }}>{d.getDate()}</button></td>; })}</tr>)}</tbody></table><footer><button onClick={() => { setDate(key(new Date())); setEnd(key(new Date())); }}>今天</button><button className="stg-polaris-native-primary" disabled={!date || range && !end} onClick={() => { setSaved(range ? `${date} → ${end}` : date); setOpen(false); }}>应用</button></footer></div>}<p role="status">已应用：{saved}</p></section>; }
function hsv(h: number, s: number, v: number) { const f = (n: number) => { const k = (n + h / 60) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255); }; return [f(5), f(3), f(1)]; }
export function ColorPickerDemo() { const [h, setH] = useState(145), [s, setS] = useState(.56), [v, setV] = useState(.58), [alpha, setAlpha] = useState(100), [draft, setDraft] = useState(''), [message, setMessage] = useState(''); const rgb = hsv(h, s, v), hex = '#' + rgb.map(n => n.toString(16).padStart(2, '0')).join(''); const apply = (text: string) => { if (!/^#[0-9a-f]{6}$/i.test(text)) {
    setMessage('请输入 6 位 HEX 值');
    return;
} const [r, g, b] = [1, 3, 5].map(i => parseInt(text.slice(i, i + 2), 16) / 255), max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min; setH(d === 0 ? 0 : (((max === r ? (g - b) / d : max === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60) + 360) % 360); setS(max ? d / max : 0); setV(max); setDraft(''); setMessage('颜色已更新'); }; const pick = (e: React.PointerEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); setS(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))); setV(1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))); }; return <section className="stg-polaris-native"><h2>商店品牌颜色</h2><div className="stg-polaris-color-layout"><div className="stg-polaris-color-picker"><div className="stg-polaris-saturation" style={{ backgroundColor: `hsl(${h},100%,50%)` }} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); pick(e); }} onPointerMove={e => e.currentTarget.hasPointerCapture(e.pointerId) && pick(e)} role="slider" tabIndex={0} aria-label="颜色饱和度和明度" aria-valuenow={Math.round(s * 100)} onKeyDown={e => { if (['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault();
    setS(Math.max(0, Math.min(1, s + (e.key === 'ArrowRight' ? .01 : -.01))));
} if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    setV(Math.max(0, Math.min(1, v + (e.key === 'ArrowUp' ? .01 : -.01))));
} }}><span style={{ left: `${s * 100}%`, top: `${(1 - v) * 100}%`, background: hex }}/></div><label>色相<input type="range" min="0" max="359" value={h} onChange={e => setH(+e.target.value)} aria-label="色相"/></label><label>透明度<input type="range" value={alpha} onChange={e => setAlpha(+e.target.value)} aria-label="透明度"/></label><div className="stg-polaris-color-field"><span style={{ background: `rgba(${rgb.join(',')},${alpha / 100})` }}/><input aria-label="HEX 颜色" value={draft || hex} onChange={e => setDraft(e.target.value)} onBlur={() => draft && apply(draft)} onKeyDown={e => e.key === 'Enter' && apply(draft || hex)}/><button aria-label="复制颜色" onClick={async () => { try {
    await navigator.clipboard.writeText(hex);
    setMessage('颜色已复制');
}
catch {
    setMessage('复制失败');
} }}><Copy size={13}/></button></div></div><div className="stg-polaris-brand-preview" style={{ borderTopColor: hex }}><h3>山间日用</h3><p>品牌颜色用于主操作和商店识别。</p><button style={{ background: hex, color: '#fff', borderColor: hex }} onClick={() => setMessage('品牌预览按钮已点击')}>探索商品</button></div></div><p role="status">{message}</p></section>; }
export function MediaTypographyDemo() { const [size, setSize] = useState(40), [broken, setBroken] = useState(false), [name, setName] = useState('林悦'), [image, setImage] = useState<string | null>(null); const file = useRef<HTMLInputElement>(null), url = useRef<string | null>(null); useEffect(() => () => { if (url.current)
    URL.revokeObjectURL(url.current); }, []); return <section className="stg-polaris-native"><h2>媒体与内容</h2><div className="stg-polaris-section"><h3>Avatar / Icon / Image / Thumbnail</h3><div className="stg-polaris-native-actions"><label>名称<input aria-label="头像名称" value={name} onChange={e => setName(e.target.value)}/></label><label>尺寸<select value={size} onChange={e => setSize(+e.target.value)}>{[24, 32, 40, 48, 64].map(v => <option key={v}>{v}</option>)}</select></label><span className="stg-polaris-demo-avatar" style={{ width: size, height: size, fontSize: Math.round(size * .4) }}>{name[0] || '?'}</span><Check size={20}/><ImageIcon size={20}/></div><div className="stg-polaris-media-frame">{!broken && image ? <img src={image} alt="用户选择的商品媒体"/> : <div><ImageIcon size={36}/><p>{broken ? '图片无法显示' : '选择一张本地商品图片'}</p><button onClick={() => file.current?.click()}>添加图片</button></div>}</div><input ref={file} type="file" accept="image/*" hidden onChange={e => { const picked = e.target.files?.[0]; if (picked) {
    if (url.current)
        URL.revokeObjectURL(url.current);
    url.current = URL.createObjectURL(picked);
    setImage(url.current);
    setBroken(false);
} e.target.value = ''; }}/><div className="stg-polaris-native-actions"><button onClick={() => setBroken(!broken)}>{broken ? '恢复' : '触发异常态'}</button><button onClick={() => { if (url.current)
    URL.revokeObjectURL(url.current); url.current = null; setImage(null); }}>移除图片<X size={12}/></button></div><hr /><h3>Heading / Text / Paragraph / Number / Chip / Tooltip</h3><p>商店商品与顾客数据使用统一的内容排版，避免过度装饰分散商家的注意力。</p><p>订单金额 <strong className="stg-polaris-tabular">¥ 12,840.00</strong> · <span className="stg-polaris-tone-badge" data-active="true">已支付</span></p><span className="stg-polaris-media-tooltip" tabIndex={0}>配送说明<span role="tooltip">商品通常在 2–3 个工作日内发货。</span></span></div></section>; }
