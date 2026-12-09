import { useCallback, useMemo, useState } from 'react'
import { Copy, KeyRound, Plus, Shield, Sliders, X } from 'lucide-react'
import { CustomSelect } from '../CustomSelect'
import { useEscLayer } from '../../hooks/useEscStack'
import { useToast } from '../ToastProvider'

type SettingsSection = 'general' | 'rbac' | 'apikeys' | 'security'

interface ApiKeyItem {
  id: string
  name: string
  prefix: string
  scope: string
  lastUsed: string
}

const INITIAL_PERMS: Record<string, Record<string, boolean>> = {
  管理员: { 查看看板: true, 管理规则: true, 审批发布: true, 导出审计: true },
  运维工程师: { 查看看板: true, 管理规则: true, 审批发布: false, 导出审计: true },
  研发成员: { 查看看板: true, 管理规则: false, 审批发布: false, 导出审计: false },
  只读访客: { 查看看板: true, 管理规则: false, 审批发布: false, 导出审计: false }
}

const INITIAL_KEYS: ApiKeyItem[] = [
  { id: 'k1', name: '生产日志采集网关', prefix: 'sk_live_9f2a••••38d1', scope: '采集写入 + 心跳上报', lastUsed: '2 分钟前' },
  { id: 'k2', name: 'CI 发布审计回传', prefix: 'sk_live_4c18••••91e0', scope: '只读指标查询', lastUsed: '今天 09:42' }
]

