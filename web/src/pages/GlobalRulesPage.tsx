import { useEffect, useMemo, useState } from 'react'
import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  MoreHorizontal,
  Pencil,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
  X,
  XCircle
} from 'lucide-react'
import {
  addCustomGlobalRule,
  applyGlobalRulePreset,
  buildGlobalRulesPrompt,
  CustomGlobalRuleInput,
  deleteCustomGlobalRule,
  getAllGlobalRules,
  getGlobalRuleEnabledMap,
  GLOBAL_RULE_CATEGORIES,
  GlobalRuleCategory,
  GlobalRuleItem,
  GlobalRuleSeverity,
  GlobalRuleVisualId,
  hasCustomEnabledOverrides,
  resetGlobalRuleEnabledMap,
  setGlobalRuleEnabled,
  setGlobalRulesEnabledBatch,
  updateCustomGlobalRule
} from '../data/globalRules'
import { getAccentPreset, getStyleById } from '../data/styles'
import { CatalogFilterBar } from '../components/CatalogFilterBar'
import { CustomSelect } from '../components/CustomSelect'
import { GlobalRuleSceneComparison, hasGlobalRuleScene } from '../components/GlobalRuleScenes'
import { useToast } from '../components/ToastProvider'
import { useEscLayer } from '../hooks/useEscStack'
import type { RouteTarget } from './HomePage'
import '../styles/global-rules.css'

interface GlobalRulesPageProps {
  styleId: string
  accentId: string
  onNavigate?: (target: RouteTarget) => void
}

type CategoryFilter = 'all' | 'custom' | GlobalRuleCategory
type SeverityFilter = 'all' | GlobalRuleSeverity

const EMPTY_FORM: CustomGlobalRuleInput = {
  category: '禁令与真实感',
  severity: 'must',
  title: '',
  rule: '',
  dontSummary: '',
  doSummary: '',
  fixPrompt: ''
}

