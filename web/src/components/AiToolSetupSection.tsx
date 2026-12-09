import { useMemo, useState } from 'react'
import { Bot, Check, Copy, Download, Globe, Rocket, Sparkles, Terminal, Zap } from 'lucide-react'
import { getAccentPreset, getStyleById, isDefaultAccentPreset } from '../data/styles'
import {
  buildCombinedPrompt,
  buildStyleInitPrompt,
  resolveSelectedRuleModules
} from '../utils/promptBuilder'
import {
  AGENT_BRANDS,
  buildCliQuickCommands,
  buildOneSentenceInstallPrompt,
  LocalAgentBrand
} from '../utils/agentSkillHelper'
import { useToast } from './ToastProvider'

type ToolId = 'agent-skill' | 'claude-code' | 'cursor' | 'antigravity' | 'chatgpt' | 'v0'

interface AiToolOption {
  id: ToolId
  name: string
  tagline: string
  stepTitle: string
  stepDesc: string
  icon: 'rocket' | 'terminal' | 'zap' | 'sparkles' | 'bot' | 'globe'
}

const TOOLS: AiToolOption[] = [
  {
    id: 'agent-skill',
    name: '一键安装 Skill & CLI',
    tagline: 'Claude Code / WorkBuddy / Codex / Cursor（推荐）',
    stepTitle: '复制下面「一句话安装指令」发给你的本地 Coding Agent',
    stepDesc: 'Agent 将自动安装 skills/speccraft-* 技能与审计门禁 Hook，并在本地跑通 init → build → audit 闭环。',
    icon: 'rocket'
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    tagline: '本地工作区 Agent',
    stepTitle: '直接发送工作区规范读取指令',
    stepDesc: '粘贴到 Antigravity 对话中，Agent 会按顺序读完本地 UI设计规范/ 后再动手实现。',
    icon: 'sparkles'
  },
  {
    id: 'cursor',
    name: 'Cursor',
    tagline: '.cursor/rules/*.mdc',
    stepTitle: '写入项目 Cursor 规则文件（.cursor/rules/ui-spec.mdc）',
    stepDesc: '将以下规则保存至项目 .cursor/rules/ui-spec.mdc，每次 AI 写界面都会自动遵守。',
    icon: 'zap'
  },
  {
    id: 'claude-code',
    name: 'Claude Code',
    tagline: 'CLAUDE.md 规范接入',
    stepTitle: '追加到项目 CLAUDE.md 或终端首条指令',
    stepDesc: '放在仓库根目录 CLAUDE.md 中，Claude Code 启动时会自动加载这套 UI 约定。',
    icon: 'terminal'
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT / Claude',
    tagline: '网页端零环境直贴',
    stepTitle: '复制自包含完整规范（无需本地文件）',
    stepDesc: '内联核心交互约束与 tokens.css 变量，直接贴入网页对话框即可产出高保真原型。',
    icon: 'bot'
  },
  {
    id: 'v0',
    name: 'v0 / Bolt',
    tagline: '在线原型生成工具',
    stepTitle: '复制 UI 约束与视觉 Token 首屏提示词',
    stepDesc: '约束组件圆角、主题主色、禁用浏览器原生下拉及表格操作列精简原则。',
    icon: 'globe'
  }
]

function renderToolIcon(icon: AiToolOption['icon']) {
  switch (icon) {
    case 'rocket':
      return <Rocket className="i" />
    case 'terminal':
      return <Terminal className="i" />
    case 'zap':
      return <Zap className="i" />
    case 'sparkles':
      return <Sparkles className="i" />
    case 'bot':
      return <Bot className="i" />
    case 'globe':
      return <Globe className="i" />
  }
}

interface AiToolSetupSectionProps {
  styleId: string
  accentId?: string
  selectedRuleIds: string[]
}

