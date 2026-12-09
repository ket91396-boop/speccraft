import { useCallback, useMemo, useState } from 'react'
import { Check, LayoutGrid, List, Search, X } from 'lucide-react'
import { CustomSelect } from '../CustomSelect'
import { useEscLayer } from '../../hooks/useEscStack'
import { useToast } from '../ToastProvider'

type ApprovalStage = '待初审' | '复核中' | '已通过' | '已驳回'

interface ApprovalTask {
  id: string
  code: string
  title: string
  applicant: string
  priority: '高' | '中' | '低'
  stage: ApprovalStage
  submittedAt: string
  summary: string
}

const STAGES: ApprovalStage[] = ['待初审', '复核中', '已通过', '已驳回']

const INITIAL_TASKS: ApprovalTask[] = [
  {
    id: 't1',
    code: 'CHG-2409',
    title: '核心支付网关超时熔断阈值调整（3% → 5%）',
    applicant: '陈宇轩',
    priority: '高',
    stage: '待初审',
    submittedAt: '10:12',
    summary: '双十二压测前放宽瞬时抖动容忍度，避免高峰期误触发主备切换。'
  },
  {
    id: 't2',
    code: 'CHG-2408',
    title: '新增华南边缘节点只读日志采集白名单',
    applicant: '林书瑶',
    priority: '中',
    stage: '复核中',
    submittedAt: '09:45',
    summary: '为新增边缘容器集群开通日志归集通道，预计日增量 180 GB。'
  },
  {
    id: 't3',
    code: 'CHG-2406',
    title: '下线废弃旧版短信告警通道模板',
    applicant: '周子昂',
    priority: '低',
    stage: '已通过',
    submittedAt: '昨天 17:30',
    summary: '全量流量已迁移至新版企微 + 语音双活通道，清理历史残留配置。'
  },
  {
    id: 't4',
    code: 'CHG-2405',
    title: '临时开放跨部门导出全量审计明细权限',
    applicant: '赵晓峰',
    priority: '高',
    stage: '已驳回',
    submittedAt: '昨天 14:15',
    summary: '缺少合规审批编号，退回补充脱敏字段清单后重新发起。'
  }
]

