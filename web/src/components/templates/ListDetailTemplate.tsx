import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Check,
  Clock,
  Copy,
  MoreHorizontal,
  Plus,
  Search,
  Trash2,
  UserPlus,
  X
} from 'lucide-react'
import { CustomSelect } from '../CustomSelect'
import { useEscLayer } from '../../hooks/useEscStack'
import { useToast } from '../ToastProvider'

type AlertStatus = '待确认' | '处理中' | '已恢复'

interface AlertRuleRecord {
  id: string
  code: string
  name: string
  system: '核心交易系统' | '支付网关' | '订单中心' | '数据管道'
  severity: 'ERROR' | 'WARN' | 'FATAL'
  status: AlertStatus
  enabled: boolean
  hits24h: number
  owner: string
  updatedAt: string
  condition: string
  channel: string
  history: { time: string; actor: string; action: string }[]
}

const INITIAL_RECORDS: AlertRuleRecord[] = [
  {
    id: 'al-101',
    code: 'ALR-2041',
    name: '支付网关 5xx 错误率突增',
    system: '支付网关',
    severity: 'FATAL',
    status: '待确认',
    enabled: true,
    hits24h: 34,
    owner: '林致远',
    updatedAt: '10:42:18',
    condition: '连续 3 分钟 HTTP 5xx 占比 > 1.5%',
    channel: '企业微信 · 核心值班群 + 电话升级',
    history: [
      { time: '10:42:18', actor: '监控引擎', action: '触发告警，当前 5xx 占比 2.84%' },
      { time: '10:15:02', actor: '林致远', action: '将聚合窗口由 5 分钟调整为 3 分钟' }
    ]
  },
  {
    id: 'al-102',
    code: 'ALR-2038',
    name: '订单主库慢查询响应超 1,200ms',
    system: '订单中心',
    severity: 'ERROR',
    status: '处理中',
    enabled: true,
    hits24h: 19,
    owner: '陈思远',
    updatedAt: '10:18:05',
    condition: '5 分钟 P95 查询耗时 > 1,200ms',
    channel: '企业微信 · DBA 运维群',
    history: [
      { time: '10:21:10', actor: '陈思远', action: '确认告警并开始排查 order_items 联合索引' },
      { time: '10:18:05', actor: '监控引擎', action: '触发告警，P95 达到 1,640ms' }
    ]
  },
  {
    id: 'al-103',
    code: 'ALR-2034',
    name: '清算批次对账延迟超阈值',
    system: '核心交易系统',
    severity: 'ERROR',
    status: '待确认',
    enabled: true,
    hits24h: 12,
    owner: '周明轩',
    updatedAt: '09:56:41',
    condition: '批次完成耗时 > 180 秒',
    channel: '飞书 · 结算告警群',
    history: [
      { time: '09:56:41', actor: '监控引擎', action: '批次 #20261205-09 延迟 214 秒' }
    ]
  },
  {
    id: 'al-104',
    code: 'ALR-2029',
    name: 'Kafka 消费积压超 50,000 条',
    system: '数据管道',
    severity: 'WARN',
    status: '处理中',
    enabled: true,
    hits24h: 8,
    owner: '沈若琳',
    updatedAt: '09:30:12',
    condition: 'consumer_lag 持续 10 分钟 > 50,000',
    channel: '企业微信 · 数据平台群',
    history: [
      { time: '09:35:00', actor: '沈若琳', action: '已扩容 2 个消费者分区实例，积压下降中' }
    ]
  },
  {
    id: 'al-105',
    code: 'ALR-2022',
    name: '结算签名证书 14 天到期预警',
    system: '核心交易系统',
    severity: 'WARN',
    status: '已恢复',
    enabled: false,
    hits24h: 2,
    owner: '林致远',
    updatedAt: '08:14:09',
    condition: 'TLS 证书剩余有效期 < 14 天',
    channel: '邮件 · 安全合规组',
    history: [
      { time: '08:14:09', actor: '林致远', action: '完成证书轮换并标记恢复' }
    ]
  }
]