export function AiToolSetupSection({
  styleId,
  accentId,
  selectedRuleIds
}: AiToolSetupSectionProps) {
  const { showToast } = useToast()
  const [activeTool, setActiveTool] = useState<ToolId>('agent-skill')
  const [agentBrand, setAgentBrand] = useState<LocalAgentBrand>('claude-code')
  const [copied, setCopied] = useState(false)
  const [copiedCli, setCopiedCli] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const style = getStyleById(styleId)
  const activeAccent = getAccentPreset(style, accentId)
  const isDefaultAccent = isDefaultAccentPreset(style, activeAccent.id)
  const tool = TOOLS.find((t) => t.id === activeTool) ?? TOOLS[0]
  const activeRuleNames = useMemo(
    () =>
      resolveSelectedRuleModules(selectedRuleIds)
        .map((r) => `## ${r.title}\n${r.rules.map((rule) => `- ${rule}`).join('\n')}`)
        .join('\n\n'),
    [selectedRuleIds]
  )

  const cliQuickText = useMemo(
    () => buildCliQuickCommands(style.id, activeAccent.id),
    [style.id, activeAccent.id]
  )

  const codeSnippet = useMemo(() => {
    if (activeTool === 'agent-skill') {
      return buildOneSentenceInstallPrompt(agentBrand, style, activeAccent)
    }

    if (activeTool === 'cursor') {
      const stylePrompt = buildStyleInitPrompt(style.id, activeAccent.id)
      return `---
description: ${style.name}${isDefaultAccent ? '' : `（${activeAccent.name}）`} UI 设计语言与 B 端高保真原型交互规范
globs: ["**/*.tsx", "**/*.css", "**/*.html"]
alwaysApply: true
---

# 视觉风格：${style.name}${isDefaultAccent ? '' : `（主题色：${activeAccent.name}）`}
${stylePrompt}

# 必须遵守的组件与交互规则
${activeRuleNames}

# 禁止事项
${style.forbidden.map((f) => `- ${f}`).join('\n')}`
    }

    if (activeTool === 'claude-code' || activeTool === 'antigravity') {
      return buildCombinedPrompt({
        styleId,
        accentId: activeAccent.id,
        selectedRuleIds,
        mode: 'local',
        projectName: '新产品高保真原型',
        requirement: '',
        includeTokensCss: false
      })
    }

    return buildCombinedPrompt({
      styleId,
      accentId: activeAccent.id,
      selectedRuleIds,
      mode: 'standalone',
      projectName: '新产品高保真原型',
      requirement: '',
      includeTokensCss: true
    })
  }, [activeAccent, activeRuleNames, activeTool, agentBrand, isDefaultAccent, selectedRuleIds, style, styleId])

  const handleDownload = (filename: string, content: string) => {
    const url = URL.createObjectURL(new Blob([content], { type: 'text/markdown;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    showToast(`已下载 ${filename}`)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippet)
      setCopied(true)
      showToast(
        activeTool === 'agent-skill'
          ? '已复制「一句话安装 Skill & CLI」指令，直接发给本地 Agent 即可'
          : `已复制 ${tool.name} 专用规范配置`
      )
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  const handleCopyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliQuickText)
      setCopiedCli(true)
      showToast('已复制 npx speccraft 常用命令集')
      window.setTimeout(() => setCopiedCli(false), 1800)
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  return (
    <section className="ed-section">
      <div className="ed-section-head">
        <div>
          <span className="ed-eyebrow">AI INTEGRATION · SKILLS + CLI + SELF-CONTAINED PROMPT</span>
          <h2>一键接入 Claude Code / WorkBuddy / Codex & 网页端 AI</h2>
        </div>
      </div>

      <div className="ed-surface-card ed-ai-card">
        <div className="ed-ai-bar">
          <div className="ed-ai-tabs" role="tablist" aria-label="选择 AI 编码工具">
            {TOOLS.map((t) => {
              const active = activeTool === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ed-ai-tab ${active ? 'on' : ''}`}
                  onClick={() => setActiveTool(t.id)}
                >
                  {renderToolIcon(t.icon)}
                  <span>{t.name}</span>
                </button>
              )
            })}
          </div>

          <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
            {activeTool !== 'agent-skill' &&
              ['AGENTS.md', 'CLAUDE.md', 'ui-spec.mdc'].map((name) => (
                <button
                  key={name}
                  type="button"
                  className="btn ghost sm"
                  onClick={() => handleDownload(name, codeSnippet)}
                >
                  <Download className="i" />
                  <span>{name}</span>
                </button>
              ))}
            {activeTool === 'agent-skill' && (
              <button type="button" className="btn sm" onClick={handleCopyCli}>
                {copiedCli ? <Check className="i" /> : <Terminal className="i" />}
                <span>{copiedCli ? 'CLI 命令已复制' : '复制 CLI 命令'}</span>
              </button>
            )}
            <button type="button" className="btn primary sm" onClick={handleCopy}>
              {copied ? <Check className="i" /> : <Copy className="i" />}
              <span>
                {copied
                  ? '已复制'
                  : activeTool === 'agent-skill'
                  ? '复制一句话安装指令'
                  : '复制接入指令'}
              </span>
            </button>
          </div>
        </div>

        {activeTool === 'agent-skill' && (
          <div className="sc-agent-pills" role="group" aria-label="选择本地 Agent 类型">
            {AGENT_BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                className={`home-theme-pill ${agentBrand === brand.id ? 'on' : ''}`}
                onClick={() => setAgentBrand(brand.id)}
              >
                <span>{brand.label}</span>
                <span className="mono hint" style={{ fontSize: 11 }}>{brand.skillDir}</span>
              </button>
            ))}
          </div>
        )}

        <div className="ed-ai-meta">
          <b>{tool.stepTitle}</b>
          <div className="hint" style={{ fontSize: 12, marginTop: 4 }}>{tool.stepDesc}</div>
        </div>

        <div className={`ed-ai-code-wrap ${expanded || activeTool === 'agent-skill' ? 'is-expanded' : ''}`}>
          <pre className="ed-ai-code mono">{codeSnippet}</pre>
          {!expanded && activeTool !== 'agent-skill' && <div className="ed-ai-fade" aria-hidden="true" />}
        </div>

        {activeTool === 'agent-skill' && (
          <pre className="ed-ai-code mono" style={{ marginTop: 10, opacity: 0.92 }}>
            {cliQuickText}
          </pre>
        )}

        <div className="ed-ai-foot">
          <span className="hint" style={{ fontSize: 12 }}>
            {tool.tagline} · {style.name} ·{' '}
            <a href="./registry/manifest.json" target="_blank" rel="noreferrer" className="ed-link">
              manifest.json
            </a>
            {' · '}
            <a href="./llms.txt" target="_blank" rel="noreferrer" className="ed-link">
              llms.txt
            </a>
          </span>
          {activeTool !== 'agent-skill' && (
            <button
              type="button"
              className="ed-link"
              style={{ fontSize: 12.5 }}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? '收起指令全文' : '展开指令全文'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
