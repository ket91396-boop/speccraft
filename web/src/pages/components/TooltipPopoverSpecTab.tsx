import { useCallback, useState } from 'react'
import { AlertCircle, HelpCircle, Trash2 } from 'lucide-react'
import { useEscLayer } from '../../hooks/useEscStack'
import { useToast } from '../../components/ToastProvider'

export function TooltipPopoverVerifyLab() {
  const { showToast } = useToast()

  const [tipDir, setTipDir] = useState<'top' | 'right' | 'bottom' | 'left'>('top')
  const [popoverOpen, setPopoverOpen] = useState(false)
  const [popconfirmOpen, setPopconfirmOpen] = useState(false)

  const closePopover = useCallback(() => setPopoverOpen(false), [])
  const closePopconfirm = useCallback(() => setPopconfirmOpen(false), [])

  useEscLayer(popoverOpen, { id: 'demo-popover', priority: 70, close: closePopover })
  useEscLayer(popconfirmOpen, { id: 'demo-popconfirm', priority: 71, close: closePopconfirm })

  const tipStyle: React.CSSProperties =
    tipDir === 'top'
      ? { bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' }
      : tipDir === 'bottom'
        ? { top: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)' }
        : tipDir === 'left'
          ? { right: 'calc(100% + 8px)', top: '50%', transform: 'translateY(-50%)' }
          : { left: 'calc(100% + 8px)', top: '50%', transform: 'translateY(-50%)' }

  return (
    <div className="section-stack">
      <div className="card">
        <div className="card-h">
          <div>
            <h3>Tooltip 四向提示、Popover 气泡卡与 Popconfirm 就地确认</h3>
          </div>
        </div>

        <div className="card-b grid g-3" style={{ alignItems: 'start' }}>
          <div
            style={{
              padding: 16,
              borderRadius: 12,
              border: '1px solid var(--line-2)',
              background: 'var(--surface-2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14
            }}
          >
            <b style={{ fontSize: 12.5 }}>1. Tooltip 四向纯文案提示</b>
            <div className="chip-row" style={{ justifyContent: 'center' }}>
              {(['top', 'right', 'bottom', 'left'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`chip ${tipDir === d ? 'on' : ''}`}
                  onClick={() => setTipDir(d)}
                >
                  {d}
                </button>
              ))}
            </div>
            <div style={{ position: 'relative', margin: '26px 0' }}>
              <button type="button" className="btn sm">
                <HelpCircle style={{ width: 13, height: 13 }} />
                <span>目标按钮</span>
                <kbd>⌘K</kbd>
              </button>
              <div className="tooltip-bubble" style={tipStyle}>
                快速唤起全站命令面板（{tipDir}）
              </div>
            </div>
          </div>

          <div
            style={{
              padding: 16,
              borderRadius: 12,
              border: '1px solid var(--line-2)',
              background: 'var(--surface-2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12
            }}
          >
            <b style={{ fontSize: 12.5 }}>2. Popover 交互式信息卡片</b>
            <button
              type="button"
              className={`btn sm ${popoverOpen ? 'on' : ''}`}
              onClick={() => setPopoverOpen((v) => !v)}
            >
              {popoverOpen ? '收起气泡卡' : '展开节点详情卡'}
            </button>
            {popoverOpen && (
              <div className="popconfirm-box">
                <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                  <b style={{ fontSize: 12.5 }}>cn-east-node-02</b>
                  <span className="tag ok">健康</span>
                </div>
                <p className="hint" style={{ marginBottom: 10 }}>
                  CPU 34% · 内存 61% · 最近心跳 2 秒前
                </p>
                <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => {
                      setPopoverOpen(false)
                      showToast('已触发节点探针检查')
                    }}
                  >
                    立即探活
                  </button>
                </div>
              </div>
            )}
          </div>

          <div
            style={{
              padding: 16,
              borderRadius: 12,
              border: '1px solid var(--line-2)',
              background: 'var(--surface-2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12
            }}
          >
            <b style={{ fontSize: 12.5 }}>3. Popconfirm 就地轻确认</b>
            <button
              type="button"
              className="btn danger sm"
              onClick={() => setPopconfirmOpen((v) => !v)}
            >
              <Trash2 style={{ width: 13, height: 13 }} />
              <span>移除路由规则</span>
            </button>
            {popconfirmOpen && (
              <div className="popconfirm-box" role="alertdialog" aria-label="确认移除路由规则">
                <div className="row" style={{ alignItems: 'flex-start', gap: 8, marginBottom: 10 }}>
                  <AlertCircle style={{ width: 16, height: 16, color: 'var(--warn)', flex: 'none', marginTop: 1 }} />
                  <div style={{ fontSize: 12, lineHeight: 1.5 }}>
                    <b style={{ display: 'block', marginBottom: 2 }}>确认移除该规则？</b>
                    <span className="hint">移除后将立即停止对应流量匹配，不可恢复。</span>
                  </div>
                </div>
                <div className="row" style={{ justifyContent: 'flex-end', gap: 6 }}>
                  <button type="button" className="btn sm" onClick={() => setPopconfirmOpen(false)}>
                    取消
                  </button>
                  <button
                    type="button"
                    className="btn danger solid sm"
                    onClick={() => {
                      setPopconfirmOpen(false)
                      showToast('已就地移除规则')
                    }}
                  >
                    确认移除
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
