import {
  ArrowUpRight,
  Bell,
  Check,
  ChevronRight,
  Clipboard,
  Copy,
  Folder,
  MoreHorizontal,
  Paperclip,
  Pin,
  Search,
  Settings,
  Sparkles,
  ThumbsDown,
  ThumbsUp
} from 'lucide-react'
import { ComponentCatalogItem, ComponentId } from '../data/componentsCatalog'
import { hasNativeImplForStyle } from '../utils/stagingLoader'

interface ComponentPreviewCardProps {
  item: ComponentCatalogItem
  styleId?: string
  onOpen: (id: ComponentId) => void
  onQuickCopy: (ruleId: string, title: string) => void
}

function StageVisual({ id, styleId }: { id: ComponentId; styleId?: string }) {
  if (id === 'form') {
    if (styleId === 'crafted-studio-blue') {
      return (
        <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
            <b>Flavor card</b>
            <span className="tag brand" style={{ height: 17, fontSize: 10, padding: '0 6px' }}>Adjust</span>
          </div>
          <div className="seg" style={{ width: '100%' }}>
            <span className="on" style={{ flex: 1, textAlign: 'center', fontSize: 10, padding: '2px 0', borderRadius: 5, background: 'var(--surface)' }}>Row</span>
            <span style={{ flex: 1, textAlign: 'center', fontSize: 10, padding: '2px 0', color: 'var(--ink-3)' }}>Col</span>
            <span style={{ flex: 1, textAlign: 'center', fontSize: 10, padding: '2px 0', color: 'var(--ink-3)' }}>Grid</span>
          </div>
          <div className="inspector-grid">
            <div className="inspector-field" style={{ height: 24, fontSize: 10.5 }}><label>W</label><span className="mono" style={{ marginLeft: 'auto' }}>324</span></div>
            <div className="inspector-field" style={{ height: 24, fontSize: 10.5 }}><label>R</label><span className="mono" style={{ marginLeft: 'auto' }}>10</span></div>
          </div>
        </div>
      )
    }
    if (styleId === 'material-tonal-violet') {
      return (
        <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="m3-field" style={{ padding: '5px 10px' }}>
            <span style={{ fontSize: 9.5 }}>工作流名称 (Filled)</span>
            <div style={{ fontSize: 11 }}>AI 摘要生成引擎</div>
          </div>
          <div className="m3-seg" style={{ alignSelf: 'flex-start' }}>
            <button type="button" className="on" style={{ height: 24, fontSize: 10, padding: '0 9px' }}>✓ 均衡</button>
            <button type="button" style={{ height: 24, fontSize: 10, padding: '0 9px' }}>深度</button>
          </div>
        </div>
      )
    }
    if (styleId === 'polaris-merchant-green') {
      return (
        <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
          <div style={{ padding: '4px 8px', borderRadius: 6, background: '#1A1A1A', color: '#fff', fontSize: 10, display: 'flex', justifyContent: 'space-between' }}>
            <span>未保存更改</span>
            <span style={{ color: '#5EEAD4', fontWeight: 600 }}>保存</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: 10, color: 'var(--ink-2)' }}>活动名称</span>
            <div style={{ padding: '4px 7px', borderRadius: 6, border: '1px solid var(--line-h)', fontSize: 10.5 }}>冬季满减</div>
          </div>
        </div>
      )
    }
    return (
      <div className="mini-frame" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7 }}>
          <div style={{ padding: '7px 9px', borderRadius: 8, border: '1px solid var(--line)', background: 'var(--surface-2)' }}>
            <span className="tag brand" style={{ height: 17, padding: '0 6px', fontSize: 10, marginBottom: 4 }}>如果 · 条件</span>
            <div style={{ fontSize: 11, color: 'var(--ink-2)', fontWeight: 500 }}>错误率 &gt; 5%</div>
          </div>
          <div style={{ padding: '7px 9px', borderRadius: 8, border: '1px solid var(--line)', background: 'var(--surface-2)' }}>
            <span className="tag ok" style={{ height: 17, padding: '0 6px', fontSize: 10, marginBottom: 4 }}>则 · 动作</span>
            <div style={{ fontSize: 11, color: 'var(--ink-2)', fontWeight: 500 }}>企微群告警</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 9px', borderRadius: 7, border: '1px solid var(--brand-line)', background: 'var(--brand-bg)', fontSize: 11, color: 'var(--brand-d)', fontWeight: 600 }}>
          <span>超时 15m 自动升级</span>
          <span className="switch on" style={{ transform: 'scale(0.7)', transformOrigin: 'right center' }} />
        </div>
      </div>
    )
  }

  if (id === 'table') {
    if (styleId === 'crafted-studio-blue') {
      return (
        <div className="mini-frame" style={{ fontSize: 10.5 }}>
          <table className="bu-tbl" style={{ fontSize: 10.5 }}>
            <thead>
              <tr>
                <th style={{ width: 22, padding: '5px 4px', textAlign: 'center' }} />
                <th style={{ padding: '5px 8px' }}>Company</th>
                <th style={{ padding: '5px 8px' }}>Categories</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="mono" style={{ textAlign: 'center', padding: '5px 4px', color: 'var(--ink-3)' }}>1</td>
                <td style={{ padding: '5px 8px' }}><span className="bu-monogram" style={{ width: 15, height: 15, fontSize: 9, marginRight: 5 }}>A</span>Alpine Churn</td>
                <td style={{ padding: '5px 8px' }}><span className="ptag ptag-amber" style={{ height: 16, fontSize: 9.5, padding: '0 5px' }}>B2B</span> <span className="ptag ptag-purple" style={{ height: 16, fontSize: 9.5, padding: '0 5px' }}>Gelato</span></td>
              </tr>
              <tr>
                <td className="mono" style={{ textAlign: 'center', padding: '5px 4px', color: 'var(--ink-3)' }}>2</td>
                <td style={{ padding: '5px 8px' }}><span className="bu-monogram" style={{ width: 15, height: 15, fontSize: 9, marginRight: 5 }}>B</span>Baltic Berry</td>
                <td style={{ padding: '5px 8px' }}><span className="ptag ptag-sky" style={{ height: 16, fontSize: 9.5, padding: '0 5px' }}>Dairy</span> <span className="ptag ptag-mint" style={{ height: 16, fontSize: 9.5, padding: '0 5px' }}>Local</span></td>
              </tr>
            </tbody>
          </table>
          <div className="bu-footer" style={{ fontSize: 10 }}><div className="mono" style={{ padding: '4px 8px' }}>60 count</div><div style={{ padding: '4px 8px' }}>+ Add calc</div></div>
        </div>
      )
    }
    if (styleId === 'carbon-sharp-grid') {
      return (
        <div className="mini-frame" style={{ borderRadius: 0 }}>
          <div className="cb-batch-bar" style={{ height: 28, padding: '0 8px', fontSize: 10 }}>
            <span>1 item selected</span>
            <span>导出 | 取消</span>
          </div>
          <table className="tbl" style={{ fontSize: 10.5 }}>
            <tbody>
              <tr><td style={{ padding: '6px 8px' }}>prod-pay-gw</td><td style={{ padding: '6px 8px' }} className="mono">14,280</td></tr>
              <tr><td style={{ padding: '6px 8px' }}>order-worker</td><td style={{ padding: '6px 8px' }} className="mono">8,410</td></tr>
            </tbody>
          </table>
        </div>
      )
    }
    if (styleId === 'frosted-glass-apple') {
      return (
        <div className="ap-group" style={{ width: '100%', maxWidth: 320 }}>
          <div className="ap-row" style={{ padding: '7px 10px' }}>
            <span className="ap-squircle" style={{ width: 20, height: 20, background: '#007AFF', fontSize: 10 }}>●</span>
            <span style={{ flex: 1, fontSize: 11, fontWeight: 500 }}>实时遥测同步</span>
            <span className="switch on" style={{ transform: 'scale(0.65)', transformOrigin: 'right' }} />
          </div>
          <div className="ap-row" style={{ padding: '7px 10px' }}>
            <span className="ap-squircle" style={{ width: 20, height: 20, background: '#34C759', fontSize: 10 }}>✓</span>
            <span style={{ flex: 1, fontSize: 11, fontWeight: 500 }}>访问凭证保护</span>
            <ChevronRight style={{ width: 13, height: 13, color: 'var(--ink-3)' }} />
          </div>
        </div>
      )
    }
    return (
      <div className="mini-frame">
        <table className="tbl" style={{ fontSize: 11 }}>
          <thead>
            <tr>
              <th style={{ padding: '7px 8px' }}>策略名称</th>
              <th style={{ padding: '7px 6px' }}>状态</th>
              <th className="table-actions-head" style={{ padding: '7px 8px' }}>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '8px 8px' }}><span className="table-main-name" style={{ color: 'var(--brand)' }}>支付 5xx 告警</span></td>
              <td style={{ padding: '8px 6px' }}><span className="tag err" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>待确认</span></td>
              <td className="table-actions-cell" style={{ padding: '8px 8px' }}>
                <div className="table-row-actions">
                  <span className="tra-action tra-primary" style={{ fontSize: 10.5, padding: '2px 5px' }}>确认</span>
                  <span className="tra-action tra-secondary" style={{ fontSize: 10.5, padding: '2px 5px' }}>复制</span>
                  <span className="tra-more" style={{ width: 20, height: 20 }}><MoreHorizontal style={{ width: 12, height: 12 }} /></span>
                </div>
              </td>
            </tr>
            <tr>
              <td style={{ padding: '8px 8px' }}><span className="table-main-name">慢查询阈值</span></td>
              <td style={{ padding: '8px 6px' }}><span className="tag ok" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>已恢复</span></td>
              <td className="table-actions-cell" style={{ padding: '8px 8px' }}>
                <div className="table-row-actions">
                  <span className="tra-action tra-primary" style={{ fontSize: 10.5, padding: '2px 5px' }}>复查</span>
                  <span className="tra-more" style={{ width: 20, height: 20 }}><MoreHorizontal style={{ width: 12, height: 12 }} /></span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    )
  }

  if (id === 'button') {
    return (
      <div className="mini-frame" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span className="btn primary sm" style={{ height: 24, fontSize: 11 }}>主按钮</span>
          <span className="btn sm" style={{ height: 24, fontSize: 11 }}>次按钮</span>
          <span className="btn ghost sm" style={{ height: 24, fontSize: 11 }}>文字钮</span>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <span className="btn danger sm" style={{ height: 24, fontSize: 11 }}>危险描边</span>
          <span className="btn danger solid sm" style={{ height: 24, fontSize: 11 }}>实心确认</span>
        </div>
      </div>
    )
  }

  if (id === 'float-button') {
    return (
      <div className="mini-frame" style={{ padding: 10, height: 92, position: 'relative' }}>
        <span className="hint" style={{ fontSize: 10.5 }}>FAB / Extended FAB</span>
        <div style={{ position: 'absolute', right: 10, bottom: 10, display: 'flex', gap: 6, alignItems: 'center' }}>
          <span className="btn sm" style={{ width: 26, height: 26, borderRadius: 999, padding: 0 }}>↑</span>
          <span className="btn primary sm" style={{ height: 28, borderRadius: 999, padding: '0 10px', fontSize: 10.5 }}>+ 新建</span>
        </div>
      </div>
    )
  }

  if (id === 'typography') {
    return (
      <div className="mini-frame" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 5 }}>
        <b style={{ fontSize: 13 }}>一级标题 · var(--ink)</b>
        <span style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>二级辅助正文 · var(--ink-2)</span>
        <div className="mono" style={{ fontSize: 11, color: 'var(--brand-d)', padding: '4px 7px', borderRadius: 6, background: 'var(--surface-2)' }}>
          11,111.01 ms · tabular-nums
        </div>
      </div>
    )
  }

  if (id === 'link') {
    return (
      <div className="mini-frame" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 7, fontSize: 11.5 }}>
        <span style={{ color: 'var(--brand-d)', textDecoration: 'underline', fontWeight: 600 }}>标准内联链接 ↗</span>
        <span style={{ color: 'var(--ink-2)', textDecoration: 'underline' }}>弱化次要链接</span>
        <span style={{ color: 'var(--ink-3)', opacity: 0.5, textDecoration: 'underline' }}>禁用不可点链接</span>
      </div>
    )
  }

  if (id === 'icon-badge') {
    return (
      <div className="mini-frame" style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div className="av-group">
          <span className="avatar" style={{ width: 26, height: 26, fontSize: 11 }}>王</span>
          <span className="avatar" style={{ width: 26, height: 26, fontSize: 11 }}>李</span>
          <span className="avatar" style={{ width: 26, height: 26, fontSize: 11, background: 'var(--fill)', color: 'var(--ink-2)' }}>+4</span>
        </div>
        <div className="badge-wrap">
          <span className="btn sm" style={{ height: 24, fontSize: 11 }}>通知</span>
          <span className="badge-num" style={{ fontSize: 9.5 }}>99+</span>
        </div>
      </div>
    )
  }

  if (id === 'tag-chip') {
    return (
      <div className="mini-frame" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          <span className="tag ok" style={{ height: 20, fontSize: 10 }}>正常</span>
          <span className="tag warn" style={{ height: 20, fontSize: 10 }}>警告</span>
          <span className="tag err" style={{ height: 20, fontSize: 10 }}>异常</span>
        </div>
        <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          <span className="ptag ptag-purple" style={{ height: 19, fontSize: 10 }}>Gelato</span>
          <span className="ptag ptag-amber" style={{ height: 19, fontSize: 10 }}>B2B</span>
          <span className="ptag ptag-sky" style={{ height: 19, fontSize: 10 }}>Dairy</span>
        </div>
      </div>
    )
  }

  if (id === 'divider-space') {
    return (
      <div className="mini-frame" style={{ padding: 10, background: 'var(--bg)' }}>
        <div style={{ padding: 8, borderRadius: 7, background: 'var(--panel)', border: '1px dashed var(--line)', fontSize: 10.5 }}>
          --panel + dashed
          <div style={{ marginTop: 6, padding: 7, borderRadius: 6, background: 'var(--surface)', boxShadow: 'var(--sh-card)' }}>
            --surface 悬浮层
          </div>
        </div>
      </div>
    )
  }

  if (id === 'kbd-action') {
    return (
      <div className="mini-frame" style={{ padding: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 11 }}>
          <span className="hint">命令面板</span><kbd>⌘ K</kbd>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <span className="iconbtn" style={{ width: 24, height: 24, border: '1px solid var(--line)' }}>+</span>
          <span className="iconbtn" style={{ width: 24, height: 24, border: '1px solid var(--line)' }}>
            <Settings style={{ width: 12, height: 12 }} />
          </span>
        </div>
      </div>
    )
  }

  if (id === 'border-beam') {
    return (
      <div className="uni-beam-wrap" style={{ width: '100%' }}>
        <div className="uni-beam-inner" style={{ padding: 10, fontSize: 11 }}>
          <b style={{ color: 'var(--brand-d)' }}>✦ BorderBeam 高光卡片</b>
          <div className="hint" style={{ fontSize: 10, marginTop: 3 }}>流光限外边界 · 文本稳定</div>
        </div>
      </div>
    )
  }

  if (id === 'sidebar-nav') {
    return (
      <div className="mini-frame" style={{ display: 'grid', gridTemplateColumns: '42px 1fr', height: 96 }}>
        <div style={{ borderRight: '1px solid var(--line-2)', background: 'var(--surface-2)', padding: 7, display: 'flex', flexDirection: 'column', gap: 5, alignItems: 'center' }}>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: 'var(--brand)' }} />
          <span style={{ width: 20, height: 16, borderRadius: 4, background: 'var(--brand-bg)' }} />
          <span style={{ width: 20, height: 16, borderRadius: 4, background: 'var(--tint)' }} />
        </div>
        <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ height: 10, width: '60%', borderRadius: 4, background: 'var(--tint-2)' }} />
          <div style={{ height: 28, borderRadius: 6, background: 'var(--surface-2)', border: '1px solid var(--line-2)' }} />
        </div>
      </div>
    )
  }

  if (id === 'toolbar') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 10.5, borderBottom: '1px solid var(--line-2)', paddingBottom: 6 }}>
          <b>发布看板</b>
          <div style={{ display: 'flex', gap: 4 }}>
            <span className="btn sm" style={{ height: 20, fontSize: 9.5, padding: '0 6px' }}>筛选</span>
            <span className="btn primary sm" style={{ height: 20, fontSize: 9.5, padding: '0 7px' }}>新建</span>
          </div>
        </div>
        <span className="hint" style={{ fontSize: 10 }}>三段式顶栏 · 零重复大标题</span>
      </div>
    )
  }

  if (id === 'bottom-bar') {
    return (
      <div className="mini-frame" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: 86 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: '1px solid var(--line-2)', background: 'var(--surface-2)', padding: '6px 4px', textAlign: 'center', fontSize: 10 }}>
          <span style={{ color: 'var(--brand-d)', fontWeight: 700 }}>● 首页</span>
          <span className="hint">探索</span>
          <span className="hint">消息</span>
          <span className="hint">我的</span>
        </div>
      </div>
    )
  }

  if (id === 'breadcrumb') {
    return (
      <div className="mini-frame" style={{ padding: 14 }}>
        <div className="crumb" style={{ fontSize: 11 }}>
          <span>工作台</span><span className="sep">/</span><span>…</span><span className="sep">/</span><span className="cur">网关限流策略</span>
        </div>
      </div>
    )
  }

  if (id === 'dropdown-menu') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 10.5 }}>
        <div style={{ padding: '4px 7px', borderRadius: 5, background: 'var(--hover)', display: 'flex', justifyContent: 'space-between' }}><span>复制配置</span><kbd>⌘D</kbd></div>
        <div style={{ borderTop: '1px solid var(--line-2)' }} />
        <div style={{ padding: '4px 7px', color: 'var(--error)' }}>删除策略</div>
      </div>
    )
  }

  if (id === 'tabs-segmented') {
    return (
      <div className="mini-frame" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="tabs" style={{ marginBottom: 0, gap: 12, fontSize: 11 }}>
          <span className="on" style={{ paddingBottom: 4, borderBottom: '2px solid var(--brand)', fontWeight: 600 }}>总览</span>
          <span style={{ color: 'var(--ink-3)', paddingBottom: 4 }}>策略 (12)</span>
          <span style={{ color: 'var(--ink-3)', paddingBottom: 4 }}>审计</span>
        </div>
        <div className="seg" style={{ alignSelf: 'flex-start' }}>
          <span style={{ padding: '2px 8px', fontSize: 10.5, borderRadius: 5, background: 'var(--surface)' }}>按日</span>
          <span style={{ padding: '2px 8px', fontSize: 10.5, color: 'var(--ink-3)' }}>按周</span>
        </div>
      </div>
    )
  }

  if (id === 'pagination') {
    return (
      <div className="mini-frame" style={{ padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="mono hint" style={{ fontSize: 10.5 }}>共 186 条</span>
        <div className="pager" style={{ gap: 4 }}>
          <span className="btn sm" style={{ height: 22, padding: '0 6px', fontSize: 10 }}>1</span>
          <span className="btn primary sm" style={{ height: 22, padding: '0 7px', fontSize: 10 }}>2</span>
          <span className="btn sm" style={{ height: 22, padding: '0 6px', fontSize: 10 }}>3</span>
        </div>
      </div>
    )
  }

  if (id === 'steps') {
    return (
      <div className="mini-frame" style={{ padding: 12 }}>
        <div className="stepper" style={{ margin: 0, gap: 6, fontSize: 10.5 }}>
          <div className="s done"><i style={{ width: 18, height: 18, fontSize: 9 }}>✓</i>校验</div>
          <span className="ln" />
          <div className="s on"><i style={{ width: 18, height: 18, fontSize: 9 }}>2</i>灰度</div>
          <span className="ln" />
          <div className="s"><i style={{ width: 18, height: 18, fontSize: 9 }}>3</i>发布</div>
        </div>
      </div>
    )
  }

  if (id === 'anchor') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'grid', gridTemplateColumns: '1fr 78px', gap: 8, fontSize: 10.5 }}>
        <div style={{ background: 'var(--surface-2)', borderRadius: 5, padding: 6 }}>滚动文档区…</div>
        <div style={{ borderLeft: '1px solid var(--line)', paddingLeft: 6, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <b style={{ color: 'var(--brand-d)' }}>1. 阈值</b>
          <span className="hint">2. 渠道</span>
          <span className="hint">3. 止损</span>
        </div>
      </div>
    )
  }

  if (id === 'layout-savebar') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ padding: '5px 9px', borderRadius: 7, background: 'var(--tip-bg)', color: '#fff', fontSize: 10.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>有未保存修改</span>
          <span style={{ color: 'var(--brand-2)', fontWeight: 600 }}>保存</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 6 }}>
          <div style={{ height: 34, borderRadius: 6, background: 'var(--brand-bg)' }} />
          <div style={{ height: 34, borderRadius: 6, background: 'var(--surface-2)', border: '1px solid var(--line-2)' }} />
        </div>
      </div>
    )
  }

  if (id === 'input') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 10.5 }}>
        <div style={{ display: 'flex', border: '1px solid var(--line)', borderRadius: 6, overflow: 'hidden' }}>
          <span style={{ padding: '4px 6px', background: 'var(--surface-2)', color: 'var(--ink-3)', borderRight: '1px solid var(--line)' }}>https://</span>
          <span style={{ padding: '4px 7px' }}>api.speccraft.dev</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-3)', fontSize: 10 }}>
          <span>••••••••••</span><span className="mono">18/40</span>
        </div>
      </div>
    )
  }

  if (id === 'input-number') {
    return (
      <div className="mini-frame" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ padding: '5px 8px', borderRadius: 7, border: '1px solid var(--error)', fontSize: 11, display: 'flex', justifyContent: 'space-between' }}>
          <span>api gw</span><span style={{ color: 'var(--error)', fontSize: 10 }}>含非法空格</span>
        </div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <span className="btn sm" style={{ height: 22, padding: '0 7px' }}>-</span>
          <span className="mono" style={{ fontSize: 11, fontWeight: 600, padding: '0 8px' }}>4</span>
          <span className="btn sm" style={{ height: 22, padding: '0 7px' }}>+</span>
        </div>
      </div>
    )
  }

  if (id === 'search-bar') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ padding: '4px 8px', borderRadius: 7, border: '1px solid var(--line)', fontSize: 10.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Search style={{ width: 11, height: 11, color: 'var(--ink-3)' }} />
            <span>prod-pay-gw</span>
          </span>
          <span className="hint">×</span>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <span className="chip on" style={{ height: 18, fontSize: 9.5, padding: '0 6px' }}>5xx 峰值</span>
          <span className="chip" style={{ height: 18, fontSize: 9.5, padding: '0 6px' }}>慢查询</span>
        </div>
      </div>
    )
  }

  if (id === 'select') {
    return (
      <div style={{ width: '100%', maxWidth: 260, display: 'flex', flexDirection: 'column', gap: 5, pointerEvents: 'none' }}>
        <div className="select open" style={{ display: 'flex', alignItems: 'center', height: 28, fontSize: 11, borderColor: 'var(--brand)', boxShadow: '0 0 0 3px var(--brand-ring)' }}>
          <span>生产环境（华东主集群）</span>
        </div>
        <div className="selmenu on" style={{ position: 'static', display: 'block', fontSize: 11 }}>
          <div className="si on" style={{ padding: '4px 8px' }}><span>生产环境（华东）</span><Check className="i" /></div>
          <div className="si hi" style={{ padding: '4px 8px' }}><span>预发灰度集群</span></div>
        </div>
      </div>
    )
  }

  if (id === 'cascader') {
    return (
      <div className="mini-frame" style={{ padding: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, fontSize: 10.5 }}>
        <div style={{ borderRight: '1px solid var(--line-2)', paddingRight: 6 }}>
          <div style={{ padding: '3px 6px', borderRadius: 4, background: 'var(--brand-bg)', color: 'var(--brand-d)', fontWeight: 600 }}>华东区 ›</div>
          <div style={{ padding: '3px 6px', color: 'var(--ink-2)' }}>华北区 ›</div>
        </div>
        <div>
          <div style={{ padding: '3px 6px', fontWeight: 600 }}>✓ 上海节点</div>
          <div style={{ padding: '3px 6px', color: 'var(--ink-3)' }}>杭州节点</div>
        </div>
      </div>
    )
  }

  if (id === 'tree-select') {
    return (
      <div className="mini-frame" style={{ padding: 9, fontSize: 10.5 }}>
        <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
          <span className="tag brand" style={{ height: 17, fontSize: 9.5 }}>pay-gw ×</span>
          <span className="tag" style={{ height: 17, fontSize: 9.5 }}>+2</span>
        </div>
        <div style={{ color: 'var(--ink-2)' }}>▾ 交易核心域 · ☑ pay-gw</div>
      </div>
    )
  }

  if (id === 'choice-controls') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ padding: '5px 8px', borderRadius: 7, border: '1px solid var(--brand)', background: 'var(--brand-bg)', fontSize: 11, fontWeight: 600 }}>
          ● 同城双活容灾（RPO=0）
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11 }}>
          <span className="hint">自动故障切换</span>
          <span className="switch on" style={{ transform: 'scale(0.68)', transformOrigin: 'right' }} />
        </div>
      </div>
    )
  }

  if (id === 'slider-rate') {
    return (
      <div className="mini-frame" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="prog" style={{ margin: 0, height: 6 }}><i style={{ width: '65%' }} /></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
          <span style={{ color: 'var(--warn)' }}>★★★★☆</span>
          <span className="mono hint" style={{ fontSize: 10.5 }}>65% · 4.0</span>
        </div>
      </div>
    )
  }

  if (id === 'date-picker') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', gap: 4 }}>
          <span className="chip on" style={{ height: 18, fontSize: 9.5, padding: '0 6px' }}>近 7 天</span>
          <span className="mono hint" style={{ fontSize: 10, marginLeft: 'auto' }}>11/29–12/05</span>
        </div>
        <div className="cal-grid" style={{ gap: 3 }}>
          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
            <span key={d} className={`cal-cell ${d === 5 ? 'on' : ''}`} style={{ height: 22, fontSize: 10 }}>{d}</span>
          ))}
        </div>
      </div>
    )
  }

  if (id === 'time-picker') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11 }}>
        <div className="mono" style={{ fontWeight: 700, textAlign: 'center', padding: '5px', background: 'var(--surface-2)', borderRadius: 6 }}>
          14 : 30 : 00
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span className="hint" style={{ fontSize: 10 }}>此刻</span>
          <span className="btn primary sm" style={{ height: 18, fontSize: 9.5, padding: '0 7px' }}>确定</span>
        </div>
      </div>
    )
  }

  if (id === 'color-picker') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 20, height: 20, borderRadius: 5, background: 'var(--brand)' }} />
          <span className="mono" style={{ fontSize: 11 }}>#1677FF</span>
        </div>
        <div style={{ display: 'flex', gap: 5 }}>
          {['#0E9F8E', '#1677FF', '#6750A4', '#F2600C', '#111111'].map((c) => (
            <span key={c} style={{ width: 16, height: 16, borderRadius: 4, background: c }} />
          ))}
        </div>
      </div>
    )
  }

  if (id === 'upload') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ border: '1.5px dashed var(--line-h)', borderRadius: 7, padding: '7px 8px', textAlign: 'center', fontSize: 10.5, color: 'var(--ink-2)', background: 'var(--surface-2)' }}>
          拖拽 .yaml / .json 上传
        </div>
        <div className="prog" style={{ margin: 0, height: 5 }}><i style={{ width: '78%' }} /></div>
      </div>
    )
  }

  if (id === 'transfer') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 6, alignItems: 'center', fontSize: 10.5 }}>
        <div style={{ padding: 7, borderRadius: 6, border: '1px solid var(--line)', background: 'var(--surface-2)' }}>待选 (3)</div>
        <span>⇄</span>
        <div style={{ padding: 7, borderRadius: 6, border: '1px solid var(--brand-line)', background: 'var(--brand-bg)', color: 'var(--brand-d)', fontWeight: 600 }}>已选 (2)</div>
      </div>
    )
  }

  if (id === 'mention-tags') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ fontSize: 11 }}>请 <span style={{ color: 'var(--brand-d)', fontWeight: 600 }}>@李运维</span> 核对</div>
        <div style={{ display: 'flex', gap: 4 }}>
          <span className="chip q" style={{ height: 20, fontSize: 10, padding: '0 6px' }}>prod ×</span>
          <span className="chip" style={{ height: 20, fontSize: 10, padding: '0 6px' }}>#网关</span>
        </div>
      </div>
    )
  }

  if (id === 'condition-builder') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 10 }}>
        <div style={{ borderLeft: '2px solid var(--brand)', paddingLeft: 7, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ background: 'var(--surface-2)', padding: '3px 6px', borderRadius: 4 }}>status_code &gt;= 500</div>
          <div style={{ background: 'var(--brand-bg)', color: 'var(--brand-d)', padding: '3px 6px', borderRadius: 4, fontWeight: 600 }}>AND region IN cn-east-1</div>
        </div>
      </div>
    )
  }

  if (id === 'address-phone') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 10.5 }}>
        <div style={{ display: 'flex', border: '1px solid var(--line)', borderRadius: 6, overflow: 'hidden' }}>
          <span style={{ padding: '4px 6px', background: 'var(--surface-2)', borderRight: '1px solid var(--line)' }}>+86</span>
          <span className="mono" style={{ padding: '4px 7px' }}>138 0013 8000</span>
        </div>
        <span className="hint" style={{ fontSize: 10 }}>上海市 · 浦东新区张江</span>
      </div>
    )
  }

  if (id === 'checkout-form') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 10 }}>
        <div style={{ border: '1px solid var(--line-h)', borderRadius: 5, overflow: 'hidden' }}>
          <div className="mono" style={{ padding: '4px 7px', borderBottom: '1px solid var(--line)' }}>4242 4242 •••• 4242</div>
          <div className="mono" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            <span style={{ padding: '3px 7px', borderRight: '1px solid var(--line)' }}>12/28</span>
            <span style={{ padding: '3px 7px' }}>424</span>
          </div>
        </div>
        <span className="btn primary sm" style={{ height: 20, fontSize: 9.5 }}>支付 ¥2,400</span>
      </div>
    )
  }

  if (id === 'filter') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span className="chip on" style={{ height: 20, padding: '0 7px', fontSize: 10 }}>故障</span>
          <span className="chip" style={{ height: 20, padding: '0 7px', fontSize: 10 }}>支付</span>
          <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--brand-d)', fontWeight: 600 }}>清除</span>
        </div>
        <div className="compact-row" style={{ height: 26, fontSize: 10.5, padding: '0 6px' }}>
          <span className="fixed-dot" style={{ background: 'var(--error)' }} />
          <span className="cr-title">支付清算网关超时</span>
          <span className="cr-num" style={{ fontSize: 10.5 }}>1,420</span>
        </div>
      </div>
    )
  }

  if (id === 'card-list') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, fontSize: 10 }}>
        <div style={{ padding: 7, borderRadius: 6, background: 'var(--surface-2)', border: '1px solid var(--line-2)' }}><b>华东节点</b><div className="hint">32 Pods</div></div>
        <div style={{ padding: 7, borderRadius: 6, background: 'var(--surface-2)', border: '1px solid var(--line-2)' }}><b>支付网关</b><div className="hint">16 Pods</div></div>
      </div>
    )
  }

  if (id === 'accordion') {
    return (
      <div className="mini-frame" style={{ padding: 0 }}>
        <div style={{ padding: '7px 10px', borderBottom: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11 }}>
          <ChevronRight style={{ width: 12, height: 12, transform: 'rotate(90deg)', color: 'var(--brand)' }} />
          <b style={{ flex: 1 }}>触发阈值</b>
          <span className="tag brand" style={{ height: 16, fontSize: 9.5, padding: '0 5px' }}>3 项</span>
        </div>
        <div style={{ padding: '7px 10px', display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--ink-2)' }}>
          <ChevronRight style={{ width: 12, height: 12, color: 'var(--ink-3)' }} />
          <span style={{ flex: 1 }}>值班升级策略</span>
        </div>
      </div>
    )
  }

  if (id === 'tree') {
    return (
      <div className="mini-frame" style={{ padding: 9, fontSize: 11 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>▾ 核心交易域</div>
        <div className="tree-kids" style={{ marginLeft: 10 }}>
          <div style={{ padding: '2px 6px', borderRadius: 5, background: 'var(--brand-bg)', color: 'var(--brand-d)', marginBottom: 2 }}>☑ pay-gateway</div>
          <div style={{ padding: '2px 6px', color: 'var(--ink-2)' }}>☐ order-core</div>
        </div>
      </div>
    )
  }

  if (id === 'descriptions') {
    return (
      <div className="mini-frame" style={{ padding: 10 }}>
        <div className="desc" style={{ borderRadius: 6 }}>
          <div className="desc-cell"><dt style={{ width: 44, padding: '4px 6px', fontSize: 9.5 }}>ID</dt><dd className="mono" style={{ padding: '4px 6px', fontSize: 10 }}>gw-094</dd></div>
          <div className="desc-cell"><dt style={{ width: 44, padding: '4px 6px', fontSize: 9.5 }}>状态</dt><dd style={{ padding: '4px 6px', fontSize: 10, color: 'var(--ok)' }}>健康</dd></div>
        </div>
      </div>
    )
  }

  if (id === 'timeline') {
    return (
      <div className="mini-frame" style={{ padding: 10 }}>
        <div className="tl" style={{ paddingLeft: 16 }}>
          <div className="ti" style={{ paddingBottom: 6, fontSize: 10.5 }}><b>灰度发布启动</b></div>
          <div className="ti" style={{ paddingBottom: 0, fontSize: 10.5, ['--c' as string]: 'var(--ok)' }}><b>健康探针通过</b></div>
        </div>
      </div>
    )
  }

  if (id === 'calendar') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div className="cal-grid" style={{ gap: 3 }}>
          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
            <span key={d} className={`cal-cell ${d === 3 ? 'on' : ''}`} style={{ height: 22, fontSize: 10 }}>{d}</span>
          ))}
        </div>
        <span className="hint" style={{ fontSize: 10 }}>12/03 · 双周版本发布</span>
      </div>
    )
  }

  if (id === 'statistic') {
    return (
      <div className="mini-frame" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <span className="hint" style={{ fontSize: 10.5 }}>今日成交额</span>
        <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>128.6 <small style={{ fontSize: 11, color: 'var(--ink-3)' }}>万元</small></div>
        <span className="tag ok" style={{ height: 18, fontSize: 10, alignSelf: 'flex-start' }}>▲ +12.4%</span>
      </div>
    )
  }

  if (id === 'qrcode') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 46, height: 46, background: '#fff', border: '1px solid var(--line)', borderRadius: 5, padding: 5, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 2 }}>
          {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map((v, i) => <span key={i} style={{ background: v ? '#111' : 'transparent' }} />)}
        </div>
        <div style={{ fontSize: 10.5 }}><b>QRCode 扫码</b><div className="hint">4-module 静区</div></div>
      </div>
    )
  }

  if (id === 'carousel' || id === 'image-preview' || id === 'video') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <div style={{ height: 48, borderRadius: 6, background: 'linear-gradient(135deg, var(--brand-bg), var(--info-bg))', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 600, color: 'var(--brand-d)' }}>
          {id === 'carousel' ? '‹  幻灯片 1 / 3  ›' : id === 'image-preview' ? '⊕ 缩放 / 旋转预览' : '▶ 00:22 / 01:00 · 1.5x'}
        </div>
        <div className="prog" style={{ margin: 0, height: 4 }}><i style={{ width: '42%' }} /></div>
      </div>
    )
  }

  if (id === 'comment') {
    return (
      <div className="mini-frame" style={{ padding: 9, fontSize: 10.5, display: 'flex', flexDirection: 'column', gap: 5 }}>
        <b>王产品 · <span className="hint">10m 前</span></b>
        <div style={{ borderLeft: '2px solid var(--line)', paddingLeft: 7, color: 'var(--ink-2)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <span>李开发：已合并修复</span>
          <ThumbsUp style={{ width: 11, height: 11, color: 'var(--brand-d)' }} />
          <span>6</span>
        </div>
      </div>
    )
  }

  if (id === 'masonry') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
        <div style={{ height: 52, borderRadius: 5, background: 'var(--brand-bg)', padding: 5, fontSize: 9.5 }}>短卡片</div>
        <div style={{ height: 68, borderRadius: 5, background: 'var(--surface-2)', border: '1px solid var(--line)', padding: 5, fontSize: 9.5 }}>长内容瀑布流</div>
      </div>
    )
  }

  if (id === 'virtual-list') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><b className="mono">LOG-0412</b><span className="tag brand" style={{ height: 15, fontSize: 9 }}>2,000 条</span></div>
        <div className="mono hint">LOG-0413 · 200 OK · 18ms</div>
        <div className="mono hint">LOG-0414 · 200 OK · 22ms</div>
      </div>
    )
  }

  if (id === 'relative-time-card' || id === 'developer-media') {
    return (
      <div className="mini-frame" style={{ padding: 10, fontSize: 10.5, display: 'flex', flexDirection: 'column', gap: 5 }}>
        <b>{id === 'relative-time-card' ? '14 分钟前 ▾' : '● ● ● console.internal'}</b>
        <span className="mono hint" style={{ fontSize: 10 }}>
          {id === 'relative-time-card' ? 'UTC 16:20 · CST 00:20' : 'prod-gateway-…8f3a.yaml'}
        </span>
      </div>
    )
  }

  if (id === 'block-editor' || id === 'workspace-showcase' || id === 'config-provider') {
    return (
      <div className="mini-frame" style={{ padding: 10, fontSize: 10.5, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <b>{id === 'block-editor' ? '☑ BlockEditor / Board' : id === 'workspace-showcase' ? '端到端风格样板间' : '局部密度 · Compact'}</b>
        <div style={{ height: 28, borderRadius: 5, background: 'var(--surface-2)', border: '1px solid var(--line)', padding: '5px 8px', fontSize: 10 }}>
          {id === 'block-editor' ? '+ 输入 / 插入块' : '内部受控容器预览'}
        </div>
      </div>
    )
  }

  if (id === 'modal' || id === 'drawer' || id === 'bottom-sheet') {
    return (
      <div style={{ width: '100%', maxWidth: 330, height: 112, borderRadius: 10, border: '1px solid var(--line)', background: 'var(--fill)', position: 'relative', overflow: 'hidden', padding: 8 }}>
        <div
          style={
            id === 'bottom-sheet'
              ? { position: 'absolute', left: 6, right: 6, bottom: 0, height: '64%', background: 'var(--surface)', borderRadius: '10px 10px 0 0', border: '1px solid var(--line)', padding: 8 }
              : id === 'modal'
              ? { position: 'absolute', inset: '14px 26px', background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--line)', boxShadow: 'var(--shadow-lg)', padding: 8 }
              : { position: 'absolute', top: 6, right: 6, bottom: 6, width: '62%', background: 'var(--surface)', borderRadius: 10, border: '1px solid var(--line)', boxShadow: 'var(--shadow-lg)', padding: 8 }
          }
        >
          <b style={{ fontSize: 10.5 }}>{id === 'bottom-sheet' ? '— BottomSheet' : id === 'modal' ? '居中确认弹窗' : '右侧详情抽屉'}</b>
          <div className="hint" style={{ fontSize: 9.5, marginTop: 4 }}>逐层 Esc · 栈管理</div>
        </div>
      </div>
    )
  }

  if (id === 'alert' || id === 'toast-message' || id === 'notification') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div className="alert ok" style={{ padding: '5px 8px', fontSize: 10.5 }}>
          <b style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            {id === 'toast-message' ? (
              '✓ 已保存 (撤销)'
            ) : id === 'notification' ? (
              <>
                <Bell style={{ width: 11, height: 11 }} />
                <span>值班告警升级</span>
              </>
            ) : (
              '全部实例健康'
            )}
          </b>
        </div>
        <div className="alert warn" style={{ padding: '5px 8px', fontSize: 10.5 }}><b>容量预警 88%</b></div>
      </div>
    )
  }

  if (id === 'tooltip-popover' || id === 'popconfirm') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7 }}>
        <div style={{ padding: '3px 8px', borderRadius: 6, background: 'var(--tip-bg)', color: '#fff', fontSize: 10 }}>
          {id === 'popconfirm' ? '确认归档此策略？' : 'Tooltip · ⌘K'}
        </div>
        <div style={{ width: '100%', padding: '5px 8px', borderRadius: 7, border: '1px solid var(--line)', background: 'var(--surface-2)', display: 'flex', justifyContent: 'space-between', fontSize: 10 }}>
          <span>就地气泡</span>
          <span className="btn danger solid sm" style={{ height: 18, padding: '0 6px', fontSize: 9.5 }}>确认</span>
        </div>
      </div>
    )
  }

  if (id === 'progress' || id === 'skeleton-spin') {
    return (
      <div className="mini-frame" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div className="prog" style={{ margin: 0, height: 6 }}><i style={{ width: '82%', background: 'var(--warn)' }} /></div>
        <div className="skel" style={{ height: 10, width: '75%' }} />
        <div className="skel" style={{ height: 10, width: '52%' }} />
      </div>
    )
  }

  if (id === 'empty-result') {
    return (
      <div className="mini-frame" style={{ padding: 12, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
        <b style={{ fontSize: 11.5 }}>暂无匹配策略</b>
        <span className="hint" style={{ fontSize: 10 }}>可清空筛选或新建规则</span>
        <span className="btn primary sm" style={{ height: 21, fontSize: 10, padding: '0 9px' }}>新建规则</span>
      </div>
    )
  }

  if (id === 'tour' || id === 'watermark') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 10.5 }}>
        <b>{id === 'tour' ? '步骤 2 / 3 · 聚光灯引导' : '防泄密水印 · 14% 透明'}</b>
        <span className="hint" style={{ fontSize: 10 }}>{id === 'tour' ? '跳过 | 下一步 →' : 'pointer-events: none 不挡点击'}</span>
      </div>
    )
  }

  if (id === 'ai-chat') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ alignSelf: 'flex-end', padding: '4px 8px', borderRadius: 8, background: 'var(--brand-bg)', fontSize: 10.5 }}>定位 5xx 原因</div>
        <div className="typing" style={{ alignSelf: 'flex-start', padding: '5px 8px', borderRadius: 8, background: 'var(--surface-2)', fontSize: 10.5 }}>源于 14:20 超时阈值变更</div>
      </div>
    )
  }

  if (id === 'ai-conversations') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 10.5 }}>
        <div className="hint" style={{ fontSize: 9.5 }}>已置顶</div>
        <div style={{ padding: '4px 7px', borderRadius: 6, background: 'var(--brand-bg)', color: 'var(--brand-d)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 5 }}>
          <Pin style={{ width: 11, height: 11 }} />
          <span>排查 5xx 峰值</span>
        </div>
        <div style={{ padding: '4px 7px', color: 'var(--ink-2)' }}>起草熔断规则</div>
      </div>
    )
  }

  if (id === 'ai-thought' || id === 'ai-tool-calls') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ padding: '5px 8px', borderRadius: 7, background: 'var(--surface-2)', fontSize: 10.5, fontWeight: 600, display: 'flex', justifyContent: 'space-between' }}>
          <span>已思考 2.4s · 3 工具</span><span style={{ color: 'var(--ok)' }}>✓</span>
        </div>
        <span className="ai-tool-chip" style={{ height: 20, fontSize: 10, alignSelf: 'flex-start' }}>
          OrderService.ts <b style={{ color: 'var(--ok)' }}>+18</b>
        </span>
      </div>
    )
  }

  if (id === 'ai-prompts') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5 }}>
          <div style={{ padding: 6, borderRadius: 7, background: 'var(--brand-bg)', border: '1px solid var(--brand-line)', fontSize: 10 }}><b style={{ color: 'var(--brand-d)' }}>定位根因</b></div>
          <div style={{ padding: 6, borderRadius: 7, background: 'var(--surface-2)', border: '1px solid var(--line)', fontSize: 10 }}><b>生成规则</b></div>
        </div>
        <div style={{ fontSize: 10, color: 'var(--ink-3)' }}>↳ 对比上周同期趋势</div>
      </div>
    )
  }

  if (id === 'ai-attachments' || id === 'ai-file-folder' || id === 'ai-actions') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 10.5 }}>
        <b style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          {id === 'ai-attachments' ? (
            <>
              <Paperclip style={{ width: 11, height: 11 }} />
              <span>trace.json · screen.png</span>
            </>
          ) : id === 'ai-file-folder' ? (
            <>
              <Folder style={{ width: 11, height: 11 }} />
              <span>patch-bundle (2 文件)</span>
            </>
          ) : (
            <>
              <Clipboard style={{ width: 11, height: 11 }} />
              <span>复制</span>
              <span>·</span>
              <ThumbsUp style={{ width: 11, height: 11 }} />
              <span>赞</span>
              <span>·</span>
              <ThumbsDown style={{ width: 11, height: 11 }} />
              <span>踩</span>
            </>
          )}
        </b>
        <span className="hint" style={{ fontSize: 10 }}>{id === 'ai-actions' ? '低噪尾部反馈操作条' : '支持单条预览与移除'}</span>
      </div>
    )
  }

  if (id === 'ai-approval') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}><b>确认应用补丁？</b><span className="mono hint">1/2</span></div>
        <div style={{ padding: '4px 7px', borderRadius: 6, background: 'var(--ok-bg)', color: 'var(--ok)', fontSize: 10 }}>+ timeoutMs 3000ms</div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 4 }}>
          <span className="btn sm" style={{ height: 19, padding: '0 6px', fontSize: 10 }}>跳过</span>
          <span className="btn primary sm" style={{ height: 19, padding: '0 6px', fontSize: 10 }}>确认 (3)</span>
        </div>
      </div>
    )
  }

  if (id === 'ai-fine-tune' || id === 'ai-selection-actions' || id === 'ai-label') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
        {id === 'ai-label' ? (
          <>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 11 }}><b>赔付建议 ¥120</b><span className="tag brand" style={{ height: 17, fontSize: 9.5 }}>AI</span></div>
            <span className="hint" style={{ fontSize: 10 }}>点击展开模型与依据说明</span>
          </>
        ) : (
          <>
            <div className="inspector-grid">
              <div className="inspector-field" style={{ height: 22, fontSize: 10 }}><label>W</label><span className="mono" style={{ marginLeft: 'auto' }}>280</span></div>
              <div className="inspector-field" style={{ height: 22, fontSize: 10 }}><label>R</label><span className="mono" style={{ marginLeft: 'auto' }}>14</span></div>
            </div>
            <div className="sel-float-bar" style={{ alignSelf: 'center', padding: '3px 7px', fontSize: 10 }}>
              <Sparkles style={{ width: 11, height: 11, color: 'var(--brand)' }} />
              <span>Explain</span> · <b>Improve</b>
            </div>
          </>
        )}
      </div>
    )
  }

  if (id === 'ai-loading') {
    return (
      <div className="mini-frame" style={{ padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9 }}>
        <div className="ai-pixel-grid mode-drive">
          {Array.from({ length: 9 }).map((_, idx) => (
            <span key={idx} style={{ ['--pi' as string]: idx }} />
          ))}
        </div>
        <span className="ai-shimmer" style={{ fontSize: 11.5, fontWeight: 600 }}>Reasoning…</span>
        <span className="mono hint" style={{ fontSize: 10.5 }}>14.2s</span>
      </div>
    )
  }

  if (id === 'ai-tasks') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 10.5 }}>
        <div style={{ padding: '4px 8px', borderRadius: 7, background: 'var(--surface-2)', display: 'flex', justifyContent: 'space-between' }}>
          <span>✓ 华东集群快照</span><span className="tag ok" style={{ height: 16, fontSize: 9.5, padding: '0 5px' }}>Completed</span>
        </div>
        <div style={{ padding: '4px 8px', borderRadius: 7, background: 'var(--error-bg)', display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--error)' }}>! 同步分区索引</span><span className="tag err" style={{ height: 16, fontSize: 9.5, padding: '0 5px' }}>Retry</span>
        </div>
      </div>
    )
  }

  if (id === 'ai-prompt-bar') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ fontSize: 10.5, color: 'var(--ink-2)' }}>分析 @Orders-Prod 慢查询…</div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 4 }}>
            <span className="chip on" style={{ height: 18, fontSize: 9.5, padding: '0 6px' }}>@ Sources</span>
            <span className="chip" style={{ height: 18, fontSize: 9.5, padding: '0 6px' }}>/ Cmd</span>
          </div>
          <span className="btn primary sm" style={{ height: 18, width: 18, padding: 0, borderRadius: 999, justifyContent: 'center', fontSize: 10 }}>↑</span>
        </div>
      </div>
    )
  }

  if (id === 'ai-recommendation') {
    return (
      <div className="mini-frame" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
        <b style={{ fontSize: 11 }}>建议扩容 4 台按量节点？</b>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div className="ai-conf-seg"><i className="on" /><i className="on" /><i className="on" /><i className="on" /><i className="on" /></div>
          <span style={{ fontSize: 10, color: 'var(--ok)', fontWeight: 600 }}>High</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span className="btn sm" style={{ height: 18, padding: '0 6px', fontSize: 9.5 }}>Alternatives</span>
          <span className="btn primary sm" style={{ height: 18, padding: '0 8px', fontSize: 9.5, borderRadius: 999 }}>Accept</span>
        </div>
      </div>
    )
  }

  if (id === 'ai-context-cards') {
    return (
      <div className="mini-frame" style={{ padding: 0 }}>
        <div style={{ padding: '7px 10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5 }}>
            <b>熔断降级 SOP §3.2</b><span className="mono hint">290 ch</span>
          </div>
          <div className="hint" style={{ fontSize: 10, marginTop: 2 }}>P99 &gt; 1200ms 触发隔离…</div>
        </div>
        <div className="ai-ctx-source" style={{ padding: '4px 10px', fontSize: 9.5 }}>
          <span className="tag err" style={{ height: 15, fontSize: 9, padding: '0 4px' }}>PDF</span>
          <span className="mono">Onboarding_SOP.pdf</span>
        </div>
      </div>
    )
  }

  if (id === 'ai-diff-table') {
    return (
      <div className="mini-frame" style={{ padding: 0, fontSize: 10 }}>
        <div style={{ padding: '4px 9px', background: 'var(--error-bg)', color: 'var(--error)', textDecoration: 'line-through' }}>
          ☑ legacy-timeout-800ms
        </div>
        <div style={{ padding: '4px 9px', background: 'var(--ok-bg)', color: 'var(--ok)' }}>
          ☑ circuit-breaker-3000ms
        </div>
        <div style={{ padding: '5px 9px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-2)' }}>
          <span className="mono hint">1 del · 1 add</span>
          <span className="btn primary sm" style={{ height: 17, padding: '0 7px', fontSize: 9.5, borderRadius: 999 }}>Apply 2</span>
        </div>
      </div>
    )
  }

  if (id === 'ai-command-search') {
    return (
      <div className="mini-frame" style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 10 }}>
        <div style={{ padding: '3px 7px', borderRadius: 6, border: '1px solid var(--line)', color: 'var(--ink-3)', display: 'flex', alignItems: 'center', gap: 5 }}>
          <Search style={{ width: 10, height: 10 }} />
          <span>搜索 AI 动作…</span>
        </div>
        <div style={{ padding: '4px 7px', borderRadius: 6, background: 'var(--brand-bg)', color: 'var(--brand-d)', fontWeight: 600 }}>✦ 检索华东节点慢查询</div>
        <div style={{ padding: '3px 7px', color: 'var(--ink-2)' }}>✦ 起草链路熔断预案</div>
      </div>
    )
  }

  if (id === 'ai-flowchart') {
    return (
      <div className="mini-frame ai-flow-canvas" style={{ padding: 9, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <div style={{ padding: '3px 8px', borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--line)', fontSize: 10 }}>
          <b style={{ color: 'var(--brand-d)' }}>Trigger</b> · 监控事件
        </div>
        <div style={{ width: 1.5, height: 8, background: 'var(--line-h)' }} />
        <div style={{ padding: '3px 8px', borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--line)', fontSize: 10 }}>
          <b style={{ color: 'var(--warn)' }}>If</b> latencyP99 @ gateway
        </div>
      </div>
    )
  }

  if (id === 'ai-insight-cards') {
    return (
      <div className="mini-frame" style={{ padding: 9, display: 'flex', flexDirection: 'column', gap: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5 }}>
          <b>Insights 1/3</b><span className="tag ok" style={{ height: 16, fontSize: 9.5, padding: '0 5px' }}>-4.41%</span>
        </div>
        <svg viewBox="0 0 120 30" style={{ width: '100%', height: 28 }}>
          <polyline fill="none" stroke="var(--brand)" strokeWidth="2" points="4,24 28,18 52,21 78,10 114,5" />
          <circle cx="78" cy="10" r="2.8" fill="var(--brand)" />
        </svg>
      </div>
    )
  }

  if (id === 'ai-code-block') {
    return (
      <div className="mini-frame mono" style={{ padding: 0, fontSize: 9.5 }}>
        <div style={{ padding: '4px 8px', background: 'var(--surface-2)', borderBottom: '1px solid var(--line-2)', fontWeight: 600 }}>timeoutPolicy.ts</div>
        <div style={{ padding: '3px 8px', background: 'var(--error-bg)', color: 'var(--error)' }}>- timeoutMs: 800</div>
        <div style={{ padding: '3px 8px', background: 'var(--ok-bg)', color: 'var(--ok)' }}>+ timeoutMs: 3000</div>
      </div>
    )
  }

  if (id === 'ai-agent-screen') {
    return (
      <div className="mini-frame" style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9.5 }}>
          <span className="hint">● ● ● console.internal</span>
          <span className="tag ok" style={{ height: 15, fontSize: 9, padding: '0 4px' }}>Working</span>
        </div>
        <div style={{ flex: 1, borderRadius: 6, background: 'var(--surface-2)', border: '1px solid var(--line-2)', padding: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="hint" style={{ fontSize: 9.5 }}>Agent 指针运行中</span>
          <span className="btn primary sm" style={{ height: 16, fontSize: 9, padding: '0 6px', borderRadius: 999 }}>↗ Agent</span>
        </div>
      </div>
    )
  }

  // chart
  const bars = [26, 20, 34, 52, 92, 64, 76, 58, 44]
  return (
    <div className="mini-frame" style={{ padding: '10px 12px', position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <b style={{ fontSize: 11.5 }}>异常分布趋势</b>
        <span style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>24h</span>
      </div>
      <div className="bc" style={{ height: 74, alignItems: 'flex-end' }}>
        {bars.map((h, i) => (
          <div key={i} className="bc-c"><i style={{ height: `${h}%`, background: i === 4 ? 'var(--error)' : 'var(--brand)' }} /></div>
        ))}
      </div>
    </div>
  )
}

export function ComponentPreviewCard({
  item,
  styleId,
  onOpen,
  onQuickCopy
}: ComponentPreviewCardProps) {
  const isNative = styleId ? hasNativeImplForStyle(styleId, item.id) : false

  return (
    <article
      className="swiss-cell"
      tabIndex={0}
      role="link"
      aria-label={`查看 ${item.title} 详情`}
      onClick={() => onOpen(item.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(item.id)
        }
      }}
    >
      <div className="swiss-cell-top">
        <span className="swiss-badge">
          <em>{item.code}</em>
          <span>·</span>
          <span>{item.category}</span>
          {styleId && (
            <span
              className={`tag ${isNative ? 'brand' : ''}`}
              style={{ height: 17, fontSize: 9.5, padding: '0 5px', marginLeft: 4 }}
              title={isNative ? '大厂设计体系原版参考实现' : '按当前视觉风格统一适配'}
            >
              {isNative ? '体系原版' : '风格适配'}
            </span>
          )}
        </span>

        <div className="swiss-cell-ops">
          <button
            type="button"
            className="swiss-copy-icon"
            title="一键复制改造 Prompt"
            aria-label={`复制 ${item.title} Prompt`}
            onClick={(e) => {
              e.stopPropagation()
              onQuickCopy(item.ruleId, item.title)
            }}
          >
            <Copy style={{ width: 14, height: 14 }} />
          </button>
          <span className="swiss-hover-arrow" aria-hidden="true">
            <ArrowUpRight style={{ width: 15, height: 15 }} />
          </span>
        </div>
      </div>

      <div className="swiss-stage">
        <div className="swiss-stage-inner">
          <StageVisual id={item.id} styleId={styleId} />
        </div>
      </div>

      <h3 className="swiss-cell-title">{item.title}</h3>
      <p className="swiss-cell-sub">{item.subtitle}</p>
    </article>
  )
}
