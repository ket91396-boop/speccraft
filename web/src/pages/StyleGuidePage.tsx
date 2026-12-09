import { useEffect, useMemo, useState } from 'react'
import { Check, Copy, Download, Palette, ShieldAlert, Sparkles } from 'lucide-react'
import {
  buildEffectiveTokensCss,
  ColorSwatch,
  getAccentPreset,
  getStyleById,
  hasDedicatedStyleFolder,
  isDefaultAccentPreset,
  resolveStyleCoreTokens,
  resolveStyleSwatches,
  STYLE_THEMES
} from '../data/styles'
import { buildStyleInitPrompt } from '../utils/promptBuilder'
import { getCachedStyleComponentsCss, loadStyleComponentsCss } from '../utils/styleCssLoader'
import { UnifiedComponentViewport } from '../components/unified'
import { useToast } from '../components/ToastProvider'
import type { RouteTarget } from './HomePage'

interface StyleGuidePageProps {
  styleId: string
  accentId: string
  onSelectStyle: (id: string) => void
  onSelectAccent: (accentId: string) => void
  onNavigate: (target: RouteTarget) => void
}

const SWATCH_GROUPS: ColorSwatch['group'][] = [
  '品牌与主题',
  '表面与线条',
  '文字层级',
  '语义状态'
]

