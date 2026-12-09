import './foundation.css';
import { Fragment, useState } from 'react';
import './EditableProTable.css';
type Row = {
    id: number;
    name: string;
    owner: string;
    budget: number;
    status: string;
    parent?: number;
};
const initial: Row[] = [{ id: 1, name: '华东增长项目', owner: '林悦', budget: 128000, status: '进行中' }, { id: 2, name: '上海客户回访', owner: '陈晓', budget: 28000, status: '待启动', parent: 1 }, { id: 3, name: '杭州渠道投放', owner: '周宁', budget: 46000, status: '进行中', parent: 1 }, { id: 4, name: '产品体验升级', owner: '沈安', budget: 86000, status: '已完成' }];
export default function EditableProTable() {
    const [rows, setRows] = useState(initial), [editing, setEditing] = useState<Row | null>(null), [expanded, setExpanded] = useState<number[]>([1]);
    const [dense, setDense] = useState(false), [settings, setSettings] = useState(false), [hidden, setHidden] = useState<string[]>([]), [query, setQuery] = useState(''), [notice, setNotice] = useState('');
    const toggle = (key: string) => setHidden(hidden.includes(key) ? hidden.filter(v => v !== key) : [...hidden, key]);
    return <section className="stg-antd stg-antd-pro" data-dense={dense}>
    <header><div><h3>项目管理</h3><small>可编辑树形资源表</small></div><input aria-label="搜索项目" value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索项目或负责人"/><button onClick={() => setDense(!dense)}>密度：{dense ? '紧凑' : '默认'}</button><div className="stg-antd-relative"><button aria-expanded={settings} onClick={() => setSettings(!settings)}>列设置</button>{settings && <div className="stg-antd-pop" onKeyDown={e => e.key === 'Escape' && setSettings(false)}>{['负责人', '预算', '状态'].map(c => <label key={c}><input type="checkbox" checked={!hidden.includes(c)} onChange={() => toggle(c)}/>{c}</label>)}</div>}</div><button onClick={() => { setRows(initial); setEditing(null); setQuery(''); setNotice('已恢复默认数据'); }}>重置</button></header>
    <div className="stg-antd-table-scroll"><table><thead><tr><th>项目名称</th>{!hidden.includes('负责人') && <th>负责人</th>}{!hidden.includes('预算') && <th>预算（元）</th>}{!hidden.includes('状态') && <th>状态</th>}<th>操作</th></tr></thead><tbody>{rows.filter(r => (!r.parent || expanded.includes(r.parent) || query) && (r.name + r.owner).includes(query)).map(row => <Fragment key={row.id}><tr><td style={{ paddingLeft: row.parent ? 42 : 16 }}>{rows.some(r => r.parent === row.id) && <button aria-label="展开子项目" aria-expanded={expanded.includes(row.id)} onClick={() => setExpanded(expanded.includes(row.id) ? expanded.filter(v => v !== row.id) : [...expanded, row.id])}>{expanded.includes(row.id) ? '⌄' : '›'}</button>}{editing?.id === row.id ? <input aria-label="项目名称" value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })}/> : row.name}</td>{!hidden.includes('负责人') && <td>{editing?.id === row.id ? <input aria-label="负责人" value={editing.owner} onChange={e => setEditing({ ...editing, owner: e.target.value })}/> : row.owner}</td>}{!hidden.includes('预算') && <td>{editing?.id === row.id ? <input aria-label="预算" type="number" min="0" value={editing.budget} onChange={e => setEditing({ ...editing, budget: +e.target.value })}/> : row.budget.toLocaleString()}</td>}{!hidden.includes('状态') && <td>{editing?.id === row.id ? <select aria-label="状态" value={editing.status} onChange={e => setEditing({ ...editing, status: e.target.value })}>{['待启动', '进行中', '已完成'].map(v => <option key={v}>{v}</option>)}</select> : <span className="stg-antd-tag">{row.status}</span>}</td>}<td>{editing?.id === row.id ? <><button disabled={!editing.name.trim() || !editing.owner.trim() || editing.budget < 0} onClick={() => { setRows(rows.map(r => r.id === row.id ? editing : r)); setEditing(null); setNotice('修改已保存'); }}>保存</button><button onClick={() => setEditing(null)}>取消</button></> : <button disabled={editing !== null} onClick={() => setEditing({ ...row })}>编辑</button>}</td></tr></Fragment>)}</tbody></table>{!rows.some(r => (r.name + r.owner).includes(query)) && <p className="stg-antd-empty">没有匹配项目<button onClick={() => setQuery('')}>清除筛选</button></p>}</div><footer role="status">共 {rows.length} 条记录 · {notice || '左右首尾列固定，横向滚动查看'}</footer>
  </section>;
}
