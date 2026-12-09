import { useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  MoreHorizontal,
  ShieldCheck,
  Sparkles,
  Terminal,
  X
} from 'lucide-react'
import { getAccentPreset, getStyleById, STYLE_THEMES } from '../data/styles'
import { CustomSelect } from './CustomSelect'
import { useEscLayer } from '../hooks/useEscStack'
import { useToast } from './ToastProvider'
import type { RouteTarget } from '../pages/HomePage'

interface AiEngineCompareStageProps {
  styleId: string
  accentId: string
  onSelectStyle: (id: string) => void
  onSelectAccent: (accentId: string) => void
  onNavigate: (target: RouteTarget) => void
}

interface ChangeTicket {
  id: string
  title: string
  env: '生产环境' | '预发环境'
  status: '待审批' | '灰度中' | '已发布'
  owner: string
  window: string
  risk: string
}

const CHANGE_TICKETS: ChangeTicket[] = [
  {
    id: 'CHG-2026-0912',
    title: '支付网关 · 银联渠道重试退避阈值热更新',
    env: '生产环境',
    status: '待审批',
    owner: '林致远',
    window: '12/09 20:00',
    risk: '中风险'
  },
  {
    id: 'CHG-2026-0915',
    title: '订单履约 · 异步库存锁超时由 12s 调优至 8s',
    env: '生产环境',
    status: '灰度中',
    owner: '陈思琪',
    window: '12/09 18:30',
    risk: '低风险'
  },
  {
    id: 'CHG-2026-0918',
    title: '统一风控 · 限流规则集 v2.4.1 全集群生效',
    env: '预发环境',
    status: '已发布',
    owner: '周明哲',
    window: '12/09 14:15',
    risk: '低风险'
  }
]

function shortStyleLabel(name: string): string {
  return name.includes(' · ') ? name.split(' · ')[1] : name
}