export function WorkflowKanbanTemplate({ narrow }: { narrow?: boolean }) {
  const { showToast } = useToast()
  const [tasks, setTasks] = useState<ApprovalTask[]>(INITIAL_TASKS)
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban')
  const [keyword, setKeyword] = useState('')
  const [priorityFilter, setPriorityFilter] = useState('全部')

  const [activeTask, setActiveTask] = useState<ApprovalTask | null>(null)
  const [drawerShow, setDrawerShow] = useState(false)
  const [comment, setComment] = useState('符合变更窗口要求，同意按灰度方案推进。')

  const closeDrawer = useCallback(() => {
    setDrawerShow(false)
    window.setTimeout(() => setActiveTask(null), 260)
  }, [])

  useEscLayer(Boolean(activeTask), {
    id: 'tpl-kanban-drawer',
    priority: 52,
    close: closeDrawer
  })

  const openTask = (task: ApprovalTask) => {
    setActiveTask(task)
    window.setTimeout(() => setDrawerShow(true), 16)
  }

  const filtered = useMemo(() => {
    const q = keyword.trim().toLowerCase()
    return tasks.filter((t) => {
      if (priorityFilter !== '全部' && t.priority !== priorityFilter) return false
      if (!q) return true
      return (
        t.title.toLowerCase().includes(q) ||
        t.code.toLowerCase().includes(q) ||
        t.applicant.toLowerCase().includes(q)
      )
    })
  }, [tasks, keyword, priorityFilter])

  const hasFilter = Boolean(keyword.trim() || priorityFilter !== '全部')

  const moveStage = (task: ApprovalTask, nextStage: ApprovalStage) => {
    setTasks((prev) =>
      prev.map((item) => (item.id === task.id ? { ...item, stage: nextStage } : item))
    )
    setActiveTask((prev) => (prev?.id === task.id ? { ...prev, stage: nextStage } : prev))
    showToast(`工单「${task.code}」已流转至：${nextStage}`)
  }

  return (
    <div className="section-stack" style={{ gap: 14 }}>
      {/* 统一工具栏（筛选 + 视图切换） */}
      <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div className="row" style={{ gap: 8, flexWrap: 'wrap', flex: 1 }}>
          <div className="search-in" style={{ width: narrow ? '100%' : 220 }}>
            <Search className="i" />
            <input
              className="input"
              placeholder="搜索单号、变更主题或申请人…"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
          </div>
          <div style={{ width: 132 }}>
            <CustomSelect
              ariaLabel="按优先级筛选"
              size="sm"
              value={priorityFilter}
              onChange={setPriorityFilter}
              options={[
                { value: '全部', label: '全部优先级' },
                { value: '高', label: '高优先级' },
                { value: '中', label: '中优先级' },
                { value: '低', label: '低优先级' }
              ]}
            />
          </div>
          {hasFilter && (
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => {
                setKeyword('')
                setPriorityFilter('全部')
              }}
            >
              清除全部
            </button>
          )}
        </div>

        <div className="seg" role="tablist" aria-label="审批视图切换">
          <button
            type="button"
            className={viewMode === 'kanban' ? 'on' : ''}
            onClick={() => setViewMode('kanban')}
          >
            <LayoutGrid style={{ width: 13, height: 13, marginRight: 4, verticalAlign: '-2px' }} />
            看板视图
          </button>
          <button
            type="button"
            className={viewMode === 'list' ? 'on' : ''}
            onClick={() => setViewMode('list')}
          >
            <List style={{ width: 13, height: 13, marginRight: 4, verticalAlign: '-2px' }} />
            列表视图
          </button>
        </div>
      </div>

      {/* 看板视图 vs 列表视图 */}
      {viewMode === 'kanban' ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: narrow ? 'minmax(0, 1fr)' : 'repeat(4, minmax(0, 1fr))',
            gap: 12,
            alignItems: 'start'
          }}
        >
          {STAGES.map((stage) => {
            const colTasks = filtered.filter((t) => t.stage === stage)
            return (
              <div
                key={stage}
                style={{
                  background: 'var(--surface-2)',
                  border: '1px solid var(--line)',
                  borderRadius: 12,
                  padding: 10,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  minHeight: 220
                }}
              >
                <div className="row" style={{ justifyContent: 'space-between', padding: '2px 4px' }}>
                  <b style={{ fontSize: 12.5 }}>{stage}</b>
                  <span className="tag mono" style={{ height: 20, fontSize: 11 }}>{colTasks.length}</span>
                </div>

                {colTasks.length === 0 ? (
                  <div className="hint" style={{ padding: '24px 8px', textAlign: 'center', fontSize: 12 }}>
                    暂无工单
                  </div>
                ) : (
                  colTasks.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className="card"
                      style={{
                        padding: '11px 12px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 7
                      }}
                      onClick={() => openTask(t)}
                    >
                      <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
                        <span className="mono hint" style={{ fontSize: 11 }}>{t.code}</span>
                        <span
                          className={`tag ${t.priority === '高' ? 'err' : t.priority === '中' ? 'warn' : ''}`}
                          style={{ height: 18, padding: '0 6px', fontSize: 10.5 }}
                        >
                          {t.priority}优先
                        </span>
                      </div>
                      <b style={{ fontSize: 12.5, lineHeight: 1.45, color: 'var(--ink)' }}>
                        {t.title}
                      </b>
                      <div className="row" style={{ justifyContent: 'space-between', width: '100%', fontSize: 11.5, color: 'var(--ink-3)' }}>
                        <span>{t.applicant}</span>
                        <span className="mono">{t.submittedAt}</span>
                      </div>
                    </button>
                  ))
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className="card">
          <div style={{ overflowX: 'auto' }}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>单号</th>
                  <th>变更申请</th>
                  <th>优先级</th>
                  <th>当前阶段</th>
                  <th>申请人</th>
                  <th className="table-actions-head">操作</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr
                    key={t.id}
                    style={{ cursor: 'pointer' }}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('button')) return
                      openTask(t)
                    }}
                  >
                    <td className="mono" style={{ fontSize: 12 }}>{t.code}</td>
                    <td>
                      <button type="button" className="table-main-name" onClick={() => openTask(t)}>
                        {t.title}
                      </button>
                    </td>
                    <td>
                      <span className={`tag ${t.priority === '高' ? 'err' : t.priority === '中' ? 'warn' : ''}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td>
                      <span className={`tag ${t.stage === '已通过' ? 'ok' : t.stage === '已驳回' ? 'err' : 'brand'}`}>
                        {t.stage}
                      </span>
                    </td>
                    <td>{t.applicant}</td>
                    <td className="table-actions-cell">
                      <div className="table-row-actions">
                        <button
                          type="button"
                          className="tra-action tra-primary"
                          disabled={t.stage === '已通过'}
                          onClick={() => moveStage(t, t.stage === '待初审' ? '复核中' : '已通过')}
                        >
                          {t.stage === '待初审' ? '转复核' : '通过'}
                        </button>
                        <button
                          type="button"
                          className="tra-action tra-secondary"
                          disabled={t.stage === '已驳回'}
                          onClick={() => moveStage(t, '已驳回')}
                        >
                          驳回
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 右侧悬浮审批抽屉 */}
      <div
        className={`scrim ${activeTask ? 'on' : ''} ${drawerShow ? 'show' : ''}`}
        onClick={closeDrawer}
      />
      <aside
        className={`drawer ${activeTask ? 'on is-top' : ''} ${drawerShow ? 'show' : ''}`}
        aria-label="审批工单详情"
      >
        {activeTask && (
          <>
            <div className="dr-h">
              <h2>
                {activeTask.code} · {activeTask.title}
              </h2>
              <span className="tag brand">{activeTask.stage}</span>
              <button type="button" className="iconbtn" aria-label="关闭抽屉" onClick={closeDrawer}>
                <X className="i" />
              </button>
            </div>

            <div className="dr-b section-stack">
              <div className="stepper" style={{ marginBottom: 4 }}>
                <div className={`s ${activeTask.stage === '待初审' ? 'on' : 'done'}`}>
                  <i>1</i>
                  <span>初审</span>
                </div>
                <div className="ln" />
                <div className={`s ${activeTask.stage === '复核中' ? 'on' : activeTask.stage === '已通过' ? 'done' : ''}`}>
                  <i>2</i>
                  <span>复核</span>
                </div>
                <div className="ln" />
                <div className={`s ${activeTask.stage === '已通过' ? 'done on' : ''}`}>
                  <i>3</i>
                  <span>归档生效</span>
                </div>
              </div>

              <dl className="kv">
                <dt>申请人</dt>
                <dd>{activeTask.applicant}</dd>
                <dt>提交时间</dt>
                <dd className="mono">{activeTask.submittedAt}</dd>
                <dt>变更说明</dt>
                <dd style={{ lineHeight: 1.6 }}>{activeTask.summary}</dd>
              </dl>

              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="kanban-approve-comment">审批流转意见</label>
                <textarea
                  id="kanban-approve-comment"
                  rows={3}
                  className="input"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
            </div>

            <div className="dr-f">
              <button
                type="button"
                className="btn danger"
                onClick={() => {
                  moveStage(activeTask, '已驳回')
                  closeDrawer()
                }}
              >
                驳回申请
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={() => {
                  const next: ApprovalStage =
                    activeTask.stage === '待初审' ? '复核中' : '已通过'
                  moveStage(activeTask, next)
                  closeDrawer()
                }}
              >
                <Check className="i" />
                <span>{activeTask.stage === '待初审' ? '流转至复核中' : '审批通过'}</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
