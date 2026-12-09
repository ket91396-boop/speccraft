import { useMemo, useState } from 'react'
import { Check, ChevronDown, ChevronRight, Loader2, RotateCcw, ShieldAlert } from 'lucide-react'
import { CustomSelect } from '../CustomSelect'
import { useToast } from '../ToastProvider'

interface RuleFormState {
  ruleName: string
  metric: 'error_rate' | 'p95_latency' | 'queue_lag'
  operator: '>' | '>='
  threshold: string
  windowMin: '3m' | '5m' | '10m'
  targets: string[]
  channel: 'wecom' | 'feishu' | 'webhook'
  receiverGroup: string
  webhookUrl: string
  webhookSign: boolean
  enableEscalate: boolean
  escalateAfter: '10m' | '15m' | '30m'
  escalateOwner: string
  dedupeWindow: '5m' | '15m' | '30m'
  quietHours: boolean
  ticketSync: boolean
}

const DEFAULT_SAVED_STATE: RuleFormState = {
  ruleName: '支付网关接口错误率告警策略',
  metric: 'error_rate',
  operator: '>',
  threshold: '2.0',
  windowMin: '5m',
  targets: ['核心交易系统', '支付网关'],
  channel: 'wecom',
  receiverGroup: '核心值班 SRE 组',
  webhookUrl: 'https://hooks.ops.internal/v2/alert-notify',
  webhookSign: true,
  enableEscalate: false,
  escalateAfter: '15m',
  escalateOwner: '值班负责人（林致远）',
  dedupeWindow: '15m',
  quietHours: false,
  ticketSync: true
}

const ALL_TARGETS = ['核心交易系统', '支付网关', '订单中心', '数据管道', '账户鉴权']

const METRIC_META: Record<RuleFormState['metric'], { label: string; unit: string }> = {
  error_rate: { label: 'HTTP 5xx 错误率', unit: '%' },
  p95_latency: { label: '接口 P95 耗时', unit: 'ms' },
  queue_lag: { label: '消息消费积压量', unit: '条' }
}

const CHANNEL_LABEL: Record<RuleFormState['channel'], string> = {
  wecom: '企业微信群机器人',
  feishu: '飞书值班通知群',
  webhook: '自定义 Webhook 回调'
}

interface Props {
  narrow?: boolean
}

