import React, { Component, useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Columns2, ExternalLink, Layers, Palette, RefreshCw, ShieldCheck } from 'lucide-react'
import { ComponentId } from '../data/componentsCatalog'
import { getStyleById, STYLE_THEMES } from '../data/styles'
import {
  getNativeKeysForStyle,
  getNativeStylesForComponent,
  getStagingSystemInfo,
  LoadedStagingSystem,
  loadStagingSystem,
  STAGING_KEY_LABELS,
  StagingSystemId
} from '../utils/stagingLoader'
import { UnifiedComponentViewport } from './unified'
import type { StagedComponentEntry } from '../staging/systems/types'

interface ErrorBoundaryProps {
  resetKey: string
  children: React.ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

class DemoErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, message: error.message || '组件渲染异常' }
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' })
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="alert err" style={{ margin: 0 }}>
          <div>
            <b>组件交互预览加载异常</b>
            <div className="hint" style={{ fontSize: 12, marginTop: 4 }}>{this.state.message}</div>
            <button
              type="button"
              className="btn sm"
              style={{ marginTop: 8 }}
              onClick={() => this.setState({ hasError: false, message: '' })}
            >
              <RefreshCw style={{ width: 12, height: 12 }} />
              <span>重试渲染</span>
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

export function StagedEntryViewport({
  systemId,
  componentKey
}: {
  systemId: StagingSystemId
  componentKey: string
}) {
  const [loaded, setLoaded] = useState<LoadedStagingSystem | null>(null)
  const [error, setError] = useState<string | null>(null)
  const info = getStagingSystemInfo(systemId)

  useEffect(() => {
    let cancelled = false
    setLoaded(null)
    setError(null)
    loadStagingSystem(systemId)
      .then((res) => {
        if (!cancelled) setLoaded(res)
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '加载失败')
        }
      })
    return () => {
      cancelled = true
    }
  }, [systemId])

  const entry: StagedComponentEntry | undefined = loaded?.byKey.get(componentKey)

  if (error) {
    return (
      <div className="stg-host-empty">
        <b>加载设计系统失败</b>
        <span className="hint">{error}</span>
      </div>
    )
  }

  if (!loaded) {
    return (
      <div className="stg-host-loading">
        <div className="skel" style={{ width: '42%', height: 18 }} />
        <div className="skel" style={{ width: '100%', height: 96 }} />
        <span className="hint" style={{ fontSize: 12 }}>
          正在加载 {info?.name ?? systemId} 风格组件…
        </span>
      </div>
    )
  }

  if (!entry) {
    return (
      <div className="stg-host-empty">
        <b>「{info?.name ?? systemId}」当前组件暂未收录独立参考示例</b>
      </div>
    )
  }

  const Demo = entry.Component

  return (
    <div className="section-stack" style={{ gap: 12 }}>
      <div
        className={`stg-host-canvas ${info?.isDark ? 'is-dark-canvas' : ''}`}
        data-stg-system={systemId}
        style={{
          background: info?.isDark ? info.surfaceBg : info?.surfaceBg === '#F1F2F4' ? '#F6F6F7' : undefined
        }}
      >
        <DemoErrorBoundary resetKey={`${systemId}:${entry.componentKey}`}>
          <div key={`${systemId}:${entry.componentKey}`}>
            <Demo />
          </div>
        </DemoErrorBoundary>
      </div>

      <div className="stg-anatomy-foot">
        <div className="stg-anatomy-diffs">
          <div className="row" style={{ gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
            <span className="tag brand" style={{ height: 21, fontSize: 11 }}>
              {info?.shortName} · 体系原版参考
            </span>
            <b style={{ fontSize: 13 }}>{entry.title}</b>
            {entry.exclusive && (
              <span className="tag warn" style={{ height: 20, fontSize: 10.5 }}>体系特色</span>
            )}
          </div>
          <ul>
            {entry.anatomyDiff.map((diff) => (
              <li key={diff}>{diff}</li>
            ))}
          </ul>
        </div>

        <a
          href={entry.officialUrl}
          target="_blank"
          rel="noreferrer"
          className="btn ghost sm"
          style={{ flex: 'none' }}
        >
          <span>官网规范</span>
          <ExternalLink style={{ width: 12, height: 12 }} />
        </a>
      </div>
    </div>
  )
}

function StyleComponentViewport({
  componentId,
  targetStyleId,
  activeStyleId
}: {
  componentId: ComponentId
  targetStyleId: string
  activeStyleId: string
}) {
  const theme = getStyleById(targetStyleId)
  const nativeKeys = useMemo(
    () => getNativeKeysForStyle(targetStyleId, componentId),
    [targetStyleId, componentId]
  )
  const [subKey, setSubKey] = useState<string>(() => nativeKeys[0] ?? '')

  useEffect(() => {
    setSubKey(nativeKeys[0] ?? '')
  }, [targetStyleId, componentId, nativeKeys])

  if (nativeKeys.length > 0 && theme.stagingSystemId) {
    const activeKey = nativeKeys.includes(subKey) ? subKey : nativeKeys[0]
    return (
      <div className="section-stack" style={{ gap: 10 }}>
        {nativeKeys.length > 1 && (
          <div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
            <span className="hint" style={{ fontSize: 11.5, fontWeight: 600 }}>该体系含 {nativeKeys.length} 个子变体：</span>
            <div className="chip-row">
              {nativeKeys.map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`chip ${activeKey === k ? 'on' : ''}`}
                  style={{ height: 25, fontSize: 11.5 }}
                  onClick={() => setSubKey(k)}
                >
                  {STAGING_KEY_LABELS[k] ?? k}
                </button>
              ))}
            </div>
          </div>
        )}
        <StagedEntryViewport systemId={theme.stagingSystemId} componentKey={activeKey} />
      </div>
    )
  }

  return (
    <UnifiedComponentViewport
      componentId={componentId}
      styleId={targetStyleId}
      inheritAccent={targetStyleId === activeStyleId}
    />
  )
}

