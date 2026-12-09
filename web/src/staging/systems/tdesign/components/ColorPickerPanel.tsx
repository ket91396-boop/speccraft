import './foundation.css';
import { useState } from 'react';
import './ColorPickerPanel.css';
function hsvToRgb(h: number, s: number, v: number) { const f = (n: number) => { const k = (n + h / 60) % 6; return Math.round((v - v * s * Math.max(0, Math.min(k, 4 - k, 1))) * 255); }; return [f(5), f(3), f(1)]; }
function rgbToHsv(r: number, g: number, b: number) { r /= 255; g /= 255; b /= 255; const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min; const h = d === 0 ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4; return [(h * 60 + 360) % 360, max === 0 ? 0 : d / max, max]; }
export default function ColorPickerPanel() {
    const [h, setH] = useState(217), [s, setS] = useState(1), [v, setV] = useState(.85), [alpha, setAlpha] = useState(100), [format, setFormat] = useState('HEX'), [draft, setDraft] = useState(''), [message, setMessage] = useState('');
    const rgb = hsvToRgb(h, s, v), hex = '#' + rgb.map(c => c.toString(16).padStart(2, '0')).join('');
    const light = v * (1 - s / 2), saturation = light === 0 || light === 1 ? 0 : (v - light) / Math.min(light, 1 - light);
    const value = format === 'HEX' ? hex : format === 'RGB' ? `rgb(${rgb.join(', ')})` : `hsl(${Math.round(h)}, ${Math.round(saturation * 100)}%, ${Math.round(light * 100)}%)`;
    const apply = (text: string) => { let next: number[] | undefined; if (/^#[\da-f]{6}$/i.test(text))
        next = [1, 3, 5].map(i => parseInt(text.slice(i, i + 2), 16));
    else if (/^rgb\(/i.test(text)) {
        const nums = text.match(/[\d.]+/g)?.map(Number);
        if (nums?.length === 3 && nums.every(n => n >= 0 && n <= 255))
            next = nums;
    }
    else if (/^hsl\(/i.test(text)) {
        const nums = text.match(/[\d.]+/g)?.map(Number);
        if (nums?.length === 3 && nums[1] <= 100 && nums[2] <= 100) {
            const [a, b, c] = nums;
            const l = c / 100, sat = b / 100, vv = l + sat * Math.min(l, 1 - l);
            setH(a % 360);
            setS(vv === 0 ? 0 : 2 * (1 - l / vv));
            setV(vv);
            setDraft('');
            setMessage('颜色已更新');
            return;
        }
    } if (next) {
        const [a, b, c] = rgbToHsv(next[0], next[1], next[2]);
        setH(a);
        setS(b);
        setV(c);
        setDraft('');
        setMessage('颜色已更新');
    }
    else
        setMessage('请输入完整 HEX / RGB / HSL 颜色'); };
    return <section className="stg-td stg-td-color"><h3>品牌颜色</h3><div className="stg-td-sv" role="slider" tabIndex={0} aria-label="饱和度与明度，方向键调整" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(s * 100)} aria-valuetext={`饱和度 ${Math.round(s * 100)}%，明度 ${Math.round(v * 100)}%`} style={{ backgroundColor: `hsl(${h},100%,50%)` }} onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); const r = e.currentTarget.getBoundingClientRect(); setS(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))); setV(1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))); }} onPointerMove={e => { if (!e.currentTarget.hasPointerCapture(e.pointerId))
        return; const r = e.currentTarget.getBoundingClientRect(); setS(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))); setV(1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))); }} onKeyDown={e => { if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault();
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
            setS(Math.max(0, Math.min(1, s + (e.key === 'ArrowRight' ? .01 : -.01))));
        else
            setV(Math.max(0, Math.min(1, v + (e.key === 'ArrowUp' ? .01 : -.01))));
    } }}><span style={{ left: `${s * 100}%`, top: `${(1 - v) * 100}%`, background: hex }}/></div><label>色相<input aria-label="色相" type="range" min="0" max="359" value={h} onChange={e => { setH(+e.target.value); setDraft(''); }}/></label><label>透明度 {alpha}%<input aria-label="透明度" type="range" value={alpha} onChange={e => setAlpha(+e.target.value)}/></label><div className="stg-td-color-fields"><span className="stg-td-color-preview" style={{ background: `rgba(${rgb.join(',')},${alpha / 100})` }}/><select aria-label="颜色格式" value={format} onChange={e => { setFormat(e.target.value); setDraft(''); }}>{['HEX', 'RGB', 'HSL'].map(f => <option key={f}>{f}</option>)}</select><input aria-label="颜色值" value={draft || value} onChange={e => setDraft(e.target.value)} onBlur={() => draft && apply(draft)} onKeyDown={e => e.key === 'Enter' && apply(draft || value)}/></div><p>品牌预设</p><div className="stg-td-presets">{['#0052d9', '#165dff', '#722ed1', '#00b42a', '#ff7d00', '#f53f3f', '#1d2129', '#ffffff'].map(c => <button key={c} aria-label={`选择 ${c}`} style={{ background: c }} onClick={() => apply(c)}/>)}</div><footer><button onClick={() => { apply('#0052d9'); setAlpha(100); }}>重置</button><button onClick={async () => { try {
        await navigator.clipboard.writeText(value);
        setMessage('颜色值已复制');
    }
    catch {
        setMessage('复制失败，请手动选择颜色值');
    } }}>复制</button></footer><small role="status">{message}</small></section>;
}
