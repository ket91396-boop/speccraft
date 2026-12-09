import { ChevronDown, ChevronRight, Clock3, Minus, Plus, Search, Star, X } from 'lucide-react';
import { useState } from 'react';
import './Additional.css';

export function TimePickerDemo() {
  const [hour, setHour] = useState(9), [minute, setMinute] = useState(30), [message, setMessage] = useState('');
  const adjust = (kind: 'hour' | 'minute', delta: number) => {
    if (kind === 'hour') setHour(v => (v + delta + 24) % 24);
    else setMinute(v => (v + delta + 60) % 60);
  };
  return <section className="stg-apple-native stg-apple-time-picker"><h3>Time Picker · Numeric stepper</h3><p>分段数字步进器将小时与分钟作为两个独立的时间单元。</p><div className="stg-apple-time-segments"><div><button aria-label="增加小时" onClick={() => adjust('hour', 1)}><Plus size={11} /></button><strong>{String(hour).padStart(2, '0')}</strong><button aria-label="减少小时" onClick={() => adjust('hour', -1)}><Minus size={11} /></button><small>小时</small></div><span>:</span><div><button aria-label="增加分钟" onClick={() => adjust('minute', 15)}><Plus size={11} /></button><strong>{String(minute).padStart(2, '0')}</strong><button aria-label="减少分钟" onClick={() => adjust('minute', -15)}><Minus size={11} /></button><small>分钟</small></div><Clock3 size={16} /></div><button className="stg-apple-default-button" onClick={() => setMessage(`已安排今天 ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} 的回访`)}>应用时间</button><p role="status">{message || '选择并应用日程提醒时间。'}</p></section>;
}

export function SelectDemo() {
  const [popup, setPopup] = useState('本周'), [pullDown, setPullDown] = useState(false), [message, setMessage] = useState('');
  const options = ['今天', '本周', '本月'];
  return <section className="stg-apple-native stg-apple-select-demo"><h3>Select · Pop-up Button / Pull-down Button</h3><p>Pop-up Button 展示当前值并替换选择；Pull-down Button 保留动作入口，菜单用于执行动作。</p><div className="stg-apple-select-grid"><div className="stg-apple-popup-anchor"><span>统计范围</span><button aria-haspopup="listbox" aria-expanded={popup === '__open'} onClick={() => setPopup(popup === '__open' ? '本周' : '__open')}>{popup === '__open' ? '本周' : popup}<ChevronDown size={13} /></button>{popup === '__open' && <div className="stg-apple-popup-menu" role="listbox">{options.map(v => <button role="option" aria-selected={popup === v} key={v} onClick={() => setPopup(v)}>{v}</button>)}</div>}</div><div className="stg-apple-popup-anchor"><span>更多操作</span><button aria-haspopup="menu" aria-expanded={pullDown} onClick={() => setPullDown(!pullDown)}>操作 <ChevronDown size={13} /></button>{pullDown && <div className="stg-apple-popup-menu" role="menu">{['复制摘要', '导出 CSV', '标记为重点'].map(v => <button role="menuitem" key={v} onClick={() => { setMessage(`${v}已完成`); setPullDown(false); }}>{v}</button>)}</div>}</div></div><p role="status">{message || `已选择：${popup === '__open' ? '本周' : popup}`}</p></section>;
}

export function TabsSegmentedDemo() {
  const [tab, setTab] = useState('概览');
  const tabs = ['概览', '客户', '任务'];
  return <section className="stg-apple-native stg-apple-tabs-segmented"><h3>Tabs · Frosted segmented control</h3><div className="stg-apple-frosted-tabs" role="tablist">{tabs.map(v => <button role="tab" aria-selected={tab === v} key={v} onClick={() => setTab(v)}>{v}</button>)}<span aria-hidden="true" style={{ transform: `translateX(${tabs.indexOf(tab) * 100}%)` }} /></div><article><strong>{tab === '概览' ? '客户增长工作区' : tab === '客户' ? '60 个客户档案' : '12 个待办任务'}</strong><p>{tab === '概览' ? '本周续约意向较上周提升 8%。' : tab === '客户' ? '最近更新：林悦 · 10 分钟前' : '下一项：准备季度价值回顾。'}</p></article></section>;
}

export function ToolbarDemo() {
  const [active, setActive] = useState('列表'), [message, setMessage] = useState('');
  const actions = [{ label: '列表', icon: '≡' }, { label: '看板', icon: '▦' }, { label: '筛选', icon: '⌕' }];
  return <section className="stg-apple-native stg-apple-window-toolbar"><h3>Toolbar · Window toolbar</h3><div className="stg-apple-window-chrome"><span className="stg-apple-traffic-lights"><i /><i /><i /></span><strong>客户增长工作区</strong><div className="stg-apple-toolbar-actions">{actions.map(a => <button key={a.label} aria-pressed={active === a.label} onClick={() => { setActive(a.label); setMessage(`已切换到${a.label}视图`); }}><span>{a.icon}</span>{a.label}</button>)}</div><button aria-label="搜索工作区" onClick={() => setMessage('搜索入口已聚焦')}><Search size={14} /></button></div><p role="status">{message || `当前工具：${active}`}</p></section>;
}