interface SystemNativeStageProps {
  componentId: ComponentId
  activeStyleId: string
  onSelectStyle?: (styleId: string) => void
  onOpenLibrary?: (view: 'workbench' | 'matrix', componentId?: ComponentId) => void
  title?: string
  subtitle?: string
  verifyLab?: React.ReactNode
  verifyLabLabel?: string
}

export function SystemNativeStage({
  componentId,
  activeStyleId,
  onSelectStyle,
  onOpenLibrary,
  title,
  verifyLab,
  verifyLabLabel
}: SystemNativeStageProps) {
  const nativeStyleIds = useMemo(() => getNativeStylesForComponent(componentId), [componentId])

  const [viewMode, setViewMode] = useState<'single' | 'compare' | 'verify'>('single')
  const [selectedStyleId, setSelectedStyleId] = useState<string>(activeStyleId)
  const [compareLeft, setCompareLeft] = useState<string>(activeStyleId)
  const [compareRight, setCompareRight] = useState<string>(() =>
    activeStyleId === 'light-float-teal' ? 'antd-enterprise' : 'light-float-teal'
  )

  // 切换组件时自动复位到单风格视图，避免从带专项验证的组件切走时停留在空白页
  useEffect(() => {
    setViewMode('single')
  }, [componentId])

  useEffect(() => {
    if (!verifyLab && viewMode === 'verify') {
      setViewMode('single')
    }
  }, [verifyLab, viewMode])

  // 全局风格切换时自动同步单风格舞台与左对比列
  useEffect(() => {
    setSelectedStyleId(activeStyleId)
    setCompareLeft(activeStyleId)
    if (compareRight === activeStyleId) {
      setCompareRight(activeStyleId === 'light-float-teal' ? 'antd-enterprise' : 'light-float-teal')
    }
  }, [activeStyleId])

  const previewTheme = getStyleById(selectedStyleId)

  return (
    <section className="card stg-stage-card">
      <div className="card-h" style={{ justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div className="row" style={{ gap: 10, flexWrap: 'wrap' }}>
          <h3>{title ?? '多风格交互预览'}</h3>
          <span className="hint mono" style={{ fontSize: 12 }}>
            {nativeStyleIds.length} 原版 · {STYLE_THEMES.length - nativeStyleIds.length} 适配
          </span>
        </div>

        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
          {onSelectStyle && viewMode === 'single' && previewTheme.id !== activeStyleId && (
            <button
              type="button"
              className="btn sm"
              onClick={() => onSelectStyle(previewTheme.id)}
            >
              <Palette style={{ width: 12, height: 12 }} />
              <span>设为全站「{previewTheme.badge}」</span>
            </button>
          )}

          <div className="seg" role="tablist" aria-label="舞台视图模式">
            <button
              type="button"
              className={viewMode === 'single' ? 'on' : ''}
              onClick={() => setViewMode('single')}
            >
              <Layers style={{ width: 12, height: 12 }} />
              <span>单风格</span>
            </button>
            <button
              type="button"
              className={viewMode === 'compare' ? 'on' : ''}
              onClick={() => setViewMode('compare')}
            >
              <Columns2 style={{ width: 12, height: 12 }} />
              <span>双风格对比</span>
            </button>
            {verifyLab && (
              <button
                type="button"
                className={viewMode === 'verify' ? 'on' : ''}
                onClick={() => setViewMode('verify')}
              >
                <ShieldCheck style={{ width: 12, height: 12 }} />
                <span>{verifyLabLabel ?? '规范专项验证'}</span>
              </button>
            )}
          </div>

          {onOpenLibrary && (
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => onOpenLibrary('matrix', componentId)}
            >
              <span>风格矩阵</span>
              <ArrowUpRight style={{ width: 13, height: 13 }} />
            </button>
          )}
        </div>
      </div>

      <div className="card-b section-stack" style={{ gap: 14 }}>
        {viewMode === 'verify' && verifyLab ? (
          <DemoErrorBoundary resetKey={`verify:${componentId}`}>
            <div className="stg-verify-lab" key={`verify:${componentId}`}>
              {verifyLab}
            </div>
          </DemoErrorBoundary>
        ) : viewMode === 'single' ? (
          <>
            <div className="stg-pill-rail">
              {STYLE_THEMES.map((theme) => {
                const isSelected = selectedStyleId === theme.id
                const native = nativeStyleIds.includes(theme.id)
                return (
                  <button
                    key={theme.id}
                    type="button"
                    title={`${theme.name}（${native ? '设计体系原版参考' : '视觉风格适配'}）`}
                    className={`stg-sys-pill ${isSelected ? 'on' : ''}`}
                    onClick={() => setSelectedStyleId(theme.id)}
                  >
                    <span
                      className="stg-sys-dot"
                      style={{
                        background: theme.previewPalette.brand,
                        borderRadius: native ? '999px' : '2px',
                        transform: native ? 'none' : 'rotate(45deg)'
                      }}
                    />
                    <span>{theme.badge}</span>
                  </button>
                )
              })}
            </div>

            <StyleComponentViewport
              componentId={componentId}
              targetStyleId={selectedStyleId}
              activeStyleId={activeStyleId}
            />
          </>
        ) : (
          <div className="stg-compare-grid">
            {[
              { side: '左侧对照', value: compareLeft, setter: setCompareLeft },
              { side: '右侧对照', value: compareRight, setter: setCompareRight }
            ].map((col, idx) => (
              <div key={idx} className="stg-compare-col">
                <div className="stg-compare-head">
                  <span className="hint" style={{ fontSize: 11.5, fontWeight: 600 }}>{col.side}</span>
                  <div className="chip-row" style={{ gap: 4 }}>
                    {STYLE_THEMES.map((theme) => {
                      const active = col.value === theme.id
                      const native = nativeStyleIds.includes(theme.id)
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          title={native ? `${theme.name}（体系原版参考）` : `${theme.name}（视觉风格适配）`}
                          className={`stg-mini-sys ${active ? 'on' : ''}`}
                          onClick={() => col.setter(theme.id)}
                        >
                          <i
                            style={{
                              background: theme.previewPalette.brand,
                              borderRadius: native ? '999px' : '1px'
                            }}
                          />
                          <span>{theme.badge}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
                <StyleComponentViewport
                  componentId={componentId}
                  targetStyleId={col.value}
                  activeStyleId={activeStyleId}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
