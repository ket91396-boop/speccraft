import React, { Component, lazy, Suspense } from 'react'
import { RefreshCw } from 'lucide-react'
import { ComponentId } from '../../data/componentsCatalog'
import { getStyleById } from '../../data/styles'
import { UnifiedThemeContext } from '../BeautifulThemeBridge'

type DemoGroupKey =
  | 'general'
  | 'navLayout'
  | 'formEntry'
  | 'dataDisplay'
  | 'feedbackViz'
  | 'aiNative'

const GROUP_EXPORT_MAP: Record<ComponentId, { group: DemoGroupKey; exportName: string }> = {
  // 1. 通用基础 (01-09)
  button: { group: 'general', exportName: 'UnifiedButtonDemo' },
  'float-button': { group: 'general', exportName: 'UnifiedFloatButtonDemo' },
  typography: { group: 'general', exportName: 'UnifiedTypographyDemo' },
  link: { group: 'general', exportName: 'UnifiedLinkDemo' },
  'icon-badge': { group: 'general', exportName: 'UnifiedIconBadgeDemo' },
  'tag-chip': { group: 'general', exportName: 'UnifiedTagChipDemo' },
  'divider-space': { group: 'general', exportName: 'UnifiedDividerSpaceDemo' },
  'kbd-action': { group: 'general', exportName: 'UnifiedKbdActionDemo' },
  'border-beam': { group: 'general', exportName: 'UnifiedBorderBeamDemo' },
  // 2. 导航与布局 (10-19)
  'sidebar-nav': { group: 'navLayout', exportName: 'UnifiedSidebarNavDemo' },
  toolbar: { group: 'navLayout', exportName: 'UnifiedToolbarDemo' },
  'bottom-bar': { group: 'navLayout', exportName: 'UnifiedBottomBarDemo' },
  breadcrumb: { group: 'navLayout', exportName: 'UnifiedBreadcrumbDemo' },
  'dropdown-menu': { group: 'navLayout', exportName: 'UnifiedDropdownMenuDemo' },
  'tabs-segmented': { group: 'navLayout', exportName: 'UnifiedTabsSegmentedDemo' },
  pagination: { group: 'navLayout', exportName: 'UnifiedPaginationDemo' },
  steps: { group: 'navLayout', exportName: 'UnifiedStepsDemo' },
  anchor: { group: 'navLayout', exportName: 'UnifiedAnchorDemo' },
  'layout-savebar': { group: 'navLayout', exportName: 'UnifiedLayoutSaveBarDemo' },
  // 3. 表单录入 (20-37)
  form: { group: 'formEntry', exportName: 'UnifiedFormDemo' },
  input: { group: 'formEntry', exportName: 'UnifiedInputDemo' },
  'input-number': { group: 'formEntry', exportName: 'UnifiedInputNumberDemo' },
  'search-bar': { group: 'formEntry', exportName: 'UnifiedSearchBarDemo' },
  select: { group: 'formEntry', exportName: 'UnifiedSelectDemo' },
  cascader: { group: 'formEntry', exportName: 'UnifiedCascaderDemo' },
  'tree-select': { group: 'formEntry', exportName: 'UnifiedTreeSelectDemo' },
  'choice-controls': { group: 'formEntry', exportName: 'UnifiedChoiceControlsDemo' },
  'slider-rate': { group: 'formEntry', exportName: 'UnifiedSliderRateDemo' },
  'date-picker': { group: 'formEntry', exportName: 'UnifiedDatePickerDemo' },
  'time-picker': { group: 'formEntry', exportName: 'UnifiedTimePickerDemo' },
  'color-picker': { group: 'formEntry', exportName: 'UnifiedColorPickerDemo' },
  upload: { group: 'formEntry', exportName: 'UnifiedUploadDemo' },
  transfer: { group: 'formEntry', exportName: 'UnifiedTransferDemo' },
  'mention-tags': { group: 'formEntry', exportName: 'UnifiedMentionTagsDemo' },
  'condition-builder': { group: 'formEntry', exportName: 'UnifiedConditionBuilderDemo' },
  'address-phone': { group: 'formEntry', exportName: 'UnifiedAddressPhoneDemo' },
  'checkout-form': { group: 'formEntry', exportName: 'UnifiedCheckoutFormDemo' },
  // 4. 数据展示 (38-58)
  table: { group: 'dataDisplay', exportName: 'UnifiedTableDemo' },
  filter: { group: 'dataDisplay', exportName: 'UnifiedFilterDemo' },
  'card-list': { group: 'dataDisplay', exportName: 'UnifiedCardListDemo' },
  accordion: { group: 'dataDisplay', exportName: 'UnifiedAccordionDemo' },
  tree: { group: 'dataDisplay', exportName: 'UnifiedTreeDemo' },
  descriptions: { group: 'dataDisplay', exportName: 'UnifiedDescriptionsDemo' },
  timeline: { group: 'dataDisplay', exportName: 'UnifiedTimelineDemo' },
  calendar: { group: 'dataDisplay', exportName: 'UnifiedCalendarDemo' },
  statistic: { group: 'dataDisplay', exportName: 'UnifiedStatisticDemo' },
  qrcode: { group: 'dataDisplay', exportName: 'UnifiedQRCodeDemo' },
  carousel: { group: 'dataDisplay', exportName: 'UnifiedCarouselDemo' },
  'image-preview': { group: 'dataDisplay', exportName: 'UnifiedImagePreviewDemo' },
  video: { group: 'dataDisplay', exportName: 'UnifiedVideoDemo' },
  comment: { group: 'dataDisplay', exportName: 'UnifiedCommentDemo' },
  masonry: { group: 'dataDisplay', exportName: 'UnifiedMasonryDemo' },
  'virtual-list': { group: 'dataDisplay', exportName: 'UnifiedVirtualListDemo' },
  'relative-time-card': { group: 'dataDisplay', exportName: 'UnifiedRelativeTimeCardDemo' },
  'developer-media': { group: 'dataDisplay', exportName: 'UnifiedDeveloperMediaDemo' },
  'block-editor': { group: 'dataDisplay', exportName: 'UnifiedBlockEditorDemo' },
  'workspace-showcase': { group: 'dataDisplay', exportName: 'UnifiedWorkspaceShowcaseDemo' },
  'config-provider': { group: 'dataDisplay', exportName: 'UnifiedConfigProviderDemo' },
  // 5. 反馈与可视化 (59-72)
  modal: { group: 'feedbackViz', exportName: 'UnifiedModalDemo' },
  drawer: { group: 'feedbackViz', exportName: 'UnifiedDrawerDemo' },
  'bottom-sheet': { group: 'feedbackViz', exportName: 'UnifiedBottomSheetDemo' },
  alert: { group: 'feedbackViz', exportName: 'UnifiedAlertDemo' },
  'toast-message': { group: 'feedbackViz', exportName: 'UnifiedToastMessageDemo' },
  notification: { group: 'feedbackViz', exportName: 'UnifiedNotificationDemo' },
  'tooltip-popover': { group: 'feedbackViz', exportName: 'UnifiedTooltipPopoverDemo' },
  popconfirm: { group: 'feedbackViz', exportName: 'UnifiedPopconfirmDemo' },
  progress: { group: 'feedbackViz', exportName: 'UnifiedProgressDemo' },
  'skeleton-spin': { group: 'feedbackViz', exportName: 'UnifiedSkeletonSpinDemo' },
  'empty-result': { group: 'feedbackViz', exportName: 'UnifiedEmptyResultDemo' },
  tour: { group: 'feedbackViz', exportName: 'UnifiedTourDemo' },
  watermark: { group: 'feedbackViz', exportName: 'UnifiedWatermarkDemo' },
  chart: { group: 'feedbackViz', exportName: 'UnifiedChartDemo' },
  // 6. AI 原生 (73-95)
  'ai-chat': { group: 'aiNative', exportName: 'UnifiedAiChatDemo' },
  'ai-conversations': { group: 'aiNative', exportName: 'UnifiedAiConversationsDemo' },
  'ai-thought': { group: 'aiNative', exportName: 'UnifiedAiThoughtDemo' },
  'ai-tool-calls': { group: 'aiNative', exportName: 'UnifiedAiToolCallsDemo' },
  'ai-prompts': { group: 'aiNative', exportName: 'UnifiedAiPromptsDemo' },
  'ai-prompt-bar': { group: 'aiNative', exportName: 'UnifiedAiPromptBarDemo' },
  'ai-attachments': { group: 'aiNative', exportName: 'UnifiedAiAttachmentsDemo' },
  'ai-file-folder': { group: 'aiNative', exportName: 'UnifiedAiFileFolderDemo' },
  'ai-actions': { group: 'aiNative', exportName: 'UnifiedAiActionsDemo' },
  'ai-approval': { group: 'aiNative', exportName: 'UnifiedAiApprovalDemo' },
  'ai-loading': { group: 'aiNative', exportName: 'UnifiedAiLoadingDemo' },
  'ai-tasks': { group: 'aiNative', exportName: 'UnifiedAiTasksDemo' },
  'ai-recommendation': { group: 'aiNative', exportName: 'UnifiedAiRecommendationDemo' },
  'ai-context-cards': { group: 'aiNative', exportName: 'UnifiedAiContextCardsDemo' },
  'ai-diff-table': { group: 'aiNative', exportName: 'UnifiedAiDiffTableDemo' },
  'ai-command-search': { group: 'aiNative', exportName: 'UnifiedAiCommandSearchDemo' },
  'ai-flowchart': { group: 'aiNative', exportName: 'UnifiedAiFlowchartDemo' },
  'ai-insight-cards': { group: 'aiNative', exportName: 'UnifiedAiInsightCardsDemo' },
  'ai-code-block': { group: 'aiNative', exportName: 'UnifiedAiCodeBlockDemo' },
  'ai-fine-tune': { group: 'aiNative', exportName: 'UnifiedAiFineTuneDemo' },
  'ai-selection-actions': { group: 'aiNative', exportName: 'UnifiedAiSelectionActionsDemo' },
  'ai-agent-screen': { group: 'aiNative', exportName: 'UnifiedAiAgentScreenDemo' },
  'ai-label': { group: 'aiNative', exportName: 'UnifiedAiLabelDemo' }
}

