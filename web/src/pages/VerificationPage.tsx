import { useEffect, useMemo, useState } from 'react'
import { AlertTriangle, CheckSquare, ClipboardCheck, Copy, RotateCcw, ScanSearch, Sparkles } from 'lucide-react'
import { useToast } from '../components/ToastProvider'
import '../styles/verify-tools.css'
import { buildFixPromptFromScan, scanSpec, type SpecScanIssue } from '../utils/specScanner'
import { B2B_MICROCOPY_STANDARDS, RESCUE_PROMPTS } from '../data/rescuePrompts'
import type { RouteTarget } from './HomePage'

interface CheckItem {
  id: string
  category: string
  label: string
}

const VERIFY_ITEMS: CheckItem[] = [
  { id: 'v1', category: '构建与运行', label: '控制台 JS 报错为 0，所有一级导航与二级标签页切换正常' },
  { id: 'v2', category: '页面减法', label: '内容区未重复大标题，不存在左侧大片留白、右侧孤立按钮的独立行' },
  { id: 'v3', category: '表格规范', label: '操作列无“详情/查看”按钮，外露操作 ≤ 2 个且主次颜色区分明确' },
  { id: 'v4', category: '表格防误触', label: '点击复选框与状态 Switch 不触发行详情抽屉' },
  { id: 'v5', category: '自绘下拉', label: '全站下拉走 .selmenu，在居中弹窗里仍显示在弹窗之上' },
  { id: 'v6', category: 'Esc 逐层关闭', label: '先关闭下拉菜单，再关气泡/弹窗/大屏/最上层抽屉，不连带误关' },
  { id: 'v7', category: '筛选与列表', label: '清空所有筛选后已选条件条零高度隐藏；状态圆点无椭圆拉伸变形' },
  { id: 'v8', category: '图表边界', label: '悬浮柱状图首/中/尾柱子，Tooltip 均完整落在图表区域内' },
  { id: 'v9', category: '动画终点', label: '所有 CSS @keyframes 均显式写齐 from 与 to 终点状态' },
  { id: 'v10', category: '真实口径', label: '界面文案符合真实产品口径，不暴露占位数据说明' }
]

const STORAGE_KEY = 'uiweb-verification-checks'

type View = 'scanner' | 'rescue' | 'checklist'

interface VerificationPageProps {
  onNavigate?: (target: RouteTarget) => void
}

