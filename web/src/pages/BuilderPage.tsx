import { useMemo, useState } from 'react'
import {
  Bookmark,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Download,
  Layers,
  Link2,
  Rocket,
  RotateCcw,
  Search,
  Sparkles,
  Terminal,
  X
} from 'lucide-react'
import { COMPONENTS_CATALOG } from '../data/componentsCatalog'
import { RULE_MODULES, RuleModule } from '../data/rules'
import { getAccentPreset, getStyleById, STYLE_THEMES } from '../data/styles'
import {
  buildBuilderShareUrl,
  loadSavedBuilderProfile,
  loadSavedBuilderProfiles,
  sanitizeRuleIds,
  saveBuilderProfile,
  SavedBuilderProfile
} from '../utils/builderConfig'
import {
  ALL_RULE_MODULES,
  buildCombinedPrompt,
  PromptBuildMode,
  TechStack
} from '../utils/promptBuilder'
import { CustomSelect } from '../components/CustomSelect'
import { useToast } from '../components/ToastProvider'
import {
  AGENT_BRANDS,
  buildCliQuickCommands,
  buildOneSentenceInstallPrompt,
  buildTailwindV4ThemeCss,
  buildW3cTokensJson,
  LocalAgentBrand
} from '../utils/agentSkillHelper'

interface BuilderPageProps {
  styleId: string
  accentId: string
  onStyleChange: (id: string) => void
  onAccentChange: (accentId: string) => void
  onApplyStyleAndAccent: (styleId: string, accentId?: string) => void
  selectedRuleIds: string[]
  onToggleRule: (id: string) => void
  onSetRules: (ids: string[]) => void
  restoredFromShare?: boolean
  onDismissRestoredBanner?: () => void
}

// 8 条日常最高频核心规范，默认高亮置顶
const CORE_RULE_IDS: string[] = [
  'arch',
  'form',
  'table',
  'select',
  'overlay',
  'filter',
  'chart',
  'motion'
]

const CORE_RULE_ID_SET = new Set(CORE_RULE_IDS)

const CORE_RULE_TAGS: Record<string, string> = {
  arch: '页面减法',
  form: '表单重排',
  table: '表格操作列',
  select: '自绘下拉',
  overlay: '抽屉弹窗 Esc',
  filter: '筛选紧凑列表',
  chart: '图表边界 Tooltip',
  motion: '动效终点约束'
}

const CATEGORY_ORDER: RuleModule['category'][] = [
  '通用基础',
  '导航与布局',
  '表单录入',
  '数据展示',
  '反馈与可视化',
  'AI 原生',
  '交付验收',
  '可选扩展',
  '交互架构',
  '核心组件',
  '可视化',
  '动效与编码'
]

interface ScenarioPreset {
  id: string
  label: string
  desc: string
  ids: string[]
}

const PRESETS: ScenarioPreset[] = [
  {
    id: 'b-standard',
    label: 'B 端经典后台标准',
    desc: '8 条高频核心 + 验收清单',
    ids: sanitizeRuleIds([...CORE_RULE_IDS, 'verify'])
  },
  {
    id: 'ai-assistant',
    label: 'AI 智能助手应用',
    desc: '页面减法 + 全部 AI 原生组件 + 浮层动效',
    ids: sanitizeRuleIds([
      'arch',
      ...COMPONENTS_CATALOG.filter((c) => c.category === 'AI 原生').map((c) => c.ruleId),
      'overlay',
      'motion'
    ])
  },
  {
    id: 'data-dashboard',
    label: '数据监控看板',
    desc: '图表边界 + 筛选紧凑列表 + 排版数字 + 骨架进度',
    ids: sanitizeRuleIds([
      'arch',
      'chart',
      'filter',
      'table',
      'select',
      'typography',
      'tag-chip',
      'tabs-segmented',
      'progress-skeleton',
      'empty-result',
      'motion'
    ])
  },
  {
    id: 'form-table-only',
    label: '仅重构表单与表格',
    desc: '聚焦列表操作列、条件表单、自绘下拉与筛选',
    ids: sanitizeRuleIds([
      'form',
      'input-number',
      'choice-controls',
      'date-upload',
      'table',
      'select',
      'filter'
    ])
  },
  {
    id: 'full-enterprise',
    label: `全量 ${ALL_RULE_MODULES.length} 项规范`,
    desc: '完整企业级设计系统与全部组件规范约束',
    ids: ALL_RULE_MODULES.map((r) => r.id)
  }
]

