import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as systems from './systems';
import type { StagedComponentEntry, StagedSystemMeta } from './systems/types';
const catalog = Object.keys(systems).filter(k => k.endsWith('_META')).map(key => {
  const values = systems as unknown as Record<string, StagedSystemMeta | StagedComponentEntry[]>;
  return { meta: values[key] as StagedSystemMeta, entries: values[key.replace('_META', '_REGISTRY')] as StagedComponentEntry[] };
});
function Preview() {
  const params = new URLSearchParams(location.search);
  const [system, setSystem] = useState(params.get('system') ?? 'beautifului');
  const current = catalog.find(c => c.meta.systemId === system) ?? catalog[0];
  const [key, setKey] = useState(params.get('component') ?? current.entries[0]?.componentKey);
  const entry = current.entries.find(e => e.componentKey === key) ?? current.entries[0];
  const Component = entry.Component;
  return <div style={{ fontFamily: '-apple-system,sans-serif', minHeight: '100vh' }}><header style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '18px 28px', background: '#fff', borderBottom: '1px solid #dde2e7' }}><strong style={{ marginRight: 'auto' }}>隔离设计系统验收台</strong><span style={{ fontSize: 12, color: '#64748b' }}>已注册演示 ≠ 全量 1:1 验收完成</span><select aria-label="选择设计系统" value={system} onChange={e => { setSystem(e.target.value); const next = catalog.find(c => c.meta.systemId === e.target.value)!; setKey(next.entries.some(v => v.componentKey === key) ? key : next.entries[0].componentKey); }} style={{ padding: 8 }}>{catalog.map(c => <option key={c.meta.systemId} value={c.meta.systemId}>{c.meta.name}</option>)}</select><select aria-label="选择标准组件" value={entry.componentKey} onChange={e => setKey(e.target.value)} style={{ padding: 8 }}>{current.entries.map(e => <option key={e.componentKey} value={e.componentKey}>{e.componentKey} · {e.title}</option>)}</select></header><main style={{ maxWidth: 1150, margin: '28px auto', padding: '0 24px' }}><p style={{ color: '#64748b', fontSize: 12 }}>{entry.officialUrl}</p><div data-stg-system={current.meta.systemId} key={system + entry.componentKey}><Component /></div><aside style={{ background: '#fff', padding: 20, border: '1px solid #e2e8f0', marginTop: 24, borderRadius: 8 }}><strong style={{ fontSize: 13 }}>结构差异 / 验证提示</strong><ul style={{ fontSize: 12, lineHeight: 1.8, color: '#64748b' }}>{entry.anatomyDiff.map(t => <li key={t}>{t}</li>)}</ul></aside></main></div>;
}
createRoot(document.getElementById('root')!).render(<Preview />);
