import { Copy, ArrowRight, Terminal } from 'lucide-react'
import type { ComponentId } from '../data/componentsCatalog'
import { getAccentPreset, getStyleById, STYLE_THEMES } from '../data/styles'
import { PAGE_TEMPLATES, type TemplateId } from '../data/templates'
import { BUILTIN_GLOBAL_RULES } from '../data/globalRules'
import { AiEngineCompareStage } from '../components/AiEngineCompareStage'
import { useToast } from '../components/ToastProvider'
import { buildCliQuickCommands, buildOneSentenceInstallPrompt } from '../utils/agentSkillHelper'

export type RouteTarget =
  | { page: 'home' }
  | { page: 'rules' }
  | { page: 'components'; componentId?: ComponentId }
  | { page: 'component-detail'; componentId: ComponentId }
  | { page: 'templates'; templateId?: TemplateId }
  | { page: 'styles' }
  | { page: 'verify' }

interface HomePageProps {
  styleId: string
  accentId: string
  onNavigate: (target: RouteTarget) => void
  onSelectStyle: (id: string) => void
  onSelectAccent: (accentId: string) => void
}

export function HomePage({ styleId, accentId, onNavigate, onSelectStyle, onSelectAccent }: HomePageProps) {
  const { showToast } = useToast()
  const style = getStyleById(styleId)
  const accent = getAccentPreset(style, accentId)
  const cliCommands = buildCliQuickCommands(style.id, accent.id)
  const agentPrompt = buildOneSentenceInstallPrompt('claude-code', style, accent)

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(`已复制${label}`)
    } catch {
      showToast('复制失败，请选中下方指令手动复制')
    }
  }

  return (
    <div className="site-container">
      <section className="editorial-hero">
        <div className="hero-eyebrow">
          <span className="dot-live" />
          <span>{BUILTIN_GLOBAL_RULES.length} 条规则 · {STYLE_THEMES.length} 套王牌风格 · {PAGE_TEMPLATES.length} 套整页样板</span>
        </div>
        <h1 style={{ fontSize: 'clamp(30px, 4.2vw, 58px)', maxWidth: '20ch' }}>
          面向 AI 的 B 端界面质量编译器与真机自愈门禁
        </h1>
        <p className="eh-sub">
          从 CLI 骨架开工，只加载 15 条首轮铁律；其余规则按需检索。静态体检与真机审计发现问题、生成修复指令，复检归零后再交付。
        </p>
        <div className="eh-actions">
          <button type="button" className="btn-ink" onClick={() => copyText(agentPrompt, 'AI 开工指令')}>
            <Copy className="i" /><span>复制 AI 开工指令</span>
          </button>
          <button type="button" className="btn-pill" onClick={() => copyText(cliCommands, 'CLI 命令')}>
            <Terminal className="i" /><span>复制 CLI 命令</span>
          </button>
          <button type="button" className="btn-pill" onClick={() => onNavigate({ page: 'templates' })}>
            <span>风格与样板</span><ArrowRight className="i" />
          </button>
        </div>
      </section>
      <div className="ed-stack">
        <AiEngineCompareStage
          styleId={styleId}
          accentId={accentId}
          onSelectStyle={onSelectStyle}
          onSelectAccent={onSelectAccent}
          onNavigate={onNavigate}
        />
        <section id="ai-setup-section" className="ed-section" aria-label="CLI 与 AI 开工指令">
          <div className="ed-section-head"><h2>复用底座，审计归零，再交付</h2></div>
          <div className="g2" style={{ marginBottom: 0 }}>
            <div className="card">
              <div className="card-h" style={{ justifyContent: 'space-between' }}>
                <h3>CLI 开工与自愈闭环</h3>
                <button type="button" className="btn sm" onClick={() => copyText(cliCommands, 'CLI 命令')}><Copy className="i" />复制命令</button>
              </div>
              <div className="card-b"><pre className="ed-ai-code mono" style={{ margin: 0 }}>{cliCommands}</pre></div>
            </div>
            <div className="card">
              <div className="card-h" style={{ justifyContent: 'space-between' }}>
                <h3>交给你的 Coding Agent</h3>
                <button type="button" className="btn sm" onClick={() => copyText(agentPrompt, 'AI 开工指令')}><Copy className="i" />复制指令</button>
              </div>
              <div className="card-b section-stack">
                <pre className="ed-ai-code" style={{ margin: 0 }}>{agentPrompt}</pre>
                <div className="row" style={{ gap: 14, flexWrap: 'wrap' }}>
                  <a href="./registry/manifest.json" target="_blank" rel="noreferrer">机器可读目录</a>
                  <a href="./llms.txt" target="_blank" rel="noreferrer">AI 读取入口</a>
                  <button type="button" className="ed-link" onClick={() => onNavigate({ page: 'verify' })}>贴入 HTML 体检</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
