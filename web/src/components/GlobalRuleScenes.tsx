import { useId, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react'
import {
  Check, CheckCircle2, ChevronDown, ChevronRight, Copy, Eye, EyeOff,
  FileText, HelpCircle, Inbox, LayoutGrid, Loader2, MoreHorizontal, MousePointer2,
  Search, Send, Settings, ShieldAlert, Square, Trash2, Upload, X, XCircle
} from 'lucide-react'
import type { GlobalRuleItem } from '../data/globalRules'
import { CustomSelect } from './CustomSelect'
import '../styles/global-rule-scenes.css'

type SceneProps = { good: boolean }
type Scene = ComponentType<SceneProps>

function Action({ children, tone = '', onClick, disabled = false, title }: {
  children: ReactNode; tone?: string; onClick?: () => void; disabled?: boolean; title?: string
}) {
  const className = `grv-btn ${tone}`
  return onClick
    ? <button type="button" className={className} onClick={onClick} disabled={disabled} title={title}>{children}</button>
    : <span className={`${className}${disabled ? ' muted' : ''}`} title={title}>{children}</span>
}
function Row({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div className="grv-row" style={style}>{children}</div>
}
function Panel({ children, title }: { children: ReactNode; title?: ReactNode }) {
  return <div className="grv-panel">{title && <div className="grv-head">{title}</div>}<div className="grv-body">{children}</div></div>
}
function Field({ label, value = '', placeholder, disabled, error, style }: {
  label: string; value?: string; placeholder?: string; disabled?: boolean; error?: string; style?: CSSProperties
}) {
  return <label className="grv-field" style={style}><span>{label}</span><input aria-label={label} value={value} placeholder={placeholder} readOnly disabled={disabled} className={error ? 'invalid' : ''} />{error && <small className="grv-error">{error}</small>}</label>
}
function Tag({ children, tone = 'brand' }: { children: ReactNode; tone?: string }) {
  return <span className={`grv-tag ${tone}`}>{children}</span>
}
function Table({ headers = ['策略名称', '状态'], rows, className = '' }: {
  headers?: ReactNode[]; rows: ReactNode[][]; className?: string
}) {
  return <div className="grv-table-wrap"><table className={`grv-table ${className}`}><thead><tr>{headers.map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody></table></div>
}
function Toggle({ initial = true, onChange }: { initial?: boolean; onChange?: (on: boolean) => void }) {
  const [on, setOn] = useState(initial)
  return <button type="button" role="switch" aria-label="启用策略" aria-checked={on} className={`grv-switch ${on ? 'on' : ''}`} onClick={() => { setOn(!on); onChange?.(!on) }}><span /></button>
}
function Empty({ good, filtered = true }: { good: boolean; filtered?: boolean }) {
  const [reset, setReset] = useState(false)
  if (reset) return <Table rows={[[<b>华东限流策略</b>, <Tag>已启用</Tag>]]} />
  return <div className={`grv-empty ${good ? '' : 'bare'}`}>{good ? <><Inbox /><b>{filtered ? '未找到匹配的策略' : '还没有策略'}</b><small>{filtered ? '当前状态与时间条件下无匹配项' : '新建第一条策略，开始配置流转规则'}</small><Action tone="primary" onClick={() => setReset(true)}>{filtered ? '重置筛选' : '新建策略'}</Action></> : '暂无数据'}</div>
}
function Menu({ danger = true }: { danger?: boolean }) {
  return <div className="grv-menu"><span>复制策略</span><span>导出配置</span>{danger && <span className="grv-danger-item">删除策略</span>}</div>
}
function Actions({ good }: SceneProps) {
  const [open, setOpen] = useState(false)
  return <div className="grv-actions"><Action tone={good ? 'text-brand' : 'primary'}>发布</Action><Action tone={good ? '' : 'primary'}>编辑</Action>{good ? <><Action title="更多操作" onClick={() => setOpen(!open)}><MoreHorizontal /></Action>{open && <Menu />}</> : <><Action tone="primary">导出</Action><Action tone="primary">删除</Action></>}</div>
}
function Kpi({ label, value, children }: { label: ReactNode; value: string; children?: ReactNode }) {
  return <div className="grv-kpi"><small>{label}</small><strong>{value}</strong>{children}</div>
}
function Window({ children, title = '策略配置', footer, className = '' }: {
  children: ReactNode; title?: string; footer?: ReactNode; className?: string
}) {
  return <div className={`grv-window ${className}`}><div className="grv-head"><b>{title}</b><X /></div><div className="grv-window-body">{children}</div>{footer && <div className="grv-window-foot">{footer}</div>}</div>
}
function Bars({ good = true, values = [42, 70, 55, 83, 64], ticks = true }: { good?: boolean; values?: number[]; ticks?: boolean }) {
  return <div className="grv-chart"><div className="grv-y-axis"><span>100</span><span>50</span><span>0</span></div><div className="grv-plot">{values.map((v, i) => <div key={i} className="grv-bar-col"><div className="grv-bar" style={{ height: `${v}%`, background: !good && i === 2 ? 'var(--error)' : undefined }} title={`${i * 6}:00 · ${v} 单`} />{ticks && <small>{String(i * 6).padStart(2, '0')}:00</small>}</div>)}</div></div>
}
function Fold({ good, summary = false }: SceneProps & { summary?: boolean }) {
  const [active, setActive] = useState(good ? -1 : 0)
  return <div className="grv-stack">{['通知渠道', '升级策略', '外部集成'].map((name, i) => <div className="grv-fold" key={name}><button type="button" onClick={() => setActive(active === i ? -1 : i)}><ChevronRight className={active === i ? 'rotated' : ''} /><b>{name}</b>{good && summary && <small>{i === 0 ? '已配 3 个通道' : '默认配置'}</small>}</button>{(active === i || !good) && <div className="grv-fold-content"><Tag>邮件</Tag><Tag>站内信</Tag><Field label="通知人" value="陈思远" /></div>}</div>)}</div>
}
function Sensitive({ good }: SceneProps) {
  const [shown, setShown] = useState(false)
  return <Table headers={['联系人', '手机号 / API Key']} rows={[[<b>陈思远</b>, <div className="grv-stack"><Row><span className="grv-mono">{good && !shown ? '138****4920' : '13800134920'}</span>{good && <button type="button" className="grv-icon" title={shown ? '隐藏敏感信息' : '显示敏感信息'} aria-label={shown ? '隐藏敏感信息' : '显示敏感信息'} onClick={() => setShown(!shown)}>{shown ? <EyeOff /> : <Eye />}</button>}</Row><span className="grv-mono">{good && !shown ? 'sk-live-••••8a3f' : 'sk-live-7c92d6f1b4838a3f'}</span></div>]]} />
}
function ClearSearch({ good }: SceneProps) {
  const [term, setTerm] = useState('夜间归档策略')
  return <div className="grv-stack"><div className="grv-search"><Search /><input aria-label="按策略名称筛选" value={term} onChange={e => setTerm(e.target.value)} />{good && term && <button type="button" title="清空搜索" aria-label="清空搜索" onClick={() => setTerm('')}><X /></button>}</div>{term ? <div className="grv-empty"><small>未找到匹配结果</small>{good && <Action onClick={() => setTerm('')}>重置搜索</Action>}</div> : <Table rows={[[<b>华东限流策略</b>, <Tag>已启用</Tag>]]} />}</div>
}
function Conditional({ good }: SceneProps) {
  const [enabled, setEnabled] = useState(false)
  return <Panel title={<Row><b>自动升级</b><Toggle initial={false} onChange={setEnabled} /></Row>}>{(enabled || !good) && <div className="grv-two"><Field label="升级延迟（分钟）" value="15" disabled={!enabled} /><Field label="升级对象" value="值班负责人" disabled={!enabled} /></div>}</Panel>
}
function NumberBounds({ good }: SceneProps) {
  const [value, setValue] = useState(good ? 0 : -5)
  return <div className="grv-stack"><span>重试次数</span><div className="grv-stepper"><button type="button" aria-label="减少重试次数" disabled={good && value <= 0} onClick={() => setValue(value - 1)}>−</button><input aria-label="重试次数" type="number" min={good ? 0 : undefined} max={good ? 5 : undefined} value={value} onChange={e => setValue(good ? Math.max(0, Math.min(5, Number(e.target.value))) : Number(e.target.value))} /><button type="button" aria-label="增加重试次数" disabled={good && value >= 5} onClick={() => setValue(value + 1)}>+</button></div>{good && <small className="grv-muted">范围 0–5，达到边界即禁用步进按钮</small>}</div>
}
function KeyboardMenu({ good }: SceneProps) {
  const [active, setActive] = useState(1)
  const [selected, setSelected] = useState('')
  const [open, setOpen] = useState(true)
  const options = ['草稿', '待审核', '已发布']
  return <div className="grv-stack" tabIndex={0} aria-label="状态选择键盘演示" onKeyDown={e => {
    if (!good) return
    if (['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Escape', 'Tab'].includes(e.key)) {
      if (e.key !== 'Tab') e.preventDefault()
      if (e.key === 'ArrowDown') setActive((active + 1) % 3)
      if (e.key === 'ArrowUp') setActive((active + 2) % 3)
      if (e.key === 'Enter' || e.key === ' ') { setSelected(options[active]); setOpen(false) }
      if (e.key === 'Escape' || e.key === 'Tab') setOpen(false)
    }
  }}><Action onClick={() => setOpen(!open)}>{selected || '选择状态'}<ChevronDown /></Action>{open && <div className="grv-menu in-flow">{options.map((v, i) => <button type="button" key={v} className={good && active === i ? 'active' : ''} onMouseEnter={() => good && setActive(i)} onClick={() => { setSelected(v); setOpen(false) }}>{v}{good && active === i && <Check />}</button>)}</div>}<Row><kbd>↑</kbd><kbd>↓</kbd><kbd>Enter</kbd><small>{good ? '点击场景后可用键盘操作' : '按键没有高亮反馈'}</small></Row></div>
}
function MenuMutex({ good }: SceneProps) {
  const [open, setOpen] = useState<number[]>(good ? [1] : [0, 1])
  return <div className="grv-stack grv-menu-example">{['华东限流策略', '夜间升级策略'].map((name, i) => <div className="grv-menu-row" key={name}><span>{name}</span><Action title="更多操作" onClick={() => setOpen(open.includes(i) ? open.filter(n => n !== i) : good ? [i] : [...open, i])}><MoreHorizontal /></Action>{open.includes(i) && <Menu danger={false} />}</div>)}</div>
}
function EscLayers({ good }: SceneProps) {
  const [layers, setLayers] = useState(good ? 2 : 0)
  return <div className="grv-stack"><small className="grv-muted">三层浮层按一次 Esc 后</small><div className="grv-viewport">{layers > 0 ? <div className="grv-layer-drawer"><b>策略详情</b>{layers > 1 && <div className="grv-layer-modal"><b>编辑策略</b>{layers > 2 && <div className="grv-menu in-flow"><span>待审核</span><span>已发布</span></div>}</div>}</div> : <div className="grv-empty"><LayoutGrid /><b>返回工作台</b><small>{good ? '所有浮层已逐层关闭' : '下拉、弹窗、抽屉被一起误关'}</small></div>}</div><Action onClick={() => setLayers(layers > 0 ? good ? layers - 1 : 0 : 3)}><kbd>Esc</kbd>{layers ? '模拟再按一次' : '重新打开三层'}</Action></div>
}
function HoverChart({ good }: SceneProps) {
  const [point, setPoint] = useState(2)
  return <div className="grv-line-chart" onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setPoint(Math.max(0, Math.min(4, Math.floor((e.clientX - r.left) / r.width * 5)))) }}><svg viewBox="0 0 300 100" role="img" aria-label={good ? '带准线和高亮点的折线图' : '没有定位锚点的折线图'}><path d="M15 85H285M15 15V85" fill="none" stroke="var(--line)" /><polyline points="20,65 85,42 150,57 215,25 280,38" fill="none" stroke="var(--brand)" strokeWidth="3" />{good && <><line x1={20 + point * 65} y1="12" x2={20 + point * 65} y2="85" stroke="var(--ink-3)" strokeDasharray="3 3" /><circle cx={20 + point * 65} cy={[65, 42, 57, 25, 38][point]} r="5" fill="var(--brand)" stroke="var(--surface)" strokeWidth="2" /></>}</svg><span className="grv-chart-tip">{point * 6}:00 · {[42, 70, 55, 83, 64][point]} 单</span></div>
}

function ControlChoice({ good }: SceneProps) {
  const uid = useId()
  const [timing, setTiming] = useState('立即生效')
  const [owner, setOwner] = useState('陈思远')
  const [query, setQuery] = useState('')
  const [ownerOpen, setOwnerOpen] = useState(false)
  const [sort, setSort] = useState('更新时间降序')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState('20')
  const timings = ['立即生效', '定时生效']
  const owners = ['陈思远', '林知夏']
  const sorts = ['更新时间降序', '名称升序']
  const side = good ? '正确' : '错误'
  const radioGroup = (label: string, values: string[], value: string, onChange: (next: string) => void) => (
    <div className="grv-radio-group" role="radiogroup" aria-label={`${side}示例 · ${label}`}>
      {values.map(option => <label key={option}><input type="radio" name={`${uid}-${label}`} checked={value === option} onChange={() => onChange(option)} />{option}</label>)}
    </div>
  )
  return <div className="grv-choice-demo">
    <Panel title="① 生效方式 · 稳定互斥字段">
      {good ? radioGroup('生效方式', timings, timing, setTiming) : <CustomSelect ariaLabel="错误示例 · 生效方式" size="sm" value={timing} options={timings.map(value => ({ value, label: value }))} onChange={setTiming} />}
      <small className="grv-muted">{good ? '一眼比较，直接选中' : '需先展开，才能看到另一选项'}</small>
    </Panel>
    <Panel title="② 负责人 · 搜索后暂余两项">
      {good ? <div className="grv-stack"><div className="grv-search"><Search /><input aria-label="正确示例 · 搜索负责人" placeholder={`已选 ${owner} · 搜索人员`} value={query} onFocus={() => setOwnerOpen(true)} onChange={e => { setQuery(e.target.value); setOwnerOpen(true) }} onKeyDown={e => {
        if (e.key === 'Escape') setOwnerOpen(false)
        if (e.key === 'Enter') { const first = owners.find(name => name.includes(query)); if (first) { setOwner(first); setOwnerOpen(false); setQuery('') } }
      }} /><button type="button" aria-label="展开负责人候选" aria-expanded={ownerOpen} onClick={() => setOwnerOpen(!ownerOpen)}><ChevronDown /></button></div>{ownerOpen && <div className="grv-menu in-flow">{owners.filter(name => name.includes(query)).map(name => <button type="button" key={name} onClick={() => { setOwner(name); setQuery(''); setOwnerOpen(false) }}>{name}{name === owner && <Check />}</button>)}{!owners.some(name => name.includes(query)) && <span>未找到匹配人员</span>}</div>}</div> : radioGroup('负责人', owners, owner, setOwner)}
      <small className="grv-muted">{good ? '保留搜索入口，不因当前结果少而换型' : '只看当前两项，丢失搜索能力'}</small>
    </Panel>
    <Panel title="③ 列表排序 · 保持工具栏紧凑">
      {good ? <CustomSelect ariaLabel="正确示例 · 排序" size="sm" value={sort} options={sorts.map(value => ({ value, label: value }))} onChange={setSort} /> : radioGroup('排序', sorts, sort, setSort)}
      <small className="grv-muted">{good ? '此处菜单更紧凑，不强行外露' : '外露低频选择，挤占列表工具区'}</small>
    </Panel>
    <Panel title="④ 分页 · 导航不是字段取值">
      {good ? <><div className="grv-pagination-demo"><span>共 60 条</span><button type="button" aria-label="上一页示例" disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button><b aria-live="polite">{page}</b><button type="button" aria-label="下一页示例" disabled={page >= Math.ceil(60 / Number(pageSize))} onClick={() => setPage(page + 1)}>›</button><CustomSelect ariaLabel="正确示例 · 每页条数" size="sm" value={pageSize} options={['20', '50'].map(value => ({ value, label: `${value} 条 / 页` }))} onChange={next => { setPageSize(next); setPage(1) }} /></div></> : radioGroup('页码', ['1', '2', '3'], String(page), next => setPage(Number(next)))}
      <small className="grv-muted">{good ? '保留翻页、边界与每页条数契约' : '改成字段单选后，翻页控制缺失'}</small>
    </Panel>
  </div>
}

// 按稳定规则 ID 显式绑定：每条规则有自己的界面差异，不按分类套通用文字模板。
const SCENES: Record<string, Scene> = {
  'gr-no-filler-emoji': ({ good }) => <Panel title="策略名称"><Field label="名称" value="华东限流策略" />{!good && <><small className="grv-muted">请在这里输入策略的名称</small><div className="grv-redundant">在这里您可以管理全部策略记录，点击下方按钮即可保存。</div></>}<Row><Action tone="primary">保存</Action></Row></Panel>,
  'gr-no-emoji-spam': ({ good }) => <Panel title={<Row>{good ? <LayoutGrid /> : <span className="grv-emoji-mark">★ ✦ ★</span>}<b>{good ? '发布中心' : '闪耀发布中心'}</b></Row>}><Row><Action tone="primary">{good ? <Send /> : '✦'}立即发布</Action><Tag tone="ok">{good ? '已就绪' : '★ 热门推荐 ★'}</Tag></Row></Panel>,
  'gr-real-domain-data': ({ good }) => <Table headers={['订单号', '负责人', '邮箱']} rows={good ? [['#SO-24091', '陈思远', 'siyuan.chen@example.org'], ['#SO-24092', '林知夏', 'zhixia.lin@example.org']] : [['Test 1', '张三', 'abc@xxx.com'], ['Lorem ipsum', '李四', 'test@xxx.com']]} />,
  'gr-no-dev-jargon': ({ good }) => <Panel title="策略详情"><dl className="grv-kv"><dt>{good ? '备注' : 'remark'}</dt><dd>{good ? '—' : 'null'}</dd><dt>{good ? '状态' : 'is_enabled'}</dt><dd>{good ? <Tag tone="warn">待审核</Tag> : 'ACTIVE_PENDING'}</dd></dl><div className="grv-alert error">{good ? '暂时无法连接，请稍后重试' : '500 ECONNREFUSED undefined'}</div></Panel>,
  'gr-no-ai-slop-copy': ({ good }) => <Panel title={good ? '工单管理 · 待处理 14 条' : '工单管理'}>{!good && <div className="grv-marketing">一站式智能赋能<br />打造团队协同极致体验</div>}<Table rows={[[<b>#WO-8812 · 节点扩容审批</b>, <Tag tone="warn">待处理</Tag>]]} /></Panel>,
  'gr-no-dead-buttons': ({ good }) => <Panel title="导出报表"><Row><Action tone="primary">导出 CSV</Action>{!good && <><Action>智能洞察</Action><Action>一键优化</Action></>}</Row><div className={`grv-alert ${good ? 'ok' : 'error'}`}>{good ? <><CheckCircle2 />订单报表.csv 已生成 · 下载</> : <>TODO · 功能开发中，敬请期待</>}</div></Panel>,
  'gr-cross-view-consistency': ({ good }) => <Panel title={good ? '待审核策略' : '待审核策略（12）'}>{!good && <Kpi label="待审核" value="12" />}<Table rows={[[<b>华东限流策略</b>, <Tag tone="warn">待审核</Tag>], [<b>夜间升级策略</b>, <Tag tone="warn">待审核</Tag>]]} /><div className="grv-footer-count">共 {good ? 2 : 8} 条</div></Panel>,
  'gr-no-hardcoded-delta': ({ good }) => <div className="grv-two"><Kpi label="本期履约单" value="1,284">{good ? <small className="grv-muted">上期无样本 · 不展示涨幅</small> : <Tag tone="ok">↑ +18.4%</Tag>}</Kpi><Kpi label="新开仓履约单" value="96">{good ? <small className="grv-muted">上期 80 单 · +20.0%</small> : <Tag tone="ok">↑ +18.4%</Tag>}</Kpi></div>,
  'gr-no-broken-media': ({ good }) => <Table headers={['负责人', '所属团队']} rows={['陈思远', '林知夏'].map(name => [<Row>{good ? <span className="grv-avatar">{name[0]}</span> : <span className="grv-broken"><XCircle /><small>avatar.png</small></span>}{name}</Row>, '华东运营组'])} />,
  'gr-readable-timestamp': ({ good }) => <Table headers={['操作', '时间']} rows={[['发布策略', <time title="2026-12-06 14:30:12" className={good ? 'grv-mono' : 'grv-raw-time'}>{good ? '12-06 14:30' : '2026-12-06T06:30:12.839Z'}</time>], ['变更阈值', <time className="grv-mono">{good ? '12-06 09:05' : '2026-12-06T01:05:03.112Z'}</time>]]} />,
  'gr-consistent-terminology': ({ good }) => <div className="grv-stack"><Row><Action tone="primary">新建策略</Action><ChevronRight /><Tag>{good ? '新建策略' : '添加规则'}</Tag></Row><Window title={good ? '新建策略' : '添加规则'} footer={<Action tone="primary">{good ? '新建策略' : '创建'}</Action>}><Field label={good ? '策略名称' : '规则标题'} value="华东限流" /></Window><small className="grv-feedback">{good ? '策略已新建' : '任务创建成功'}</small></div>,
  'gr-disabled-reason': ({ good }) => <div className="grv-stack"><Row><Action disabled title={good ? '当前策略已归档，不可重复发布' : undefined}>发布策略</Action><Tag>已归档</Tag></Row>{good && <div className="grv-tooltip">当前策略已归档，不可重复发布</div>}</div>,
  'gr-no-fake-affordance': ({ good }) => <div className={`grv-kpi ${good ? '' : 'grv-fake-card'}`}><small>本周履约单 · 纯统计</small><strong>1,284</strong>{!good && <MousePointer2 className="grv-fake-pointer" />}</div>,
  'gr-sensitive-masking': Sensitive,
  'gr-empty-error-actionable': ({ good }) => <Panel title="策略列表"><Empty good={good} /></Panel>,
  'gr-realism-no-raw-markdown': ({ good }) => <Panel title="根因分析">{good ? <p className="grv-body-copy">定位为变更单 <strong>#REL-4812</strong> 将上游 <code className="grv-inline-code">upstream_keepalive_timeout</code> 由 30s 调低至 5s。</p> : <p className="grv-body-copy">定位为变更单 **#REL-4812** 将上游 **`upstream_keepalive_timeout`** 由 30s 调低至 5s。</p>}</Panel>,

  'gr-table-action-budget': ({ good }) => <Table headers={['策略名称', '操作']} rows={[[<b>华东限流</b>, <Actions good={good} />]]} />,
  'gr-table-unified-component': ({ good }) => <div className="grv-stack">{['策略列表', '抽屉内嵌表', '审批记录'].map((title, i) => <Panel key={title} title={title}><Row><b>华东限流</b>{good ? <Actions good /> : <div className={`grv-inconsistent variant-${i}`}><Action tone={i === 0 ? 'primary' : ''}>编辑</Action><Action tone={i === 2 ? 'danger' : ''}>删除</Action></div>}</Row></Panel>)}</div>,
  'gr-table-three-tier-visual': ({ good }) => <Table headers={['策略', '操作']} rows={[[<b>华东限流</b>, <Row><Action tone={good ? 'text-brand' : 'primary'}>发布</Action><Action tone={good ? '' : 'primary'}>编辑</Action><Action><MoreHorizontal /></Action></Row>]]} />,
  'gr-table-no-dup-switch': ({ good }) => <Table headers={['策略', '即时状态', '操作']} rows={[[<b>华东限流</b>, <Toggle />, <Row>{!good && <Action tone="text-brand">停用</Action>}<Action>编辑</Action></Row>]]} />,
  'gr-table-row-compact': function RowClick({ good }) {
    const [detail, setDetail] = useState(false)
    const [checked, setChecked] = useState(false)
    return <div className="grv-stack"><div className="grv-click-row" onClick={() => setDetail(true)}><input type="checkbox" aria-label="选择策略" checked={checked} onClick={e => { if (good) e.stopPropagation() }} onChange={e => setChecked(e.target.checked)} /><b>华东限流策略</b><Tag>已启用</Tag></div>{detail && <div className="grv-alert"><b>策略详情已打开</b><Action onClick={() => setDetail(false)}>关闭</Action></div>}<small className="grv-muted">{good ? '勾选只改变选择；点击名称查看详情' : '勾选复选框也会误弹详情'}</small></div>
  },
  'gr-table-main-name-a11y': ({ good }) => <Table headers={['策略名称', '操作']} rows={[[good ? <button type="button" className="grv-name-button" title="打开策略详情" onClick={e => { e.currentTarget.textContent = '华东限流 · 详情已展开' }}>华东限流策略</button> : <span>华东限流策略</span>, <Row>{good && <kbd>Tab → Enter</kbd>}<Action>编辑</Action></Row>]]} />,
  'gr-table-single-line-ellipsis': ({ good }) => <Table headers={['策略名称', '状态']} rows={[[<div className={good ? 'grv-ellipsis' : 'grv-multiline'} title="华东区域高优先级夜间履约超时升级通知策略">华东区域高优先级夜间履约超时升级通知策略</div>, <Tag>已启用</Tag>], ['每日履约汇总', <Tag>已启用</Tag>]]} />,
  'gr-table-numeric-align': ({ good }) => <Table className={good ? 'numeric-aligned' : 'numeric-misaligned'} headers={['业务', '金额（元）', '成功率']} rows={[["履约一组", '1,111.00', '99.1%'], ['履约二组', '88,888.80', '98.8%'], ['履约三组', '920.00', '97.5%']]} />,
  'gr-table-scroll-no-squash': ({ good }) => good ? <div className="grv-scroll-demo"><Table headers={['选择', '策略名称', '创建时间', '负责人', '操作']} rows={[[<Square />, '华东限流策略', '12-06 14:30', '陈思远', '编辑']]} /><small>↔ 仅表格内横向滚动</small></div> : <div className="grv-squashed"><span>▏</span>{['策略名称', '创建时间', '负责人', '审批状态', '操作'].map(v => <div key={v}>{v}</div>)}</div>,
  'gr-table-tag-nowrap': ({ good }) => <Table headers={['策略', '状态']} rows={[[<b>夜间升级策略</b>, <span className={good ? 'grv-tag ok' : 'grv-tag-broken'}>处理中</span>], ['华东限流策略', <span className={good ? 'grv-tag warn' : 'grv-tag-broken'}>待审核</span>]]} />,
  'gr-table-status-dot-fixed': ({ good }) => <div className="grv-panel grv-body"><Row><span className={good ? 'grv-status-dot' : 'grv-status-dot squashed'} /><span className="grv-ellipsis">华东履约中心 · 跨区域高可用节点监控服务</span><Tag tone="ok">在线</Tag></Row><Row><span className={good ? 'grv-status-dot' : 'grv-status-dot squashed'} />华南节点</Row></div>,
  'gr-table-batch-selection': function Batch({ good }) {
    const [selected, setSelected] = useState(1)
    return <div className="grv-stack">{(!good || selected > 0) && <div className="grv-selection">已选 {good ? selected : 3} 项<Action onClick={() => setSelected(0)}>删除所选</Action></div>}<Table headers={[<span className="grv-checkmark">{good && selected === 1 ? '−' : '✓'}</span>, '策略名称']} rows={['华东限流', '夜间升级'].map((v, i) => [<input type="checkbox" aria-label={`选择${v}`} checked={selected > i} onChange={() => setSelected(selected > i ? i : i + 1)} />, v])} /></div>
  },
  'gr-table-empty-distinction': ({ good }) => good ? <div className="grv-two"><Panel title="策略名称　状态"><Empty good filtered={false} /></Panel><Panel title="策略名称　状态"><Empty good /></Panel></div> : <Empty good={false} />,
  'gr-table-filter-reset-page': ({ good }) => <Panel title={<Row><Tag>状态：待审核</Tag><small>筛选后共 8 条</small></Row>}>{good ? <Table rows={[[<b>华东限流</b>, <Tag tone="warn">待审核</Tag>], ['夜间升级', <Tag tone="warn">待审核</Tag>]]} /> : <Empty good={false} />}<Row><Action>‹</Action><Tag tone={good ? 'brand' : 'error'}>{good ? '第 1 / 1 页' : '第 5 / 1 页'}</Tag><Action>›</Action></Row></Panel>,
  'gr-table-pagination-contract': ({ good }) => <Panel title="策略列表"><Table rows={[[<b>华东限流</b>, <Tag>已启用</Tag>]]} /><Row><small>共 3 条</small>{!good && <><Action>上一页</Action><Tag>1</Tag><Action>2</Action><Action>下一页</Action><Field label="跳转" value="1" /></>}</Row></Panel>,
  'gr-table-sort-indicator': ({ good }) => <Table headers={['策略名称 ↕', <span className={good ? 'grv-brand-text' : ''}>成功率 {good ? '↓' : '↕'}</span>, '更新时间 ↕']} rows={[["华东限流", '99.5%', '14:30'], ['夜间升级', '98.2%', '09:10']]} />,
  'gr-table-copyable-id': function CopyId({ good }) {
    const [copied, setCopied] = useState(false)
    const id = 'ord_92a8f3c0e1246789'
    return <Panel title="订单编号"><Row><span className="grv-mono grv-ellipsis" title={good ? id : undefined}>ord_92a8f3c0e124…</span>{good && <button type="button" className="grv-icon" aria-label="复制订单编号" title="复制完整编号" onClick={() => { void navigator.clipboard.writeText(id).then(() => setCopied(true)) }}>{copied ? <Check /> : <Copy />}</button>}</Row>{copied && <small className="grv-feedback">已复制完整订单编号</small>}</Panel>
  },

  'gr-layout-no-page-per-feature': ({ good }) => <Panel title="工单管理">{!good && <><div className="grv-empty-shell" /><div className="grv-empty-shell short" /></>}<Table rows={[[<b>#WO-8812 · 节点扩容</b>, <Tag tone="warn">待处理</Tag>]]} /></Panel>,
  'gr-layout-nav-restraint': ({ good }) => <div className="grv-app-layout"><nav className={good ? 'grv-nav' : 'grv-nav crowded'}>{(good ? ['总览', '工单', '策略', '报表', '设置'] : ['总览', '待办', '新建工单', '编辑工单', '工单详情', '工单搜索', '策略', '编辑策略', '新建策略', '导出策略', '报表', '报表下载']).map(v => <span key={v}>{v}</span>)}</nav><div className="grv-body"><b>策略管理</b><div className="grv-tabs"><span>全部策略</span><span>待审核</span></div>{good && <div className="grv-inline-drawer"><b>编辑策略</b><Field label="名称" value="华东限流" /></div>}</div></div>,
  'gr-layout-tabs-restraint': ({ good }) => <Panel title="订单管理"><div className="grv-tabs"><span className="active">全部订单</span><span>异常订单</span><span>归档</span></div><div className={good ? 'grv-segment' : 'grv-tabs'}><span className="active">列表</span><span>看板</span></div><Table rows={[[<b>#SO-24091</b>, <Tag>处理中</Tag>]]} /></Panel>,
  'gr-layout-grid-minmax': ({ good }) => <div className={`grv-grid-demo ${good ? '' : 'overflowing'}`}>{['订单接口', '回调配置', '审计日志'].map(v => <div key={v}><b>{v}</b><code className={good ? 'grv-ellipsis' : ''}>https://api.example.org/webhooks/orders/fulfillment</code></div>)}</div>,
  'gr-layout-no-page-x-scroll': ({ good }) => <div className={`grv-page-frame ${good ? '' : 'overflowing'}`}><div className="grv-head">履约工作台</div><div className="grv-body"><div className="grv-local-scroll"><div className="grv-wide-content">策略名称　　负责人　　创建时间　　所属渠道　　重试次数　　状态</div></div>{good && <div className="grv-scroll-track"><span /></div>}</div>{!good && <div className="grv-scroll-track"><span /></div>}</div>,
  'gr-layout-inline-meta-gap': ({ good }) => <Panel title="LOG-01 · 华东节点超时">{good ? <div className="gr-meta-spaced"><span>gateway-east-04</span><span>·</span><span>10:40:12</span><span>·</span><strong>34 次超时 / 3min</strong></div> : <div className="gr-meta-glued"><span>gateway-east-04</span><span>10:40:12</span><strong>34 次超时 / 3min</strong></div>}</Panel>,
  'gr-layout-no-card-nesting': ({ good }) => good ? <Panel title="策略配置"><div className="grv-divided"><b>基本信息</b><Field label="名称" value="华东限流" /></div><div className="grv-divided"><b>通知渠道</b><Tag>站内信</Tag></div></Panel> : <Panel title="策略配置"><Panel title="基本信息"><Panel title="名称配置"><Field label="名称" value="华东限流" /></Panel></Panel></Panel>,
  'gr-layout-semantic-tokens': ({ good }) => <div className="grv-theme-pair">{['light', 'dark'].map(mode => <div key={mode} className={`grv-theme-preview ${mode}`}><small>{mode === 'light' ? '浅色' : '深色'}</small><div className={good ? 'semantic-card' : 'hardcoded-card'}><b>华东限流策略</b><small>负责人 · 陈思远</small><Tag>已启用</Tag></div></div>)}</div>,
  'gr-layout-toolbar-budget': ({ good }) => <Panel title="策略管理"><Row>{good ? <><Action tone="primary">新建策略</Action><Action>导出</Action><Action><MoreHorizontal /></Action></> : ['新建', '导入', '导出', '下载模板', '列设置', '批量发布', '刷新'].map(v => <Action key={v} tone="primary">{v}</Action>)}</Row><Table rows={[[<b>华东限流策略</b>, <Tag>已启用</Tag>]]} /></Panel>,
  'gr-layout-filter-fold': function Filters({ good }) {
    const [open, setOpen] = useState(false)
    return <Panel title="工单列表"><div className="grv-filter-grid">{['关键词', '状态', '时间', ...(!good || open ? ['负责人', '优先级', '渠道', '区域', '标签', '来源'] : [])].map(v => <Field key={v} label={v} placeholder={`选择${v}`} />)}</div>{good && <Action onClick={() => setOpen(!open)}>{open ? '收起条件' : '更多筛选（6）'}<ChevronDown /></Action>}<Table rows={[[<b>#WO-8812</b>, <Tag>处理中</Tag>]]} /></Panel>
  },
  'gr-layout-filter-self-explain': function Chips({ good }) {
    const [state, setState] = useState(true)
    const [time, setTime] = useState(true)
    return <div className="grv-stack"><Row>{state && <Action tone="selected" onClick={() => { setState(false); if (!good) setTime(false) }}>待审核<X /></Action>}{time && <Tag>近 7 天</Tag>}</Row>{!good && <div className="grv-alert">已选择待审核<Action>确认筛选</Action></div>}<Table rows={[[<b>华东限流策略</b>, <Tag tone={state ? 'warn' : 'brand'}>{state ? '待审核' : '已启用'}</Tag>]]} /></div>
  },
  'gr-layout-search-distinction': ({ good }) => <Panel title={<Row><b>履约工作台</b>{good ? <Tag>搜索全部规范 ⌘K</Tag> : <span className="grv-search"><Search />请输入关键词</span>}</Row>}><div className="grv-search"><Search /><span>{good ? '按工单号或负责人筛选' : '请输入关键词'}</span></div><Table rows={[[<b>#WO-8812 · 陈思远</b>, <Tag>待处理</Tag>]]} /></Panel>,
  'gr-layout-search-clearable': ClearSearch,
  'gr-layout-card-foot-align': ({ good }) => <div className={`grv-card-row ${good ? 'aligned' : ''}`}>{['华东履约', '华南跨区域高可用履约中心', '华北履约'].map((v, i) => <div className="grv-small-card" key={v}><b>{v}</b><p>{i === 1 ? '包含跨区域调度与高峰限流策略，保障订单稳定交付。' : '日常履约策略。'}</p><Action>编辑策略</Action></div>)}</div>,
  'gr-layout-sidebar-collapse': ({ good }) => <div className="grv-app-layout"><div className={`grv-icon-rail ${good ? '' : 'leaking'}`}>{[LayoutGrid, FileText, Settings].map((Icon, i) => <div key={i} title={good ? ['总览', '工单管理', '系统设置'][i] : undefined}><Icon />{!good && <span>{['总览', '管理', '设置'][i]}</span>}</div>)}</div><div className="grv-body"><b>工作台</b>{good && <div className="grv-tooltip">系统设置</div>}</div></div>,
  'gr-layout-breadcrumb-scope': ({ good }) => <div className="grv-two"><Panel title="一级列表">{!good && <a className="grv-brand-text">总览 / 当前页</a>}<b>策略管理</b><Table rows={[["华东限流", '已启用']]} /></Panel><Panel title="二级详情"><Row><span className="grv-brand-text">策略列表</span><ChevronRight />{good ? <b>编辑策略</b> : <span className="grv-brand-text">编辑策略</span>}</Row><Field label="名称" value="华东限流" /></Panel></div>,
  'gr-layout-sticky-safe-pad': ({ good }) => <div className={`grv-sticky-demo ${good ? 'safe' : ''}`}><Field label="策略名称" value="华东限流" /><Field label="Webhook 密钥" value="••••8a3f" /><div className="grv-save-bar"><small>有未保存更改</small><Action tone="primary">保存</Action></div></div>,
  'gr-layout-filter-wrap': function FilterToolbarWrapScene({ good }) {
    const [tab, setTab] = useState('全部')
    const [level, setLevel] = useState('全部级别')
    const cats = [
      { label: '全部', count: 106 },
      { label: '禁令', count: 17 },
      { label: '表格', count: 18 },
      { label: '布局', count: 22 }
    ]
    if (!good) {
      return (
        <div className="grv-ft-box bad">
          <div className="grv-ft-bad-pills">
            {['全部 (106)', '禁令与真实感 (17)', '表格与操作列 (18)', '布局与页面减法 (22)'].map((t, i) => (
              <span key={t} className={`grv-ft-pill ${i === 0 ? 'on' : ''}`}>{t}</span>
            ))}
          </div>
          <div className="grv-ft-bad-row2">
            <span className="grv-ft-void">左侧大片留白</span>
            <div className="grv-ft-bad-right">
              <div className="grv-segment"><span className="active">全部</span><span>必须</span></div>
              <span className="grv-ft-search-stub"><Search size={11} />搜索</span>
            </div>
          </div>
        </div>
      )
    }
    return (
      <div className="grv-ft-box good">
        <div className="grv-ft-tabs" role="tablist" aria-label="规则分类示例">
          {cats.map((c) => (
            <button
              key={c.label}
              type="button"
              role="tab"
              aria-selected={tab === c.label}
              className={`grv-ft-tab ${tab === c.label ? 'on' : ''}`}
              onClick={() => setTab(c.label)}
            >
              <span>{c.label}</span>
              <em className="grv-mono">{c.count}</em>
            </button>
          ))}
        </div>
        <div className="grv-ft-bar">
          <span className="grv-ft-search-stub left"><Search size={11} />搜索关键词</span>
          <div className="grv-segment">
            {['全部级别', '必须红线'].map((lv) => (
              <button
                key={lv}
                type="button"
                className={level === lv ? 'active' : ''}
                onClick={() => setLevel(lv)}
              >
                {lv}
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  },
  'gr-layout-cross-page-consistency': function CrossPageConsistencyScene({ good }) {
    const [activePage, setActivePage] = useState<'rules' | 'motions'>('motions')
    return (
      <div className={`grv-consistency-wrap ${good ? 'good' : 'bad'}`}>
        <div className="grv-consistency-nav">
          <div className="grv-segment">
            {([
              ['rules', '规范页 #/rules'],
              ['motions', '动效页 #/motions']
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={activePage === id ? 'active' : ''}
                onClick={() => setActivePage(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <span className={`grv-consistency-badge ${good ? 'ok' : 'err'}`}>
            {good ? '复用唯一公共契约' : '跨页控件割裂'}
          </span>
        </div>

        {!good ? (
          activePage === 'rules' ? (
            <div className="grv-consistency-card">
              <div className="grv-ft-tabs">
                <span className="grv-ft-tab on"><span>全部</span><em className="grv-mono">106</em></span>
                <span className="grv-ft-tab"><span>禁令</span><em className="grv-mono">17</em></span>
                <span className="grv-ft-tab"><span>布局</span><em className="grv-mono">22</em></span>
              </div>
              <div className="grv-ft-bar">
                <span className="grv-ft-search-stub left"><Search size={11} />搜索关键词</span>
                <div className="grv-segment"><span className="active">全部级别</span><span>必须</span></div>
              </div>
            </div>
          ) : (
            <div className="grv-consistency-card">
              <div className="grv-consistency-hero-mismatch">
                <b>动效与质感实验室</b>
                <span className="grv-ft-search-stub"><Search size={11} />页头右上角搜索</span>
              </div>
              <div className="grv-ft-bad-pills">
                {['全部 (24)', '入场与布局 (4)', '卡片与光效 (4)'].map((t, i) => (
                  <span key={t} className={`grv-ft-pill ${i === 0 ? 'on' : ''}`}>{t}</span>
                ))}
              </div>
            </div>
          )
        ) : (
          <div className="grv-consistency-card">
            <div className="grv-ft-tabs">
              {(activePage === 'rules'
                ? [['全部', 106], ['禁令', 17], ['布局', 22]]
                : [['全部', 24], ['入场与布局', 4], ['卡片与光效', 4]]
              ).map(([label, cnt], i) => (
                <span key={String(label)} className={`grv-ft-tab ${i === 0 ? 'on' : ''}`}>
                  <span>{label}</span>
                  <em className="grv-mono">{cnt}</em>
                </span>
              ))}
            </div>
            <div className="grv-ft-bar">
              <span className="grv-ft-search-stub left">
                <Search size={11} />
                {activePage === 'rules' ? '搜索规则关键词' : '搜索动效关键词'}
              </span>
              {activePage === 'rules' ? (
                <div className="grv-segment"><span className="active">全部级别</span><span>必须</span></div>
              ) : (
                <span className="grv-consistency-tag">CatalogFilterBar</span>
              )}
            </div>
          </div>
        )}
      </div>
    )
  },

  'gr-form-control-choice-fit': ControlChoice,
  'gr-form-if-then': ({ good }) => good ? <div className="grv-two"><Panel title="如果 · 触发条件"><Field label="超时阈值（分钟）" value="15" /><Field label="优先级" value="高" /></Panel><Panel title="则 · 执行动作"><Field label="通知渠道" value="站内信" /><Field label="升级对象" value="值班负责人" /></Panel></div> : <Panel title="策略配置"><Field label="超时阈值" value="15" /><Field label="通知渠道" value="站内信" /><Field label="优先级" value="高" /><Field label="升级对象" value="值班负责人" /></Panel>,
  'gr-form-conditional-mount': Conditional,
  'gr-form-progressive': ({ good }) => <div className="grv-stack">{good && <div className="grv-alert">华东限流 · 已启用 · 超时 15 分钟升级</div>}<Fold good={good} summary /></div>,
  'gr-form-mutex-accordion': ({ good }) => <Fold good={good} />,
  'gr-form-single-primary': ({ good }) => <Window title="编辑策略" footer={<Row style={{ width: '100%', justifyContent: good ? 'space-between' : 'flex-end' }}><Action tone={good ? 'quiet' : 'primary'}>清空全部</Action><Row><Action>取消</Action><Action tone="primary">保存并发布</Action></Row></Row>}><Field label="策略名称" value="华东限流" /><Row><small>通知渠道</small><Action tone={good ? '' : 'primary'}>应用配置</Action></Row></Window>,
  'gr-form-inline-validation': ({ good }) => <Window title="新建策略" footer={<Action tone="primary">保存</Action>}>{!good && <div className="grv-alert error">校验失败</div>}<Field label="策略名称" value="A" error={good ? '名称长度需在 2–40 个字之间' : undefined} /><Field label="负责人" value="陈思远" />{good && <small className="grv-brand-text">↑ 已定位到首个错误字段</small>}</Window>,
  'gr-form-reset-on-open': ({ good }) => <Window title="新建策略" footer={<Action tone="primary">新建策略</Action>}><Field label="策略名称" value={good ? '' : '上次编辑的华东限流策略'} placeholder="请输入策略名称" error={good ? undefined : '名称已存在'} /><Field label="负责人" value={good ? '' : '上次编辑人'} placeholder="选择负责人" /></Window>,
  'gr-form-switch-vs-checkbox': ({ good }) => <Window title="通知设置" footer={<Action tone="primary">保存设置</Action>}><Row>{good ? <input type="checkbox" aria-label="站内信通知" defaultChecked /> : <Toggle />}<span>站内信通知</span></Row><Row>{good ? <input type="checkbox" aria-label="邮件通知" defaultChecked /> : <Toggle />}<span>邮件通知</span></Row><small className="grv-muted">保存后生效</small></Window>,
  'gr-form-readonly-desc': ({ good }) => <Panel title="策略详情">{good ? <dl className="grv-kv"><dt>策略名称</dt><dd>华东限流</dd><dt>负责人</dt><dd>陈思远</dd><dt>状态</dt><dd><Tag tone="ok">已启用</Tag></dd><dt>创建时间</dt><dd className="grv-mono">12-06 14:30</dd></dl> : <><Field label="策略名称" value="华东限流" disabled /><Field label="负责人" value="陈思远" disabled /><Field label="状态" value="已启用" disabled /></>}</Panel>,
  'gr-form-dirty-guard': function Dirty({ good }) {
    const [closed, setClosed] = useState(false)
    const [confirm, setConfirm] = useState(good)
    return closed ? <div className="grv-empty"><small>{good ? '更改已放弃' : '误关后输入全部丢失'}</small><Action onClick={() => setClosed(false)}>重新打开</Action></div> : <Window title="编辑策略" footer={<><small>有未保存更改</small><Action onClick={() => good ? setConfirm(true) : setClosed(true)}>关闭</Action><Action tone="primary">保存</Action></>}><Field label="策略名称" value="华东限流 · 已修改" />{confirm && <div className="grv-alert warn"><b>放弃未保存的更改？</b><Action onClick={() => setConfirm(false)}>继续编辑</Action><Action tone="danger" onClick={() => setClosed(true)}>放弃更改</Action></div>}</Window>
  },
  'gr-form-submit-lock': ({ good }) => <Window title="新建策略" footer={good ? <Action tone="primary" disabled><Loader2 />保存中…</Action> : <><Action tone="primary">创建</Action><Tag tone="error">已重复提交 3 次</Tag></>}><Field label="策略名称" value={good ? '华东限流（请求失败后仍保留）' : ''} placeholder="请求失败后内容被清空" />{good && <small className="grv-muted">按钮宽度固定 · 提交中不可再次点击</small>}</Window>,
  'gr-form-post-submit-sync': ({ good }) => <div className="grv-stack"><Table rows={good ? [[<b>华东限流 · 新建</b>, <Tag tone="ok">已保存</Tag>], ['夜间升级', <Tag>已启用</Tag>]] : [['夜间升级', <Tag>已启用</Tag>]]} />{!good && <Window title="新建策略" footer={<Action tone="primary">保存</Action>}><Field label="名称" value="华东限流" /></Window>}<div className="grv-alert ok"><CheckCircle2 />已保存策略配置</div></div>,
  'gr-form-number-bounds': NumberBounds,
  'gr-form-readable-width': ({ good }) => <div className="grv-wide-form"><div style={{ maxWidth: good ? '65%' : undefined }}><Field label="策略名称" value="华东限流" /><Field label="负责人" value="陈思远" /><Action tone="primary">保存配置</Action></div></div>,
  'gr-form-date-presets': function Dates({ good }) {
    const [days, setDays] = useState(7)
    return <div className="grv-stack">{good && <Row>{[1, 7, 30].map(d => <Action key={d} tone={days === d ? 'selected' : ''} onClick={() => setDays(d)}>{d === 1 ? '近 24 小时' : `近 ${d} 天`}</Action>)}</Row>}<div className="grv-two"><Field label="开始日期" value={days === 1 ? '12-06' : days === 7 ? '11-30' : '11-07'} /><Field label="结束日期" value="12-06" /></div><Bars values={days === 1 ? [20, 45, 30, 60, 40] : days === 7 ? [40, 58, 44, 80, 60] : [60, 78, 65, 90, 85]} /></div>
  },
  'gr-form-upload-tags': ({ good }) => <div className="grv-stack"><div className="grv-upload"><Upload /><b>上传附件</b>{good && <small>PDF / PNG · 单文件不超过 10MB</small>}</div><div className="grv-alert error"><FileText />策略说明.pdf · 上传失败{good && <Action>重试</Action>}</div><div className="grv-tag-input"><Tag>高优先级</Tag>{!good && <><Tag>高优先级</Tag><Tag>　</Tag></>}<span className="grv-muted">{good ? '输入标签后按 Enter · 自动去重' : '输入标签'}</span></div></div>,

  'gr-overlay-esc-confirm': EscLayers,
  'gr-overlay-custom-select': ({ good }) => <div className="grv-viewport"><Window className={good ? '' : 'native-dialog'} title={good ? '删除策略' : '此网页显示'} footer={<><Action>取消</Action><Action tone={good ? 'danger' : ''}>确认删除</Action></>}><Row>{good && <ShieldAlert />}<span>{good ? '删除「华东限流策略」后不可恢复。' : '确定吗？'}</span></Row></Window></div>,
  'gr-overlay-select-portal': ({ good }) => <div className="grv-popup-scene"><Window className={good ? 'portal-parent' : 'clipped-parent'} title="编辑策略"><Field label="负责人" value="陈思远" /><div className="grv-menu"><span>陈思远</span><span>林知夏</span><span>周景行</span></div></Window></div>,
  'gr-overlay-select-flip': ({ good }) => <div className={`grv-flip-scene ${good ? 'up' : 'down'}`}><div className="grv-menu"><span>10 条 / 页</span><span>20 条 / 页</span><span>50 条 / 页</span></div><div className="grv-flip-trigger">20 条 / 页<ChevronDown /></div><small className="grv-viewport-edge">视口底部</small></div>,
  'gr-overlay-select-resize': function Resize({ good }) {
    const [open, setOpen] = useState(good)
    return <div className="grv-stack"><Row><Tag>视口 1280 × 800</Tag><Action onClick={() => setOpen(good)}>发送无尺寸变化的 resize</Action></Row>{open ? <div className="grv-menu in-flow"><span>全部状态</span><span>待审核</span><span>已启用</span></div> : <div className="grv-alert error">菜单被空事件误关闭</div>}<Action onClick={() => setOpen(true)}>打开下拉</Action></div>
  },
  'gr-overlay-keyboard-nav': KeyboardMenu,
  'gr-overlay-drawer-istop': ({ good }) => <div className="grv-viewport"><div className={`grv-stacked-drawer back ${good ? '' : 'collapsed'}`}><b>一级详情</b><div className="grv-skeleton" /></div><div className={`grv-stacked-drawer front ${good ? '' : 'collapsed'}`}><b>二级配置{good ? ' · is-top' : ' · .top'}</b>{good && <><Field label="负责人" value="陈思远" /><Action tone="primary">保存配置</Action></>}</div></div>,
  'gr-overlay-modal-scroll': ({ good }) => <div className="grv-modal-viewport"><Window className={good ? 'bounded' : 'unbounded'} title="通知配置" footer={<><Action>取消</Action><Action tone="primary">保存</Action></>}>{['策略名称', '负责人', '通知渠道', '重试次数', '升级对象'].map(v => <Field key={v} label={v} value="已配置" />)}</Window></div>,
  'gr-overlay-danger-confirm': ({ good }) => <Window title={good ? '删除「华东限流策略」？' : '确认操作'} footer={<><Action>取消</Action><Action tone={good ? 'danger' : 'primary'}>{good ? '确认删除' : '确定'}</Action></>}><Row><ShieldAlert /><span>{good ? '删除后策略立即停止生效，相关配置不可恢复。' : '确定要删除吗？'}</span></Row></Window>,
  'gr-overlay-popconfirm': ({ good }) => <div className="grv-popconfirm-scene"><Table headers={['草稿', '操作']} rows={[["夜间升级草稿", <Action><Trash2 /></Action>], ['履约通知草稿', <Action><Trash2 /></Action>]]} />{good ? <div className="grv-popconfirm"><b>删除这条草稿？</b><Row><Action>取消</Action><Action tone="danger">确认</Action></Row></div> : <div className="grv-full-scrim"><Window title="确认删除" footer={<Action tone="danger">删除</Action>}>删除这条草稿？</Window></div>}</div>,
  'gr-overlay-menu-mutex': MenuMutex,
  'gr-overlay-tooltip-pure': ({ good }) => <div className="grv-stack"><Row><HelpCircle /><b>指标口径</b></Row><div className={good ? 'grv-popover' : 'grv-tooltip'}><span>近 7 天已关闭工单 / 全部有效工单</span>{good ? <Action>查看口径文档<ChevronRight /></Action> : <span className="grv-unreachable-link">查看口径文档 →</span>}</div><small className="grv-muted">{good ? '点击打开 Popover · 可移入操作' : '悬浮 Tooltip · 鼠标移入链接即消失'}</small></div>,
  'gr-overlay-iconbtn-a11y': ({ good }) => <div className="grv-target-demo">{[Copy, X, MoreHorizontal].map((Icon, i) => good ? <button key={i} type="button" className="grv-icon measured" aria-label={['复制', '关闭', '更多操作'][i]} title={['复制', '关闭', '更多操作'][i]}><Icon /></button> : <Icon key={i} className="grv-tiny-target" />)}{good && <small>28 × 28 px · title + aria-label</small>}</div>,
  'gr-overlay-focus-scroll': ({ good }) => <div className="grv-stack"><Window title="编辑策略" footer={<><Action>取消</Action><span className={good ? 'grv-focus-ring' : ''}><Action tone="primary">保存</Action></span></>}><Field label="策略名称" value="华东限流" /></Window><Row><kbd>Tab</kbd>{good ? <Tag>焦点可见 · 背景滚动已锁定</Tag> : <small>焦点不可见 · 背景跟随滚动</small>}</Row></div>,
  'gr-overlay-async-toast': function Toast({ good }) {
    const [shown, setShown] = useState(true)
    const [done, setDone] = useState(good)
    return <div className="grv-stack">{shown ? <div className="grv-alert warn"><span>报表生成后保留 7 天</span><button type="button" className="grv-icon" title="关闭提示" aria-label="关闭提示" onClick={() => setShown(false)}><X /></button></div> : !good && <div className="grv-empty-shell" />}<Row><Action onClick={() => setDone(true)}>导出 CSV</Action></Row><Table rows={[["履约报表", '1,284 单']]} />{good && done && <div className="grv-toast"><CheckCircle2 />报表已导出</div>}</div>
  },
  'gr-overlay-motion-safe': function Motion({ good }) {
    const [key, setKey] = useState(0)
    return <div className="grv-stack"><div className="grv-animation-stage"><div key={key} className={good ? 'grv-complete-motion' : 'grv-stuck-motion'}><Window title="策略详情"><b>华东限流</b><Tag tone="ok">已启用</Tag></Window></div>{!good && <span className="grv-animation-ghost">透明起点 · 内容不可见</span>}</div><Row><Action onClick={() => setKey(key + 1)}>重播入场</Action><small>{good ? '0.2s → 可见终态 · both' : '停在透明起点'}</small></Row></div>
  },

  'gr-chart-tooltip-clamped': ({ good }) => <div className={`grv-tooltip-chart ${good ? '' : 'unclamped'}`}><b>每小时履约订单量</b><Bars /><div className="grv-chart-tip">{good ? <><b>华东订单履约</b><span>12-06 18:00</span><strong>1,284 单</strong></> : '1,284'}</div></div>,
  'gr-chart-agg-breakdown': ({ good }) => <div className="grv-stacked-chart"><div className="grv-stacked-bars">{[55, 80, 65, 90].map((v, i) => <div key={i} style={{ height: `${v}%` }}><span /><span /><span /></div>)}</div><div className="grv-chart-tip"><b>华东履约 · 14:00</b>{good && <><Row><span className="grv-legend-dot ok" />成功<span>1,120 单</span></Row><Row><span className="grv-legend-dot warn" />处理中<span>150 单</span></Row><Row><span className="grv-legend-dot error" />超时<span>14 单</span></Row></>}<strong>合计 1,284 单</strong></div></div>,
  'gr-chart-title-unit': ({ good }) => <Panel title={good ? <div className="grv-stack"><b>每小时履约订单量</b><small>最近 24 小时 · 单位：单</small></div> : undefined}><Bars /></Panel>,
  'gr-chart-object-filter': function ObjectFilter({ good }) {
    const [east, setEast] = useState(true)
    return <Panel title={<Row><b>履约订单量</b><Action onClick={() => setEast(!east)}>{east ? '华东节点' : '全部节点'}<ChevronDown /></Action></Row>}><small className="grv-muted">{good && east ? '华东节点' : '全部节点汇总'} · 最近 24 小时</small><Bars values={east ? [25, 45, 32, 65, 40] : [55, 78, 60, 92, 70]} /></Panel>
  },
  'gr-chart-axis-five-ticks': ({ good }) => <div className="grv-stack"><Bars ticks={false} /><div className={`grv-ticks ${good ? '' : 'overcrowded'}`}>{Array.from({ length: good ? 5 : 24 }, (_, i) => <span key={i}>{good ? ['00:00', '06:00', '12:00', '18:00', '23:59'][i] : `12-${String(i + 1).padStart(2, '0')}`}</span>)}</div></div>,
  'gr-chart-zero-baseline': ({ good }) => <div className="grv-stack"><div className="grv-chart"><div className="grv-y-axis">{(good ? ['100%', '50%', '0%'] : ['98.5%', '98.3%', '98.1%']).map(v => <span key={v}>{v}</span>)}</div><div className="grv-plot">{(good ? [98.1, 98.5] : [8, 95]).map((v, i) => <div className="grv-bar-col" key={i}><span>{i ? '98.5%' : '98.1%'}</span><div className="grv-bar" style={{ height: `${v * .78}%` }} /></div>)}</div></div><small className="grv-muted">{good ? '0 起点 · 真实比例' : '截断纵轴 · 夸大小幅差异'}</small></div>,
  'gr-chart-hover-crosshair': HoverChart,
  'gr-chart-semantic-axes': ({ good }) => <div className={`grv-donut-scene ${good ? '' : 'misaligned'}`}><div className="grv-donut"><div><strong>1,284</strong><small>履约总单</small></div></div><div className="grv-legend"><Row><span className="grv-legend-dot ok" />成功 1,120</Row><Row><span className="grv-legend-dot warn" />处理中 150</Row><Row><span className="grv-legend-dot error" />超时 14</Row>{good && <small>成功 · 1,120 单 · 87.2%</small>}</div></div>,
  'gr-chart-topn-rollup': ({ good }) => <div className={`grv-donut-scene ${good ? '' : 'too-many'}`}><div className={`grv-donut ${good ? 'topn' : 'rainbow'}`}><div><strong>{good ? 'Top 6' : '18 类'}</strong><small>来源渠道</small></div></div><div className="grv-legend">{Array.from({ length: good ? 7 : 18 }, (_, i) => <span key={i}>{good && i === 6 ? '其他 · 96' : `渠道 ${i + 1} · ${120 - i * 5}`}</span>)}</div></div>,
  'gr-chart-semantic-colors': ({ good }) => <div className="grv-stack">{['成功', '预警', '失败'].map((v, i) => <Row key={v}><span>{v}</span><div className="grv-progress"><span style={{ width: `${[88, 55, 32][i]}%`, background: good ? ['var(--ok)', 'var(--warn)', 'var(--error)'][i] : ['var(--error)', 'var(--brand)', 'var(--ok)'][i] }} /></div><span>{[88, 55, 32][i]}%</span></Row>)}</div>,
  'gr-chart-delta-precision': ({ good }) => <div className="grv-two"><Kpi label="履约成功率" value={good ? '98.4%' : '98%'}><Tag>+{good ? '1.2%' : '5%'}</Tag>{good && <small>较上周期</small>}</Kpi><Kpi label="准时完成率" value={good ? '97.6%' : '97.6123%'}><Tag>+{good ? '0.8%' : '12.55%'}</Tag>{good && <small>较上周期</small>}</Kpi></div>,
  'gr-chart-empty-state': ({ good }) => <Panel title="渠道履约量 · 近 24 小时">{good ? <Empty good /> : <div className="grv-blank-chart"><div /><span>NaN</span></div>}</Panel>,
  'gr-chart-quota-thresholds': ({ good }) => <div className="grv-stack">{[64, 85, 98].map((v, i) => <div className="grv-stack" key={v}><Row><span>{['计算配额', '内存配额', '存储配额'][i]}</span><b className="grv-mono">{v}%</b>{good && v >= 80 && <Tag tone={v >= 95 ? 'error' : 'warn'}>{v >= 95 ? '即将耗尽' : '接近上限'}</Tag>}</Row><div className="grv-progress"><span style={{ width: `${v}%`, background: good && v >= 80 ? v >= 95 ? 'var(--error)' : 'var(--warn)' : 'var(--brand)' }} /></div></div>)}</div>,
  'gr-chart-metric-definition': ({ good }) => <Kpi label={<Row>故障恢复率{good && <HelpCircle />}</Row>} value="92.4%">{good && <div className="grv-tooltip">近 7 天已关闭工单 / 全部有效工单<br />按单号去重 · 不含已忽略告警</div>}</Kpi>,
  'gr-chart-diff-ai-safety': function AiSafety({ good }) {
    const [stopped, setStopped] = useState(false)
    return <div className="grv-stack">{good ? <><div className="grv-fold"><button type="button"><ChevronRight />已完成分析 · 1.2s</button></div><div className="grv-diff"><div>− 12　重试次数：3</div><div>+ 12　重试次数：5</div></div><div className="grv-confirm-card"><b>是否应用策略变更？</b><input aria-label="补充变更要求" placeholder="补充变更要求（可选）" /><Row><Action>取消</Action><Action tone="primary">确认应用</Action></Row></div></> : <><div className="grv-log">正在分析策略…<br />读取配置…<br />推理阈值…<br />生成执行计划…<br />已直接覆盖生产配置</div><Tag tone="error">未请求确认</Tag></>}<Row><span className="grv-muted">{stopped ? '已停止生成' : '正在生成策略建议…'}</span><Action tone="primary" onClick={good ? () => setStopped(!stopped) : undefined}>{good ? stopped ? <Send /> : <Square /> : <Send />}{good ? stopped ? '重新生成' : '停止生成' : '发送'}</Action></Row></div>
  }
}

export const GLOBAL_RULE_SCENE_IDS = Object.keys(SCENES)
export function hasGlobalRuleScene(id: string) { return Object.hasOwn(SCENES, id) }

export function GlobalRuleSceneComparison({ item }: { item: GlobalRuleItem }) {
  const Demo = SCENES[item.id]
  if (!Demo) return null
  return <div className="gr-compare-grid" data-rule-scene={item.id}>{[false, true].map(good => <div key={String(good)} className={`gr-compare-pane ${good ? 'do' : 'dont'}`}><div className={`gr-pane-badge ${good ? 'do' : 'dont'}`}>{good ? <CheckCircle2 size={14} /> : <XCircle size={14} />}<span>{good ? '正确做法' : '错误做法'}</span></div><p className="gr-pane-caption">{good ? item.doSummary : item.dontSummary}</p><div className="gr-stage-box grv-scene" data-scene-side={good ? 'do' : 'dont'}><Demo good={good} /></div></div>)}</div>
}