const GROUP_LOADERS: Record<DemoGroupKey, () => Promise<Record<string, React.ComponentType>>> = {
  general: () => import('./GeneralDemos') as unknown as Promise<Record<string, React.ComponentType>>,
  navLayout: () => import('./NavLayoutDemos') as unknown as Promise<Record<string, React.ComponentType>>,
  formEntry: () => import('./FormEntryDemos') as unknown as Promise<Record<string, React.ComponentType>>,
  dataDisplay: () => import('./DataDisplayDemos') as unknown as Promise<Record<string, React.ComponentType>>,
  feedbackViz: () => import('./FeedbackVizDemos') as unknown as Promise<Record<string, React.ComponentType>>,
  aiNative: () => import('./AiNativeDemos') as unknown as Promise<Record<string, React.ComponentType>>
}

const lazyDemoCache = new Map<ComponentId, React.LazyExoticComponent<React.ComponentType>>()

function getLazyUnifiedDemo(componentId: ComponentId): React.LazyExoticComponent<React.ComponentType> {
  const cached = lazyDemoCache.get(componentId)
  if (cached) return cached
  const entry = GROUP_EXPORT_MAP[componentId]
  const LazyComp = lazy(async () => {
    const mod = await GROUP_LOADERS[entry.group]()
    return { default: mod[entry.exportName] }
  })
  lazyDemoCache.set(componentId, LazyComp)
  return LazyComp
}