interface Props {
  narrow?: boolean
}

export function ListDetailTemplate({ narrow = false }: Props) {
  const { showToast } = useToast()

  const [records, setRecords] = useState<AlertRuleRecord[]>(INITIAL_RECORDS)
  const [keyword, setKeyword] = useState('')
  const [systemFilter, setSystemFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [checkedIds, setCheckedIds] = useState<string[]>([])

  const [detailId, setDetailId] = useState<string | null>(null)
  const [drawerShow, setDrawerShow] = useState(false)

  const [menuState, setMenuState] = useState<{
    row: AlertRuleRecord
    left: number
    top: number
  } | null>(null)

  const [deleteTarget, setDeleteTarget] = useState<AlertRuleRecord | null>(null)
  const [deleteModalShow, setDeleteModalShow] = useState(false)

  const [createOpen, setCreateOpen] = useState(false)
  const [createShow, setCreateShow] = useState(false)
  const [newName, setNewName] = useState('')
  const [newSystem, setNewSystem] = useState<AlertRuleRecord['system']>('核心交易系统')
  const [newCondition, setNewCondition] = useState('连续 5 分钟错误率 > 2%')
  const [newError, setNewError] = useState('')

  const detailRow = useMemo(
    () => records.find((r) => r.id === detailId) ?? null,
    [records, detailId]
  )

  const filteredRecords = useMemo(() => {
    const q = keyword.trim().toLowerCase()
    return records.filter((r) => {
      if (systemFilter !== 'all' && r.system !== systemFilter) return false
      if (statusFilter !== 'all' && r.status !== statusFilter) return false
      if (
        q &&
        !r.name.toLowerCase().includes(q) &&
        !r.code.toLowerCase().includes(q) &&
        !r.owner.toLowerCase().includes(q)
      ) {
        return false
      }
      return true
    })
  }, [records, keyword, systemFilter, statusFilter])

  const activeFilters = useMemo(() => {
    const list: { key: 'keyword' | 'system' | 'status'; label: string }[] = []
    if (keyword.trim()) list.push({ key: 'keyword', label: `关键词：${keyword.trim()}` })
    if (systemFilter !== 'all') list.push({ key: 'system', label: `系统：${systemFilter}` })
    if (statusFilter !== 'all') list.push({ key: 'status', label: `状态：${statusFilter}` })
    return list
  }, [keyword, systemFilter, statusFilter])

  const visibleCheckedIds = useMemo(
    () => checkedIds.filter((id) => filteredRecords.some((r) => r.id === id)),
    [checkedIds, filteredRecords]
  )

  const closeMenu = useCallback(() => setMenuState(null), [])

  const closeDrawer = useCallback(() => {
    setDrawerShow(false)
    window.setTimeout(() => setDetailId(null), 240)
  }, [])

  const closeDeleteModal = useCallback(() => {
    setDeleteModalShow(false)
    window.setTimeout(() => setDeleteTarget(null), 200)
  }, [])

  const closeCreateModal = useCallback(() => {
    setCreateShow(false)
    window.setTimeout(() => {
      setCreateOpen(false)
      setNewError('')
    }, 200)
  }, [])

  useEscLayer(Boolean(menuState), { id: 'tpl1-tra-menu', priority: 70, close: closeMenu })
  useEscLayer(Boolean(deleteTarget), { id: 'tpl1-delete-modal', priority: 62, close: closeDeleteModal })
  useEscLayer(createOpen, { id: 'tpl1-create-modal', priority: 61, close: closeCreateModal })
  useEscLayer(Boolean(detailId), { id: 'tpl1-detail-drawer', priority: 53, close: closeDrawer })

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

  const openDetail = (row: AlertRuleRecord) => {
    setMenuState(null)
    setDetailId(row.id)
    window.setTimeout(() => setDrawerShow(true), 16)
  }

  const openDelete = (row: AlertRuleRecord) => {
    setMenuState(null)
    setDeleteTarget(row)
    window.setTimeout(() => setDeleteModalShow(true), 16)
  }

  const openCreate = () => {
    setMenuState(null)
    setNewName('')
    setNewError('')
    setCreateOpen(true)
    window.setTimeout(() => setCreateShow(true), 16)
  }

  const clearOneFilter = (key: 'keyword' | 'system' | 'status') => {
    if (key === 'keyword') setKeyword('')
    if (key === 'system') setSystemFilter('all')
    if (key === 'status') setStatusFilter('all')
  }

  const clearAllFilters = () => {
    setKeyword('')
    setSystemFilter('all')
    setStatusFilter('all')
  }

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const toggleAllVisible = (checked: boolean) => {
    if (checked) {
      setCheckedIds(filteredRecords.map((r) => r.id))
    } else {
      setCheckedIds([])
    }
  }

  const handlePrimaryAction = (row: AlertRuleRecord) => {
    const nextStatus: AlertStatus =
      row.status === '待确认' ? '处理中' : row.status === '处理中' ? '已恢复' : '处理中'
    const actionText =
      row.status === '待确认'
        ? '已确认告警并进入处理中'
        : row.status === '处理中'
          ? '已标记恢复'
          : '已重新发起复查'
    setRecords((prev) =>
      prev.map((item) =>
        item.id === row.id
          ? {
              ...item,
              status: nextStatus,
              updatedAt: '刚刚',
              history: [{ time: '刚刚', actor: '当前值班员', action: actionText }, ...item.history]
            }
          : item
      )
    )
    showToast(`${actionText}：「${row.name}」`)
  }

  const handleDuplicate = (row: AlertRuleRecord) => {
    const copyId = `al-${Date.now().toString().slice(-4)}`
    const copyCode = `ALR-${2050 + records.length}`
    const duplicated: AlertRuleRecord = {
      ...row,
      id: copyId,
      code: copyCode,
      name: `${row.name}（副本）`,
      status: '待确认',
      hits24h: 0,
      updatedAt: '刚刚',
      history: [{ time: '刚刚', actor: '当前值班员', action: `由 ${row.code} 复制创建` }]
    }
    setRecords((prev) => [duplicated, ...prev])
    showToast(`已复制策略并创建 ${copyCode}`)
  }

  const toggleEnabled = (id: string) => {
    setRecords((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item
        const next = !item.enabled
        showToast(`${next ? '已启用' : '已停用'}「${item.name}」`)
        return { ...item, enabled: next }
      })
    )
  }

  const handleBatchAction = (action: 'confirm' | 'disable') => {
    if (visibleCheckedIds.length === 0) return
    if (action === 'confirm') {
      setRecords((prev) =>
        prev.map((item) =>
          visibleCheckedIds.includes(item.id) && item.status === '待确认'
            ? { ...item, status: '处理中', updatedAt: '刚刚' }
            : item
        )
      )
      showToast(`已批量确认 ${visibleCheckedIds.length} 条告警策略`)
    } else {
      setRecords((prev) =>
        prev.map((item) =>
          visibleCheckedIds.includes(item.id) ? { ...item, enabled: false } : item
        )
      )
      showToast(`已批量停用 ${visibleCheckedIds.length} 条告警策略`)
    }
    setCheckedIds([])
  }

  const confirmDelete = () => {
    if (!deleteTarget) return
    setRecords((prev) => prev.filter((r) => r.id !== deleteTarget.id))
    setCheckedIds((prev) => prev.filter((id) => id !== deleteTarget.id))
    if (detailId === deleteTarget.id) closeDrawer()
    showToast(`已删除策略「${deleteTarget.name}」`)
    closeDeleteModal()
  }

  const submitCreate = () => {
    const trimmed = newName.trim()
    if (!trimmed) {
      setNewError('请填写策略名称')
      return
    }
    const created: AlertRuleRecord = {
      id: `al-${Date.now().toString().slice(-4)}`,
      code: `ALR-${2050 + records.length}`,
      name: trimmed,
      system: newSystem,
      severity: 'ERROR',
      status: '待确认',
      enabled: true,
      hits24h: 0,
      owner: '林致远',
      updatedAt: '刚刚',
      condition: newCondition.trim() || '连续 5 分钟异常率 > 2%',
      channel: '企业微信 · 核心值班群',
      history: [{ time: '刚刚', actor: '当前值班员', action: '新建告警策略并启用' }]
    }
    setRecords((prev) => [created, ...prev])
    showToast(`已新建策略「${trimmed}」`)
    closeCreateModal()
  }

  const allVisibleChecked =
    filteredRecords.length > 0 && visibleCheckedIds.length === filteredRecords.length

  return (
    <div className={`tpl-app-frame ${narrow ? 'is-narrow' : ''}`}>
      {/* 单层顶栏：模块标题仅此一处，操作紧贴作用对象 */}
      <div className="tpl-topbar">
        <div className="tpl-topbar-left">
          <b className="tpl-module-title">告警策略工作台</b>
          <span className="tag mono" style={{ height: 22, fontSize: 11.5 }}>
            共 {filteredRecords.length} 条
          </span>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <button type="button" className="btn primary sm" onClick={openCreate}>
            <Plus className="i" />
            <span>新建策略</span>
          </button>
        </div>
      </div>

      {/* 统一筛选条：搜索 + 自绘下拉，无筛选时不渲染已选条与重置按钮 */}
      <div className="tpl-filter-bar">
        <div className="tpl-search-box">
          <Search className="i" style={{ width: 14, height: 14, color: 'var(--ink-3)' }} />
          <input
            aria-label="搜索策略名称、编号或负责人"
            placeholder="搜索策略名称、编号或负责人…"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          {keyword && (
            <button
              type="button"
              className="tpl-clear-x"
              aria-label="清空关键词"
              onClick={() => setKeyword('')}
            >
              <X style={{ width: 12, height: 12 }} />
            </button>
          )}
        </div>

        <div className="tpl-filter-selects">
          <div style={{ width: 144 }}>
            <CustomSelect
              ariaLabel="按所属系统筛选"
              size="sm"
              value={systemFilter}
              onChange={setSystemFilter}
              options={[
                { value: 'all', label: '全部系统' },
                { value: '核心交易系统', label: '核心交易系统' },
                { value: '支付网关', label: '支付网关' },
                { value: '订单中心', label: '订单中心' },
                { value: '数据管道', label: '数据管道' }
              ]}
            />
          </div>
          <div style={{ width: 120 }}>
            <CustomSelect
              ariaLabel="按状态筛选"
              size="sm"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: 'all', label: '全部状态' },
                { value: '待确认', label: '待确认' },
                { value: '处理中', label: '处理中' },
                { value: '已恢复', label: '已恢复' }
              ]}
            />
          </div>
        </div>
      </div>

      {/* 已选筛选条件条：严格遵循无筛选即隐藏且不占高度 */}
      {activeFilters.length > 0 && (
        <div className="tpl-active-filters" aria-label="已选筛选条件">
          <span className="hint" style={{ fontSize: 12 }}>
            筛选：
          </span>
          {activeFilters.map((f) => (
            <button
              key={f.key}
              type="button"
              className="tpl-filter-chip"
              onClick={() => clearOneFilter(f.key)}
            >
              <span>{f.label}</span>
              <X style={{ width: 12, height: 12 }} />
            </button>
          ))}
          <button type="button" className="btn ghost sm" onClick={clearAllFilters}>
            清除全部
          </button>
        </div>
      )}

      {/* 批量操作条：仅在勾选 ≥1 行时出现 */}
      {visibleCheckedIds.length > 0 && (
        <div className="tpl-batch-bar">
          <div className="row" style={{ gap: 8 }}>
            <span className="tag brand">已选中 {visibleCheckedIds.length} 项</span>
            <button
              type="button"
              className="btn sm"
              onClick={() => handleBatchAction('confirm')}
            >
              <Check className="i" />
              <span>批量确认</span>
            </button>
            <button
              type="button"
              className="btn sm"
              onClick={() => handleBatchAction('disable')}
            >
              <span>批量停用</span>
            </button>
          </div>
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => setCheckedIds([])}
          >
            取消选择
          </button>
        </div>
      )}

      {/* 紧凑数据表格：TableRowActions 规范操作列（无详情/查看按钮） */}
      <div className="card tpl-table-card">
        <div className="tpl-table-wrap">
          {filteredRecords.length === 0 ? (
            <div className="empty" style={{ padding: '42px 16px' }}>
              <b>没有匹配的告警策略</b>
              <span>调整筛选条件或新建一条策略</span>
              {activeFilters.length > 0 && (
                <button
                  type="button"
                  className="btn sm"
                  style={{ marginTop: 10 }}
                  onClick={clearAllFilters}
                >
                  清除全部筛选
                </button>
              )}
            </div>
          ) : (
            <table className="tbl tpl-compact-tbl">
            <thead>
              <tr>
                <th style={{ width: 42 }}>
                  <input
                    type="checkbox"
                    aria-label="全选当前列表"
                    checked={allVisibleChecked}
                    onChange={(e) => toggleAllVisible(e.target.checked)}
                  />
                </th>
                <th>策略名称</th>
                <th>所属系统</th>
                <th>状态</th>
                <th>启停</th>
                <th style={{ textAlign: 'right' }}>24h 命中</th>
                <th style={{ textAlign: 'right' }}>最近更新</th>
                <th className="table-actions-head">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.map((row) => {
                const primaryLabel =
                  row.status === '待确认' ? '确认' : row.status === '处理中' ? '恢复' : '复查'
                const isSelected = visibleCheckedIds.includes(row.id)
                return (
                  <tr
                    key={row.id}
                    className={isSelected ? 'tpl-row-checked' : ''}
                    style={{ cursor: 'pointer' }}
                    onClick={(e) => {
                      const target = e.target as HTMLElement
                      if (target.closest('input, button, a, .switch, .table-actions-cell')) {
                        return
                      }
                      openDetail(row)
                    }}
                  >
                    <td>
                      <input
                        type="checkbox"
                        aria-label={`选择 ${row.name}`}
                        checked={isSelected}
                        onChange={() => toggleCheck(row.id)}
                      />
                    </td>
                    <td className="tpl-name-cell">
                      <div className="tpl-name-stack">
                        <button
                          type="button"
                          className="table-main-name tpl-ellipsis"
                          title={row.name}
                          onClick={() => openDetail(row)}
                        >
                          {row.name}
                        </button>
                        <span className="mono hint" style={{ fontSize: 11 }}>
                          {row.code} · {row.owner}
                        </span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{row.system}</td>
                    <td>
                      <span
                        className={`tag ${
                          row.status === '待确认'
                            ? 'err'
                            : row.status === '处理中'
                              ? 'warn'
                              : 'ok'
                        }`}
                        style={{ whiteSpace: 'nowrap' }}
                      >
                        <i className="d tpl-fixed-dot" />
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
                    <td className="mono" style={{ textAlign: 'right', whiteSpace: 'nowrap' }}>
                      {row.hits24h}
                    </td>
                    <td
                      className="mono hint"
                      style={{ textAlign: 'right', whiteSpace: 'nowrap' }}
                    >
                      {row.updatedAt}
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
                          onClick={() => handleDuplicate(row)}
                        >
                          复制
                        </button>
                        <button
                          type="button"
                          className="tra-more"
                          aria-label={`更多操作：${row.name}`}
                          onClick={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect()
                            const left = Math.max(8, Math.min(rect.right - 156, window.innerWidth - 168))
                            const flipUp = window.innerHeight - rect.bottom < 140
                            const top = flipUp ? Math.max(8, rect.top - 124) : rect.bottom + 4
                            setMenuState((prev) =>
                              prev?.row.id === row.id
                                ? null
                                : {
                                    row,
                                    left,
                                    top
                                  }
                            )
                          }}
                        >
                          <MoreHorizontal style={{ width: 15, height: 15 }} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          )}
        </div>
      </div>

      {/* ··· 溢出菜单：不含详情/查看，危险项底部分割线隔离标红 */}
      {menuState &&
        createPortal(
          <div
            className="pop tra-pop on tpl-tra-pop"
            role="menu"
            style={{
              position: 'fixed',
              left: `${menuState.left}px`,
              top: `${menuState.top}px`,
              zIndex: 72
            }}
          >
            <div className="tra-menu">
              <button
                type="button"
                className="tra-action tra-item tpl-tra-item"
                onClick={() => {
                  showToast(`已将「${menuState.row.name}」转派给值班二线`)
                  setMenuState(null)
                }}
              >
                <UserPlus style={{ width: 13, height: 13 }} />
                <span>转派值班组</span>
              </button>
              <button
                type="button"
                className="tra-action tra-item tpl-tra-item"
                onClick={() => {
                  showToast(`已静默「${menuState.row.name}」30 分钟`)
                  setMenuState(null)
                }}
              >
                <Clock style={{ width: 13, height: 13 }} />
                <span>静默 30 分钟</span>
              </button>
              <button
                type="button"
                className="tra-action tra-item tra-danger tra-divider tpl-tra-item"
                onClick={() => openDelete(menuState.row)}
              >
                <Trash2 style={{ width: 13, height: 13 }} />
                <span>删除策略</span>
              </button>
            </div>
          </div>,
          document.body
        )}

      {/* 右侧悬浮详情抽屉（四周留缝、is-top 最高层标识） */}
      {detailRow &&
        createPortal(
          <>
            <div
              className={`scrim on ${drawerShow ? 'show' : ''}`}
              onClick={closeDrawer}
            />
            <aside
              className={`drawer on is-top ${drawerShow ? 'show' : ''}`}
              aria-label="策略详情抽屉"
            >
              <div className="dr-h">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div className="row" style={{ gap: 8 }}>
                    <h2 style={{ fontSize: 15.5 }}>{detailRow.name}</h2>
                  </div>
                  <div className="mono hint" style={{ marginTop: 2 }}>
                    {detailRow.code} · {detailRow.system}
                  </div>
                </div>
                <button
                  type="button"
                  className="iconbtn"
                  aria-label="关闭详情抽屉"
                  onClick={closeDrawer}
                >
                  <X className="i" />
                </button>
              </div>

              <div className="dr-b section-stack">
                <div className="tpl-kv-grid">
                  <div className="tpl-kv-item">
                    <span>当前状态</span>
                    <b>{detailRow.status}</b>
                  </div>
                  <div className="tpl-kv-item">
                    <span>负责人</span>
                    <b>{detailRow.owner}</b>
                  </div>
                  <div className="tpl-kv-item">
                    <span>近 24h 命中</span>
                    <b className="mono">{detailRow.hits24h} 次</b>
                  </div>
                  <div className="tpl-kv-item">
                    <span>策略启停</span>
                    <b>{detailRow.enabled ? '运行中' : '已停用'}</b>
                  </div>
                </div>

                <div>
                  <div className="sect" style={{ marginTop: 0 }}>
                    触发与通知配置
                  </div>
                  <div className="tpl-info-card">
                    <div>
                      <span className="hint">如果（触发条件）</span>
                      <p>{detailRow.condition}</p>
                    </div>
                    <div>
                      <span className="hint">则（通知通道）</span>
                      <p>{detailRow.channel}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="sect" style={{ marginTop: 0 }}>
                    处置时间线
                  </div>
                  <div className="tpl-timeline">
                    {detailRow.history.map((h, i) => (
                      <div key={i} className="tpl-timeline-item">
                        <span className="tpl-fixed-dot" />
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                            <b style={{ fontSize: 12.5 }}>{h.actor}</b>
                            <span className="mono hint" style={{ fontSize: 11.5 }}>
                              {h.time}
                            </span>
                          </div>
                          <div style={{ fontSize: 12.5, color: 'var(--ink-2)', marginTop: 2 }}>
                            {h.action}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="dr-f">
                <button
                  type="button"
                  className="btn"
                  onClick={() => handleDuplicate(detailRow)}
                >
                  <Copy className="i" />
                  <span>复制策略</span>
                </button>
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => handlePrimaryAction(detailRow)}
                >
                  <Check className="i" />
                  <span>
                    {detailRow.status === '待确认'
                      ? '确认告警'
                      : detailRow.status === '处理中'
                        ? '标记已恢复'
                        : '重新复查'}
                  </span>
                </button>
              </div>
            </aside>
          </>,
          document.body
        )}

      {/* 危险删除二次确认弹窗 */}
      {deleteTarget &&
        createPortal(
          <div
            className={`modal-wrap on ${deleteModalShow ? 'show' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label="确认删除策略"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeDeleteModal()
            }}
          >
            <div className="modal" style={{ maxWidth: 420 }}>
              <div className="mh">
                <h2>确认删除告警策略</h2>
                <button
                  type="button"
                  className="iconbtn"
                  aria-label="关闭弹窗"
                  onClick={closeDeleteModal}
                >
                  <X className="i" />
                </button>
              </div>
              <div className="mb">
                <p style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.6 }}>
                  删除「<b>{deleteTarget.name}</b>」后，该策略将立即停止检测且无法恢复。确认继续？
                </p>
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
          </div>,
          document.body
        )}

      {/* 新建策略弹窗 */}
      {createOpen &&
        createPortal(
          <div
            className={`modal-wrap on ${createShow ? 'show' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-label="新建告警策略"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) closeCreateModal()
            }}
          >
            <div className="modal" style={{ maxWidth: 460 }}>
              <div className="mh">
                <h2>新建告警策略</h2>
                <button
                  type="button"
                  className="iconbtn"
                  aria-label="关闭弹窗"
                  onClick={closeCreateModal}
                >
                  <X className="i" />
                </button>
              </div>
              <div className="mb section-stack" style={{ gap: 14 }}>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="tpl1-new-name">策略名称</label>
                  <input
                    id="tpl1-new-name"
                    className="input"
                    placeholder="例如：清算网关超时率告警"
                    value={newName}
                    onChange={(e) => {
                      setNewName(e.target.value)
                      if (newError) setNewError('')
                    }}
                  />
                  {newError && (
                    <span style={{ fontSize: 12, color: 'var(--error)' }}>{newError}</span>
                  )}
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label>所属系统</label>
                  <CustomSelect
                    ariaLabel="选择所属系统"
                    value={newSystem}
                    onChange={(v) => setNewSystem(v as AlertRuleRecord['system'])}
                    options={[
                      { value: '核心交易系统', label: '核心交易系统' },
                      { value: '支付网关', label: '支付网关' },
                      { value: '订单中心', label: '订单中心' },
                      { value: '数据管道', label: '数据管道' }
                    ]}
                  />
                </div>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label htmlFor="tpl1-new-cond">触发条件</label>
                  <input
                    id="tpl1-new-cond"
                    className="input"
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value)}
                  />
                </div>
              </div>
              <div className="mf">
                <button type="button" className="btn" onClick={closeCreateModal}>
                  取消
                </button>
                <button type="button" className="btn primary" onClick={submitCreate}>
                  保存并启用
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}
