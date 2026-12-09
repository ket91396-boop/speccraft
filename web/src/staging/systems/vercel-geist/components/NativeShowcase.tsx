
import { useEffect, useState } from 'react';
import './NativeShowcase.css';
const initial = [{ id: 'dpl_f4a72', project: 'customer-insights', branch: 'main', status: 'Ready', age: '2m' }, { id: 'dpl_c93b1', project: 'growth-dashboard', branch: 'feat/retention', status: 'Error', age: '18m' }];
const buildLogs = ['Cloning repository customer-insights', 'Installing existing dependencies', 'Running TypeScript check', 'Generating static assets', 'Deployment complete · Ready'];
export default function NativeShowcase() {
    const [dark, setDark] = useState(false), [tab, setTab] = useState('Deployments'), [rows, setRows] = useState(initial), [name, setName] = useState('customer-insights'), [logs, setLogs] = useState<string[]>([]), [building, setBuilding] = useState(false), [message, setMessage] = useState(''), [query, setQuery] = useState('');
    useEffect(() => { if (!building)
        return; const timer = window.setTimeout(() => { setLogs(current => [...current, buildLogs[current.length]]); if (logs.length >= buildLogs.length - 1) {
        setBuilding(false);
        setRows(current => [{ id: `dpl_local_${current.length + 1}`, project: name, branch: 'main', status: 'Ready', age: 'now' }, ...current]);
        setMessage('生产部署已完成');
    } }, 500); return () => clearTimeout(timer); }, [building, logs.length, name]);
    const deploy = () => { setLogs([]); setBuilding(true); setMessage(''); };
    return <section className="stg-geist" data-dark={dark}><header><strong>▲ ACME / 客户数据平台</strong><button onClick={() => setDark(!dark)}>{dark ? 'Light' : 'Dark'}</button></header><nav aria-label="项目导航">{['Deployments', 'Activity', 'Settings'].map(v => <button key={v} aria-current={tab === v ? 'page' : undefined} onClick={() => setTab(v)}>{v}</button>)}</nav><div className="stg-geist-content"><div className="stg-geist-heading"><div><small>PRODUCTION / {tab.toUpperCase()}</small><h2>让下一次发布，更进一步。</h2></div><span className="stg-geist-ready">● All systems operational</span></div><div className="stg-geist-cli"><code>$ npx vercel --prod</code><button onClick={async () => { try {
        await navigator.clipboard.writeText('npx vercel --prod');
        setMessage('CLI 命令已复制');
    }
    catch {
        setMessage('复制失败，请手动选择命令');
    } }}>Copy</button></div><div className="stg-geist-tools"><input aria-label="过滤部署" placeholder="Search deployments…" value={query} onChange={e => setQuery(e.target.value)}/><button disabled={building} onClick={deploy}>{building ? 'Building…' : 'Redeploy'}</button></div><table><thead><tr><th>Deployment</th><th>Branch</th><th>Status</th><th>Created</th></tr></thead><tbody>{rows.filter(r => (r.project + r.branch).includes(query)).map(row => <tr key={row.id}><td><strong>{row.project}</strong><small>{row.id}</small></td><td><code>⑂ {row.branch}</code></td><td><button className="stg-geist-state" data-error={row.status === 'Error'} onClick={() => { setName(row.project); deploy(); }}>{row.status === 'Ready' ? '● Ready' : '● Error · Retry'}</button></td><td>{row.age}</td></tr>)}</tbody></table>{!rows.some(r => (r.project + r.branch).includes(query)) && <p>No deployments found.<button onClick={() => setQuery('')}>Clear search</button></p>}<div className="stg-geist-bottom"><form onSubmit={e => { e.preventDefault(); setMessage(`项目名称已保存：${name}`); }}><h3>Project settings</h3><label>项目名称<input required pattern="[a-z0-9-]+" value={name} onChange={e => setName(e.target.value)}/></label><small>小写字母、数字与短横线。</small><button type="submit">Save</button></form><div className="stg-geist-log"><h3>Build logs <span>{building ? 'RUNNING' : 'IDLE'}</span></h3><div role="log">{logs.length ? logs.map((line, i) => <p key={i}><time>00:0{i}</time>{line}</p>) : <p>等待重新部署以查看真实状态推进。</p>}</div></div></div><footer role="status">{message || 'LOCAL PREVIEW · NO EXTERNAL SERVICES'}</footer></div></section>;
}
