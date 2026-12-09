import { useMemo, useState } from 'react'
import { X } from 'lucide-react'

interface EventItem {
  id: string
  title: string
  level: '故障' | '警告' | '正常'
  system: '支付系统' | '订单系统' | '账户中心'
  count: number
}

const ITEMS: EventItem[] = [
  { id: '1', title: '核心支付清算网关跨可用区连接超时率异常升高（华东一区核心节点）', level: '故障', system: '支付系统', count: 1420 },
  { id: '2', title: '订单履约主库慢查询 P99 突破 1,200ms 阈值提醒', level: '警告', system: '订单系统', count: 386 },
  { id: '3', title: '账户单点登录令牌签发服务吞吐与响应时间持续平稳', level: '正常', system: '账户中心', count: 94 },
  { id: '4', title: '渠道回调验签异步消费队列积压超过预设水位线', level: '警告', system: '支付系统', count: 512 }
]

export function FilterVerifyLab() {
  const [levelFilter, setLevelFilter] = useState<string | null>(null)
  const [systemFilter, setSystemFilter] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return ITEMS.filter((item) => {
      if (levelFilter && item.level !== levelFilter) return false
      if (systemFilter && item.system !== systemFilter) return false
      return true
    })
  }, [levelFilter, systemFilter])

  const hasFilter = Boolean(levelFilter || systemFilter)

  return (
    <div className="section-stack">
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h3>筛选自解释、零占位已选条与单行列表</h3>
          </div>
          <div className="chip-row">
            {(['故障', '警告', '正常'] as const).map((lv) => {
              const active = levelFilter === lv
              return (
                <button
                  key={lv}
                  type="button"
                  className={`chip ${active ? 'on' : ''}`}
                  onClick={() => setLevelFilter(active ? null : lv)}
                >
                  <span>级别：{lv}</span>
                </button>
              )
            })}
            {(['支付系统', '订单系统', '账户中心'] as const).map((sys) => {
              const active = systemFilter === sys
              return (
                <button
                  key={sys}
                  type="button"
                  className={`chip ${active ? 'on' : ''}`}
                  onClick={() => setSystemFilter(active ? null : sys)}
                >
                  <span>{sys}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="card-b section-stack" style={{ gap: 12 }}>
          {/* 关键规则：仅在存在筛选条件时渲染，清空后零高度消失 */}
          {hasFilter && (
            <div
              className="row"
              style={{
                flexWrap: 'wrap',
                gap: 8,
                padding: '8px 12px',
                borderRadius: 10,
                background: 'var(--surface-2)',
                border: '1px solid var(--line-2)'
              }}
            >
              <span className="hint">已选筛选：</span>
              {levelFilter && (
                <span className="chip q">
                  <span>级别: {levelFilter}</span>
                  <button type="button" aria-label="清除级别筛选" onClick={() => setLevelFilter(null)}>
                    <X style={{ width: 12, height: 12 }} />
                  </button>
                </span>
              )}
              {systemFilter && (
                <span className="chip q">
                  <span>系统: {systemFilter}</span>
                  <button type="button" aria-label="清除系统筛选" onClick={() => setSystemFilter(null)}>
                    <X style={{ width: 12, height: 12 }} />
                  </button>
                </span>
              )}
              <button
                type="button"
                className="btn ghost sm"
                style={{ marginLeft: 'auto' }}
                onClick={() => {
                  setLevelFilter(null)
                  setSystemFilter(null)
                }}
              >
                清除全部
              </button>
            </div>
          )}

          <div style={{ border: '1px solid var(--line-2)', borderRadius: 12, overflow: 'hidden' }}>
            {filtered.length === 0 ? (
              <div className="empty" style={{ padding: '32px 16px' }}>
                <b>当前筛选条件下暂无事件</b>
                <span>尝试取消部分筛选条件后查看结果</span>
              </div>
            ) : (
              filtered.map((item) => {
                const dotColor =
                  item.level === '故障'
                    ? 'var(--error)'
                    : item.level === '警告'
                      ? 'var(--warn)'
                      : 'var(--ok)'
                return (
                  <div key={item.id} className="compact-row">
                    <span className="fixed-dot" style={{ background: dotColor }} />
                    <span className="cr-title" title={item.title}>
                      {item.title}
                    </span>
                    <span className="tag" style={{ height: 22, fontSize: 11.5 }}>
                      {item.system}
                    </span>
                    <span className="cr-num">{item.count.toLocaleString()}</span>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
