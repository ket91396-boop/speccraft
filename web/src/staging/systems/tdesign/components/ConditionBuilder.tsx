import './foundation.css';
import { useRef, useState } from 'react';
import './ConditionBuilder.css';
type Rule = {
    id: number;
    kind: 'rule';
    field: string;
    op: string;
    value: string;
};
type Group = {
    id: number;
    kind: 'group';
    join: 'AND' | 'OR';
    children: Node[];
};
type Node = Rule | Group;
const initial: Group = { id: 1, kind: 'group', join: 'AND', children: [{ id: 2, kind: 'rule', field: '客户等级', op: '等于', value: '重点客户' }, { id: 3, kind: 'group', join: 'OR', children: [{ id: 4, kind: 'rule', field: '年收入', op: '大于', value: '100000' }, { id: 5, kind: 'rule', field: '所在地区', op: '等于', value: '华东' }] }] };
export default function ConditionBuilder() {
    const [tree, setTree] = useState<Group>(initial), [message, setMessage] = useState('');
    const next = useRef(6);
    const patch = (id: number, fn: (n: Node) => Node | null) => { const walk = (node: Node): Node | null => node.id === id ? fn(node) : node.kind === 'group' ? { ...node, children: node.children.map(walk).filter((n): n is Node => n !== null) } : node; setTree(walk(tree) as Group); };
    const preview = (n: Node): string => n.kind === 'rule' ? `${n.field} ${n.op} ${JSON.stringify(n.value)}` : `(${n.children.map(preview).join(` ${n.join} `)})`;
    const render = (node: Node, depth: number) => node.kind === 'rule' ? <div className="stg-td-rule" key={node.id}><select aria-label="字段" value={node.field} onChange={e => patch(node.id, n => ({ ...(n as Rule), field: e.target.value }))}>{['客户等级', '年收入', '所在地区', '活跃天数'].map(f => <option key={f}>{f}</option>)}</select><select aria-label="运算符" value={node.op} onChange={e => patch(node.id, n => ({ ...(n as Rule), op: e.target.value }))}>{['等于', '不等于', '包含', '大于', '小于'].map(f => <option key={f}>{f}</option>)}</select><input aria-label="条件值" value={node.value} onChange={e => patch(node.id, n => ({ ...(n as Rule), value: e.target.value }))}/><button aria-label="删除条件" onClick={() => patch(node.id, () => null)}>×</button></div> : <div key={node.id} className="stg-td-group"><header><select aria-label="条件组逻辑" value={node.join} onChange={e => patch(node.id, n => ({ ...(n as Group), join: e.target.value as Group['join'] }))}><option>AND</option><option>OR</option></select><span>{node.join === 'AND' ? '满足全部条件' : '满足任一条件'}</span>{depth > 0 && <button onClick={() => patch(node.id, () => null)}>删除组</button>}</header>{node.children.map(n => render(n, depth + 1))}{!node.children.length && <p className="stg-td-empty">条件组为空，请添加条件</p>}<footer><button onClick={() => patch(node.id, n => ({ ...(n as Group), children: [...(n as Group).children, { id: next.current++, kind: 'rule', field: '客户等级', op: '等于', value: '' }] }))}>＋ 添加条件</button><button disabled={depth >= 4} onClick={() => patch(node.id, n => ({ ...(n as Group), children: [...(n as Group).children, { id: next.current++, kind: 'group', join: 'OR', children: [] }] }))}>＋ 添加条件组</button></footer></div>;
    const invalid = (n: Node): boolean => n.kind === 'rule' ? !n.value.trim() : !n.children.length || n.children.some(invalid);
    return <section className="stg-td stg-td-condition"><h3>客户分群规则</h3>{render(tree, 0)}<pre aria-label="实时规则预览">{preview(tree)}</pre><footer><button onClick={() => { setTree(initial); next.current = 6; setMessage('已重置'); }}>重置</button><button className="stg-td-primary" disabled={invalid(tree)} onClick={() => setMessage(`规则已保存：${preview(tree)}`)}>保存规则</button></footer><p role="status">{message || '支持最多 5 层条件组，空条件无法保存。'}</p></section>;
}
