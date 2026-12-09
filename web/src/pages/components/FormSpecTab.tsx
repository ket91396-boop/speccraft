import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { CustomSelect } from '../../components/CustomSelect'
import { useToast } from '../../components/ToastProvider'

export function FormVerifyLab() {
  const { showToast } = useToast()

  // 编辑已有（默认摘要态） vs 新建配置（默认展开）
  const [formMode, setFormMode] = useState<'existing' | 'new'>('existing')
  const [summaryExpanded, setSummaryExpanded] = useState(false)

  // “如果”条件字段
  const [metric, setMetric] = useState('error_rate')
  const [threshold, setThreshold] = useState('5')
  const [windowMin, setWindowMin] = useState('5m')

  // “则”动作与条件联动字段
  const [channel, setChannel] = useState('wecom')
  const [enableEscalate, setEnableEscalate] = useState(false)
  const [escalateAfter, setEscalateAfter] = useState('15m')
  const [escalateOwner, setEscalateOwner] = useState('sre_lead')

  // 同抽屉内互斥展开的两个子选择器（打开 B 自动关闭 A）
  const [openSelector, setOpenSelector] = useState<'none' | 'targets' | 'advanced'>('none')
  const [selectedTargets, setSelectedTargets] = useState<string[]>(['核心交易系统', '支付网关'])
  const [webhookUrl, setWebhookUrl] = useState('https://hooks.ops.internal/alert-v2')

  const isEditingExpanded = formMode === 'new' || summaryExpanded

  const toggleTarget = (name: string) => {
    setSelectedTargets((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    )
  }

  return (
    <div className="section-stack">
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h3>业务逻辑分组与渐进展开表单</h3>
          </div>
          <div className="seg">
            <button
              type="button"
              className={formMode === 'existing' ? 'on' : ''}
              onClick={() => {
                setFormMode('existing')
                setSummaryExpanded(false)
                setOpenSelector('none')
              }}
            >
              已有配置（默认摘要态）
            </button>
            <button
              type="button"
              className={formMode === 'new' ? 'on' : ''}
              onClick={() => {
                setFormMode('new')
                setOpenSelector('none')
              }}
            >
              新建配置（默认展开）
            </button>
          </div>
        </div>

        <div className="card-b section-stack" style={{ gap: 14 }}>
          {formMode === 'existing' && (
            <div
              style={{
                padding: '13px 16px',
                borderRadius: 12,
                background: 'var(--surface-2)',
                border: '1px solid var(--line)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap'
              }}
            >
              <div>
                <div className="row" style={{ gap: 8, marginBottom: 3 }}>
                  <b>交易接口错误率告警策略</b>
                  <span className="tag ok">已启用</span>
                </div>
                <div className="hint" style={{ color: 'var(--ink-2)' }}>
                  如果：5 分钟内错误率 &gt; {threshold}% ｜ 则：发送至企微告警群（覆盖 {selectedTargets.length} 个系统
                  {enableEscalate ? `，超时 ${escalateAfter} 升级` : ''}）
                </div>
              </div>
              <button
                type="button"
                className="btn sm"
                onClick={() => setSummaryExpanded((v) => !v)}
              >
                {summaryExpanded ? '收起编辑细节' : '展开编辑配置'}
              </button>
            </div>
          )}

          {isEditingExpanded && (
            <div className="section-stack" style={{ gap: 14 }}>
              <div className="g2" style={{ marginBottom: 0 }}>
                {/* 如果（触发条件） */}
                <div
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    border: '1px solid var(--line)',
                    background: 'var(--surface)'
                  }}
                >
                  <div className="row" style={{ gap: 8, marginBottom: 12 }}>
                    <span className="tag brand">如果 · 触发条件</span>
                    <span className="hint">满足以下条件时触发策略</span>
                  </div>
                  <div className="field" style={{ marginBottom: 12 }}>
                    <label>监控指标</label>
                    <CustomSelect
                      ariaLabel="监控指标"
                      value={metric}
                      onChange={setMetric}
                      options={[
                        { value: 'error_rate', label: '接口错误率 (%)' },
                        { value: 'p95_latency', label: 'P95 响应耗时 (ms)' },
                        { value: 'log_drop', label: '日志采集丢包数' }
                      ]}
                    />
                  </div>
                  <div className="formgrid">
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label htmlFor="form-th">触发阈值</label>
                      <input
                        id="form-th"
                        className="input"
                        value={threshold}
                        onChange={(e) => setThreshold(e.target.value)}
                      />
                    </div>
                    <div className="field" style={{ marginBottom: 0 }}>
                      <label>统计窗口</label>
                      <CustomSelect
                        ariaLabel="统计窗口"
                        value={windowMin}
                        onChange={setWindowMin}
                        options={[
                          { value: '1m', label: '最近 1 分钟' },
                          { value: '5m', label: '最近 5 分钟' },
                          { value: '15m', label: '最近 15 分钟' }
                        ]}
                      />
                    </div>
                  </div>
                </div>

                {/* 则（执行动作） */}
                <div
                  style={{
                    padding: 16,
                    borderRadius: 12,
                    border: '1px solid var(--line)',
                    background: 'var(--surface)'
                  }}
                >
                  <div className="row" style={{ gap: 8, marginBottom: 12 }}>
                    <span className="tag ok">则 · 执行动作</span>
                    <span className="hint">按顺序分派通知与升级</span>
                  </div>
                  <div className="field" style={{ marginBottom: 12 }}>
                    <label>默认通知渠道</label>
                    <CustomSelect
                      ariaLabel="默认通知渠道"
                      value={channel}
                      onChange={setChannel}
                      options={[
                        { value: 'wecom', label: '企业微信值班群' },
                        { value: 'email', label: '值班负责人邮件' },
                        { value: 'sms', label: '电话 + 短信强提醒' }
                      ]}
                    />
                  </div>

                  <label className="chk-line" style={{ marginBottom: enableEscalate ? 12 : 0 }}>
                    <input
                      type="checkbox"
                      checked={enableEscalate}
                      onChange={(e) => setEnableEscalate(e.target.checked)}
                    />
                    <span>开启超时未恢复自动升级（条件联动字段）</span>
                  </label>

                  {enableEscalate && (
                    <div className="formgrid" style={{ paddingTop: 4 }}>
                      <div className="field" style={{ marginBottom: 0 }}>
                        <label>超时时长</label>
                        <CustomSelect
                          ariaLabel="超时时长"
                          value={escalateAfter}
                          onChange={setEscalateAfter}
                          options={[
                            { value: '10m', label: '10 分钟未恢复' },
                            { value: '15m', label: '15 分钟未恢复' },
                            { value: '30m', label: '30 分钟未恢复' }
                          ]}
                        />
                      </div>
                      <div className="field" style={{ marginBottom: 0 }}>
                        <label>升级接收人</label>
                        <CustomSelect
                          ariaLabel="升级接收人"
                          value={escalateOwner}
                          onChange={setEscalateOwner}
                          options={[
                            { value: 'sre_lead', label: '值班 SRE 主管' },
                            { value: 'oncall_dir', label: '系统负责人' }
                          ]}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 互斥展开器 A & B */}
              <div className="section-stack" style={{ gap: 10 }}>
                <div className="collapse-box">
                  <button
                    type="button"
                    className="collapse-trigger"
                    onClick={() =>
                      setOpenSelector((prev) => (prev === 'targets' ? 'none' : 'targets'))
                    }
                  >
                    <span className="row" style={{ gap: 8 }}>
                      {openSelector === 'targets' ? (
                        <ChevronDown className="i" />
                      ) : (
                        <ChevronRight className="i" />
                      )}
                      <span>作用范围选择器（互斥展开 A）</span>
                    </span>
                    <span className="hint">
                      已选：{selectedTargets.length > 0 ? selectedTargets.join('、') : '未选择'}
                    </span>
                  </button>
                  {openSelector === 'targets' && (
                    <div className="collapse-body">
                      <div className="chk-list" style={{ marginBottom: 12 }}>
                        {['核心交易系统', '支付网关', '用户账户中心', '清结算引擎'].map((name) => (
                          <label key={name} className="chk">
                            <input
                              type="checkbox"
                              checked={selectedTargets.includes(name)}
                              onChange={() => toggleTarget(name)}
                            />
                            <span>{name}</span>
                          </label>
                        ))}
                      </div>
                      <div className="row" style={{ justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn sm"
                          onClick={() => setOpenSelector('none')}
                        >
                          完成并收起
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="collapse-box">
                  <button
                    type="button"
                    className="collapse-trigger"
                    onClick={() =>
                      setOpenSelector((prev) => (prev === 'advanced' ? 'none' : 'advanced'))
                    }
                  >
                    <span className="row" style={{ gap: 8 }}>
                      {openSelector === 'advanced' ? (
                        <ChevronDown className="i" />
                      ) : (
                        <ChevronRight className="i" />
                      )}
                      <span>高级配置与外部集成（默认折叠 · 互斥展开 B）</span>
                    </span>
                    <span className="hint">Webhook 已配置</span>
                  </button>
                  {openSelector === 'advanced' && (
                    <div className="collapse-body">
                      <div className="field" style={{ marginBottom: 10 }}>
                        <label htmlFor="webhook-input">外部 Webhook 回调地址</label>
                        <input
                          id="webhook-input"
                          className="input mono"
                          value={webhookUrl}
                          onChange={(e) => setWebhookUrl(e.target.value)}
                        />
                      </div>
                      <div className="row" style={{ justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn sm"
                          onClick={() => setOpenSelector('none')}
                        >
                          应用并收起
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="row" style={{ justifyContent: 'flex-end', gap: 10 }}>
                {formMode === 'existing' && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setSummaryExpanded(false)}
                  >
                    收起
                  </button>
                )}
                <button
                  type="button"
                  className="btn primary"
                  onClick={() => showToast('策略配置已保存，规则实时生效')}
                >
                  保存告警策略
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