export function VerificationPage({ onNavigate }: VerificationPageProps) {
  const { showToast } = useToast()
  const [view, setView] = useState<View>('scanner')
  const [source, setSource] = useState('')
  const [checkedIds, setCheckedIds] = useState<string[]>([])

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      if (Array.isArray(saved)) setCheckedIds(saved.filter((id): id is string => typeof id === 'string'))
    } catch {
      setCheckedIds([])
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds))
  }, [checkedIds])

  const findings = useMemo<SpecScanIssue[]>(() => scanSpec(source), [source])
  const pct = Math.round((checkedIds.length / VERIFY_ITEMS.length) * 100)

  const toggleItem = (id: string) => setCheckedIds((prev) => prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])
  const resetChecks = () => { setCheckedIds([]); showToast('清单已重置') }
  const copyPrompt = async (text: string, msg: string) => {
    try { await navigator.clipboard.writeText(text); showToast(msg) } catch { showToast('复制失败，请手动复制') }
  }

  return (
    <div className="site-container page-body section-stack">
      <div className="page-hero" style={{ marginBottom: 0 }}>
        <div>
          <span className="page-eyebrow">CODE SCAN · RESCUE PROMPTS · DELIVERY CHECKLIST</span>
          <h1>体检与交付验收</h1>
        </div>

        {onNavigate && (
          <div className="seg" role="tablist" aria-label="规范与验收切换">
            <button
              type="button"
              role="tab"
              aria-selected={false}
              onClick={() => onNavigate({ page: 'rules' })}
            >
              全局铁律
            </button>
            <button type="button" role="tab" aria-selected className="on">
              体检与验收
            </button>
          </div>
        )}
      </div>
      <div className="tabs verify-tabs" role="tablist" aria-label="验收工具视图">
        {([
          ['scanner', '在线代码体检', ScanSearch],
          ['rescue', 'AI 翻车急救包与文案', Sparkles],
          ['checklist', '交付验收清单', ClipboardCheck]
        ] as const).map(([id, label, Icon]) => <button key={id} type="button" role="tab" aria-selected={view === id} className={view === id ? 'on' : ''} onClick={() => setView(id)}><Icon className="i" />{label}</button>)}
      </div>

      {view === 'scanner' && <div className="g2 verify-grid">
        <div className="card"><div className="card-h"><ScanSearch className="i" style={{ color: 'var(--brand)' }} /><h3>粘贴代码，立即检查高频风险</h3></div><div className="card-b section-stack">
          <textarea className="input verify-editor" value={source} onChange={(e) => setSource(e.target.value)} placeholder="粘贴完整静态 HTML，也支持 JSX、TS、CSS 或配置片段…" aria-label="待检查代码" />
          <div className="row" style={{ justifyContent: 'flex-end' }}><button type="button" className="btn sm" onClick={() => setSource('')} disabled={!source}>清空代码</button></div>
        </div></div>
        <div className="card"><div className="card-h" style={{ justifyContent: 'space-between', gap: 8 }}><h3>体检结果</h3><div className="row" style={{ gap: 8 }}><span className="tag brand">{findings.length} 项</span>{findings.length > 0 && <button type="button" className="btn sm" onClick={() => copyPrompt(buildFixPromptFromScan(findings, '当前代码片段'), '定向修复 Prompt 已复制')}><Copy className="i" />复制修复 Prompt</button>}</div></div><div className="card-b section-stack" style={{ gap: 8 }}>{!source.trim() ? <div className="verify-finding ok"><b>等待输入代码</b><span>粘贴组件或样式代码后开始检查。</span></div> : findings.length ? findings.map((f, i) => <div key={`${f.id}-${i}`} className={`verify-finding ${f.severity}`}><div className="row" style={{ justifyContent: 'space-between' }}><b>{f.message}</b><span className="tag">{f.category} · 第 {f.line} 行</span></div><span>{f.suggestion}</span><code>{f.snippet}</code></div>) : <div className="verify-finding ok"><b>基础检查通过</b><span>未发现已配置的高频风险模式。</span></div>}</div></div>
      </div>}

      {view === 'rescue' && <div className="section-stack">
        <div className="card"><div className="card-h"><AlertTriangle className="i" style={{ color: 'var(--warn)' }} /><h3>高频问题急救对照</h3></div><div className="card-b verify-pitfalls">{RESCUE_PROMPTS.map((p) => <div key={p.id} className="verify-pitfall"><b>{p.title}</b><span>{p.tags.join(' · ')}</span><strong>已准备修复指令，可一键复制</strong><button type="button" className="btn sm" onClick={() => copyPrompt(p.prompt, '修复文案已复制')}><Copy className="i" />复制指令</button></div>)}</div></div>
        <div className="card"><div className="card-h"><Sparkles className="i" style={{ color: 'var(--brand)' }} /><h3>B 端微文案标准</h3></div><div className="card-b verify-prompts">{B2B_MICROCOPY_STANDARDS.map((p) => <div key={p.category} className="verify-prompt"><b>{p.category}</b><span>{p.standard}</span><span className="hint">参考：{p.examples.join('、')}</span></div>)}</div></div>
      </div>}

      {view === 'checklist' && <div className="card"><div className="card-h" style={{ justifyContent: 'space-between' }}><div className="row" style={{ gap: 8 }}><CheckSquare className="i" style={{ color: 'var(--brand)' }} /><h3>交付前目视与自动化核对清单</h3></div><div className="row"><span className="tag brand">{checkedIds.length} / {VERIFY_ITEMS.length}（{pct}%）</span><button type="button" className="btn sm" onClick={resetChecks}><RotateCcw className="i" />一键重置</button></div></div><div className="card-b"><div className="prog" style={{ marginTop: 0, marginBottom: 14 }}><i style={{ width: `${pct}%` }} /></div><div className="section-stack" style={{ gap: 8 }}>{VERIFY_ITEMS.map((item) => { const checked = checkedIds.includes(item.id); return <label key={item.id} className={`rule-check-card ${checked ? 'on' : ''}`} style={{ padding: '10px 12px', alignItems: 'center' }}><input type="checkbox" checked={checked} onChange={() => toggleItem(item.id)} /><span className="tag" style={{ height: 20, fontSize: 11 }}>{item.category}</span><span style={{ fontSize: 12.5, color: 'var(--ink)' }}>{item.label}</span></label> })}</div></div></div>}
    </div>
  )
}
