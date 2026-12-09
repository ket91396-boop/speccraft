import { Copy, ArrowUpRight } from 'lucide-react'
import type { ComponentCatalogItem, ComponentId } from '../data/componentsCatalog'
import { UnifiedComponentViewport } from './unified'

interface ComponentPreviewCardProps {
  item: ComponentCatalogItem
  styleId?: string
  onOpen: (id: ComponentId) => void
  onQuickCopy: (ruleId: string, title: string) => void
}

export function ComponentPreviewCard({ item, styleId = 'crafted-studio-blue', onOpen, onQuickCopy }: ComponentPreviewCardProps) {
  return (
    <article className="swiss-cell">
      <div className="swiss-cell-top">
        <span className="swiss-badge"><em>{item.code}</em><span>·</span><span>{item.category}</span></span>
        <button type="button" className="swiss-copy-icon" title="复制组件 Prompt" aria-label={`复制 ${item.title} Prompt`} onClick={() => onQuickCopy(item.ruleId, item.title)}><Copy size={14} /></button>
      </div>
      <div style={{ maxHeight: 300, overflow: 'auto', marginBottom: 16 }}>
        <UnifiedComponentViewport componentId={item.id} styleId={styleId} inheritAccent />
      </div>
      <button type="button" className="ed-link" style={{ textAlign: 'left', width: '100%', justifyContent: 'space-between' }} onClick={() => onOpen(item.id)}>
        <h3 className="swiss-cell-title" style={{ margin: 0 }}>{item.title}</h3><ArrowUpRight size={15} />
      </button>
      <p className="swiss-cell-sub">{item.subtitle}</p>
    </article>
  )
}