export function SettingsRbacTemplate({ narrow }: { narrow?: boolean }) {
  const { showToast } = useToast()
  const [section, setSection] = useState<SettingsSection>('rbac')

  // 基础设置状态
  const [orgName, setOrgName] = useState('华东核心运维工作区')
  const [retention, setRetention] = useState('30d')
  const [mfaRequired, setMfaRequired] = useState(true)

  // 权限矩阵状态
  const [perms, setPerms] = useState(INITIAL_PERMS)
  const [savedSnapshot, setSavedSnapshot] = useState(() =>
    JSON.stringify({ orgName: '华东核心运维工作区', retention: '30d', mfaRequired: true, perms: INITIAL_PERMS })
  )
  const [saving, setSaving] = useState(false)

  // API 密钥管理 + 二次确认弹窗
  const [keys, setKeys] = useState<ApiKeyItem[]>(INITIAL_KEYS)
  const [revokeTarget, setRevokeTarget] = useState<ApiKeyItem | null>(null)
  const [confirmShow, setConfirmShow] = useState(false)

  const currentSnapshot = useMemo(
    () => JSON.stringify({ orgName, retention, mfaRequired, perms }),
    [orgName, retention, mfaRequired, perms]
  )
  const isDirty = currentSnapshot !== savedSnapshot

  const closeConfirm = useCallback(() => {
    setConfirmShow(false)
    window.setTimeout(() => setRevokeTarget(null), 200)
  }, [])

  useEscLayer(Boolean(revokeTarget), {
    id: 'tpl-rbac-revoke-modal',
    priority: 62,
    close: closeConfirm
  })

  const togglePerm = (role: string, cap: string) => {
    setPerms((prev) => ({
      ...prev,
      [role]: { ...prev[role], [cap]: !prev[role][cap] }
    }))
  }

  const handleSaveAll = () => {
    setSaving(true)
    window.setTimeout(() => {
      setSaving(false)
      setSavedSnapshot(currentSnapshot)
      showToast('系统设置与角色权限已保存生效')
    }, 520)
  }

  const handleReset = () => {
    const parsed = JSON.parse(savedSnapshot) as {
      orgName: string
      retention: string
      mfaRequired: boolean
      perms: typeof INITIAL_PERMS
    }
    setOrgName(parsed.orgName)
    setRetention(parsed.retention)
    setMfaRequired(parsed.mfaRequired)
    setPerms(parsed.perms)
    showToast('已还原未保存修改')
  }

  const createKey = () => {
    const idx = keys.length + 1
    const item: ApiKeyItem = {
      id: `k-${Date.now()}`,
      name: `新增服务密钥 #${idx}`,
      prefix: `sk_live_${Math.random().toString(16).slice(2, 6)}••••${Math.random().toString(16).slice(2, 6)}`,
      scope: '只读指标查询',
      lastUsed: '刚刚创建'
    }
    setKeys((prev) => [item, ...prev])
    showToast(`已生成「${item.name}」`)
  }

  const navItems: { id: SettingsSection; label: string; icon: React.ReactNode }[] = [
    { id: 'general', label: '基础信息', icon: <Sliders style={{ width: 14, height: 14 }} /> },
    { id: 'rbac', label: '角色权限矩阵', icon: <Shield style={{ width: 14, height: 14 }} /> },
    { id: 'apikeys', label: 'API 密钥', icon: <KeyRound style={{ width: 14, height: 14 }} /> },
    { id: 'security', label: '安全策略', icon: <Shield style={{ width: 14, height: 14 }} /> }
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14, minHeight: 420 }}>
      {/* 主体左右分区：窄屏自动变为顶部横向导航 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: narrow ? 'minmax(0, 1fr)' : '200px minmax(0, 1fr)',
          gap: 16,
          alignItems: 'start'
        }}
      >
        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--line)',
            borderRadius: 12,
            padding: 8,
            display: 'flex',
            flexDirection: narrow ? 'row' : 'column',
            flexWrap: narrow ? 'wrap' : 'nowrap',
            gap: 4
          }}
        >
          {navItems.map((it) => {
            const active = section === it.id
            return (
              <button
                key={it.id}
                type="button"
                className={`btn sm ${active ? 'on' : 'ghost'}`}
                style={{ justifyContent: 'flex-start', flex: narrow ? '1 1 auto' : undefined }}
                onClick={() => setSection(it.id)}
              >
                {it.icon}
                <span>{it.label}</span>
              </button>
            )
          })}
        </div>

        <div className="section-stack" style={{ gap: 14 }}>
          {section === 'general' && (
            <div className="card">
              <div className="card-h"><h3>工作区基础设置</h3></div>
              <div className="card-b">
                <div className={narrow ? 'section-stack' : 'formgrid'}>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label htmlFor="rbac-org-name">工作区名称</label>
                    <input
                      id="rbac-org-name"
                      className="input"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 0 }}>
                    <label>默认日志留存周期</label>
                    <CustomSelect
                      ariaLabel="默认日志留存周期"
                      value={retention}
                      onChange={setRetention}
                      options={[
                        { value: '7d', label: '保留 7 天（标准）' },
                        { value: '30d', label: '保留 30 天（推荐）' },
                        { value: '90d', label: '保留 90 天（合规归档）' }
                      ]}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {section === 'rbac' && (
            <div className="card">
              <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <h3>角色权限矩阵</h3>
                  <div className="hint" style={{ marginTop: 2 }}>
                    勾选或取消任意权限项，底部将自动浮现未保存变更条
                  </div>
                </div>
                <span className="tag brand">4 类预置角色</span>
              </div>
              <div className="card-b" style={{ padding: '12px 0 4px' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th>角色</th>
                        <th>查看看板</th>
                        <th>管理规则</th>
                        <th>审批发布</th>
                        <th>导出审计</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(perms).map(([role, caps]) => (
                        <tr key={role}>
                          <td className="name">{role}</td>
                          {Object.entries(caps).map(([cap, checked]) => (
                            <td key={cap}>
                              <input
                                type="checkbox"
                                aria-label={`${role} ${cap}`}
                                checked={checked}
                                onChange={() => togglePerm(role, cap)}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {section === 'apikeys' && (
            <div className="card">
              <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <h3>API 访问密钥</h3>
                  <div className="hint" style={{ marginTop: 2 }}>撤销密钥需经过二次确认弹窗，防止生产链路误断</div>
                </div>
                <button type="button" className="btn primary sm" onClick={createKey}>
                  <Plus className="i" />
                  <span>新建密钥</span>
                </button>
              </div>
              <div className="card-b" style={{ padding: '12px 0 4px' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th>密钥名称</th>
                        <th>凭证前缀</th>
                        <th>授权范围</th>
                        <th>最近调用</th>
                        <th className="table-actions-head">操作</th>
                      </tr>
                    </thead>
                    <tbody>
                      {keys.map((k) => (
                        <tr key={k.id}>
                          <td className="name">{k.name}</td>
                          <td className="mono" style={{ fontSize: 12 }}>{k.prefix}</td>
                          <td style={{ color: 'var(--ink-2)' }}>{k.scope}</td>
                          <td className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{k.lastUsed}</td>
                          <td className="table-actions-cell">
                            <div className="table-row-actions">
                              <button
                                type="button"
                                className="tra-action tra-primary"
                                onClick={async () => {
                                  await navigator.clipboard.writeText(k.prefix).catch(() => {})
                                  showToast(`已复制「${k.name}」凭证前缀`)
                                }}
                              >
                                <Copy style={{ width: 12, height: 12, marginRight: 3, verticalAlign: '-1px' }} />
                                复制
                              </button>
                              <button
                                type="button"
                                className="tra-action tra-secondary"
                                style={{ color: 'var(--error)' }}
                                onClick={() => {
                                  setRevokeTarget(k)
                                  window.setTimeout(() => setConfirmShow(true), 16)
                                }}
                              >
                                撤销
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {section === 'security' && (
            <div className="card">
              <div className="card-h"><h3>安全与访问策略</h3></div>
              <div className="card-b">
                <div className="row" style={{ justifyContent: 'space-between', padding: '10px 12px', borderRadius: 10, border: '1px solid var(--line-2)', background: 'var(--surface-2)' }}>
                  <div>
                    <b style={{ display: 'block', fontSize: 13 }}>强制全员开启多因素认证（MFA）</b>
                    <span className="hint">开启后成员登录控制台与执行高危变更前需通过动态令牌校验</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={mfaRequired}
                    aria-label="强制开启 MFA"
                    className={`switch ${mfaRequired ? 'on' : ''}`}
                    onClick={() => setMfaRequired((v) => !v)}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 脏状态保存条：仅在存在未保存变更时出现，未修改时彻底隐藏不占位 */}
      {isDirty && (
        <div
          className="row"
          style={{
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 10,
            padding: '11px 16px',
            borderRadius: 12,
            border: '1px solid var(--brand-line)',
            background: 'var(--brand-bg)'
          }}
        >
          <b style={{ fontSize: 13, color: 'var(--brand-d)' }}>
            检测到未保存的配置变更，确认无误后请保存生效
          </b>
          <div className="row" style={{ gap: 8 }}>
            <button type="button" className="btn sm" onClick={handleReset}>
              放弃修改
            </button>
            <button type="button" className="btn primary sm" disabled={saving} onClick={handleSaveAll}>
              {saving ? '正在保存…' : '保存全部设置'}
            </button>
          </div>
        </div>
      )}

      {/* 撤销密钥二次确认弹窗 */}
      <div className={`modal-wrap ${revokeTarget ? 'on' : ''} ${confirmShow ? 'show' : ''}`}>
        <div className="modal" style={{ width: 440 }} role="dialog" aria-modal="true" aria-label="撤销密钥确认">
          <div className="mh">
            <div>
              <h2>确认撤销该 API 密钥？</h2>
              <p>撤销「{revokeTarget?.name}」后，依赖该凭证的采集或查询服务将立即鉴权失败。</p>
            </div>
            <button type="button" className="iconbtn" aria-label="关闭" onClick={closeConfirm}>
              <X className="i" />
            </button>
          </div>
          <div className="mf">
            <button type="button" className="btn" onClick={closeConfirm}>取消</button>
            <button
              type="button"
              className="btn danger solid"
              onClick={() => {
                if (revokeTarget) {
                  setKeys((prev) => prev.filter((item) => item.id !== revokeTarget.id))
                  showToast(`已撤销密钥「${revokeTarget.name}」`)
                }
                closeConfirm()
              }}
            >
              确认撤销
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
