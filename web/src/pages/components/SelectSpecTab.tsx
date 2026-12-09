import { useCallback, useState } from 'react'
import { useEscLayer } from '../../hooks/useEscStack'
import { CustomSelect, SelectOption } from '../../components/CustomSelect'
import { useToast } from '../../components/ToastProvider'

const LONG_OPTIONS: SelectOption[] = Array.from({ length: 16 }, (_, idx) => ({
  value: `node-${idx + 1}`,
  label: `生产集群节点 cn-east-node-${String(idx + 1).padStart(2, '0')}`,
  disabled: idx === 4
}))

export function SelectVerifyLab() {
  const { showToast } = useToast()

  const [env, setEnv] = useState('prod')
  const [compactRange, setCompactRange] = useState('24h')
  const [longNode, setLongNode] = useState('node-2')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalShow, setModalShow] = useState(false)
  const [modalChoice, setModalChoice] = useState('auto')
  const [cascadeRegion, setCascadeRegion] = useState('华东一区')
  const [cascadeZone, setCascadeZone] = useState('可用区 A')

  const CASCADE_ZONES: Record<string, string[]> = {
    '华东一区': ['可用区 A', '可用区 B', '可用区 C'],
    '华北二区': ['可用区 A', '可用区 D'],
    '亚太新加坡': ['Zone 1', 'Zone 2']
  }

  const closeModal = useCallback(() => {
    setModalShow(false)
    window.setTimeout(() => setModalOpen(false), 200)
  }, [])

  useEscLayer(modalOpen, {
    id: 'select-demo-modal',
    priority: 60,
    close: closeModal
  })

  const openModal = () => {
    setModalOpen(true)
    window.setTimeout(() => setModalShow(true), 16)
  }

  return (
    <div className="section-stack">
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h3>自绘圆角菜单与弹窗层级穿透验证</h3>
          </div>
          <button type="button" className="btn primary sm" onClick={openModal}>
            在弹窗中测试下拉层级
          </button>
        </div>

        <div className="card-b">
          <div className="g-3 grid">
            <div className="field" style={{ marginBottom: 0 }}>
              <label>标准尺寸下拉（34px）</label>
              <CustomSelect
                ariaLabel="标准尺寸下拉"
                value={env}
                onChange={(v) => {
                  setEnv(v)
                  showToast(`已切换环境：${v}`)
                }}
                options={[
                  { value: 'prod', label: '生产环境（华东主集群）' },
                  { value: 'stage', label: '预发灰度集群' },
                  { value: 'qa', label: '自动化测试环境' }
                ]}
              />
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label>紧凑小号下拉（.select.sm · 28px）</label>
              <div>
                <CustomSelect
                  ariaLabel="紧凑小号下拉"
                  size="sm"
                  value={compactRange}
                  onChange={setCompactRange}
                  options={[
                    { value: '15m', label: '近 15 分钟' },
                    { value: '1h', label: '近 1 小时' },
                    { value: '24h', label: '近 24 小时' },
                    { value: '7d', label: '近 7 天' }
                  ]}
                />
              </div>
            </div>

            <div className="field" style={{ marginBottom: 0 }}>
              <label>超长列表滚动（上限 320px + 禁用项）</label>
              <CustomSelect
                ariaLabel="长列表节点选择"
                value={longNode}
                onChange={setLongNode}
                options={LONG_OPTIONS}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: 16,
              padding: 12,
              borderRadius: 10,
              background: 'var(--surface-2)',
              border: '1px solid var(--line-2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap'
            }}
          >
            <div>
              <b style={{ fontSize: 12.5 }}>二级级联选择（Cascader）：{cascadeRegion} / {cascadeZone}</b>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <div style={{ width: 132 }}>
                <CustomSelect
                  ariaLabel="级联大区"
                  size="sm"
                  value={cascadeRegion}
                  onChange={(v) => {
                    setCascadeRegion(v)
                    setCascadeZone(CASCADE_ZONES[v][0])
                  }}
                  options={Object.keys(CASCADE_ZONES).map((r) => ({ value: r, label: r }))}
                />
              </div>
              <div style={{ width: 124 }}>
                <CustomSelect
                  ariaLabel="级联可用区"
                  size="sm"
                  value={cascadeZone}
                  onChange={setCascadeZone}
                  options={CASCADE_ZONES[cascadeRegion].map((z) => ({ value: z, label: z }))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 弹窗内嵌下拉层级验证 */}
      <div className={`modal-wrap ${modalOpen ? 'on' : ''} ${modalShow ? 'show' : ''}`}>
        <div className="modal" role="dialog" aria-modal="true" aria-label="弹窗内下拉层级验证">
          <div className="mh">
            <div>
              <h2>弹窗内的自绘下拉层级验证</h2>
              <p>展开下方菜单后再按一次 Esc：只会先关闭下拉，不会连带关闭本弹窗。</p>
            </div>
          </div>
          <div className="mb">
            <div className="field">
              <label>故障自动恢复策略</label>
              <CustomSelect
                ariaLabel="故障自动恢复策略"
                value={modalChoice}
                onChange={setModalChoice}
                options={[
                  { value: 'auto', label: '自动摘除异常实例并扩容备用节点' },
                  { value: 'notify', label: '仅发送强提醒等待人工确认' },
                  { value: 'degrade', label: '触发只读降级保护策略' },
                  { value: 'hold', label: '保持现场状态并留存堆转储快照' }
                ]}
              />
            </div>
          </div>
          <div className="mf">
            <span className="l">z-index: .selmenu(75) &gt; .modal(60)</span>
            <button type="button" className="btn" onClick={closeModal}>
              关闭弹窗
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
