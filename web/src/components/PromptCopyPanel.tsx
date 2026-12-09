import { useMemo, useState } from 'react'
import { Check, Copy, Plus, Sparkles } from 'lucide-react'
import { RuleModule } from '../data/rules'
import { getAccentPreset, getStyleById, isDefaultAccentPreset } from '../data/styles'
import { buildComponentPrompt } from '../utils/promptBuilder'
import { useToast } from './ToastProvider'

interface PromptCopyPanelProps {
  rule: RuleModule
  styleId: string
  accentId?: string
  inBundle: boolean
  onToggleBundle: (ruleId: string) => void
}

export function PromptCopyPanel({
  rule,
  styleId,
  accentId,
  inBundle,
  onToggleBundle
}: PromptCopyPanelProps) {
  const { showToast } = useToast()
  const [intent, setIntent] = useState<'refactor' | 'create'>('refactor')
  const [withStyleTokens, setWithStyleTokens] = useState(true)
  const [copied, setCopied] = useState(false)
  const activeStyle = getStyleById(styleId)
  const activeAccent = getAccentPreset(activeStyle, accentId)
  const isDefaultAccent = isDefaultAccentPreset(activeStyle, activeAccent.id)

  const promptText = useMemo(
    () => buildComponentPrompt({ rule, styleId, accentId: activeAccent.id, intent, withStyleTokens }),
    [rule, styleId, activeAccent.id, intent, withStyleTokens]
  )

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promptText)
      setCopied(true)
      showToast(`已复制「${rule.title}」提示词`)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      showToast('复制失败，请手动选中复制')
    }
  }

  return (
    <div className="card">
      <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div className="row" style={{ gap: 8 }}>
          <Sparkles className="i" style={{ color: 'var(--brand)' }} />
          <h3>给 AI 的改造 / 新建提示词</h3>
          <span className="tag brand">{intent === 'refactor' ? '全局改造现有原型' : '从零新建模块'}</span>
        </div>

        <div className="row" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div className="seg" role="tablist" aria-label="提示词场景">
            <button
              type="button"
              className={intent === 'refactor' ? 'on' : ''}
              onClick={() => setIntent('refactor')}
            >
              改造已有原型
            </button>
            <button
              type="button"
              className={intent === 'create' ? 'on' : ''}
              onClick={() => setIntent('create')}
            >
              新建规范模块
            </button>
          </div>

          <label className="chk" style={{ height: 32, padding: '0 10px', fontSize: 12.5 }}>
            <input
              type="checkbox"
              checked={withStyleTokens}
              onChange={(e) => setWithStyleTokens(e.target.checked)}
            />
            <span>
              附加「{activeStyle.name}
              {isDefaultAccent ? '' : ` · ${activeAccent.name}`}」视觉变量
            </span>
          </label>

          <button
            type="button"
            className={`btn sm ${inBundle ? 'on' : ''}`}
            onClick={() => onToggleBundle(rule.id)}
          >
            {inBundle ? <Check className="i" /> : <Plus className="i" />}
            <span>{inBundle ? '已在打包台' : '加入打包台'}</span>
          </button>

          <button type="button" className="btn primary sm" onClick={handleCopy}>
            {copied ? <Check className="i" /> : <Copy className="i" />}
            <span>{copied ? '已复制' : '一键复制提示词'}</span>
          </button>
        </div>
      </div>

      <div className="card-b">
        <div className="codebox codebox-sm">
          <button
            type="button"
            className="cp"
            title="复制提示词"
            aria-label="复制提示词"
            onClick={handleCopy}
          >
            {copied ? <Check className="i" /> : <Copy className="i" />}
          </button>
          {promptText}
        </div>
      </div>
    </div>
  )
}