function isSameRuleSet(a: string[], b: string[]): boolean {
  if (a.length !== b.length) return false
  const setA = new Set(a)
  return b.every((id) => setA.has(id))
}

export function BuilderPage({
  styleId,
  accentId,
  onStyleChange,
  onAccentChange,
  onApplyStyleAndAccent,
  selectedRuleIds,
  onToggleRule,
  onSetRules,
  restoredFromShare = false,
  onDismissRestoredBanner
}: BuilderPageProps) {
  const { showToast } = useToast()
  const [projectName, setProjectName] = useState('')
  const [requirement, setRequirement] = useState('')
  const [mode, setMode] = useState<PromptBuildMode>('standalone')
  const [includeTokensCss, setIncludeTokensCss] = useState(true)
  const [techStack, setTechStack] = useState<TechStack>('react-tailwind')
  const [copied, setCopied] = useState(false)
  const [sharedCopied, setSharedCopied] = useState(false)
  const [ruleSearch, setRuleSearch] = useState('')
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({})
  const [savedProfiles, setSavedProfiles] = useState<SavedBuilderProfile[]>(() => loadSavedBuilderProfiles())
  const [activeProfileId, setActiveProfileId] = useState<string | null>(() => loadSavedBuilderProfile()?.id ?? null)
  const savedProfile = savedProfiles.find((profile) => profile.id === activeProfileId) ?? savedProfiles[0] ?? null
  const [lobbyMode, setLobbyMode] = useState<'skill' | 'tokens'>('skill')
  const [agentBrand, setAgentBrand] = useState<LocalAgentBrand>('claude-code')
  const [tokenFormat, setTokenFormat] = useState<'tailwind-v4' | 'css-vars' | 'w3c-json'>('tailwind-v4')

  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)

  const selectedSet = useMemo(() => new Set(selectedRuleIds), [selectedRuleIds])

  const normalizedQuery = ruleSearch.trim().toLowerCase()

  const matchesQuery = (rule: RuleModule) => {
    if (!normalizedQuery) return true
    const shortTag = CORE_RULE_TAGS[rule.id] ?? ''
    return (
      rule.title.toLowerCase().includes(normalizedQuery) ||
      rule.summary.toLowerCase().includes(normalizedQuery) ||
      rule.category.toLowerCase().includes(normalizedQuery) ||
      rule.id.toLowerCase().includes(normalizedQuery) ||
      shortTag.toLowerCase().includes(normalizedQuery)
    )
  }

  const coreRules = useMemo(
    () =>
      CORE_RULE_IDS.map((id) => ALL_RULE_MODULES.find((r) => r.id === id)).filter(
        (r): r is RuleModule => Boolean(r)
      ),
    []
  )

  const filteredCoreRules = useMemo(
    () => coreRules.filter(matchesQuery),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [coreRules, normalizedQuery]
  )

  const otherGroups = useMemo(() => {
    const rest = ALL_RULE_MODULES.filter((r) => !CORE_RULE_ID_SET.has(r.id))
    const byCat = new Map<string, RuleModule[]>()
    for (const rule of rest) {
      if (!matchesQuery(rule)) continue
      const list = byCat.get(rule.category) ?? []
      list.push(rule)
      byCat.set(rule.category, list)
    }

    const orderedCategories = Array.from(byCat.keys()).sort((a, b) => {
      const ia = CATEGORY_ORDER.indexOf(a as RuleModule['category'])
      const ib = CATEGORY_ORDER.indexOf(b as RuleModule['category'])
      return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib)
    })

    return orderedCategories.map((category) => {
      const rules = byCat.get(category) ?? []
      const selectedCount = rules.filter((r) => selectedSet.has(r.id)).length
      return { category, rules, selectedCount }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedQuery, selectedSet])

  const totalMatchedCount =
    filteredCoreRules.length + otherGroups.reduce((acc, g) => acc + g.rules.length, 0)

  const coreSelectedCount = coreRules.filter((r) => selectedSet.has(r.id)).length
  const allCoreSelected = coreSelectedCount === coreRules.length

  const compiledPrompt = useMemo(
    () =>
      buildCombinedPrompt({
        styleId,
        accentId: activeAccent.id,
        selectedRuleIds,
        mode,
        projectName,
        requirement,
        includeTokensCss,
        techStack
      }),
    [styleId, activeAccent.id, selectedRuleIds, mode, projectName, requirement, includeTokensCss, techStack]
  )

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiledPrompt)
      setCopied(true)
      showToast(`已复制完整提示词（包含 ${selectedRuleIds.length} 项规范）`)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      showToast('复制失败，请手动选中复制')
    }
  }

  const handleDownloadMd = () => {
    const blob = new Blob([compiledPrompt], { type: 'text/markdown;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${(projectName.trim() || 'ui-spec-prompt').replace(/\s+/g, '-')}.md`
    link.click()
    URL.revokeObjectURL(url)
    showToast('已导出 Markdown 规范提示词')
  }

  const handleSaveMyConfig = () => {
    const saved = saveBuilderProfile({
      name: projectName.trim() || undefined,
      styleId: activeStyle.id,
      accentId: activeAccent.id,
      selectedRuleIds,
      techStack
    })
    setSavedProfiles((profiles) => [saved, ...profiles.filter((profile) => profile.id !== saved.id)])
    setActiveProfileId(saved.id)
    showToast(`已保存为我的常用配置（${activeStyle.name} · ${saved.selectedRuleIds.length} 项规范）`)
  }

  const handleLoadMyConfig = () => {
    if (!savedProfile) return
    onApplyStyleAndAccent(savedProfile.styleId, savedProfile.accentId)
    onSetRules(savedProfile.selectedRuleIds)
    if (savedProfile.techStack) setTechStack(savedProfile.techStack)
    const savedStyle = getStyleById(savedProfile.styleId)
    showToast(`已载入常用配置（${savedStyle.name} · ${savedProfile.selectedRuleIds.length} 项规范）`)
  }

  const handleCopyShareLink = async () => {
    const url = buildBuilderShareUrl({
      styleId: activeStyle.id,
      accentId: activeAccent.id,
      selectedRuleIds,
      techStack
    })
    try {
      await navigator.clipboard.writeText(url)
      setSharedCopied(true)
      showToast('已复制分享链接，同事打开即可还原相同风格与规范组合')
      window.setTimeout(() => setSharedCopied(false), 1800)
    } catch {
      showToast('复制链接失败，请检查剪贴板权限')
    }
  }

  const toggleGroupOpen = (category: string) => {
    setExpandedGroups((prev) => ({ ...prev, [category]: !prev[category] }))
  }

  const toggleGroupRules = (rules: RuleModule[]) => {
    const groupIds = rules.map((r) => r.id)
    const allIn = groupIds.every((id) => selectedSet.has(id))
    if (allIn) {
      const drop = new Set(groupIds)
      onSetRules(selectedRuleIds.filter((id) => !drop.has(id)))
    } else {
      onSetRules(sanitizeRuleIds([...selectedRuleIds, ...groupIds]))
    }
  }

  const toggleCoreAll = () => {
    if (allCoreSelected) {
      onSetRules(selectedRuleIds.filter((id) => !CORE_RULE_ID_SET.has(id)))
    } else {
      onSetRules(sanitizeRuleIds([...CORE_RULE_IDS, ...selectedRuleIds]))
    }
  }

  const allGroupsExpanded =
    otherGroups.length > 0 && otherGroups.every((g) => Boolean(expandedGroups[g.category]))

  const handleToggleExpandAll = () => {
    if (allGroupsExpanded) {
      setExpandedGroups({})
    } else {
      const next: Record<string, boolean> = {}
      for (const g of otherGroups) next[g.category] = true
      setExpandedGroups(next)
    }
  }

  const savedProfileStyle = savedProfile ? getStyleById(savedProfile.styleId) : null

  const agentInstallPrompt = useMemo(
    () => buildOneSentenceInstallPrompt(agentBrand, activeStyle, activeAccent),
    [agentBrand, activeStyle, activeAccent]
  )

  const cliCommandsText = useMemo(
    () => buildCliQuickCommands(activeStyle.id, activeAccent.id),
    [activeStyle.id, activeAccent.id]
  )

  const tokenExportContent = useMemo(() => {
    if (tokenFormat === 'tailwind-v4') {
      return buildTailwindV4ThemeCss(activeStyle, activeAccent)
    }
    if (tokenFormat === 'w3c-json') {
      return buildW3cTokensJson(activeStyle, activeAccent)
    }
    return activeStyle.tokensCss
  }, [activeAccent, activeStyle, tokenFormat])

  const tokenDownloadName =
    tokenFormat === 'tailwind-v4'
      ? 'tailwind.theme.css'
      : tokenFormat === 'w3c-json'
      ? 'tokens.json'
      : 'tokens.css'

  const copyTextWithToast = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(msg)
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  const downloadTextFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
    showToast(`已下载 ${filename}`)
  }

  return (
    <div className="site-container page-body section-stack">
      <div className="page-hero" style={{ marginBottom: 0 }}>
        <div>
          <span className="page-eyebrow">
            AI 引擎接入台 · CLI + Skills + Tokens · 已勾选 {selectedRuleIds.length} 项规范
          </span>
          <h1>Prompt 与工程资产打包台</h1>
        </div>

        <div className="row" style={{ flexWrap: 'wrap', gap: 8 }}>
          <button type="button" className="btn sm" onClick={handleSaveMyConfig}>
            <Bookmark className="i" />
            <span>保存为我的常用配置</span>
          </button>

          {savedProfile && savedProfileStyle && (
            <div className="row" style={{ gap: 6 }}>
              <CustomSelect ariaLabel="选择保存配置" value={savedProfile.id} onChange={(id) => setActiveProfileId(id)} options={savedProfiles.map((profile) => ({ value: profile.id, label: profile.name }))} />
              <button type="button" className="btn sm" title={`载入已保存配置：${savedProfileStyle.name} · ${savedProfile.selectedRuleIds.length} 项规范`} onClick={handleLoadMyConfig}>
                <RotateCcw className="i" /><span>载入配置</span>
              </button>
            </div>
          )}

          <button type="button" className="btn primary sm" onClick={handleCopyShareLink}>
            {sharedCopied ? <Check className="i" /> : <Link2 className="i" />}
            <span>{sharedCopied ? '分享链接已复制' : '复制分享链接'}</span>
          </button>
        </div>
      </div>

      {restoredFromShare && (
        <div className="alert ok" style={{ margin: 0, justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            <b>已从分享链接自动还原配置</b>
            <span className="hint" style={{ color: 'inherit', opacity: 0.88 }}>
              视觉风格：{activeStyle.name} · 主题色：{activeAccent.name} · 已勾选 {selectedRuleIds.length} 项规范
            </span>
          </div>
          {onDismissRestoredBanner && (
            <button
              type="button"
              className="iconbtn"
              aria-label="关闭提示"
              onClick={onDismissRestoredBanner}
            >
              <X className="i" />
            </button>
          )}
        </div>
      )}

      {/* AI 引擎极速入口：一键安装 Skill & CLI / React & Tailwind Token 导出 */}
      <section className="card sc-engine-banner" aria-label="Agent Skill 安装与 Token 导出">
        <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            <Rocket className="i" style={{ color: 'var(--brand)' }} />
            <b>一键让 Claude Code / WorkBuddy / Codex 安装 SpecCraft Skill & CLI</b>
          </div>

          <div className="seg" role="tablist" aria-label="引擎打包模式">
            <button
              type="button"
              role="tab"
              aria-selected={lobbyMode === 'skill'}
              className={lobbyMode === 'skill' ? 'on' : ''}
              onClick={() => setLobbyMode('skill')}
            >
              Agent 一句话安装 & CLI
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={lobbyMode === 'tokens'}
              className={lobbyMode === 'tokens' ? 'on' : ''}
              onClick={() => setLobbyMode('tokens')}
            >
              React / Tailwind Tokens 导出
            </button>
          </div>
        </div>

        <div className="card-b section-stack" style={{ gap: 12 }}>
          {lobbyMode === 'skill' ? (
            <>
              <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                  {AGENT_BRANDS.map((brand) => (
                    <button
                      key={brand.id}
                      type="button"
                      className={`home-theme-pill ${agentBrand === brand.id ? 'on' : ''}`}
                      onClick={() => setAgentBrand(brand.id)}
                    >
                      <span>{brand.label}</span>
                    </button>
                  ))}
                </div>
                <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => copyTextWithToast(cliCommandsText, '已复制 CLI 命令')}
                  >
                    <Terminal className="i" />
                    <span>复制 CLI 命令</span>
                  </button>
                  <button
                    type="button"
                    className="btn primary sm"
                    onClick={() => copyTextWithToast(agentInstallPrompt, '已复制一句话冷启动安装指令')}
                  >
                    <Copy className="i" />
                    <span>复制给 Agent 的一句话指令</span>
                  </button>
                </div>
              </div>
              <pre className="ed-ai-code mono" style={{ margin: 0 }}>{agentInstallPrompt}</pre>
            </>
          ) : (
            <>
              <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div className="seg" role="tablist" aria-label="Token 导出格式">
                  <button
                    type="button"
                    className={tokenFormat === 'tailwind-v4' ? 'on' : ''}
                    onClick={() => setTokenFormat('tailwind-v4')}
                  >
                    Tailwind v4 (@theme)
                  </button>
                  <button
                    type="button"
                    className={tokenFormat === 'css-vars' ? 'on' : ''}
                    onClick={() => setTokenFormat('css-vars')}
                  >
                    CSS Variables
                  </button>
                  <button
                    type="button"
                    className={tokenFormat === 'w3c-json' ? 'on' : ''}
                    onClick={() => setTokenFormat('w3c-json')}
                  >
                    W3C tokens.json
                  </button>
                </div>
                <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() =>
                      copyTextWithToast(
                        `npx speccraft export tokens --style ${activeStyle.id} --format all --out src/styles`,
                        '已复制 npx export 命令'
                      )
                    }
                  >
                    <Code2 className="i" />
                    <span>复制 CLI 导出命令</span>
                  </button>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => downloadTextFile(tokenDownloadName, tokenExportContent)}
                  >
                    <Download className="i" />
                    <span>下载 {tokenDownloadName}</span>
                  </button>
                  <button
                    type="button"
                    className="btn primary sm"
                    onClick={() => copyTextWithToast(tokenExportContent, `已复制 ${tokenDownloadName}`)}
                  >
                    <Copy className="i" />
                    <span>复制代码</span>
                  </button>
                </div>
              </div>
              <pre className="ed-ai-code mono" style={{ margin: 0, maxHeight: 210, overflow: 'auto' }}>
                {tokenExportContent}
              </pre>
            </>
          )}
        </div>
      </section>

      {/* 场景一键套餐条 */}
      <div className="builder-preset-bar" role="group" aria-label="场景一键套餐">
        <span className="builder-preset-label">场景套餐</span>
        <div className="builder-preset-list">
          {PRESETS.map((preset) => {
            const active = isSameRuleSet(selectedRuleIds, preset.ids)
            return (
              <button
                key={preset.id}
                type="button"
                className={`builder-preset-btn ${active ? 'on' : ''}`}
                title={preset.desc}
                onClick={() => {
                  onSetRules(preset.ids)
                  showToast(`已套用「${preset.label}」（${preset.ids.length} 项规范）`)
                }}
              >
                <span>{preset.label}</span>
                <em className="mono">{preset.ids.length}</em>
              </button>
            )
          })}
        </div>
      </div>

      <div className="builder-grid">
        <div className="section-stack">
          {/* 项目与输出配置 */}
          <div className="card">
            <div className="card-h">
              <h3>项目与输出配置</h3>
            </div>
            <div className="card-b">
              <div className="formgrid">
                <div className="field" style={{ marginBottom: 14 }}>
                  <label htmlFor="proj-name">项目名称（可选）</label>
                  <input
                    id="proj-name"
                    className="input"
                    placeholder="例如：统一运维监控平台二期"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                  />
                </div>
                <div className="field" style={{ marginBottom: 14 }}>
                  <label>目标技术栈</label>
                  <CustomSelect ariaLabel="选择目标技术栈" value={techStack} onChange={(value) => setTechStack(value as TechStack)} options={[{ value: 'html', label: 'HTML / CSS' }, { value: 'react-tailwind', label: 'React + Tailwind' }, { value: 'react-antd', label: 'React + Ant Design' }, { value: 'vue', label: 'Vue 3' }]} />
                </div>
                <div className="field" style={{ marginBottom: 14 }}>
                  <label>视觉风格</label>
                  <CustomSelect
                    ariaLabel="选择视觉风格"
                    value={styleId}
                    onChange={onStyleChange}
                    options={STYLE_THEMES.map((s) => ({
                      value: s.id,
                      label: `${s.name}（${s.badge}）`
                    }))}
                  />
                </div>
              </div>

              <div className="row" style={{ gap: 10, flexWrap: 'wrap', marginBottom: 14 }}>
                <span className="hint" style={{ fontSize: 12 }}>
                  主题配色：{activeAccent.name}
                </span>
                <span className="accent-dots">
                  {activeStyle.accentPresets.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      title={preset.name}
                      aria-label={`切换主题色 ${preset.name}`}
                      className={`accent-dot ${preset.id === activeAccent.id ? 'on' : ''}`}
                      style={{ background: preset.brand }}
                      onClick={() => onAccentChange(preset.id)}
                    />
                  ))}
                </span>
              </div>

              <div className="field" style={{ marginBottom: 14 }}>
                <label htmlFor="proj-req">本次原型或改造需求简述（可选）</label>
                <textarea
                  id="proj-req"
                  rows={2}
                  className="input"
                  placeholder="例如：设计一个带告警规则列表、条件触发抽屉和趋势看板的后台页面"
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                />
              </div>

              <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div className="seg" role="tablist" aria-label="输出模式">
                  <button
                    type="button"
                    className={mode === 'standalone' ? 'on' : ''}
                    onClick={() => setMode('standalone')}
                  >
                    自包含模式（任意 AI 可用）
                  </button>
                  <button
                    type="button"
                    className={mode === 'local' ? 'on' : ''}
                    onClick={() => setMode('local')}
                  >
                    本地目录引导模式
                  </button>
                </div>

                {mode === 'standalone' && (
                  <label className="chk" style={{ height: 32, padding: '0 10px', fontSize: 12.5 }}>
                    <input
                      type="checkbox"
                      checked={includeTokensCss}
                      onChange={(e) => setIncludeTokensCss(e.target.checked)}
                    />
                    <span>内联 tokens.css 变量</span>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* 规范选择区：搜索 + 高频核心置顶 + 分类折叠 */}
          <div className="card">
            <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
              <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
                <Layers className="i" style={{ color: 'var(--brand)' }} />
                <h3>勾选需要遵守的规范模块</h3>
                <span className="tag brand mono">
                  已选 {selectedRuleIds.length} / {ALL_RULE_MODULES.length}
                </span>
              </div>
              <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn ghost sm"
                  onClick={() =>
                    onSetRules(RULE_MODULES.filter((r) => r.defaultSelected).map((r) => r.id))
                  }
                >
                  恢复默认
                </button>
                <button
                  type="button"
                  className="btn ghost sm"
                  onClick={() => onSetRules(ALL_RULE_MODULES.map((r) => r.id))}
                >
                  全选
                </button>
                <button type="button" className="btn ghost sm" onClick={() => onSetRules([])}>
                  清空
                </button>
              </div>
            </div>

            <div className="card-b section-stack" style={{ gap: 14 }}>
              {/* 实时搜索过滤栏（复用全站统一可清空搜索框契约） */}
              <div className="builder-search-row">
                <div className="cfb-search-box" style={{ maxWidth: 'none', flex: 1 }}>
                  <Search className="cfb-search-icon" />
                  <input
                    type="text"
                    className="cfb-search-input"
                    aria-label="搜索规范模块"
                    placeholder={`按关键词搜索全部 ${ALL_RULE_MODULES.length} 项规范（如：表格、表单、下拉、Tooltip、AI、弹窗）…`}
                    value={ruleSearch}
                    onChange={(e) => setRuleSearch(e.target.value)}
                  />
                  {ruleSearch && (
                    <button
                      type="button"
                      className="cfb-search-clear"
                      aria-label="清空搜索"
                      onClick={() => setRuleSearch('')}
                    >
                      <X style={{ width: 12, height: 12 }} />
                    </button>
                  )}
                </div>
                {ruleSearch.trim() && (
                  <span className="hint mono" style={{ fontSize: 12, flex: 'none' }}>
                    命中 {totalMatchedCount} 项
                  </span>
                )}
              </div>

              {totalMatchedCount === 0 ? (
                <div className="empty" style={{ padding: '28px 16px' }}>
                  <b>没有匹配的规范模块</b>
                  <span>试试更换关键词，例如“表格”“下拉”“图表”“抽屉”或“AI”</span>
                  <button
                    type="button"
                    className="btn sm"
                    style={{ marginTop: 8 }}
                    onClick={() => setRuleSearch('')}
                  >
                    重置搜索
                  </button>
                </div>
              ) : (
                <>
                  {/* 置顶区：我的高频核心规范 */}
                  {filteredCoreRules.length > 0 && (
                    <div className="builder-core-box">
                      <div className="builder-core-head">
                        <div className="row" style={{ gap: 7, flexWrap: 'wrap' }}>
                          <Sparkles style={{ width: 14, height: 14, color: 'var(--brand)' }} />
                          <b>我的高频核心规范</b>
                          <span className="tag brand mono" style={{ height: 20, fontSize: 10.5 }}>
                            {coreSelectedCount} / {coreRules.length}
                          </span>
                        </div>
                        <button
                          type="button"
                          className="btn ghost sm"
                          style={{ height: 26, fontSize: 11.5 }}
                          onClick={toggleCoreAll}
                        >
                          {allCoreSelected ? '取消核心全选' : '全选 8 项核心'}
                        </button>
                      </div>

                      <div className="builder-core-grid">
                        {filteredCoreRules.map((rule) => {
                          const checked = selectedSet.has(rule.id)
                          const tagLabel = CORE_RULE_TAGS[rule.id] ?? rule.category
                          return (
                            <label
                              key={rule.id}
                              className={`builder-core-item ${checked ? 'on' : ''}`}
                              title={rule.summary}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggleRule(rule.id)}
                              />
                              <div className="bci-body">
                                <div className="bci-top">
                                  <b>{tagLabel}</b>
                                  <span className="bci-cat">{rule.category}</span>
                                </div>
                                <div className="bci-desc">{rule.summary}</div>
                              </div>
                            </label>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {/* 其余规范：按分类折叠分组 */}
                  {otherGroups.length > 0 && (
                    <div className="section-stack" style={{ gap: 8 }}>
                      <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                        <span className="hint" style={{ fontSize: 12, fontWeight: 600 }}>
                          更多专项组件与场景规范（共 {ALL_RULE_MODULES.length - coreRules.length} 项 · 按分类折叠）
                        </span>
                        {!normalizedQuery && (
                          <button
                            type="button"
                            className="btn ghost sm"
                            style={{ height: 26, fontSize: 11.5 }}
                            onClick={handleToggleExpandAll}
                          >
                            {allGroupsExpanded ? '全部收起' : '全部展开'}
                          </button>
                        )}
                      </div>

                      <div className="builder-group-list">
                        {otherGroups.map((group) => {
                          const isOpen = normalizedQuery
                            ? true
                            : Boolean(expandedGroups[group.category])
                          const allGroupSelected =
                            group.rules.length > 0 && group.selectedCount === group.rules.length
                          return (
                            <div
                              key={group.category}
                              className={`builder-group ${isOpen ? 'open' : ''}`}
                            >
                              <div className="builder-group-head">
                                <button
                                  type="button"
                                  className="builder-group-toggle"
                                  aria-expanded={isOpen}
                                  onClick={() => toggleGroupOpen(group.category)}
                                >
                                  <ChevronRight className="bg-chevron" />
                                  <b>{group.category}</b>
                                  <span className="mono hint" style={{ fontSize: 11.5 }}>
                                    {group.rules.length} 项
                                  </span>
                                  {group.selectedCount > 0 && (
                                    <span
                                      className="tag brand mono"
                                      style={{ height: 19, fontSize: 10.5, padding: '0 6px' }}
                                    >
                                      已选 {group.selectedCount}
                                    </span>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  className="btn ghost sm"
                                  style={{ height: 24, fontSize: 11, flex: 'none' }}
                                  onClick={() => toggleGroupRules(group.rules)}
                                >
                                  {allGroupSelected ? '取消本组' : '全选本组'}
                                </button>
                              </div>

                              {isOpen && (
                                <div className="builder-group-body">
                                  <div className="rule-check-list">
                                    {group.rules.map((rule) => {
                                      const checked = selectedSet.has(rule.id)
                                      return (
                                        <label
                                          key={rule.id}
                                          className={`rule-check-card ${checked ? 'on' : ''}`}
                                        >
                                          <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={() => onToggleRule(rule.id)}
                                          />
                                          <div className="rc-body">
                                            <div className="rc-head">
                                              <b>{rule.title}</b>
                                            </div>
                                            <div className="rc-desc">{rule.summary}</div>
                                          </div>
                                        </label>
                                      )
                                    })}
                                  </div>
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* 右侧实时合成 Prompt */}
        <div className="card sticky-col">
          <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <h3>实时合成 Prompt</h3>
              <div className="hint" style={{ marginTop: 2 }}>
                约 {compiledPrompt.length.toLocaleString()} 字符
              </div>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <button type="button" className="btn sm" onClick={handleDownloadMd}>
                <Download className="i" />
                <span>导出 .md</span>
              </button>
              <button type="button" className="btn primary sm" onClick={handleCopy}>
                {copied ? <Check className="i" /> : <Copy className="i" />}
                <span>{copied ? '已复制' : '一键复制'}</span>
              </button>
            </div>
          </div>

          <div className="card-b">
            <div className="codebox codebox-scroll">
              <button
                type="button"
                className="cp"
                title="复制全部"
                aria-label="复制全部"
                onClick={handleCopy}
              >
                {copied ? <Check className="i" /> : <Copy className="i" />}
              </button>
              {compiledPrompt}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
