import { TemplateId } from '../../data/templates'
import '../../styles/templates.css'

interface Props {
  templateId: TemplateId
}

/**
 * 宽画幅精致结构缩略图（全语义 CSS 变量驱动，实时跟随 15 套风格与深色模式换肤）
 */
export function TemplateThumbnail({ templateId }: Props) {
  if (templateId === 'list-detail-workbench') {
    return (
      <div className="tpl-thumb" aria-hidden="true">
        <div className="tpl-thumb-bar">
          <span className="tpl-thumb-title" style={{ width: 64 }} />
          <div style={{ display: 'flex', gap: 4, marginLeft: 'auto' }}>
            <span className="tpl-thumb-pill" style={{ width: 40 }} />
            <span className="tpl-thumb-cta" style={{ width: 42 }} />
          </div>
        </div>
        <div className="tpl-thumb-body tpl-thumb-split">
          <div className="tpl-thumb-table">
            <div className="tpl-thumb-search-row">
              <span className="tpl-thumb-input" />
              <span className="tpl-thumb-pill" style={{ width: 34 }} />
              <span className="tpl-thumb-pill" style={{ width: 34 }} />
            </div>
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className={`tpl-thumb-tr ${row === 0 ? 'on' : ''}`}>
                <span className="tpl-thumb-chk" />
                <span className="tpl-thumb-line" style={{ width: row % 2 === 0 ? '48%' : '38%' }} />
                <span className="tpl-thumb-dot" style={{ background: row === 0 ? 'var(--error)' : row === 1 ? 'var(--warn)' : 'var(--ok)' }} />
                <span className="tpl-thumb-act" style={{ marginLeft: 'auto' }} />
              </div>
            ))}
          </div>
          <div className="tpl-thumb-drawer">
            <span className="tpl-thumb-title" style={{ width: '70%', height: 6 }} />
            <div className="tpl-thumb-kv">
              <span />
              <span />
            </div>
            <span className="tpl-thumb-line" style={{ width: '90%' }} />
            <span className="tpl-thumb-line" style={{ width: '65%' }} />
            <span className="tpl-thumb-cta" style={{ width: '100%', height: 12, marginTop: 'auto' }} />
          </div>
        </div>
      </div>
    )
  }

  if (templateId === 'ops-monitoring-dashboard') {
    return (
      <div className="tpl-thumb" aria-hidden="true">
        <div className="tpl-thumb-bar">
          <span className="tpl-thumb-title" style={{ width: 58 }} />
          <span className="tpl-thumb-pill" style={{ width: 48, marginLeft: 'auto' }} />
        </div>
        <div className="tpl-thumb-body" style={{ gap: 6 }}>
          <div className="tpl-thumb-kpis">
            {[
              { c: 'var(--ok)', w: '62%' },
              { c: 'var(--error)', w: '48%' },
              { c: 'var(--info)', w: '56%' },
              { c: 'var(--brand)', w: '70%' }
            ].map((k, idx) => (
              <div key={idx} className="tpl-thumb-kpi">
                <span className="tpl-thumb-line" style={{ width: '52%', height: 4 }} />
                <span className="tpl-thumb-val" style={{ width: k.w, background: k.c }} />
              </div>
            ))}
          </div>
          <div className="tpl-thumb-charts">
            <div className="tpl-thumb-bars">
              {[30, 42, 28, 64, 96, 72, 80, 54, 46].map((h, i) => (
                <span
                  key={i}
                  style={{
                    height: `${h}%`,
                    background: i === 4 ? 'var(--error)' : 'var(--brand)'
                  }}
                />
              ))}
            </div>
            <div className="tpl-thumb-donut-box">
              <svg viewBox="0 0 36 36" width="46" height="46">
                <circle cx="18" cy="18" r="14" fill="none" stroke="var(--ok)" strokeWidth="4.2" strokeDasharray="68 32" strokeDashoffset="25" />
                <circle cx="18" cy="18" r="14" fill="none" stroke="var(--warn)" strokeWidth="4.2" strokeDasharray="20 80" strokeDashoffset="-43" />
                <circle cx="18" cy="18" r="14" fill="none" stroke="var(--error)" strokeWidth="4.2" strokeDasharray="12 88" strokeDashoffset="-63" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (templateId === 'ai-copilot-workspace') {
    return (
      <div className="tpl-thumb" aria-hidden="true">
        <div className="tpl-thumb-body tpl-thumb-ai">
          <div className="tpl-thumb-ai-side">
            <span className="tpl-thumb-cta" style={{ width: '100%', height: 11 }} />
            <span className="tpl-thumb-line on" style={{ width: '88%' }} />
            <span className="tpl-thumb-line" style={{ width: '74%' }} />
            <span className="tpl-thumb-line" style={{ width: '66%' }} />
          </div>
          <div className="tpl-thumb-ai-mid">
            <div className="tpl-thumb-bubble-u" />
            <div className="tpl-thumb-thought">
              <span className="tpl-thumb-dot" style={{ background: 'var(--brand)' }} />
              <span className="tpl-thumb-line" style={{ width: '68%' }} />
            </div>
            <div className="tpl-thumb-bubble-a">
              <span className="tpl-thumb-line" style={{ width: '92%' }} />
              <span className="tpl-thumb-line" style={{ width: '76%' }} />
            </div>
            <div className="tpl-thumb-composer">
              <span className="tpl-thumb-line" style={{ width: '50%' }} />
              <span className="tpl-thumb-cta" style={{ width: 22, height: 10, marginLeft: 'auto' }} />
            </div>
          </div>
          <div className="tpl-thumb-ai-ev">
            <span className="tpl-thumb-ev-card" />
            <span className="tpl-thumb-ev-card" />
          </div>
        </div>
      </div>
    )
  }

  if (templateId === 'settings-rbac-center') {
    return (
      <div className="tpl-thumb" aria-hidden="true">
        <div className="tpl-thumb-bar">
          <span className="tpl-thumb-title" style={{ width: 64 }} />
          <span className="tpl-thumb-pill" style={{ width: 42, marginLeft: 'auto' }} />
        </div>
        <div className="tpl-thumb-body tpl-thumb-ai" style={{ gridTemplateColumns: '48px 1fr' }}>
          <div className="tpl-thumb-ai-side">
            <span className="tpl-thumb-line on" style={{ width: '90%' }} />
            <span className="tpl-thumb-line" style={{ width: '78%' }} />
            <span className="tpl-thumb-line" style={{ width: '70%' }} />
            <span className="tpl-thumb-line" style={{ width: '82%' }} />
          </div>
          <div className="tpl-thumb-table" style={{ justifyContent: 'space-between' }}>
            {[0, 1, 2].map((r) => (
              <div key={r} className="tpl-thumb-tr">
                <span className="tpl-thumb-line" style={{ width: '42%' }} />
                <span className="tpl-thumb-chk" style={{ marginLeft: 'auto' }} />
                <span className="tpl-thumb-chk" />
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 6px', borderRadius: 4, background: 'var(--brand-bg)', border: '1px solid var(--brand-line)' }}>
              <span className="tpl-thumb-line" style={{ width: '48%', background: 'var(--brand-d)' }} />
              <span className="tpl-thumb-cta" style={{ width: 26, height: 8, marginLeft: 'auto' }} />
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (templateId === 'workflow-approval-kanban') {
    return (
      <div className="tpl-thumb" aria-hidden="true">
        <div className="tpl-thumb-bar">
          <span className="tpl-thumb-input" style={{ maxWidth: 90, height: 10 }} />
          <span className="tpl-thumb-pill" style={{ width: 44, marginLeft: 'auto' }} />
        </div>
        <div className="tpl-thumb-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 5 }}>
          {['var(--brand)', 'var(--warn)', 'var(--ok)', 'var(--error)'].map((c, col) => (
            <div
              key={col}
              style={{
                background: 'var(--surface-2)',
                border: '1px solid var(--line-2)',
                borderRadius: 5,
                padding: 4,
                display: 'flex',
                flexDirection: 'column',
                gap: 4
              }}
            >
              <span className="tpl-thumb-line" style={{ width: '58%', height: 3.5 }} />
              <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 4, padding: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span className="tpl-thumb-dot" style={{ background: c }} />
                <span className="tpl-thumb-line" style={{ width: '90%' }} />
                <span className="tpl-thumb-line" style={{ width: '60%' }} />
              </div>
              {col < 2 && (
                <div style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 4, padding: 4, display: 'flex', flexDirection: 'column', gap: 3 }}>
                  <span className="tpl-thumb-line" style={{ width: '80%' }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="tpl-thumb" aria-hidden="true">
      <div className="tpl-thumb-bar">
        <span className="tpl-thumb-title" style={{ width: 64 }} />
        <span className="tpl-thumb-pill" style={{ width: 52, marginLeft: 'auto' }} />
      </div>
      <div className="tpl-thumb-body" style={{ gap: 6 }}>
        <div className="tpl-thumb-summary">
          <span className="tpl-thumb-line" style={{ width: '82%' }} />
          <span className="tpl-thumb-line" style={{ width: '54%' }} />
        </div>
        <div className="tpl-thumb-ifthen">
          <div className="tpl-thumb-logic">
            <span className="tpl-thumb-badge" style={{ background: 'var(--brand-bg)', color: 'var(--brand-d)' }}>如果</span>
            <span className="tpl-thumb-input" />
            <span className="tpl-thumb-input" />
          </div>
          <div className="tpl-thumb-logic">
            <span className="tpl-thumb-badge" style={{ background: 'var(--ok-bg)', color: 'var(--ok)' }}>则</span>
            <span className="tpl-thumb-input" />
            <span className="tpl-thumb-input" />
          </div>
        </div>
        <div className="tpl-thumb-foot">
          <span className="tpl-thumb-pill" style={{ width: 32 }} />
          <span className="tpl-thumb-cta" style={{ width: 42 }} />
        </div>
      </div>
    </div>
  )
}
