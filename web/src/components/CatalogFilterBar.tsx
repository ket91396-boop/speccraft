import React from 'react'
import { Search, X } from 'lucide-react'

export interface CatalogFilterTab {
  id: string
  label: string
  count?: number
}

export interface CatalogFilterSegment {
  id: string
  label: string
}

interface CatalogFilterBarProps {
  tabs?: CatalogFilterTab[]
  activeTab?: string
  onTabChange?: (id: string) => void
  tabsAriaLabel?: string

  searchValue?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  searchAriaLabel?: string

  segments?: CatalogFilterSegment[]
  activeSegment?: string
  onSegmentChange?: (id: string) => void
  segmentsAriaLabel?: string

  rightSlot?: React.ReactNode
  footerSlot?: React.ReactNode
  embedded?: boolean
}

export function CatalogFilterBar({
  tabs,
  activeTab,
  onTabChange,
  tabsAriaLabel = '按分类筛选',
  searchValue = '',
  onSearchChange,
  searchPlaceholder = '搜索关键词…',
  searchAriaLabel = '搜索',
  segments,
  activeSegment,
  onSegmentChange,
  segmentsAriaLabel = '筛选项切换',
  rightSlot,
  footerSlot,
  embedded = false
}: CatalogFilterBarProps) {
  const hasTabs = Boolean(tabs && tabs.length > 0 && onTabChange)
  const hasFilterRow = Boolean(onSearchChange || (segments && segments.length > 0 && onSegmentChange) || rightSlot)

  return (
    <div className={`cfb-toolbar ${embedded ? 'is-embedded' : ''}`}>
      {hasTabs && (
        <div className="cfb-tabs" role="tablist" aria-label={tabsAriaLabel}>
          {tabs!.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`cfb-tab ${active ? 'on' : ''}`}
                onClick={() => onTabChange!(tab.id)}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <em className="cfb-tab-count mono">{tab.count}</em>
                )}
              </button>
            )
          })}
        </div>
      )}

      {hasFilterRow && (
        <div className="cfb-bar">
          {onSearchChange && (
            <div className="cfb-search-box">
              <Search className="cfb-search-icon" />
              <input
                type="text"
                className="cfb-search-input"
                placeholder={searchPlaceholder}
                aria-label={searchAriaLabel}
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
              />
              {searchValue && (
                <button
                  type="button"
                  className="cfb-search-clear"
                  aria-label="清空搜索"
                  onClick={() => onSearchChange('')}
                >
                  <X style={{ width: 12, height: 12 }} />
                </button>
              )}
            </div>
          )}

          {((segments && segments.length > 0 && onSegmentChange) || rightSlot) && (
            <div className="cfb-right">
              {segments && segments.length > 0 && onSegmentChange && (
                <div className="cfb-seg" role="group" aria-label={segmentsAriaLabel}>
                  {segments.map((seg) => {
                    const active = activeSegment === seg.id
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        className={`cfb-seg-btn ${active ? 'on' : ''}`}
                        onClick={() => onSegmentChange(seg.id)}
                      >
                        {seg.label}
                      </button>
                    )
                  })}
                </div>
              )}
              {rightSlot}
            </div>
          )}
        </div>
      )}

      {footerSlot}
    </div>
  )
}