export function RuleConfigFormTemplate({ narrow = false }: Props) {
  const { showToast } = useToast()

  // 已有配置（默认摘要态收起）vs 新建配置（默认展开编辑）；为便于直观检视双区表单，首屏默认展开已有策略详情，点击“已有策略（摘要态）”或“收起详细配置”可一键折叠回摘要态
  const [formMode, setFormMode] = useState<'existing' | 'new'>('existing')
  const [editorExpanded, setEditorExpanded] = useState(true)

  const [savedState, setSavedState] = useState<RuleFormState>(DEFAULT_SAVED_STATE)
  const [draft, setDraft] = useState<RuleFormState>(DEFAULT_SAVED_STATE)

  // 同层级互斥展开的子面板（生效系统范围 vs 高级与外部集成）
  const [openPanel, setOpenPanel] = useState<'none' | 'targets' | 'advanced'>('none')
  const [errors, setErrors] = useState<Partial<Record<'ruleName' | 'threshold' | 'webhookUrl', string>>>({})
  const [saving, setSaving] = useState(false)

  const isExpanded = formMode === 'new' || editorExpanded

  const isDirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(savedState),
    [draft, savedState]
  )

  const metricInfo = METRIC_META[draft.metric]

  const summarySentence = useMemo(() => {
    const winLabel = draft.windowMin === '3m' ? '连续 3 分钟' : draft.windowMin === '5m' ? '连续 5 分钟' : '连续 10 分钟'
    const escText = draft.enableEscalate
      ? `；若 ${draft.escalateAfter} 未确认则自动升级至${draft.escalateOwner}`
      : ''
    return `如果 ${winLabel}「${metricInfo.label}」${draft.operator} ${draft.threshold || '—'}${metricInfo.unit}（覆盖 ${draft.targets.length} 个系统），则推送至「${CHANNEL_LABEL[draft.channel]}${draft.channel === 'webhook' ? '' : ` · ${draft.receiverGroup}`}」${escText}。`
  }, [draft, metricInfo])

  const patchDraft = <K extends keyof RuleFormState>(key: K, val: RuleFormState[K]) => {
    setDraft((prev) => ({ ...prev, [key]: val }))
    if (key === 'ruleName' || key === 'threshold' || key === 'webhookUrl') {
      setErrors((prev) => ({ ...prev, [key]: undefined }))
    }
  }

  const toggleTarget = (name: string) => {
    setDraft((prev) => {
      const exists = prev.targets.includes(name)
      const next = exists ? prev.targets.filter((t) => t !== name) : [...prev.targets, name]
      return { ...prev, targets: next }
    })
  }

  const handleReset = () => {
    setDraft(savedState)
    setErrors({})
    showToast('已还原至上次保存的策略配置')
  }

  const handleSave = () => {
    const nextErr: typeof errors = {}
    if (!draft.ruleName.trim()) {
      nextErr.ruleName = '请填写策略名称'
    }
    const num = Number(draft.threshold)
    if (!draft.threshold.trim() || Number.isNaN(num) || num <= 0) {
      nextErr.threshold = '请输入大于 0 的有效阈值'
    }
    if (draft.channel === 'webhook' && !/^https?:\/\/.+/.test(draft.webhookUrl.trim())) {
      nextErr.webhookUrl = '请输入以 http:// 或 https:// 开头的回调地址'
    }

    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr)
      if (!isExpanded) setEditorExpanded(true)
      showToast('请先修正表单中的校验错误')
      return
    }

    setSaving(true)
    window.setTimeout(() => {
      setSaving(false)
      setSavedState(draft)
      if (formMode === 'new') {
        setFormMode('existing')
        setEditorExpanded(false)
      }
      showToast(`策略「${draft.ruleName.trim()}」已校验并下发生效`)
    }, 520)
  }

  return (
    <div className={`tpl-app-frame ${narrow ? 'is-narrow' : ''}`}>
      {/* 单层顶栏：模块名 + 已有/新建切换（无重复大标题） */}
      <div className="tpl-topbar">
        <div className="tpl-topbar-left">
          <b className="tpl-module-title">告警通知策略配置</b>
          <span className={`tag ${isDirty ? 'warn' : 'ok'}`} style={{ height: 22, fontSize: 11.5 }}>
            {isDirty ? '有未保存更改' : '已同步生效'}
          </span>
        </div>
        <div className="seg" role="tablist" aria-label="策略编辑模式">
          <button
            type="button"
            role="tab"
            aria-selected={formMode === 'existing'}
            className={formMode === 'existing' ? 'on' : ''}
            onClick={() => {
              setFormMode('existing')
              setEditorExpanded(false)
              setOpenPanel('none')
            }}
          >
            已有策略（摘要态）
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={formMode === 'new'}
            className={formMode === 'new' ? 'on' : ''}
            onClick={() => {
              setFormMode('new')
              setOpenPanel('none')
            }}
          >
            新建策略（展开态）
          </button>
        </div>
      </div>

      {/* 顶部实时自然语言摘要态 */}
      <div className="tpl-summary-card">
        <div className="tpl-summary-body">
          <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
            <b style={{ fontSize: 14 }}>{draft.ruleName.trim() || '未命名告警策略'}</b>
            <span className="tag brand" style={{ height: 21, fontSize: 11 }}>
              去重 {draft.dedupeWindow}
            </span>
            {draft.ticketSync && (
              <span className="tag" style={{ height: 21, fontSize: 11 }}>
                自动同步工单
              </span>
            )}
          </div>
          <p className="tpl-summary-text">{summarySentence}</p>
        </div>

        {formMode === 'existing' && (
          <button
            type="button"
            className="btn sm"
            onClick={() => setEditorExpanded((v) => !v)}
          >
            {editorExpanded ? '收起详细配置' : '展开编辑配置'}
          </button>
        )}
      </div>

      {/* 主体渐进展开编辑区：如果（触发条件） / 则（执行动作）双区逻辑分组 */}
      {isExpanded && (
        <div className="section-stack" style={{ gap: 14 }}>
          <div className="card">
            <div className="card-b" style={{ paddingBottom: 14 }}>
              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="tpl4-rule-name">策略名称</label>
                <input
                  id="tpl4-rule-name"
                  className="input"
                  placeholder="请输入清晰的业务策略名称"
                  value={draft.ruleName}
                  onChange={(e) => patchDraft('ruleName', e.target.value)}
                />
                {errors.ruleName && (
                  <span className="tpl-field-error">{errors.ruleName}</span>
                )}
              </div>
            </div>
          </div>

          <div className={`tpl-if-then-grid ${narrow ? 'is-narrow' : ''}`}>
            {/* 左区：如果（触发条件） */}
            <div className="card tpl-logic-card">
              <div className="card-h" style={{ justifyContent: 'space-between' }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="tpl-logic-badge is-if">如果</span>
                  <h3>触发条件</h3>
                </div>
                <span className="hint" style={{ fontSize: 11.5 }}>
                  满足全部条件时触发
                </span>
              </div>

              <div className="card-b section-stack" style={{ gap: 14 }}>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label>监控指标</label>
                  <CustomSelect
                    ariaLabel="选择监控指标"
                    value={draft.metric}
                    onChange={(v) => patchDraft('metric', v as RuleFormState['metric'])}
                    options={[
                      { value: 'error_rate', label: 'HTTP 5xx 错误率 (%)' },
                      { value: 'p95_latency', label: '接口 P95 耗时 (ms)' },
                      { value: 'queue_lag', label: '消息消费积压量 (条)' }
                    ]}
                  />
                </div>

                <div className="tpl-inline-3">
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label>统计窗口</label>
                    <CustomSelect
                      ariaLabel="选择统计窗口"
                      value={draft.windowMin}
                      onChange={(v) => patchDraft('windowMin', v as RuleFormState['windowMin'])}
                      options={[
                        { value: '3m', label: '连续 3 分钟' },
                        { value: '5m', label: '连续 5 分钟' },
                        { value: '10m', label: '连续 10 分钟' }
                      ]}
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label>比较符</label>
                    <CustomSelect
                      ariaLabel="选择比较符"
                      value={draft.operator}
                      onChange={(v) => patchDraft('operator', v as RuleFormState['operator'])}
                      options={[
                        { value: '>', label: '大于 (>)' },
                        { value: '>=', label: '大于等于 (>=)' }
                      ]}
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="tpl4-threshold">阈值（{metricInfo.unit}）</label>
                    <input
                      id="tpl4-threshold"
                      className="input mono"
                      value={draft.threshold}
                      onChange={(e) => patchDraft('threshold', e.target.value)}
                    />
                  </div>
                </div>
                {errors.threshold && (
                  <span className="tpl-field-error" style={{ marginTop: -8 }}>
                    {errors.threshold}
                  </span>
                )}

                {/* 互斥折叠子面板 A：生效系统范围 */}
                <div className="tpl-fold-box">
                  <button
                    type="button"
                    className="tpl-fold-head"
                    aria-expanded={openPanel === 'targets'}
                    onClick={() =>
                      setOpenPanel((p) => (p === 'targets' ? 'none' : 'targets'))
                    }
                  >
                    {openPanel === 'targets' ? (
                      <ChevronDown style={{ width: 14, height: 14 }} />
                    ) : (
                      <ChevronRight style={{ width: 14, height: 14 }} />
                    )}
                    <span>生效系统范围</span>
                    <span className="hint" style={{ marginLeft: 'auto', fontSize: 12 }}>
                      已选 {draft.targets.length} 个系统
                    </span>
                  </button>

                  {openPanel === 'targets' && (
                    <div className="tpl-fold-body">
                      <div className="chip-row">
                        {ALL_TARGETS.map((sys) => {
                          const on = draft.targets.includes(sys)
                          return (
                            <button
                              key={sys}
                              type="button"
                              className={`chip ${on ? 'on' : ''}`}
                              onClick={() => toggleTarget(sys)}
                            >
                              {on && <Check style={{ width: 12, height: 12 }} />}
                              <span>{sys}</span>
                            </button>
                          )
                        })}
                      </div>
                      <div className="row" style={{ justifyContent: 'flex-end', marginTop: 10 }}>
                        <button
                          type="button"
                          className="btn sm"
                          onClick={() => setOpenPanel('none')}
                        >
                          收起选择
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 右区：则（执行动作 + 条件联动渲染） */}
            <div className="card tpl-logic-card">
              <div className="card-h" style={{ justifyContent: 'space-between' }}>
                <div className="row" style={{ gap: 8 }}>
                  <span className="tpl-logic-badge is-then">则</span>
                  <h3>执行动作</h3>
                </div>
                <span className="hint" style={{ fontSize: 11.5 }}>
                  通知与自动升级
                </span>
              </div>

              <div className="card-b section-stack" style={{ gap: 14 }}>
                <div className="field" style={{ marginBottom: 0 }}>
                  <label>通知通道</label>
                  <CustomSelect
                    ariaLabel="选择通知通道"
                    value={draft.channel}
                    onChange={(v) => patchDraft('channel', v as RuleFormState['channel'])}
                    options={[
                      { value: 'wecom', label: '企业微信群机器人' },
                      { value: 'feishu', label: '飞书值班通知群' },
                      { value: 'webhook', label: '自定义 Webhook 回调' }
                    ]}
                  />
                </div>

                {/* 条件联动字段 1：仅选择 Webhook 时渲染回调地址与签名开关 */}
                {draft.channel === 'webhook' ? (
                  <div className="tpl-cond-group">
                    <div className="field" style={{ marginBottom: 10 }}>
                      <label htmlFor="tpl4-webhook">Webhook 回调地址</label>
                      <input
                        id="tpl4-webhook"
                        className="input mono"
                        value={draft.webhookUrl}
                        onChange={(e) => patchDraft('webhookUrl', e.target.value)}
                      />
                      {errors.webhookUrl && (
                        <span className="tpl-field-error">{errors.webhookUrl}</span>
                      )}
                    </div>
                    <div className="row" style={{ justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 12.5, color: 'var(--ink-2)' }}>
                        附加 HMAC-SHA256 请求签名头
                      </span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={draft.webhookSign}
                        aria-label="开启 Webhook 请求签名"
                        className={`switch ${draft.webhookSign ? 'on' : ''}`}
                        onClick={() => patchDraft('webhookSign', !draft.webhookSign)}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label>默认接收值班组</label>
                    <CustomSelect
                      ariaLabel="选择默认接收值班组"
                      value={draft.receiverGroup}
                      onChange={(v) => patchDraft('receiverGroup', v)}
                      options={[
                        { value: '核心值班 SRE 组', label: '核心值班 SRE 组' },
                        { value: '支付架构研发组', label: '支付架构研发组' },
                        { value: '数据平台运维组', label: '数据平台运维组' }
                      ]}
                    />
                  </div>
                )}

                {/* 条件联动字段 2：超时未响应自动升级开关 */}
                <div className="tpl-cond-toggle-row">
                  <div>
                    <b style={{ fontSize: 13, display: 'block' }}>超时未响应自动升级</b>
                    <span className="hint" style={{ fontSize: 11.5 }}>
                      开启后配置等待时长与二线升级接收人
                    </span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={draft.enableEscalate}
                    aria-label="开启超时未响应自动升级"
                    className={`switch ${draft.enableEscalate ? 'on' : ''}`}
                    onClick={() => patchDraft('enableEscalate', !draft.enableEscalate)}
                  />
                </div>

                {draft.enableEscalate && (
                  <div className="tpl-cond-group">
                    <div className="tpl-inline-2">
                      <div className="field" style={{ marginBottom: 0 }}>
                        <label>等待时长</label>
                        <CustomSelect
                          ariaLabel="选择升级等待时长"
                          value={draft.escalateAfter}
                          onChange={(v) =>
                            patchDraft('escalateAfter', v as RuleFormState['escalateAfter'])
                          }
                          options={[
                            { value: '10m', label: '10 分钟未确认' },
                            { value: '15m', label: '15 分钟未确认' },
                            { value: '30m', label: '30 分钟未确认' }
                          ]}
                        />
                      </div>
                      <div className="field" style={{ marginBottom: 0 }}>
                        <label>升级接收人</label>
                        <CustomSelect
                          ariaLabel="选择升级接收人"
                          value={draft.escalateOwner}
                          onChange={(v) => patchDraft('escalateOwner', v)}
                          options={[
                            { value: '值班负责人（林致远）', label: '值班负责人（林致远）' },
                            { value: '架构值班经理（陈思远）', label: '架构值班经理（陈思远）' }
                          ]}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 默认折叠的高级配置与外部集成区（与生效范围互斥展开） */}
          <div className="card">
            <button
              type="button"
              className="tpl-adv-toggle"
              aria-expanded={openPanel === 'advanced'}
              onClick={() =>
                setOpenPanel((p) => (p === 'advanced' ? 'none' : 'advanced'))
              }
            >
              {openPanel === 'advanced' ? (
                <ChevronDown style={{ width: 15, height: 15 }} />
              ) : (
                <ChevronRight style={{ width: 15, height: 15 }} />
              )}
              <b>高级抑制与外部系统集成</b>
              <span className="hint" style={{ marginLeft: 'auto', fontSize: 12 }}>
                抑制窗口 {draft.dedupeWindow} · {draft.quietHours ? '开启夜间静默' : '全天检测'} ·{' '}
                {draft.ticketSync ? '自动建单' : '仅通知'}
              </span>
            </button>

            {openPanel === 'advanced' && (
              <div className="card-b tpl-adv-body">
                <div className={`tpl-adv-grid ${narrow ? 'is-narrow' : ''}`}>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label>重复告警抑制窗口</label>
                    <CustomSelect
                      ariaLabel="选择重复告警抑制窗口"
                      value={draft.dedupeWindow}
                      onChange={(v) =>
                        patchDraft('dedupeWindow', v as RuleFormState['dedupeWindow'])
                      }
                      options={[
                        { value: '5m', label: '5 分钟内合并通知' },
                        { value: '15m', label: '15 分钟内合并通知' },
                        { value: '30m', label: '30 分钟内合并通知' }
                      ]}
                    />
                  </div>

                  <div className="tpl-adv-switch-card">
                    <div>
                      <b style={{ fontSize: 12.5, display: 'block' }}>夜间低优先级静默</b>
                      <span className="hint" style={{ fontSize: 11.5 }}>
                        00:00–07:00 仅放行严重级别告警
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={draft.quietHours}
                      aria-label="开启夜间低优先级静默"
                      className={`switch ${draft.quietHours ? 'on' : ''}`}
                      onClick={() => patchDraft('quietHours', !draft.quietHours)}
                    />
                  </div>

                  <div className="tpl-adv-switch-card">
                    <div>
                      <b style={{ fontSize: 12.5, display: 'block' }}>自动同步创建应急工单</b>
                      <span className="hint" style={{ fontSize: 11.5 }}>
                        触发时联动写入工单池并关联值班人
                      </span>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={draft.ticketSync}
                      aria-label="开启自动同步创建应急工单"
                      className={`switch ${draft.ticketSync ? 'on' : ''}`}
                      onClick={() => patchDraft('ticketSync', !draft.ticketSync)}
                    />
                  </div>
                </div>

                <div className="row" style={{ justifyContent: 'flex-end', marginTop: 12 }}>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => setOpenPanel('none')}
                  >
                    收起高级配置
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 唯一底部主操作栏：全页仅此 1 个高强调主按钮 */}
      <div className="tpl-sticky-footer">
        <div className="row" style={{ gap: 8, minWidth: 0 }}>
          <ShieldAlert style={{ width: 15, height: 15, color: isDirty ? 'var(--warn)' : 'var(--ink-3)', flex: 'none' }} />
          <span className="hint tpl-ellipsis" style={{ fontSize: 12 }}>
            {isDirty ? '存在未保存变更，保存后即时同步至告警引擎' : '当前配置与线上生效版本一致'}
          </span>
        </div>

        <div className="row" style={{ gap: 8, flex: 'none' }}>
          <button
            type="button"
            className="btn sm"
            disabled={!isDirty || saving}
            onClick={handleReset}
          >
            <RotateCcw style={{ width: 13, height: 13 }} />
            <span>还原修改</span>
          </button>
          <button
            type="button"
            className="btn primary sm"
            disabled={saving}
            onClick={handleSave}
          >
            {saving ? (
              <>
                <Loader2 className="i tpl-spin" />
                <span>正在校验并下发…</span>
              </>
            ) : (
              <>
                <Check className="i" />
                <span>保存策略</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