export function AiEngineCompareStage({
  styleId,
  accentId,
  onSelectStyle,
  onSelectAccent,
  onNavigate
}: AiEngineCompareStageProps) {
  const { showToast } = useToast()
  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)

  // Left (bad) interactive failure state
  const [badSelected, setBadSelected] = useState<string[]>([])
  const [badMisclickAlert, setBadMisclickAlert] = useState<string | null>(null)
  const [badNativeSelect, setBadNativeSelect] = useState('all')

  // Right (SpecCraft compliant) state
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [goodSelected, setGoodSelected] = useState<string[]>([])
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [activeTicket, setActiveTicket] = useState<ChangeTicket | null>(null)
  const [copiedCli, setCopiedCli] = useState(false)

  useEscLayer(Boolean(activeTicket), {
    id: 'home-compare-drawer',
    priority: 52,
    close: () => setActiveTicket(null)
  })

  useEscLayer(Boolean(openMenuId), {
    id: 'home-compare-popover',
    priority: 62,
    close: () => setOpenMenuId(null)
  })

  const filteredTickets = CHANGE_TICKETS.filter((item) =>
    statusFilter === 'all' ? true : item.status === statusFilter
  )

  const cliCmd = `npx speccraft init . --style ${activeStyle.id} --template list-detail-workbench && speccraft audit src/index.html --runtime --json`

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCmd)
      setCopiedCli(true)
      showToast(`已复制 ${activeStyle.name} 一键创建与审计命令`)
      window.setTimeout(() => setCopiedCli(false), 1800)
    } catch {
      showToast('复制失败，请手动选中命令复制')
    }
  }

  const toggleBadCheck = (id: string) => {
    setBadSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    setBadMisclickAlert(`误触发了整行点击事件：刚勾选 ${id} 复选框，详情抽屉却被意外打开（违反 R023）。`)
  }

  const toggleGoodCheck = (id: string) => {
    setGoodSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const scrollToAgentSetup = () => {
    const el = document.getElementById('ai-setup-section')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      onNavigate({ page: 'builder' })
    }
  }

  return (
    <section className="ed-section" aria-label="普通 AI 直出 vs SpecCraft 引擎对比">
      <div className="ed-section-head">
        <div>
          <span className="ed-eyebrow">AI ENGINE SHOWCASE · REAL RUNTIME CONTRAST</span>
          <h2>普通 AI 直出（翻车态）vs SpecCraft 引擎生成（成品态）</h2>
          <p className="ed-sub">
            同屏对比真实业务场景「研发变更审批与发布台」，点击左侧复选框或切换下方 15 套皮肤即可现场验证差异。
          </p>
        </div>

        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="btn sm" onClick={handleCopyCli}>
            {copiedCli ? <Check className="i" /> : <Terminal className="i" />}
            <span>{copiedCli ? '已复制 CLI 命令' : `复制 npx speccraft init`}</span>
          </button>
          <button type="button" className="btn primary sm" onClick={scrollToAgentSetup}>
            <Sparkles className="i" />
            <span>让本地 Agent 一键安装 Skill</span>
          </button>
        </div>
      </div>

      {/* Inline 15-style + Accent sync bar */}
      <div className="sc-compare-bar">
        <div className="sc-compare-styles" role="group" aria-label="对比区实时切换 15 套风格">
          {STYLE_THEMES.map((theme) => {
            const on = theme.id === activeStyle.id
            return (
              <button
                key={theme.id}
                type="button"
                className={`home-theme-pill ${on ? 'on' : ''}`}
                title={theme.name}
                onClick={() => onSelectStyle(theme.id)}
              >
                <span className="home-theme-swatch" style={{ background: theme.previewPalette.brand }} />
                <span>{shortStyleLabel(theme.name)}</span>
              </button>
            )
          })}
        </div>

        {activeStyle.accentPresets.length > 1 && (
          <div className="row" style={{ gap: 8, flex: 'none' }}>
            <span className="hint" style={{ fontSize: 11.5 }}>主题色</span>
            <span className="accent-dots">
              {activeStyle.accentPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  title={preset.name}
                  aria-label={`对比区切换主题色 ${preset.name}`}
                  className={`accent-dot ${preset.id === activeAccent.id ? 'on' : ''}`}
                  style={{ background: preset.brand }}
                  onClick={() => onSelectAccent(preset.id)}
                />
              ))}
            </span>
          </div>
        )}
      </div>

      <div className="sc-compare-grid">
        {/* Left: Deliberately broken AI output */}
        <article className="sc-compare-pane is-bad">
          <div className="sc-compare-pane-head">
            <div className="row" style={{ gap: 8 }}>
              <AlertTriangle className="i" style={{ color: 'var(--error)' }} />
              <b>普通 AI 直接生成 · 翻车态</b>
            </div>
            <span className="tag err mono">6 项规范违规</span>
          </div>

          <div className="sc-bad-canvas">
            <div className="sc-bad-banner">
              当前为原型演示环境，以下均为模拟数据（TODO：待接真实接口，敬请期待）
            </div>

            <div className="sc-bad-header">
              <div>
                <h3 style={{ margin: 0, fontSize: 15, color: '#111827' }}>研发变更管理工作台</h3>
                <div style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>
                  研发变更管理 · 在这里您可以管理所有发布记录
                </div>
              </div>
              <select
                aria-label="翻车示例原生下拉框"
                className="sc-bad-native-select"
                value={badNativeSelect}
                onChange={(e) => setBadNativeSelect(e.target.value)}
              >
                <option value="all">全部状态（原生 select）</option>
                <option value="pending">待审批</option>
              </select>
            </div>

            {/* Always occupies dead 32px height even with 0 active filters */}
            <div className="sc-bad-empty-filter">已选筛选条件：暂无（空白占位未收起）</div>

            <div className="sc-bad-table-wrap">
              <table className="sc-bad-table">
                <thead>
                  <tr>
                    <th style={{ width: 28 }} />
                    <th>变更单标题</th>
                    <th>负责人</th>
                    <th>操作列（外露过多）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr onClick={() => setBadMisclickAlert('整行绑定了无过滤的 click，查看详情被反复触发。')}>
                    <td>
                      <input
                        type="checkbox"
                        aria-label="模拟违规行复选框"
                        checked={badSelected.includes('Test1')}
                        onChange={() => toggleBadCheck('Test1')}
                      />
                    </td>
                    <td>
                      <span style={{ color: '#2563eb', fontWeight: 600 }}>Test 1 · 发布单</span>
                      <div style={{ fontSize: 11, color: '#9ca3af' }}>备注：null · 2026-12-09T09:00:00Z</div>
                    </td>
                    <td>张三</td>
                    <td>
                      <div className="sc-bad-btn-row">
                        <button type="button">查看详情</button>
                        <button type="button">审批</button>
                        <button type="button">编辑</button>
                        <button type="button">删除</button>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input
                        type="checkbox"
                        aria-label="模拟违规第二行复选框"
                        checked={badSelected.includes('Demo2')}
                        onChange={() => toggleBadCheck('Demo2')}
                      />
                    </td>
                    <td>
                      <span>**限流策略** `v1.0`</span>
                      <div style={{ fontSize: 11, color: '#9ca3af' }}>状态：PENDING_APPROVAL</div>
                    </td>
                    <td>李四</td>
                    <td>
                      <div className="sc-bad-btn-row">
                        <button type="button">查看</button>
                        <button type="button">复制</button>
                        <button type="button">回滚</button>
                        <button type="button">更多</button>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {badMisclickAlert && (
              <div className="sc-bad-toast">
                <span>{badMisclickAlert}</span>
                <button type="button" onClick={() => setBadMisclickAlert(null)}>
                  关闭
                </button>
              </div>
            )}

            <ul className="sc-compare-notes is-err">
              <li>写死 `#FFFFFF` 浅色卡片（切换暗黑风格立即刺眼对比崩坏 · R046）</li>
              <li>出现「原型演示 / 模拟数据 / 张三 / null / **Markdown**」占位文案（R001/R004/R017）</li>
              <li>原生 `&lt;select&gt;`、操作列外露 4 个按钮带「查看详情」、勾选复选框误弹详情（R018/R019/R023/R073）</li>
            </ul>
          </div>
        </article>

        {/* Right: SpecCraft compliant runtime interactive output */}
        <article className="sc-compare-pane is-good">
          <div className="sc-compare-pane-head">
            <div className="row" style={{ gap: 8 }}>
              <ShieldCheck className="i" style={{ color: 'var(--ok)' }} />
              <b>SpecCraft 引擎生成 · {activeStyle.name}</b>
            </div>
            <span className="tag ok mono">speccraft audit · 0 error</span>
          </div>

          <div className="sc-good-canvas">
            <div className="sc-good-toolbar">
              <div className="row" style={{ gap: 8, minWidth: 0 }}>
                <h3 style={{ margin: 0, fontSize: 15 }}>研发变更审批与发布台</h3>
                <span className="tag brand mono">{filteredTickets.length} 项变更</span>
              </div>

              <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                <CustomSelect
                  ariaLabel="按审批状态筛选变更单"
                  value={statusFilter}
                  onChange={setStatusFilter}
                  options={[
                    { value: 'all', label: '全部状态' },
                    { value: '待审批', label: '待审批' },
                    { value: '灰度中', label: '灰度中' },
                    { value: '已发布', label: '已发布' }
                  ]}
                />
                {goodSelected.length > 0 && (
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => {
                      showToast(`已批量通过 ${goodSelected.length} 项变更校验`)
                      setGoodSelected([])
                    }}
                  >
                    批量通过 ({goodSelected.length})
                  </button>
                )}
              </div>
            </div>

            {/* R037: zero-height when statusFilter === 'all' */}
            {statusFilter !== 'all' && (
              <div className="sc-good-active-filters" data-sc-active-filters>
                <span className="tag brand">
                  状态：{statusFilter}
                  <button
                    type="button"
                    aria-label="清除状态筛选"
                    className="sc-chip-x"
                    onClick={() => setStatusFilter('all')}
                  >
                    <X style={{ width: 11, height: 11 }} />
                  </button>
                </span>
              </div>
            )}

            <div className="sc-good-table-wrap">
              <table className="tbl" data-sc-table>
                <thead>
                  <tr>
                    <th style={{ width: 32 }} />
                    <th>变更单号与摘要</th>
                    <th>状态</th>
                    <th>负责人</th>
                    <th style={{ textAlign: 'right' }}>发布窗口</th>
                    <th style={{ textAlign: 'right' }}>操作</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTickets.map((ticket) => {
                    const checked = goodSelected.includes(ticket.id)
                    const menuOpen = openMenuId === ticket.id
                    return (
                      <tr
                        key={ticket.id}
                        data-sc-row-trigger
                        onClick={(e) => {
                          const target = e.target as HTMLElement
                          if (
                            target.closest(
                              'input, button, a, label, [data-sc-no-row-click], [data-sc-row-actions]'
                            )
                          ) {
                            return
                          }
                          setOpenMenuId(null)
                          setActiveTicket(ticket)
                        }}
                      >
                        <td data-sc-no-row-click>
                          <input
                            type="checkbox"
                            aria-label={`选择 ${ticket.id}`}
                            checked={checked}
                            onChange={() => toggleGoodCheck(ticket.id)}
                          />
                        </td>
                        <td>
                          <button
                            type="button"
                            className="sc-good-title-btn"
                            onClick={() => setActiveTicket(ticket)}
                          >
                            {ticket.title}
                          </button>
                          <div className="mono hint" style={{ fontSize: 11.5 }}>
                            {ticket.id} · {ticket.env}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`tag ${
                              ticket.status === '待审批'
                                ? 'warn'
                                : ticket.status === '灰度中'
                                ? 'brand'
                                : 'ok'
                            }`}
                          >
                            <i className="sc-good-dot" data-sc-dot />
                            <span>{ticket.status}</span>
                          </span>
                        </td>
                        <td>{ticket.owner}</td>
                        <td className="mono" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                          {ticket.window}
                        </td>
                        <td style={{ textAlign: 'right' }} data-sc-row-actions>
                          <div className="row" style={{ justifyContent: 'flex-end', gap: 4, position: 'relative' }}>
                            <button
                              type="button"
                              className="btn ghost sm"
                              style={{ color: 'var(--brand-d)', fontWeight: 600 }}
                              onClick={() => showToast(`已批准 ${ticket.id} 发布`)}
                            >
                              {ticket.status === '待审批' ? '批准' : '验证'}
                            </button>
                            <button
                              type="button"
                              className="btn ghost sm"
                              onClick={() => showToast(`已复制发布清单 ${ticket.id}`)}
                            >
                              复制单号
                            </button>
                            <button
                              type="button"
                              className="iconbtn"
                              aria-label={`更多操作 ${ticket.id}`}
                              title="更多操作"
                              onClick={() => setOpenMenuId(menuOpen ? null : ticket.id)}
                            >
                              <MoreHorizontal style={{ width: 14, height: 14 }} />
                            </button>
                            {menuOpen && (
                              <div className="sc-good-popover" role="menu" data-sc-layer="popover">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOpenMenuId(null)
                                    showToast(`已生成 ${ticket.id} 灰度回滚预案`)
                                  }}
                                >
                                  回滚预案
                                </button>
                                <button
                                  type="button"
                                  style={{ color: 'var(--error)' }}
                                  onClick={() => {
                                    setOpenMenuId(null)
                                    showToast(`已拦截 ${ticket.id} 变更窗口`)
                                  }}
                                >
                                  终止发布
                                </button>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {activeTicket && (
              <div className="sc-good-inline-drawer is-top" role="region" aria-label="变更审批详情">
                <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                  <div className="row" style={{ gap: 8, minWidth: 0 }}>
                    <CheckCircle2 className="i" style={{ color: 'var(--brand)', flex: 'none' }} />
                    <b style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {activeTicket.id} · {activeTicket.title}
                    </b>
                  </div>
                  <button
                    type="button"
                    className="iconbtn"
                    aria-label="关闭详情面板"
                    title="关闭（支持 Esc）"
                    onClick={() => setActiveTicket(null)}
                  >
                    <X style={{ width: 14, height: 14 }} />
                  </button>
                </div>
                <div className="sc-good-kv">
                  <span>负责人：{activeTicket.owner}</span>
                  <span>发布窗口：{activeTicket.window}</span>
                  <span>评估等级：{activeTicket.risk}</span>
                </div>
              </div>
            )}

            <ul className="sc-compare-notes is-ok">
              <li>全量语义 CSS Token 驱动：一键切换 15 套皮肤与暗黑风格零破绽（R046）</li>
              <li>自绘 `CustomSelect` 浮层 + 无筛选条件零高度收敛 + 复选框点击防误触（R023/R037/R073）</li>
              <li>操作列严格收敛「1 主 + 1 次 + ···」与 Esc 优先级栈，通过 `speccraft audit --runtime`（R018/R019/R072）</li>
            </ul>
          </div>
        </article>
      </div>

      <div className="sc-compare-footer">
        <span className="hint" style={{ fontSize: 12.5 }}>
          线上站点同时挂载机器可读 Registry：
          <a href="./registry/manifest.json" target="_blank" rel="noreferrer" className="ed-link" style={{ marginLeft: 8 }}>
            /registry/manifest.json
          </a>
          <a href="./llms.txt" target="_blank" rel="noreferrer" className="ed-link" style={{ marginLeft: 12 }}>
            /llms.txt
          </a>
        </span>
        <button
          type="button"
          className="ed-link"
          onClick={() => onNavigate({ page: 'verify' })}
        >
          <span>查看静态与真机自动化验收能力</span>
          <ArrowRight style={{ width: 13, height: 13 }} />
        </button>
      </div>
    </section>
  )
}