export function StyleGuidePage({
  styleId,
  accentId,
  onSelectStyle,
  onSelectAccent,
  onNavigate
}: StyleGuidePageProps) {
  const style = getStyleById(styleId)
  const activeAccent = getAccentPreset(style, accentId)
  const isDefaultAccent = isDefaultAccentPreset(style, activeAccent.id)
  const dedicatedFolder = hasDedicatedStyleFolder(style)
  const effectiveTokensCss = useMemo(
    () => buildEffectiveTokensCss(style, activeAccent.id),
    [style, activeAccent.id]
  )
  const effectiveInitPrompt = useMemo(
    () => buildStyleInitPrompt(style.id, activeAccent.id),
    [style.id, activeAccent.id]
  )
  const effectiveCoreTokens = useMemo(
    () => resolveStyleCoreTokens(style, activeAccent.id),
    [style, activeAccent.id]
  )
  const effectiveSwatches = useMemo(
    () => resolveStyleSwatches(style, activeAccent.id),
    [style, activeAccent.id]
  )
  const { showToast } = useToast()
  const [sourceTab, setSourceTab] = useState<'tokens' | 'components'>('tokens')
  const [copiedPrompt, setCopiedPrompt] = useState(false)
  const [demoSwitch, setDemoSwitch] = useState(true)
  const [componentsCssText, setComponentsCssText] = useState<string>(
    () => getCachedStyleComponentsCss(style.componentsCssKey) ?? ''
  )
  const [loadingComponentsCss, setLoadingComponentsCss] = useState(false)

  useEffect(() => {
    let cancelled = false
    const cached = getCachedStyleComponentsCss(style.componentsCssKey)
    if (cached !== undefined) {
      setComponentsCssText(cached)
      setLoadingComponentsCss(false)
      return
    }
    setLoadingComponentsCss(true)
    void loadStyleComponentsCss(style.componentsCssKey)
      .then((css) => {
        if (!cancelled) {
          setComponentsCssText(css)
          setLoadingComponentsCss(false)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setComponentsCssText('/* 加载 components.css 失败，请重试 */')
          setLoadingComponentsCss(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [style.componentsCssKey])

  const copyText = async (text: string, message: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showToast(message)
    } catch {
      showToast('复制失败，请手动复制')
    }
  }

  const downloadFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/css;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    const accentSuffix =
      sourceTab === 'tokens' && !isDefaultAccent ? `-${activeAccent.id}` : ''
    const filePrefix = dedicatedFolder ? style.folderName : style.id
    link.download = `${filePrefix}${accentSuffix}-${filename}`
    link.click()
    URL.revokeObjectURL(url)
    showToast(`已下载 ${filePrefix}${accentSuffix}-${filename}`)
  }

  const activeSource =
    sourceTab === 'tokens'
      ? effectiveTokensCss
      : loadingComponentsCss && !componentsCssText
        ? '/* 正在按需加载当前风格 components.css… */'
        : componentsCssText
  const activeFilename = sourceTab === 'tokens' ? 'tokens.css' : 'components.css'

  return (
    <div className="site-container page-body section-stack">
      <nav className="row" aria-label="风格与样板" style={{ gap: 16 }}>
        <a href="#/styles" aria-current="page">王牌风格</a>
        <a href="#/templates" onClick={(event) => { event.preventDefault(); onNavigate({ page: 'templates' }) }}>6 套交互样板</a>
      </nav>
      <div className="page-hero" style={{ marginBottom: 0 }}>
        <div>
          <span className="page-eyebrow">
            {STYLE_THEMES.length} 套完整视觉体系 · Tokens & 组件源码
          </span>
          <h1>视觉风格体系 · {style.name}</h1>
          <p>{style.tagline}</p>
        </div>
        <button
          type="button"
          className="btn primary sm"
          onClick={() => {
            copyText(
              effectiveInitPrompt,
              `已复制「${style.name}${isDefaultAccent ? '' : ` · ${activeAccent.name}`}」视觉初始化提示词`
            )
            setCopiedPrompt(true)
            window.setTimeout(() => setCopiedPrompt(false), 1800)
          }}
        >
          {copiedPrompt ? <Check className="i" /> : <Sparkles className="i" />}
          <span>{copiedPrompt ? '已复制提示词' : '复制风格初始化 Prompt'}</span>
        </button>
      </div>

      {/* 多套风格快速对比切换条 */}
      <div className="style-pills-bar" role="tablist" aria-label="切换风格体系">
        {STYLE_THEMES.map((theme) => {
          const active = theme.id === style.id
          return (
            <button
              key={theme.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`style-pill-tab ${active ? 'on' : ''}`}
              onClick={() => onSelectStyle(theme.id)}
            >
              <span
                className="style-switcher-dot"
                style={{ background: theme.previewPalette.brand }}
              />
              <span>{theme.name}</span>
            </button>
          )
        })}
      </div>

      {/* 棋盘格透底实物展台 + 风格原生组件形态 */}
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div className="row" style={{ gap: 8 }}>
            <Palette className="i" style={{ color: 'var(--brand)' }} />
            <h3>原生结构与交互展台（当前：{style.name}）</h3>
          </div>
          <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
            <span className="hint" style={{ fontSize: 12 }}>
              主题色：{activeAccent.name}
            </span>
            <span className="accent-dots">
              {style.accentPresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  title={preset.name}
                  aria-label={`切换主题色 ${preset.name}`}
                  className={`accent-dot ${preset.id === activeAccent.id ? 'on' : ''}`}
                  style={{ background: preset.brand }}
                  onClick={() => onSelectAccent(preset.id)}
                />
              ))}
            </span>
          </div>
        </div>
        <div className="card-b section-stack" style={{ gap: 16 }}>
          <div className="g2" style={{ marginBottom: 0 }}>
            <div className="section-stack" style={{ gap: 8 }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <b style={{ fontSize: 13 }}>{style.nativeSignature.tableLabel}</b>
              </div>
              <UnifiedComponentViewport componentId="table" styleId={style.id} inheritAccent />
            </div>
            <div className="section-stack" style={{ gap: 8 }}>
              <div className="row" style={{ justifyContent: 'space-between' }}>
                <b style={{ fontSize: 13 }}>{style.nativeSignature.formLabel}</b>
              </div>
              <UnifiedComponentViewport componentId="form" styleId={style.id} inheritAccent />
            </div>
          </div>

          <div className="checker-stage section-stack" style={{ gap: 14 }}>
            <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn primary">Primary 主按钮</button>
              <button type="button" className="btn">Secondary 次按钮</button>
              <button type="button" className="btn danger">Danger 描边</button>
              <button type="button" className="btn danger solid">危险确认</button>
              <button type="button" className="btn sm on">激活小钮</button>
            </div>

            <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
              <span className="tag brand">Brand 主题胶囊</span>
              <span className="tag ok pulse"><i className="d" /><span>正常 · 脉动灯</span></span>
              <span className="tag warn">Warn 警告</span>
              <span className="tag err">Error 告警</span>
              <span className="lv FATAL">FATAL</span>
              <span className="lv ERROR">ERROR</span>
              <span className="lv INFO">INFO</span>
              <button
                type="button"
                role="switch"
                aria-checked={demoSwitch}
                aria-label="示例开关"
                className={`switch ${demoSwitch ? 'on' : ''}`}
                onClick={() => setDemoSwitch((v) => !v)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 低保真线框专属组件展台（选中「低保真线框-灰阶」时显示 .wf-* 控件） */}
      {style.hasWireframeExtras && (
        <div className="card">
          <div className="card-h" style={{ justifyContent: 'space-between' }}>
            <h3>线框专用组件（.wf-*）交互示例</h3>
            <span className="tag brand">仅「低保真线框-灰阶」提供</span>
          </div>
          <div className="card-b">
            <div className="g2" style={{ marginBottom: 0 }}>
              <div className="section-stack" style={{ gap: 12 }}>
                <div className="wf-img" style={{ height: 110 }}>
                  <span>Banner 占位区 750 × 300</span>
                </div>
                <div>
                  <div className="wf-line w80" />
                  <div className="wf-line w60" />
                  <div className="wf-line w30" />
                </div>
              </div>
              <div className="section-stack" style={{ gap: 12 }}>
                <div className="wf-box">待定区块 / 二期扩展能力（.wf-box）</div>
                <div className="wf-callout">
                  <span className="wf-no" style={{ marginRight: 8 }}>1</span>
                  点击后打开右侧抽屉，展示订单详情与审批日志（.wf-callout）
                </div>
                <div className="wf-sticky">
                  便签：退款金额超过 5,000 元是否需要财务二次确认？
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Brand Data 3 栏规格卡 */}
      <div className="spec-bento-3">
        <div className="spec-bento-card">
          <h4>Colors（点击复制变量）</h4>
          {effectiveCoreTokens.map((c) => (
            <button
              key={c.variable}
              type="button"
              className="spec-kv-row"
              style={{ width: '100%', cursor: 'pointer', textAlign: 'left' }}
              onClick={() => copyText(`var(${c.variable})`, `已复制 var(${c.variable})`)}
            >
              <span>{c.label}</span>
              <span className="spec-val">
                <span>{c.hex}</span>
                <i className="spec-color-chip" style={{ background: c.hex }} />
              </span>
            </button>
          ))}
        </div>

        <div className="spec-bento-card">
          <h4>Fonts</h4>
          <div className="spec-kv-row">
            <span>Primary Sans</span>
            <span className="spec-val">{style.fonts.sans}</span>
          </div>
          <div className="spec-kv-row">
            <span>Fallback Sans</span>
            <span className="spec-val">{style.fonts.fallback}</span>
          </div>
          <div className="spec-kv-row">
            <span>Monospace</span>
            <span className="spec-val">{style.fonts.mono}</span>
          </div>
          <div className="spec-kv-row">
            <span>Numeric Variant</span>
            <span className="spec-val" style={{ color: 'var(--brand-d)' }}>tabular-nums</span>
          </div>
        </div>

        <div className="spec-bento-card">
          <h4>Typography &amp; Spacing</h4>
          <div className="spec-kv-row">
            <span>Base Unit</span>
            <span className="spec-val" style={{ color: 'var(--brand-d)' }}>
              {style.spacingSpec.baseUnit}
            </span>
          </div>
          <div className="spec-kv-row">
            <span>Border Radius</span>
            <span className="spec-val" style={{ color: 'var(--brand-d)' }}>
              {style.spacingSpec.borderRadius}
            </span>
          </div>
          <div className="spec-kv-row">
            <span>Control Height</span>
            <span className="spec-val">{style.spacingSpec.controlHeight}</span>
          </div>
          <div className="spec-kv-row">
            <span>Elevation</span>
            <span className="spec-val">{style.spacingSpec.shadowStrategy}</span>
          </div>
        </div>
      </div>

      {/* Personality 品牌调性条 + 红线 */}
      <div className="personality-bar">
        <div className="row" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <h4 style={{ fontSize: 14, fontWeight: 650 }}>Personality &amp; 适用边界</h4>
          <span className="tag brand">{style.badge}</span>
        </div>
        <div className="personality-grid">
          <div>
            <span className="hint">Tone（调性）：</span>
            <b>{style.personality.tone}</b>
          </div>
          <div>
            <span className="hint">Energy（密度）：</span>
            <b>{style.personality.energy}</b>
          </div>
          <div>
            <span className="hint">Target（适用）：</span>
            <b>{style.personality.target}</b>
          </div>
        </div>
        <div
          style={{
            marginTop: 14,
            padding: '10px 14px',
            borderRadius: 10,
            background: 'var(--error-bg)',
            border: '1px solid var(--error-line)',
            fontSize: 12.5,
            color: 'var(--ink-2)'
          }}
        >
          <b style={{ color: 'var(--error)', display: 'inline-flex', alignItems: 'center', gap: 5, marginRight: 8 }}>
            <ShieldAlert style={{ width: 14, height: 14 }} />
            视觉红线：
          </b>
          {style.forbidden.join('；')}
        </div>
      </div>

      {/* 完整色板网格 */}
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between' }}>
          <h3>完整 Design Tokens 色板（点击任意色块复制 CSS 变量）</h3>
          <span className="hint">
            {dedicatedFolder
              ? `目录：UI设计规范/styles/${style.folderName}/`
              : `复用基础结构：UI设计规范/styles/${style.folderName}/ · 变量内置生成`}
          </span>
        </div>
        <div className="card-b section-stack" style={{ gap: 18 }}>
          {SWATCH_GROUPS.map((group) => {
            const list = effectiveSwatches.filter((s) => s.group === group)
            if (list.length === 0) return null
            return (
              <div key={group}>
                <div style={{ fontSize: 12, fontWeight: 650, color: 'var(--ink-2)', marginBottom: 10 }}>
                  {group}
                </div>
                <div className="swatch-grid">
                  {list.map((swatch) => (
                    <button
                      key={swatch.variable}
                      type="button"
                      className="swatch-item"
                      title={`${swatch.usage}（点击复制 var(${swatch.variable})）`}
                      onClick={() =>
                        copyText(`var(${swatch.variable})`, `已复制 var(${swatch.variable}) · ${swatch.hex}`)
                      }
                    >
                      <span className="swatch-dot" style={{ background: swatch.hex }} />
                      <span className="swatch-meta">
                        <b>{swatch.name}</b>
                        <span>
                          {swatch.variable} · {swatch.hex}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 完整源码 */}
      <div className="card">
        <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <div className="row" style={{ gap: 12 }}>
            <h3>
              完整样式源码（
              {dedicatedFolder
                ? `直连「${style.folderName}」`
                : `基于「${style.folderName}」定制`}
              {sourceTab === 'tokens' && !isDefaultAccent ? ` · 主题色：${activeAccent.name}` : ''}
              ）
            </h3>
            <div className="seg">
              <button
                type="button"
                className={sourceTab === 'tokens' ? 'on' : ''}
                onClick={() => setSourceTab('tokens')}
              >
                tokens.css
              </button>
              <button
                type="button"
                className={sourceTab === 'components' ? 'on' : ''}
                onClick={() => setSourceTab('components')}
              >
                components.css
              </button>
            </div>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button
              type="button"
              className="btn sm"
              onClick={() => downloadFile(activeFilename, activeSource)}
            >
              <Download className="i" />
              <span>下载 {activeFilename}</span>
            </button>
            <button
              type="button"
              className="btn primary sm"
              onClick={() => copyText(activeSource, `已复制「${style.name}」${activeFilename}`)}
            >
              <Copy className="i" />
              <span>复制 {activeFilename}</span>
            </button>
          </div>
        </div>
        <div className="card-b">
          <div className="codebox codebox-scroll">
            <button
              type="button"
              className="cp"
              title={`复制 ${activeFilename}`}
              aria-label={`复制 ${activeFilename}`}
              onClick={() => copyText(activeSource, `已复制「${style.name}」${activeFilename}`)}
            >
              <Copy className="i" />
            </button>
            {activeSource}
          </div>
        </div>
      </div>
    </div>
  )
}