interface UnifiedErrorState {
  hasError: boolean
  message: string
}

class UnifiedErrorBoundary extends Component<
  { resetKey: string; children: React.ReactNode },
  UnifiedErrorState
> {
  state: UnifiedErrorState = { hasError: false, message: '' }

  static getDerivedStateFromError(err: Error): UnifiedErrorState {
    return { hasError: true, message: err.message || '组件渲染异常' }
  }

  componentDidUpdate(prevProps: { resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false, message: '' })
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="uni-alert err">
          <span>{this.state.message}</span>
          <button
            type="button"
            className="uni-btn sm"
            onClick={() => this.setState({ hasError: false, message: '' })}
          >
            <RefreshCw style={{ width: 12, height: 12 }} />
            <span>重试</span>
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export function UnifiedComponentViewport({
  componentId,
  styleId,
  inheritAccent = false
}: {
  componentId: ComponentId
  styleId: string
  inheritAccent?: boolean
}) {
  const theme = getStyleById(styleId)
  const Demo = getLazyUnifiedDemo(componentId)

  return (
    <div
      className="uni-scope"
      data-uni-style={theme.id}
      data-inherit-accent={inheritAccent ? 'true' : 'false'}
    >
      <UnifiedErrorBoundary resetKey={`${theme.id}:${componentId}`}>
        <Suspense
          fallback={
            <div className="stg-host-loading">
              <div className="skel" style={{ width: '38%', height: 16 }} />
              <div className="skel" style={{ width: '100%', height: 84 }} />
            </div>
          }
        >
          <UnifiedThemeContext.Provider value={{ styleId: theme.id, isDark: theme.isDark }}>
            <Demo key={`${theme.id}:${componentId}`} />
          </UnifiedThemeContext.Provider>
        </Suspense>
      </UnifiedErrorBoundary>
    </div>
  )
}