export function GlobalRulesPage({ styleId, accentId, onNavigate }: GlobalRulesPageProps) {
  const { showToast } = useToast()
  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)

  const [rules, setRules] = useState<GlobalRuleItem[]>(() => getAllGlobalRules())
  const [enabledMap, setEnabledMap] = useState<Record<string, boolean>>(() =>
    getGlobalRuleEnabledMap()
  )

  // 筛选与视图状态
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>('all')
  const [keyword, setKeyword] = useState('')
  const [viewMode, setViewMode] = useState<'compact' | 'detailed'>('compact')
  const [visualsOpen, setVisualsOpen] = useState(true)
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({})
  const [expandedRuleIds, setExpandedRuleIds] = useState<Record<string, boolean>>({})

  // 可视化对比卡片交互态（正例 ··· 菜单与筛选条零高度对比开关）
  const [goodMenuOpen, setGoodMenuOpen] = useState(false)
  const [filterBarHasChip, setFilterBarHasChip] = useState(false)

  // 新增 / 编辑弹窗状态
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formState, setFormState] = useState<CustomGlobalRuleInput>(EMPTY_FORM)
  const [formErrors, setFormErrors] = useState<{ title?: string; rule?: string }>({})
  const [advancedOpen, setAdvancedOpen] = useState(false)

  // 删除二次确认弹窗状态
  const [deleteTarget, setDeleteTarget] = useState<GlobalRuleItem | null>(null)

  useEscLayer(goodMenuOpen, {
    id: 'gr-demo-more-menu',
    priority: 70,
    close: () => setGoodMenuOpen(false)
  })

  useEscLayer(editorOpen, {
    id: 'gr-custom-editor-modal',
    priority: 60,
    close: () => setEditorOpen(false)
  })

  useEscLayer(Boolean(deleteTarget), {
    id: 'gr-delete-confirm-modal',
    priority: 62,
    close: () => setDeleteTarget(null)
  })

  useEffect(() => {
    if (!goodMenuOpen) return
    const close = () => setGoodMenuOpen(false)
    window.addEventListener('click', close)
    return () => window.removeEventListener('click', close)
  }, [goodMenuOpen])

  const customCount = useMemo(() => rules.filter((r) => r.isCustom).length, [rules])

  const enabledRules = useMemo(
    () => rules.filter((r) => enabledMap[r.id] ?? r.defaultEnabled),
    [rules, enabledMap]
  )

  const mustCount = useMemo(() => rules.filter((r) => r.severity === 'must').length, [rules])

  const promptPreviewText = useMemo(() => buildGlobalRulesPrompt(enabledRules), [enabledRules])

  const promptCharEstimate = useMemo(() => {
    const len = enabledRules.length === 0 ? 0 : promptPreviewText.length
    if (len >= 1000) return `${(len / 1000).toFixed(1)}k`
    return `${len}`
  }, [enabledRules.length, promptPreviewText])

  const hasEnabledOverrides = useMemo(() => {
    void enabledMap
    void rules
    return hasCustomEnabledOverrides()
  }, [enabledMap, rules])

  const categoryCounts = useMemo(() => {
    const counts: Record<GlobalRuleCategory, number> = {
      禁令与真实感: 0,
      表格与操作列: 0,
      布局与页面减法: 0,
      表单与渐进展开: 0,
      浮层与键盘交互: 0,
      图表与数据口径: 0
    }
    for (const r of rules) {
      counts[r.category] += 1
    }
    return counts
  }, [rules])

  const filteredRules = useMemo(() => {
    const kw = keyword.trim().toLowerCase()
    return rules.filter((item) => {
      if (categoryFilter === 'custom' && !item.isCustom) return false
      if (categoryFilter !== 'all' && categoryFilter !== 'custom' && item.category !== categoryFilter) {
        return false
      }
      if (severityFilter !== 'all' && item.severity !== severityFilter) return false
      if (kw) {
        const hay = `${item.code ?? ''} ${item.title} ${item.rule} ${item.dontSummary} ${item.doSummary} ${item.category}`.toLowerCase()
        if (!hay.includes(kw)) return false
      }
      return true
    })
  }, [rules, categoryFilter, severityFilter, keyword])

  // 仅展示有真实界面场景的规则；内置规则逐条覆盖，自定义规则不伪造通用示意。
  const visibleComparisons = filteredRules.filter((item) => item.visualId || hasGlobalRuleScene(item.id))

  const groupedRules = useMemo(() => {
    return GLOBAL_RULE_CATEGORIES.map((category) => ({
      category,
      items: filteredRules.filter((r) => r.category === category)
    })).filter((g) => g.items.length > 0)
  }, [filteredRules])

  const hasActiveFilters =
    categoryFilter !== 'all' || severityFilter !== 'all' || keyword.trim().length > 0

  const resetFilters = () => {
    setCategoryFilter('all')
    setSeverityFilter('all')
    setKeyword('')
  }

  const copyText = async (text: string, toastMsg: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(toastMsg)
    } catch {
      showToast('复制失败，请检查浏览器剪贴板权限')
    }
  }

  const handleToggleRule = (item: GlobalRuleItem) => {
    const current = enabledMap[item.id] ?? item.defaultEnabled
    const nextMap = setGlobalRuleEnabled(item.id, !current)
    setEnabledMap(nextMap)
    showToast(!current ? `已启用「${item.title}」` : `已停用「${item.title}」`)
  }

  const handleResetAllDefaults = () => {
    const nextMap = resetGlobalRuleEnabledMap()
    setEnabledMap(nextMap)
    showToast('已恢复全部全局规则的默认启停状态')
  }

  const handleApplyPreset = (mode: 'all' | 'must-only' | 'none') => {
    const nextMap = applyGlobalRulePreset(mode)
    setEnabledMap(nextMap)
    if (mode === 'all') showToast(`已全部启用 ${rules.length} 条全局规则`)
    else if (mode === 'must-only') showToast(`已切换为仅启用 ${mustCount} 条必须红线`)
    else showToast('已停用全部全局规则，可按需逐条勾选')
  }

  const handleToggleGroupEnabled = (category: GlobalRuleCategory, items: GlobalRuleItem[], enable: boolean) => {
    const ids = items.map((i) => i.id)
    const nextMap = setGlobalRulesEnabledBatch(ids, enable)
    setEnabledMap(nextMap)
    showToast(`${enable ? '已启用' : '已停用'}「${category}」全部 ${ids.length} 条规则`)
  }

  const toggleGroupCollapse = (category: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [category]: !prev[category] }))
  }

  const toggleCompactRowExpand = (id: string) => {
    setExpandedRuleIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const allGroupsCollapsed =
    groupedRules.length > 0 && groupedRules.every((g) => Boolean(collapsedGroups[g.category]))

  const handleToggleAllGroups = () => {
    const nextCollapsed = !allGroupsCollapsed
    const next: Record<string, boolean> = {}
    for (const g of groupedRules) {
      next[g.category] = nextCollapsed
    }
    setCollapsedGroups(next)
  }

  const openCreateModal = () => {
    setEditingId(null)
    setFormState({
      ...EMPTY_FORM,
      category:
        categoryFilter !== 'all' && categoryFilter !== 'custom' ? categoryFilter : '禁令与真实感'
    })
    setFormErrors({})
    setAdvancedOpen(false)
    setEditorOpen(true)
  }

  const openEditModal = (item: GlobalRuleItem) => {
    setEditingId(item.id)
    setFormState({
      category: item.category,
      severity: item.severity,
      title: item.title,
      rule: item.rule,
      dontSummary: item.dontSummary,
      doSummary: item.doSummary,
      fixPrompt: item.fixPrompt
    })
    setFormErrors({})
    setAdvancedOpen(true)
    setEditorOpen(true)
  }

  const handleSaveCustomRule = () => {
    const errors: { title?: string; rule?: string } = {}
    if (!formState.title.trim()) {
      errors.title = '请输入简洁明确的红线标题（例如：禁用未分页的全量下拉）'
    }
    if (!formState.rule.trim()) {
      errors.rule = '请填写给 AI 的可执行规范指令，明确触发条件与要求'
    }
    if (errors.title || errors.rule) {
      setFormErrors(errors)
      return
    }

    if (editingId) {
      updateCustomGlobalRule(editingId, formState)
      showToast(`已更新自定义规则「${formState.title.trim()}」`)
    } else {
      addCustomGlobalRule(formState)
      showToast(`已新增自定义规则「${formState.title.trim()}」并默认启用`)
    }
    setRules(getAllGlobalRules())
    setEnabledMap(getGlobalRuleEnabledMap())
    setEditorOpen(false)
  }

  const handleConfirmDelete = () => {
    if (!deleteTarget) return
    const deletedTitle = deleteTarget.title
    deleteCustomGlobalRule(deleteTarget.id)
    setRules(getAllGlobalRules())
    setEnabledMap(getGlobalRuleEnabledMap())
    setDeleteTarget(null)
    showToast(`已删除自定义规则「${deletedTitle}」`)
  }

  const renderVisualMockup = (id: GlobalRuleVisualId) => {
    switch (id) {
      case 'table-actions':
        return (
          <div className="gr-compare-grid">
            <div className="gr-compare-pane dont">
              <div className="gr-pane-badge dont">
                <XCircle style={{ width: 14, height: 14 }} />
                <span>错误做法</span>
              </div>
              <p className="gr-pane-caption">
                操作列放置“查看详情”+ 4 个同色按钮 + 末尾箭头列，无主次且挤压标题空间。
              </p>
              <div className="gr-stage-box">
                <div className="gr-mini-table">
                  <div className="gr-mini-tr head">
                    <span>策略名称</span>
                    <span>操作</span>
                  </div>
                  <div className="gr-mini-tr">
                    <span style={{ color: 'var(--ink)' }}>华东夜间限流规则</span>
                    <div className="gr-mini-actions-bad">
                      <span className="gr-mini-btn-same">查看详情</span>
                      <span className="gr-mini-btn-same">编辑</span>
                      <span className="gr-mini-btn-same">停用</span>
                      <span className="gr-mini-btn-same">删除</span>
                      <ChevronRight style={{ width: 13, height: 13, color: 'var(--ink-3)' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="gr-compare-pane do">
              <div className="gr-pane-badge do">
                <CheckCircle2 style={{ width: 14, height: 14 }} />
                <span>正确做法</span>
              </div>
              <p className="gr-pane-caption">
                点击加粗主名称打开详情；操作列仅外露 1 主色 + 1 中性次操作，其余收入 ··· 菜单。
              </p>
              <div className="gr-stage-box">
                <div className="gr-mini-table">
                  <div className="gr-mini-tr head">
                    <span>策略名称</span>
                    <span style={{ textAlign: 'right' }}>操作</span>
                  </div>
                  <div className="gr-mini-tr interactive">
                    <button
                      type="button"
                      className="gr-mini-name-btn"
                      title="点击主名称打开详情抽屉：华东夜间限流规则"
                      onClick={() => showToast('点击加粗主名称打开详情抽屉')}
                    >
                      华东夜间限流规则
                    </button>
                    <div className="gr-mini-actions-good">
                      <button
                        type="button"
                        className="gr-act-primary"
                        onClick={() => showToast('执行主操作：发布')}
                      >
                        发布
                      </button>
                      <button
                        type="button"
                        className="gr-act-secondary"
                        onClick={() => showToast('执行次操作：编辑')}
                      >
                        编辑
                      </button>
                      <button
                        type="button"
                        className="gr-act-more-btn"
                        aria-label="更多操作"
                        aria-expanded={goodMenuOpen}
                        onClick={(e) => {
                          e.stopPropagation()
                          setGoodMenuOpen((v) => !v)
                        }}
                      >
                        <MoreHorizontal style={{ width: 14, height: 14 }} />
                      </button>
                      {goodMenuOpen && (
                        <div className="gr-more-menu" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            className="gr-more-item"
                            onClick={() => {
                              setGoodMenuOpen(false)
                              showToast('已复制策略配置')
                            }}
                          >
                            复制配置
                          </button>
                          <button
                            type="button"
                            className="gr-more-item"
                            onClick={() => {
                              setGoodMenuOpen(false)
                              showToast('已转派负责人')
                            }}
                          >
                            转派负责人
                          </button>
                          <div className="gr-more-divider" />
                          <button
                            type="button"
                            className="gr-more-item danger"
                            onClick={() => {
                              setGoodMenuOpen(false)
                              showToast('危险操作需弹出二次确认弹窗')
                            }}
                          >
                            删除策略
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'realism-banner':
        return (
          <div className="gr-compare-grid">
            <div className="gr-compare-pane dont">
              <div className="gr-pane-badge dont">
                <XCircle style={{ width: 14, height: 14 }} />
                <span>错误做法</span>
              </div>
              <p className="gr-pane-caption">
                顶部挂着原型演示提示条，标题堆砌装饰 Emoji，使用 Test 1 / 张三 敷衍数据。
              </p>
              <div className="gr-stage-box">
                <div className="gr-bad-banner">
                  原型演示提示：以下均为模拟测试数据，刷新将重置
                </div>
                <div className="gr-mini-kpi-row">
                  <div className="gr-mini-kpi">
                    <small>🚀 订单总数</small>
                    <b>Test 1</b>
                  </div>
                  <div className="gr-mini-kpi">
                    <small>✨ 负责人</small>
                    <b>张三</b>
                  </div>
                  <div className="gr-mini-kpi">
                    <small>🎯 缺省转化</small>
                    <b>0%</b>
                  </div>
                </div>
              </div>
            </div>

            <div className="gr-compare-pane do">
              <div className="gr-pane-badge do">
                <CheckCircle2 style={{ width: 14, height: 14 }} />
                <span>正确做法</span>
              </div>
              <p className="gr-pane-caption">
                真实上线产品口径、真实业务编号与负责人、缺省指标显示 — 不补 0。
              </p>
              <div className="gr-stage-box">
                <div className="gr-mini-appbar">
                  <span>华东履约中心 · 近 7 天</span>
                  <span style={{ fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--mono)' }}>
                    #SO-24091
                  </span>
                </div>
                <div className="gr-mini-kpi-row">
                  <div className="gr-mini-kpi">
                    <small>本周履约单</small>
                    <b>1,284</b>
                  </div>
                  <div className="gr-mini-kpi">
                    <small>当班负责人</small>
                    <b>陈思远</b>
                  </div>
                  <div className="gr-mini-kpi">
                    <small>新开仓转化</small>
                    <b>—</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'layout-title-cta':
        return (
          <div className="gr-compare-grid">
            <div className="gr-compare-pane dont">
              <div className="gr-pane-badge dont">
                <XCircle style={{ width: 14, height: 14 }} />
                <span>错误做法</span>
              </div>
              <p className="gr-pane-caption">
                内容区重复大标题并塞入废话副标题，下方保留整行大空白 + 右侧孤立按钮。
              </p>
              <div className="gr-stage-box">
                <div className="gr-mini-appbar">
                  <span>工单管理</span>
                  <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>顶栏模块名</span>
                </div>
                <div className="gr-mini-dup-title">
                  <b style={{ fontSize: 13, color: 'var(--ink)' }}>工单管理</b>
                  <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                    在这里您可以查看和管理您的全部业务工单
                  </span>
                </div>
                <div className="gr-mini-orphan-row">
                  <span className="gr-mini-cta">+ 新建工单</span>
                </div>
              </div>
            </div>

            <div className="gr-compare-pane do">
              <div className="gr-pane-badge do">
                <CheckCircle2 style={{ width: 14, height: 14 }} />
                <span>正确做法</span>
              </div>
              <p className="gr-pane-caption">
                仅在顶栏保留一处标题，主操作按钮直接并入筛选工具栏右侧，空间紧凑高效。
              </p>
              <div className="gr-stage-box">
                <div className="gr-mini-appbar">
                  <span>工单管理</span>
                  <span style={{ fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--mono)' }}>
                    共 48 条
                  </span>
                </div>
                <div className="gr-mini-toolbar-good">
                  <div className="gr-mini-input-faux">按工单号或负责人筛选</div>
                  <span className="gr-mini-cta">+ 新建工单</span>
                </div>
                <div className="gr-mini-table">
                  <div className="gr-mini-tr">
                    <span style={{ color: 'var(--ink)' }}>#WO-8812 · 华南节点扩容审批</span>
                    <span style={{ fontSize: 11, color: 'var(--ok)' }}>处理中</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'filter-empty-bar':
        return (
          <div className="gr-compare-grid">
            <div className="gr-compare-pane dont">
              <div className="gr-pane-badge dont">
                <XCircle style={{ width: 14, height: 14 }} />
                <span>错误做法</span>
              </div>
              <p className="gr-pane-caption">
                尚未选择任何筛选条件时，仍占位一行“已选条件：暂无筛选”与灰置重置按钮。
              </p>
              <div className="gr-stage-box">
                <div className="gr-mini-toolbar-good">
                  <div className="gr-mini-input-faux">搜索规则名称</div>
                  <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>状态：全部</span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '6px 10px',
                    borderRadius: 7,
                    border: '1px dashed var(--error-line)',
                    background: 'var(--surface)',
                    fontSize: 11,
                    color: 'var(--ink-3)'
                  }}
                >
                  <span>已选条件：暂无筛选</span>
                  <span style={{ opacity: 0.55 }}>重置筛选</span>
                </div>
                <div className="gr-mini-table">
                  <div className="gr-mini-tr">
                    <span>支付风控拦截规则</span>
                    <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>已启用</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="gr-compare-pane do">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  flexWrap: 'wrap'
                }}
              >
                <div className="gr-pane-badge do">
                  <CheckCircle2 style={{ width: 14, height: 14 }} />
                  <span>正确做法</span>
                </div>
                <button
                  type="button"
                  className="btn ghost sm"
                  style={{ height: 24, padding: '0 8px', fontSize: 11 }}
                  onClick={() => setFilterBarHasChip((v) => !v)}
                >
                  {filterBarHasChip ? '清空条件（看 0px 隐藏）' : '选中 1 个筛选条件'}
                </button>
              </div>
              <p className="gr-pane-caption">
                无条件时已选条彻底不渲染（0px 高度），列表紧贴筛选栏；选中后才浮现单项 ×。
              </p>
              <div className="gr-stage-box">
                <div className="gr-mini-toolbar-good">
                  <div className="gr-mini-input-faux">搜索规则名称</div>
                  <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                    {filterBarHasChip ? '状态：待审核' : '状态：全部'}
                  </span>
                </div>
                {filterBarHasChip && (
                  <div className="gr-active-filters" style={{ padding: '5px 8px' }}>
                    <span className="gr-filter-chip">
                      <span>状态：待审核</span>
                      <button
                        type="button"
                        aria-label="清除状态筛选"
                        onClick={() => setFilterBarHasChip(false)}
                      >
                        <X style={{ width: 11, height: 11 }} />
                      </button>
                    </span>
                    <button
                      type="button"
                      className="btn ghost sm"
                      style={{ height: 22, padding: '0 6px', fontSize: 11 }}
                      onClick={() => setFilterBarHasChip(false)}
                    >
                      清除全部
                    </button>
                  </div>
                )}
                <div className="gr-mini-table">
                  <div className="gr-mini-tr">
                    <span>支付风控拦截规则</span>
                    <span style={{ fontSize: 11, color: 'var(--ink-3)' }}>已启用</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'chart-tooltip-null':
        return (
          <div className="gr-compare-grid">
            <div className="gr-compare-pane dont">
              <div className="gr-pane-badge dont">
                <XCircle style={{ width: 14, height: 14 }} />
                <span>错误做法</span>
              </div>
              <p className="gr-pane-caption">
                最右柱子 Tooltip 飘出图表盖住标题；缺采时段被补成 0 误导均值判断。
              </p>
              <div className="gr-stage-box" style={{ paddingTop: 18 }}>
                <div className="gr-mini-chart-card">
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink)' }}>
                    每小时履约订单量
                  </div>
                  <div className="gr-mini-tip overflow-bad">1,284（缺少主体与时间）</div>
                  <div className="gr-mini-chart-bars">
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '55%' }} />
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '72%' }} />
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar zero-bad" title="错误补0" />
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '60%' }} />
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '80%' }} />
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '94%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="gr-compare-pane do">
              <div className="gr-pane-badge do">
                <CheckCircle2 style={{ width: 14, height: 14 }} />
                <span>正确做法</span>
              </div>
              <p className="gr-pane-caption">
                Tooltip 完整钳制在图区内部并输出三段式信息；无样本时间桶显式展示 —。
              </p>
              <div className="gr-stage-box" style={{ paddingTop: 18 }}>
                <div className="gr-mini-chart-card">
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink)' }}>
                    每小时履约订单量
                  </div>
                  <div className="gr-mini-tip clamped-good">
                    <div>华东订单履约</div>
                    <div style={{ opacity: 0.78 }}>12/06 14:00</div>
                    <div style={{ fontWeight: 650 }}>1,284 单</div>
                  </div>
                  <div className="gr-mini-chart-bars">
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '55%' }} />
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '72%' }} />
                    </div>
                    <div className="gr-mini-bar-col">
                      <span className="gr-mini-bar-null" title="该时段暂无样本">
                        —
                      </span>
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '60%' }} />
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '80%' }} />
                    </div>
                    <div className="gr-mini-bar-col">
                      <div className="gr-mini-bar" style={{ height: '94%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      case 'card-text-overflow':
        return (
          <div className="gr-compare-grid">
            <div className="gr-compare-pane dont">
              <div className="gr-pane-badge dont">
                <XCircle style={{ width: 14, height: 14 }} />
                <span>错误做法</span>
              </div>
              <p className="gr-pane-caption">
                时间与统计无间距贴死成 10:40:1234 次超时；长报错直接穿出右侧白色卡片边框。
              </p>
              <div className="gr-stage-box">
                <div className="gr-overflow-bad-box">
                  <div className="gr-overflow-head">
                    <span className="gr-overflow-tag">LOG-01</span>
                    <b>华东节点 04 上游握手超时</b>
                  </div>
                  <div className="gr-meta-glued">
                    <span>gateway-prod-east-04</span>
                    <span>10:40:12</span>
                    <span>34 次超时 / 3min</span>
                  </div>
                  <pre className="gr-pre-overflow-bad">
                    [ERROR] upstream=unionpay-direct-gw-02 tls_handshake_timeout=5000ms
                  </pre>
                </div>
              </div>
            </div>

            <div className="gr-compare-pane do">
              <div className="gr-pane-badge do">
                <CheckCircle2 style={{ width: 14, height: 14 }} />
                <span>正确做法</span>
              </div>
              <p className="gr-pane-caption">
                元信息通过 gap 与圆点分隔；容器锁定 min-width: 0 + overflow-wrap: anywhere，文字严丝合缝贴合边框。
              </p>
              <div className="gr-stage-box">
                <div className="gr-overflow-good-box">
                  <div className="gr-overflow-head">
                    <span className="gr-overflow-tag">LOG-01</span>
                    <b>华东节点 04 上游握手超时</b>
                  </div>
                  <div className="gr-meta-spaced">
                    <span>gateway-prod-east-04</span>
                    <span>·</span>
                    <span>10:40:12</span>
                    <span>·</span>
                    <span>34 次超时 / 3min</span>
                  </div>
                  <pre className="gr-pre-wrap-good">
                    [ERROR] upstream=unionpay-direct-gw-02 tls_handshake_timeout=5000ms
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="site-container page-body section-stack">
      <div className="page-hero" style={{ marginBottom: 0 }}>
        <div>
          <span className="page-eyebrow">
            已启用 {enabledRules.length} / {rules.length} 条 · 约 {promptCharEstimate} 字
            {customCount > 0 ? ` · 自定义 ${customCount} 条` : ''} · 适配「{activeStyle.name} ·{' '}
            {activeAccent.name}」
          </span>
          <h1>全局 UI 铁律</h1>
        </div>

        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          {onNavigate && (
            <div className="seg" role="tablist" aria-label="规范与验收切换">
              <button type="button" role="tab" aria-selected className="on">
                全局铁律
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={false}
                onClick={() => onNavigate({ page: 'verify' })}
              >
                体检与验收
              </button>
            </div>
          )}
          {hasEnabledOverrides && (
            <button type="button" className="btn ghost sm" onClick={handleResetAllDefaults}>
              <RotateCcw className="i" />
              <span>恢复默认</span>
            </button>
          )}
          <button type="button" className="btn sm" onClick={openCreateModal}>
            <Plus className="i" />
            <span>新增规则</span>
          </button>
          <button
            type="button"
            className="btn primary sm"
            onClick={() =>
              copyText(
                promptPreviewText,
                `已复制 ${enabledRules.length} 条已启用全局规则 Prompt`
              )
            }
          >
            <Copy className="i" />
            <span>复制全部 ({enabledRules.length})</span>
          </button>
        </div>
      </div>

      <section className="swiss-section gr-shell">
        {/* 筛选工具区：复用全站统一 CatalogFilterBar 契约 */}
        <CatalogFilterBar
          embedded
          tabs={[
            { id: 'all', label: '全部', count: rules.length },
            ...GLOBAL_RULE_CATEGORIES.map((cat) => ({
              id: cat,
              label: cat,
              count: categoryCounts[cat]
            })),
            ...(customCount > 0 ? [{ id: 'custom', label: '我的自定义', count: customCount }] : [])
          ]}
          activeTab={categoryFilter}
          onTabChange={(id) => setCategoryFilter(id as CategoryFilter)}
          tabsAriaLabel="按规则维度筛选"
          searchValue={keyword}
          onSearchChange={setKeyword}
          searchPlaceholder="搜索规则关键词"
          searchAriaLabel="搜索全局规则"
          segments={[
            { id: 'all', label: '全部级别' },
            { id: 'must', label: '必须红线' },
            { id: 'recommended', label: '推荐实践' }
          ]}
          activeSegment={severityFilter}
          onSegmentChange={(id) => setSeverityFilter(id as SeverityFilter)}
          segmentsAriaLabel="按约束级别筛选"
          footerSlot={
            hasActiveFilters ? (
              <div className="gr-active-filters">
                <div className="gr-active-chips">
                  {categoryFilter !== 'all' && (
                    <span className="gr-filter-chip">
                      <span>
                        维度：{categoryFilter === 'custom' ? '我的自定义' : categoryFilter}
                      </span>
                      <button
                        type="button"
                        aria-label="移除维度筛选"
                        onClick={() => setCategoryFilter('all')}
                      >
                        <X style={{ width: 11, height: 11 }} />
                      </button>
                    </span>
                  )}
                  {severityFilter !== 'all' && (
                    <span className="gr-filter-chip">
                      <span>级别：{severityFilter === 'must' ? '必须红线' : '推荐实践'}</span>
                      <button
                        type="button"
                        aria-label="移除级别筛选"
                        onClick={() => setSeverityFilter('all')}
                      >
                        <X style={{ width: 11, height: 11 }} />
                      </button>
                    </span>
                  )}
                  {keyword.trim() && (
                    <span className="gr-filter-chip">
                      <span>关键词：{keyword.trim()}</span>
                      <button
                        type="button"
                        aria-label="移除关键词筛选"
                        onClick={() => setKeyword('')}
                      >
                        <X style={{ width: 11, height: 11 }} />
                      </button>
                    </span>
                  )}
                </div>

                <button type="button" className="btn ghost sm" onClick={resetFilters}>
                  清除全部
                </button>
              </div>
            ) : undefined
          }
        />

        {/* 核心铁律可视化对比画廊（真实渲染 DOM 对照） */}
        {visibleComparisons.length > 0 && (
          <div className="gr-section-block">
            <div className="gr-block-head">
              <div className="gr-block-title">
                <h3>全局铁律可视化对照（{visibleComparisons.length} 条）</h3>
              </div>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => setVisualsOpen((v) => !v)}
              >
                {visualsOpen ? (
                  <ChevronDown style={{ width: 14, height: 14 }} />
                ) : (
                  <ChevronRight style={{ width: 14, height: 14 }} />
                )}
                <span>{visualsOpen ? '收起对照画廊' : '展开对照画廊'}</span>
              </button>
            </div>

            {visualsOpen && (
              <div className="gr-visual-stack">
                {visibleComparisons.map((item) => (
                  <article key={item.id} className="gr-visual-card">
                    <div className="gr-visual-card-head">
                      <div className="gr-visual-card-title">
                        {item.code && <span className="gr-code-badge">{item.code}</span>}
                        <span className="tag brand">{item.category}</span>
                        <b>{item.title}</b>
                      </div>
                      <button
                        type="button"
                        className="btn sm"
                        onClick={() =>
                          copyText(item.fixPrompt, `已复制「${item.title}」纠偏 Prompt`)
                        }
                      >
                        <Copy className="i" />
                        <span>复制纠偏 Prompt</span>
                      </button>
                    </div>
                    {item.visualId ? renderVisualMockup(item.visualId) : <GlobalRuleSceneComparison item={item} />}
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 6 大维度结构化规则列表 */}
        <div className="gr-section-block">
          <div className="gr-block-head">
            <div className="gr-block-title">
              <h3>结构化全局铁律明细（{filteredRules.length} 条）</h3>
            </div>

            <div className="gr-seg" role="group" aria-label="切换规则视图密度">
              <button
                type="button"
                className={`gr-seg-btn ${viewMode === 'compact' ? 'on' : ''}`}
                onClick={() => setViewMode('compact')}
              >
                紧凑清单
              </button>
              <button
                type="button"
                className={`gr-seg-btn ${viewMode === 'detailed' ? 'on' : ''}`}
                onClick={() => setViewMode('detailed')}
              >
                详细对照
              </button>
            </div>
          </div>

          {/* 批量启停与分组展开控制条 */}
          <div className="gr-batch-bar">
            <div className="gr-batch-actions">
              <span className="hint" style={{ fontSize: 12, marginRight: 4 }}>
                快捷启停：
              </span>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => handleApplyPreset('all')}
              >
                全选 ({rules.length})
              </button>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => handleApplyPreset('must-only')}
              >
                仅必须红线 ({mustCount})
              </button>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => handleApplyPreset('none')}
              >
                清空启用
              </button>
            </div>

            {groupedRules.length > 1 && (
              <button
                type="button"
                className="btn ghost sm"
                onClick={handleToggleAllGroups}
              >
                {allGroupsCollapsed ? '全部展开分组' : '全部收起分组'}
              </button>
            )}
          </div>

          {groupedRules.length === 0 ? (
            <div className="gr-empty">
              <div className="gr-empty-icon">
                <SlidersHorizontal style={{ width: 18, height: 18 }} />
              </div>
              <h4>未找到匹配的全局规则</h4>
              <p>当前筛选维度、级别或关键词下暂无命中规则，可放宽筛选条件或直接新增一条自定义红线。</p>
              <div className="row" style={{ gap: 8, marginTop: 4 }}>
                <button type="button" className="btn sm" onClick={resetFilters}>
                  重置筛选条件
                </button>
                <button type="button" className="btn primary sm" onClick={openCreateModal}>
                  <Plus className="i" />
                  <span>新增自定义规则</span>
                </button>
              </div>
            </div>
          ) : (
            groupedRules.map((group) => {
              const groupEnabledCount = group.items.filter(
                (i) => enabledMap[i.id] ?? i.defaultEnabled
              ).length
              const isCollapsed = Boolean(collapsedGroups[group.category])
              const allGroupOn = groupEnabledCount === group.items.length

              return (
                <div key={group.category} className="gr-category-group">
                  <div className="gr-category-header">
                    <button
                      type="button"
                      className="gr-group-toggle"
                      aria-expanded={!isCollapsed}
                      onClick={() => toggleGroupCollapse(group.category)}
                    >
                      {isCollapsed ? (
                        <ChevronRight style={{ width: 15, height: 15 }} />
                      ) : (
                        <ChevronDown style={{ width: 15, height: 15 }} />
                      )}
                      <span>{group.category}</span>
                      <span className="hint mono" style={{ fontSize: 12, fontWeight: 500 }}>
                        {groupEnabledCount} / {group.items.length}
                      </span>
                    </button>

                    <div className="gr-group-meta">
                      <button
                        type="button"
                        className="btn ghost sm"
                        onClick={() =>
                          handleToggleGroupEnabled(group.category, group.items, !allGroupOn)
                        }
                      >
                        {allGroupOn ? '本类全关' : '本类全开'}
                      </button>
                    </div>
                  </div>

                  {!isCollapsed &&
                    (viewMode === 'compact' ? (
                      <div className="gr-compact-list">
                        {group.items.map((item) => {
                          const isEnabled = enabledMap[item.id] ?? item.defaultEnabled
                          const isExpanded = Boolean(expandedRuleIds[item.id])
                          return (
                            <div
                              key={item.id}
                              className={`gr-compact-item ${isEnabled ? '' : 'disabled'}`}
                            >
                              <div
                                className="gr-compact-row"
                                onClick={() => toggleCompactRowExpand(item.id)}
                              >
                                <div className="gr-compact-main">
                                  {isExpanded ? (
                                    <ChevronDown
                                      style={{ width: 14, height: 14, color: 'var(--ink-3)', flex: '0 0 auto' }}
                                    />
                                  ) : (
                                    <ChevronRight
                                      style={{ width: 14, height: 14, color: 'var(--ink-3)', flex: '0 0 auto' }}
                                    />
                                  )}
                                  {item.code && <span className="gr-code-badge">{item.code}</span>}
                                  <span className={`gr-severity-tag ${item.severity}`}>
                                    {item.severity === 'must' ? '必须' : '推荐'}
                                  </span>
                                  {item.isCustom && <span className="gr-custom-tag">自定义</span>}
                                  <span className="gr-compact-title" title={item.title}>
                                    {item.title}
                                  </span>
                                </div>

                                <div
                                  className="gr-compact-ops"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {item.isCustom && (
                                    <>
                                      <button
                                        type="button"
                                        className="iconbtn"
                                        title="编辑自定义规则"
                                        aria-label={`编辑 ${item.title}`}
                                        onClick={() => openEditModal(item)}
                                      >
                                        <Pencil style={{ width: 13, height: 13 }} />
                                      </button>
                                      <button
                                        type="button"
                                        className="iconbtn"
                                        title="删除自定义规则"
                                        aria-label={`删除 ${item.title}`}
                                        style={{ color: 'var(--error)' }}
                                        onClick={() => setDeleteTarget(item)}
                                      >
                                        <Trash2 style={{ width: 13, height: 13 }} />
                                      </button>
                                    </>
                                  )}
                                  <button
                                    type="button"
                                    className="btn ghost sm"
                                    title="复制单条纠偏 Prompt"
                                    onClick={() =>
                                      copyText(item.fixPrompt, `已复制「${item.title}」纠偏 Prompt`)
                                    }
                                  >
                                    <Copy className="i" />
                                    <span>纠偏</span>
                                  </button>
                                  <button
                                    type="button"
                                    role="switch"
                                    aria-checked={isEnabled}
                                    aria-label={`${isEnabled ? '停用' : '启用'}规则 ${item.title}`}
                                    className={`gr-switch ${isEnabled ? 'on' : ''}`}
                                    onClick={() => handleToggleRule(item)}
                                  />
                                </div>
                              </div>

                              {isExpanded && (
                                <div className="gr-compact-detail">
                                  <p className="gr-rule-text">{item.rule}</p>
                                  <div className="gr-diff-pair">
                                    <div className="gr-diff-cell dont">
                                      <strong>
                                        <XCircle style={{ width: 13, height: 13 }} />
                                        <span>错误做法</span>
                                      </strong>
                                      <span>{item.dontSummary}</span>
                                    </div>
                                    <div className="gr-diff-cell do">
                                      <strong>
                                        <CheckCircle2 style={{ width: 13, height: 13 }} />
                                        <span>正确做法</span>
                                      </strong>
                                      <span>{item.doSummary}</span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="gr-rules-list">
                        {group.items.map((item) => {
                          const isEnabled = enabledMap[item.id] ?? item.defaultEnabled
                          return (
                            <article
                              key={item.id}
                              className={`gr-rule-card ${isEnabled ? '' : 'disabled'}`}
                            >
                              <div className="gr-rule-top">
                                <div className="gr-rule-meta">
                                  <div className="gr-rule-badges">
                                    {item.code && <span className="gr-code-badge">{item.code}</span>}
                                    <span className={`gr-severity-tag ${item.severity}`}>
                                      {item.severity === 'must' ? '必须红线' : '推荐实践'}
                                    </span>
                                    <span className="tag">{item.category}</span>
                                    {item.isCustom && <span className="gr-custom-tag">自定义</span>}
                                  </div>
                                  <h4 className="gr-rule-title">{item.title}</h4>
                                </div>

                                <div className="gr-rule-controls">
                                  <span className="hint" style={{ fontSize: 12 }}>
                                    {isEnabled ? '已启用' : '已停用'}
                                  </span>
                                  <button
                                    type="button"
                                    role="switch"
                                    aria-checked={isEnabled}
                                    aria-label={`${isEnabled ? '停用' : '启用'}规则 ${item.title}`}
                                    className={`gr-switch ${isEnabled ? 'on' : ''}`}
                                    onClick={() => handleToggleRule(item)}
                                  />
                                </div>
                              </div>

                              <p className="gr-rule-text">{item.rule}</p>

                              <div className="gr-diff-pair">
                                <div className="gr-diff-cell dont">
                                  <strong>
                                    <XCircle style={{ width: 13, height: 13 }} />
                                    <span>错误做法</span>
                                  </strong>
                                  <span>{item.dontSummary}</span>
                                </div>
                                <div className="gr-diff-cell do">
                                  <strong>
                                    <CheckCircle2 style={{ width: 13, height: 13 }} />
                                    <span>正确做法</span>
                                  </strong>
                                  <span>{item.doSummary}</span>
                                </div>
                              </div>

                              <div className="gr-rule-foot">
                                <div className="gr-rule-actions">
                                  {item.isCustom && (
                                    <>
                                      <button
                                        type="button"
                                        className="btn ghost sm"
                                        onClick={() => openEditModal(item)}
                                      >
                                        <Pencil className="i" />
                                        <span>编辑</span>
                                      </button>
                                      <button
                                        type="button"
                                        className="btn ghost sm"
                                        style={{ color: 'var(--error)' }}
                                        onClick={() => setDeleteTarget(item)}
                                      >
                                        <Trash2 className="i" />
                                        <span>删除</span>
                                      </button>
                                    </>
                                  )}
                                  <button
                                    type="button"
                                    className="btn sm"
                                    onClick={() =>
                                      copyText(item.fixPrompt, `已复制「${item.title}」纠偏 Prompt`)
                                    }
                                  >
                                    <Copy className="i" />
                                    <span>复制纠偏 Prompt</span>
                                  </button>
                                </div>
                              </div>
                            </article>
                          )
                        })}
                      </div>
                    ))}
                </div>
              )
            })
          )}
        </div>
      </section>

      {/* 新增 / 编辑自定义全局规则弹窗 */}
      {editorOpen && (
        <div
          className="gr-scrim on"
          onClick={() => setEditorOpen(false)}
        >
          <div
            className="gr-modal"
            role="dialog"
            aria-modal="true"
            aria-label={editingId ? '编辑自定义全局规则' : '新增自定义全局规则'}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gr-modal-head">
              <div>
                <h3>{editingId ? '编辑自定义全局规则' : '新增自定义全局规则'}</h3>
              </div>
              <button
                type="button"
                className="iconbtn"
                aria-label="关闭弹窗"
                onClick={() => setEditorOpen(false)}
              >
                <X className="i" />
              </button>
            </div>

            <div className="gr-modal-body">
              <div className="gr-field-grid">
                <div className="gr-field">
                  <label>所属维度</label>
                  <CustomSelect
                    ariaLabel="选择所属维度"
                    value={formState.category}
                    onChange={(val) =>
                      setFormState((prev) => ({ ...prev, category: val as GlobalRuleCategory }))
                    }
                    options={GLOBAL_RULE_CATEGORIES.map((c) => ({ value: c, label: c }))}
                  />
                </div>

                <div className="gr-field">
                  <label>约束级别</label>
                  <div className="gr-seg" style={{ height: 34, width: '100%' }}>
                    <button
                      type="button"
                      style={{ flex: 1, height: '100%' }}
                      className={`gr-seg-btn ${formState.severity === 'must' ? 'on' : ''}`}
                      onClick={() => setFormState((prev) => ({ ...prev, severity: 'must' }))}
                    >
                      必须红线
                    </button>
                    <button
                      type="button"
                      style={{ flex: 1, height: '100%' }}
                      className={`gr-seg-btn ${formState.severity === 'recommended' ? 'on' : ''}`}
                      onClick={() =>
                        setFormState((prev) => ({ ...prev, severity: 'recommended' }))
                      }
                    >
                      推荐实践
                    </button>
                  </div>
                </div>
              </div>

              <div className="gr-field">
                <label htmlFor="gr-custom-title">规则标题（必填）</label>
                <input
                  id="gr-custom-title"
                  type="text"
                  className={`gr-input ${formErrors.title ? 'err' : ''}`}
                  placeholder="例如：禁止在表格导出中遗漏时区标识"
                  value={formState.title}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, title: e.target.value }))
                    if (formErrors.title) {
                      setFormErrors((prev) => ({ ...prev, title: undefined }))
                    }
                  }}
                />
                {formErrors.title && <span className="gr-field-error">{formErrors.title}</span>}
              </div>

              <div className="gr-field">
                <label htmlFor="gr-custom-rule">给 AI 的精确执行指令（必填）</label>
                <textarea
                  id="gr-custom-rule"
                  className={`gr-textarea ${formErrors.rule ? 'err' : ''}`}
                  placeholder="明确描述必须遵守的交互约束、边界条件与禁止事项"
                  value={formState.rule}
                  onChange={(e) => {
                    setFormState((prev) => ({ ...prev, rule: e.target.value }))
                    if (formErrors.rule) {
                      setFormErrors((prev) => ({ ...prev, rule: undefined }))
                    }
                  }}
                />
                {formErrors.rule && <span className="gr-field-error">{formErrors.rule}</span>}
              </div>

              {/* 渐进展开：高级对比与纠偏词选填 */}
              <div>
                <button
                  type="button"
                  className="gr-collapse-btn"
                  aria-expanded={advancedOpen}
                  onClick={() => setAdvancedOpen((v) => !v)}
                >
                  <span>
                    补充反例、正例与单条纠偏提示词（选填，收起自动沿用规则正文）
                  </span>
                  {advancedOpen ? (
                    <ChevronDown style={{ width: 15, height: 15 }} />
                  ) : (
                    <ChevronRight style={{ width: 15, height: 15 }} />
                  )}
                </button>

                {advancedOpen && (
                  <div
                    style={{
                      marginTop: 10,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10
                    }}
                  >
                    <div className="gr-field">
                      <label htmlFor="gr-custom-dont">反例摘要（错误做法）</label>
                      <input
                        id="gr-custom-dont"
                        type="text"
                        className="gr-input"
                        placeholder="留空将自动生成默认反例说明"
                        value={formState.dontSummary ?? ''}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, dontSummary: e.target.value }))
                        }
                      />
                    </div>
                    <div className="gr-field">
                      <label htmlFor="gr-custom-do">正例摘要（正确做法）</label>
                      <input
                        id="gr-custom-do"
                        type="text"
                        className="gr-input"
                        placeholder="留空将自动沿用上方执行指令"
                        value={formState.doSummary ?? ''}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, doSummary: e.target.value }))
                        }
                      />
                    </div>
                    <div className="gr-field">
                      <label htmlFor="gr-custom-fix">单条纠偏 Prompt</label>
                      <textarea
                        id="gr-custom-fix"
                        className="gr-textarea"
                        style={{ minHeight: 62 }}
                        placeholder="留空将按标题与指令自动合成"
                        value={formState.fixPrompt ?? ''}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, fixPrompt: e.target.value }))
                        }
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="gr-modal-foot">
              <button type="button" className="btn" onClick={() => setEditorOpen(false)}>
                取消
              </button>
              <button type="button" className="btn primary" onClick={handleSaveCustomRule}>
                {editingId ? '保存修改' : '保存并启用'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 删除自定义规则二次确认弹窗 */}
      {deleteTarget && (
        <div
          className="gr-scrim on"
          style={{ zIndex: 62 }}
          onClick={() => setDeleteTarget(null)}
        >
          <div
            className="gr-modal sm"
            role="dialog"
            aria-modal="true"
            aria-label="确认删除自定义规则"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gr-modal-head">
              <div>
                <h3>确认删除自定义规则？</h3>
                <p>删除后「{deleteTarget.title}」将从本地全局红线库中移除且不可恢复。</p>
              </div>
              <button
                type="button"
                className="iconbtn"
                aria-label="关闭确认框"
                onClick={() => setDeleteTarget(null)}
              >
                <X className="i" />
              </button>
            </div>
            <div className="gr-modal-foot">
              <button type="button" className="btn" onClick={() => setDeleteTarget(null)}>
                取消
              </button>
              <button
                type="button"
                className="gr-btn-danger-solid"
                onClick={handleConfirmDelete}
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
