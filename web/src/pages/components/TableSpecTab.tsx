import { useCallback, useEffect, useState } from 'react'
import { MoreHorizontal, X } from 'lucide-react'
import { useEscLayer } from '../../hooks/useEscStack'
import { useToast } from '../../components/ToastProvider'

interface RuleRow {
  id: string
  name: string
  system: string
  status: '待确认' | '处理中' | '已恢复'
  enabled: boolean
  hits: number
  updatedAt: string
}

const INITIAL_ROWS: RuleRow[] = [
  {
    id: 'r1',
    name: '支付网关 5xx 突增告警',
    system: '核心支付系统',
    status: '待确认',
    enabled: true,
    hits: 28,
    updatedAt: '10:14:22'
  },
  {
    id: 'r2',
    name: '订单数据库慢查询超 1,200ms',
    system: '订单交易系统',
    status: '处理中',
    enabled: true,
    hits: 14,
    updatedAt: '09:52:08'
  },
  {
    id: 'r3',
    name: '采集节点心跳延迟阈值预警',
    system: '日志基础设施',
    status: '已恢复',
    enabled: false,
    hits: 3,
    updatedAt: '08:40:15'
  }
]

export function TableVerifyLab() {
  const { showToast } = useToast()

  const [rows, setRows] = useState<RuleRow[]>(INITIAL_ROWS)
  const [checkedIds, setCheckedIds] = useState<string[]>(['r1'])
  const [detailRow, setDetailRow] = useState<RuleRow | null>(null)
  const [drawerShow, setDrawerShow] = useState(false)

  // ··· 溢出菜单状态
  const [menuState, setMenuState] = useState<{
    row: RuleRow
    left: number
    top: number
  } | null>(null)

  // 删除二次确认弹窗
  const [deleteTarget, setDeleteTarget] = useState<RuleRow | null>(null)
  const [modalShow, setModalShow] = useState(false)

  const closeMenu = useCallback(() => setMenuState(null), [])

  const closeDetailDrawer = useCallback(() => {
    setDrawerShow(false)
    window.setTimeout(() => setDetailRow(null), 260)
  }, [])

  const closeDeleteModal = useCallback(() => {
    setModalShow(false)
    window.setTimeout(() => setDeleteTarget(null), 200)
  }, [])

  useEscLayer(Boolean(menuState), { id: 'tra-pop-menu', priority: 70, close: closeMenu })
  useEscLayer(Boolean(deleteTarget), { id: 'tra-delete-modal', priority: 60, close: closeDeleteModal })
  useEscLayer(Boolean(detailRow), { id: 'tra-detail-drawer', priority: 52, close: closeDetailDrawer })

  useEffect(() => {
    if (!menuState) return
    const onDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('.tra-pop') || target.closest('.tra-more')) return
      setMenuState(null)
    }
    const onClosePop = () => setMenuState(null)
    document.addEventListener('mousedown', onDown, true)
    window.addEventListener('speccraft:close-popovers', onClosePop)
    return () => {
      document.removeEventListener('mousedown', onDown, true)
      window.removeEventListener('speccraft:close-popovers', onClosePop)
    }
  }, [menuState])

  const openDetail = (row: RuleRow) => {
    setMenuState(null)
    setDetailRow(row)
    window.setTimeout(() => setDrawerShow(true), 16)
  }

  const openDeleteModal = (row: RuleRow) => {
    setMenuState(null)
    setDeleteTarget(row)
    window.setTimeout(() => setModalShow(true), 16)
  }

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  const toggleEnabled = (id: string) => {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    )
    showToast('已更新策略启停状态')
  }

  const handlePrimaryAction = (row: RuleRow) => {
    setRows((prev) =>
      prev.map((r) =>
        r.id === row.id
          ? {
              ...r,
              status: r.status === '待确认' ? '处理中' : '已恢复'
            }
          : r
      )
    )
    showToast(row.status === '待确认' ? `已确认「${row.name}」` : `已标记「${row.name}」恢复`)
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id))
    showToast(`已删除策略「${deleteTarget.name}」`)
    closeDeleteModal()
  }

  return (
    <div className="section-stack">
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h3>TableRowActions 唯一操作列与防误触验证</h3>
          </div>
          {checkedIds.length > 0 && (
            <div className="row" style={{ gap: 8 }}>
              <span className="tag brand">已选中 {checkedIds.length} 项</span>
              <button
                type="button"
                className="btn sm"
                onClick={() => {
                  showToast(`已批量确认 ${checkedIds.length} 条告警`)
                  setCheckedIds([])
                }}
              >
                批量确认
              </button>
            </div>
          )}
        </div>

        <div className="card-b" style={{ padding: '12px 0 6px' }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{ width: 42 }}>
                    <input
                      type="checkbox"
                      aria-label="全选"
                      checked={rows.length > 0 && checkedIds.length === rows.length}
                      onChange={(e) =>
                        setCheckedIds(e.target.checked ? rows.map((r) => r.id) : [])
                      }
                    />
                  </th>
                  <th>策略名称（点击触发详情）</th>
                  <th>所属系统</th>
                  <th>当前状态</th>
                  <th>启停</th>
                  <th style={{ textAlign: 'right' }}>近 24h 命中</th>
                  <th className="table-actions-head">操作</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const primaryLabel =
                    row.status === '待确认' ? '确认' : row.status === '处理中' ? '恢复' : '复查'
                  return (
                    <tr
                      key={row.id}
                      style={{ cursor: 'pointer' }}
                      onClick={(e) => {
                        const target = e.target as HTMLElement
                        if (
                          target.closest(
                            'input, button, a, .switch, .table-actions-cell'
                          )
                        ) {
                          return
                        }
                        openDetail(row)
                      }}
                    >
                      <td>
                        <input
                          type="checkbox"
                          aria-label={`选择 ${row.name}`}
                          checked={checkedIds.includes(row.id)}
                          onChange={() => toggleCheck(row.id)}
                        />
                      </td>
                      <td>
                        <button
                          type="button"
                          className="table-main-name"
                          onClick={() => openDetail(row)}
                        >
                          {row.name}
                        </button>
                      </td>
                      <td style={{ color: 'var(--ink-2)' }}>{row.system}</td>
                      <td>
                        <span
                          className={`tag ${
                            row.status === '待确认'
                              ? 'err'
                              : row.status === '处理中'
                                ? 'warn'
                                : 'ok'
                          }`}
                        >
                          <i className="d" />
                          <span>{row.status}</span>
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={row.enabled}
                          aria-label={`切换 ${row.name} 启停`}
                          className={`switch ${row.enabled ? 'on' : ''}`}
                          onClick={() => toggleEnabled(row.id)}
                        />
                      </td>
                      <td className="mono" style={{ textAlign: 'right' }}>
                        {row.hits}
                      </td>
                      <td className="table-actions-cell">
                        <div className="table-row-actions">
                          <button
                            type="button"
                            className="tra-action tra-primary"
                            onClick={() => handlePrimaryAction(row)}
                          >
                            {primaryLabel}
                          </button>
                          <button
                            type="button"
                            className="tra-action tra-secondary"
                            onClick={() => showToast(`已复制「${row.name}」配置`)}
                          >
                            复制
                          </button>
                          <button
                            type="button"
                            className="tra-more"
                            aria-label="更多操作"
                            onClick={(e) => {
                              const rect = e.currentTarget.getBoundingClientRect()
                              setMenuState((prev) =>
                                prev?.row.id === row.id
                                  ? null
                                  : {
                                      row,
                                      left: Math.min(rect.right - 144, window.innerWidth - 160),
                                      top: rect.bottom + 6
                                    }
                              )
                            }}
                          >
                            <MoreHorizontal className="i" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ··· 更多操作气泡菜单 */}
      {menuState && (
        <div
          id="pop"
          className="pop tra-pop on"
          style={{ left: `${menuState.left}px`, top: `${menuState.top}px` }}
        >
          <div className="tra-menu">
            <button
              type="button"
              className="tra-action tra-item"
              onClick={() => {
                showToast(`已将「${menuState.row.name}」转派给值班二线`)
                closeMenu()
              }}
            >
              转派处理人
            </button>
            <button
              type="button"
              className="tra-action tra-item"
              onClick={() => {
                showToast(`已静音「${menuState.row.name}」30 分钟`)
                closeMenu()
              }}
            >
              静默 30 分钟
            </button>
            <button
              type="button"
              className="tra-action tra-item tra-danger tra-divider"
              onClick={() => openDeleteModal(menuState.row)}
            >
              删除策略
            </button>
          </div>
        </div>
      )}

      {/* 行详情抽屉 */}
      <div
        className={`scrim ${detailRow ? 'on' : ''} ${drawerShow ? 'show' : ''}`}
        onClick={closeDetailDrawer}
      />
      <aside
        className={`drawer ${detailRow ? 'on is-top' : ''} ${drawerShow ? 'show' : ''}`}
        aria-label="规则详情"
      >
        {detailRow && (
          <>
            <div className="dr-h">
              <h2>{detailRow.name}</h2>
              <span className="tag brand">{detailRow.status}</span>
              <button type="button" className="iconbtn" aria-label="关闭" onClick={closeDetailDrawer}>
                <X className="i" />
              </button>
            </div>
            <div className="dr-b">
              <dl className="kv">
                <dt>所属系统</dt>
                <dd>{detailRow.system}</dd>
                <dt>启停状态</dt>
                <dd>{detailRow.enabled ? '已开启' : '已停用'}</dd>
                <dt>近 24h 命中</dt>
                <dd className="mono">{detailRow.hits} 次</dd>
                <dt>最近更新</dt>
                <dd className="mono">{detailRow.updatedAt}</dd>
              </dl>
            </div>
            <div className="dr-f">
              <button type="button" className="btn" onClick={closeDetailDrawer}>
                关闭
              </button>
            </div>
          </>
        )}
      </aside>

      {/* 危险删除二次确认弹窗 */}
      <div className={`modal-wrap ${deleteTarget ? 'on' : ''} ${modalShow ? 'show' : ''}`}>
        <div className="modal" role="dialog" aria-modal="true" aria-label="删除确认">
          <div className="mh">
            <div>
              <h2>确认删除告警策略？</h2>
              <p>删除「{deleteTarget?.name}」后将立即停止触发通知，该操作不可恢复。</p>
            </div>
          </div>
          <div className="mf">
            <button type="button" className="btn" onClick={closeDeleteModal}>
              取消
            </button>
            <button type="button" className="btn danger solid" onClick={confirmDelete}>
              确认删除
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
