import { useCallback, useState } from 'react'
import { Layers, X } from 'lucide-react'
import { useEscLayer } from '../../hooks/useEscStack'
import { useToast } from '../../components/ToastProvider'

export function OverlayVerifyLab() {
  const { showToast } = useToast()

  // 层叠抽屉 1 & 2
  const [drawer1Open, setDrawer1Open] = useState(false)
  const [drawer1Show, setDrawer1Show] = useState(false)
  const [drawer2Open, setDrawer2Open] = useState(false)
  const [drawer2Show, setDrawer2Show] = useState(false)

  // 居中弹窗 + 二次危险确认弹窗
  const [modalOpen, setModalOpen] = useState(false)
  const [modalShow, setModalShow] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [confirmShow, setConfirmShow] = useState(false)

  // 异步操作过程态
  const [exporting, setExporting] = useState(false)

  const closeDrawer1 = useCallback(() => {
    setDrawer1Show(false)
    window.setTimeout(() => setDrawer1Open(false), 260)
  }, [])

  const closeDrawer2 = useCallback(() => {
    setDrawer2Show(false)
    window.setTimeout(() => setDrawer2Open(false), 260)
  }, [])

  const closeModal = useCallback(() => {
    setModalShow(false)
    window.setTimeout(() => setModalOpen(false), 200)
  }, [])

  const closeConfirm = useCallback(() => {
    setConfirmShow(false)
    window.setTimeout(() => setConfirmOpen(false), 200)
  }, [])

  // 严格按优先级注册 Esc 栈
  useEscLayer(confirmOpen, { id: 'overlay-confirm', priority: 65, close: closeConfirm })
  useEscLayer(modalOpen, { id: 'overlay-modal', priority: 60, close: closeModal })
  useEscLayer(drawer2Open, { id: 'overlay-drawer2', priority: 53, close: closeDrawer2 })
  useEscLayer(drawer1Open, { id: 'overlay-drawer1', priority: 51, close: closeDrawer1 })

  const openDrawer1 = () => {
    setDrawer1Open(true)
    window.setTimeout(() => setDrawer1Show(true), 16)
  }

  const openDrawer2 = () => {
    setDrawer2Open(true)
    window.setTimeout(() => setDrawer2Show(true), 16)
  }

  const openModal = () => {
    setModalOpen(true)
    window.setTimeout(() => setModalShow(true), 16)
  }

  const openConfirm = () => {
    setConfirmOpen(true)
    window.setTimeout(() => setConfirmShow(true), 16)
  }

  const triggerExport = () => {
    if (exporting) return
    setExporting(true)
    window.setTimeout(() => {
      setExporting(false)
      showToast('已生成并导出诊断报告 PDF')
    }, 900)
  }

  const stackItems = [
    drawer1Open && `一级抽屉 (${drawer2Open ? '后台' : '.is-top'})`,
    drawer2Open && '二级层叠抽屉 (.is-top)',
    modalOpen && '居中弹窗 (.modal)',
    confirmOpen && '二次危险确认小窗'
  ].filter(Boolean) as string[]

  return (
    <div className="section-stack">
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h3>层叠悬浮抽屉、居中弹窗与 Esc 逐层栈</h3>
          </div>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn primary sm" onClick={openDrawer1}>
              打开悬浮抽屉（可层叠）
            </button>
            <button type="button" className="btn sm" onClick={openModal}>
              打开居中弹窗
            </button>
            <button type="button" className="btn danger sm" onClick={openConfirm}>
              触发危险二次确认
            </button>
            <button type="button" className="btn sm" disabled={exporting} onClick={triggerExport}>
              {exporting ? '正在生成报告…' : '异步操作反馈'}
            </button>
          </div>
        </div>

        <div className="card-b">
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 12,
              background: 'var(--surface-2)',
              border: '1px solid var(--line-2)',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap'
            }}
          >
            <Layers className="i" style={{ color: 'var(--brand)' }} />
            <b style={{ fontSize: 12.5 }}>当前浮层栈状态：</b>
            {stackItems.length === 0 ? (
              <span className="hint">无打开浮层</span>
            ) : (
              <div className="stack-pills">
                {stackItems.map((item, idx) => (
                  <span
                    key={item}
                    className={`tag ${idx === stackItems.length - 1 ? 'brand' : ''}`}
                  >
                    {idx + 1}. {item}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 遮罩与一级抽屉 */}
      <div
        className={`scrim ${drawer1Open || drawer2Open ? 'on' : ''} ${
          drawer1Show || drawer2Show ? 'show' : ''
        }`}
        onClick={() => {
          if (drawer2Open) closeDrawer2()
          else closeDrawer1()
        }}
      />

      <aside
        className={`drawer ${drawer1Open ? 'on' : ''} ${drawer1Open && !drawer2Open ? 'is-top' : ''} ${
          drawer1Show ? 'show' : ''
        }`}
        aria-label="一级悬浮抽屉"
      >
        <div className="dr-h">
          <h2>一级抽屉 · 服务故障详情</h2>
          <span className="tag brand">{drawer2Open ? '底层等待' : '.is-top'}</span>
          <button type="button" className="iconbtn" aria-label="关闭一级抽屉" onClick={closeDrawer1}>
            <X className="i" />
          </button>
        </div>
        <div className="dr-b section-stack">
          <p style={{ color: 'var(--ink-2)', lineHeight: 1.7 }}>
            四周留缝 10px、20px 圆角，通过 <code>.is-top</code> 标识最上层状态，避免与顶栏 <code>.top</code> 冲突。
          </p>
          <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--line)', background: 'var(--surface-2)' }}>
            <b style={{ display: 'block', marginBottom: 10 }}>抽屉层叠测试（700px 二级抽屉）</b>
            <button type="button" className="btn primary sm" onClick={openDrawer2}>
              打开二级层叠抽屉（.wide）
            </button>
          </div>
        </div>
        <div className="dr-f">
          <button type="button" className="btn" onClick={closeDrawer1}>
            关闭抽屉
          </button>
        </div>
      </aside>

      {/* 二级层叠抽屉 */}
      <aside
        className={`drawer wide ${drawer2Open ? 'on is-top' : ''} ${drawer2Show ? 'show' : ''}`}
        style={{ zIndex: 53 }}
        aria-label="二级层叠抽屉"
      >
        <div className="dr-h">
          <h2>二级层叠抽屉 · 链路快照详情</h2>
          <span className="tag ok">.is-top（当前最上层）</span>
          <button type="button" className="iconbtn" aria-label="关闭二级抽屉" onClick={closeDrawer2}>
            <X className="i" />
          </button>
        </div>
        <div className="dr-b">
          <p style={{ color: 'var(--ink-2)', lineHeight: 1.7, marginBottom: 12 }}>
            此时按下键盘 <kbd>Esc</kbd> 键，只会先关闭当前二级抽屉，一级抽屉保持打开。
          </p>
          <div className="codebox">
            {`trace_id: 9f28c4b1e0a7\nspan_duration: 1,420ms\nendpoint: POST /api/v2/payment/settle\nstatus: 504 Gateway Timeout`}
          </div>
        </div>
        <div className="dr-f">
          <button type="button" className="btn" onClick={closeDrawer2}>
            返回上一层抽屉
          </button>
        </div>
      </aside>

      {/* 居中短流程弹窗 */}
      <div className={`modal-wrap ${modalOpen ? 'on' : ''} ${modalShow ? 'show' : ''}`}>
        <div className="modal" role="dialog" aria-modal="true" aria-label="居中短流程弹窗">
          <div className="mh">
            <div>
              <h2>居中短流程弹窗（520px）</h2>
              <p>适用于短表单、确认与轻量创建，不与大型详情抽屉混用。</p>
            </div>
          </div>
          <div className="mb">
            <div className="field">
              <label htmlFor="modal-note">本次变更备注</label>
              <input id="modal-note" className="input" defaultValue="切换备用清算通道并观察 10 分钟" />
            </div>
          </div>
          <div className="mf">
            <button type="button" className="btn" onClick={closeModal}>
              取消
            </button>
            <button
              type="button"
              className="btn primary"
              onClick={() => {
                showToast('变更已提交生效')
                closeModal()
              }}
            >
              确认提交
            </button>
          </div>
        </div>
      </div>

      {/* 危险二次确认小窗 */}
      <div className={`modal-wrap ${confirmOpen ? 'on' : ''} ${confirmShow ? 'show' : ''}`} style={{ zIndex: 65 }}>
        <div className="modal" style={{ width: 440 }} role="dialog" aria-modal="true" aria-label="危险操作二次确认">
          <div className="mh">
            <div>
              <h2>确认下线该采集规则？</h2>
              <p>下线后所有关联业务系统的实时日志归集将暂停，需手动重新开启。</p>
            </div>
          </div>
          <div className="mf">
            <button type="button" className="btn" onClick={closeConfirm}>
              保留规则
            </button>
            <button
              type="button"
              className="btn danger solid"
              onClick={() => {
                showToast('已确认下线采集规则')
                closeConfirm()
              }}
            >
              确认下线
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