export function BreadcrumbDemo() {
  const [path, setPath] = useState(['工作区', '客户增长', '季度报告']);
  const names = ['工作区', '客户增长', '季度报告', '十二月复盘'];
  return <section className="stg-apple-native stg-apple-breadcrumb"><h3>Path Control · Breadcrumb</h3><nav aria-label="文档路径">{path.map((v, i) => <span key={v}>{i > 0 && <ChevronRight size={12} />}<button aria-current={i === path.length - 1 ? 'page' : undefined} onClick={() => setPath(path.slice(0, i + 1))}>{v}</button></span>)}</nav><div className="stg-apple-path-actions">{names.filter(v => !path.includes(v)).map(v => <button key={v} onClick={() => setPath([...path, v])}>进入「{v}」</button>)}</div><p role="status">当前路径：{path.join(' / ')}</p></section>;
}

export function MentionTagsDemo() {
  const [tags, setTags] = useState(['林悦', '陈晓']), [value, setValue] = useState(''), [message, setMessage] = useState('');
  const suggestions = ['周宁', '沈安', '产品团队'].filter(v => v.includes(value) && !tags.includes(v));
  const add = (v: string) => { if (v && !tags.includes(v)) setTags([...tags, v]); setValue(''); };
  return <section className="stg-apple-native stg-apple-mention-tags"><h3>Token Field · Mention tags</h3><label>通知成员<div className="stg-apple-token-input">{tags.map(v => <span key={v}>{v}<button aria-label={`移除${v}`} onClick={() => setTags(tags.filter(x => x !== v))}><X size={10} /></button></span>)}<input aria-label="添加通知成员" value={value} placeholder="输入姓名或团队" onChange={e => setValue(e.target.value)} onKeyDown={e => { if ((e.key === 'Enter' || e.key === ',') && value.trim()) { e.preventDefault(); add(value.trim()); } if (e.key === 'Backspace' && !value) setTags(tags.slice(0, -1)); }} /></div></label>{value && <div className="stg-apple-token-suggestions">{suggestions.map(v => <button key={v} onClick={() => add(v)}>{v}</button>)}<button onClick={() => add(value)}>添加“{value}”</button></div>}<button className="stg-apple-default-button" onClick={() => setMessage(`已通知 ${tags.length} 位成员`)}>发送预览</button><p role="status">{message || `${tags.length} 个 Token · Enter 创建标签`}</p></section>;
}

export function SliderRateDemo() {
  const [value, setValue] = useState(72), [rating, setRating] = useState(4), [hover, setHover] = useState(0);
  return <section className="stg-apple-native stg-apple-slider-rate"><h3>Slider · Tick marks / Five-star Rating</h3><label>客户健康度 <input type="range" min="0" max="100" step="10" value={value} onChange={e => setValue(+e.target.value)} /><output>{value}</output></label><div className="stg-apple-ticks" aria-hidden="true">{[0, 20, 40, 60, 80, 100].map(v => <span key={v}>{v}</span>)}</div><div className="stg-apple-stars" role="radiogroup" aria-label="服务满意度" onMouseLeave={() => setHover(0)}>{[1, 2, 3, 4, 5].map(n => <button role="radio" aria-checked={rating === n} aria-label={`${n}星`} key={n} onMouseEnter={() => setHover(n)} onClick={() => setRating(n)}><Star size={22} fill={n <= (hover || rating) ? '#ffcc00' : 'none'} /></button>)}<small>{rating} / 5</small></div></section>;
}

export function NotificationDemo() {
  const [items, setItems] = useState(['季度报告已生成', '林悦更新了续约任务']), [message, setMessage] = useState('');
  return <section className="stg-apple-native stg-apple-notification"><h3>Notification · Stacked alerts</h3><div className="stg-apple-notification-stage" aria-live="polite">{items.map((v, i) => <article key={v}><span className="stg-apple-notification-icon">●</span><div><strong>客户增长</strong><small>刚刚</small><p>{v}</p><button onClick={() => setMessage(`已打开：${v}`)}>查看详情</button></div><button aria-label={`关闭${v}`} onClick={() => setItems(items.filter((_, n) => n !== i))}><X size={13} /></button></article>)}{!items.length && <p>通知已清空</p>}</div><button onClick={() => setItems(['新的客户回访提醒', ...items])}>新增通知</button><p role="status">{message}</p></section>;
}
