import { useEffect } from 'react'

export interface EscLayer {
  id: string
  /** 数字越大优先级越高：下拉(75) > 气泡(70) > 弹窗(60) > 大屏(55) > 抽屉(51) */
  priority: number
  close: () => void
}

const activeLayers = new Map<string, EscLayer>()

/**
 * 注册全局 Esc 层级栈。按优先级从高到低每次仅关闭最上层。
 * 优先级约定：自绘下拉(75) → 气泡(70) → 弹窗(60) → 大屏(55) → 最上层抽屉(51+)
 */
export function useEscLayer(active: boolean, layer: EscLayer) {
  useEffect(() => {
    if (!active) {
      activeLayers.delete(layer.id)
      return
    }
    activeLayers.set(layer.id, layer)
    return () => {
      activeLayers.delete(layer.id)
    }
  }, [active, layer.id, layer.priority, layer.close])
}

/** 挂载一次在应用根节点，统一处理 Esc 按键逐层关闭 */
export function useGlobalEscListener() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || activeLayers.size === 0) return
      let topLayer: EscLayer | null = null
      for (const layer of activeLayers.values()) {
        if (!topLayer || layer.priority >= topLayer.priority) {
          topLayer = layer
        }
      }
      if (topLayer) {
        e.preventDefault()
        e.stopPropagation()
        topLayer.close()
      }
    }
    window.addEventListener('keydown', onKeyDown, true)
    return () => window.removeEventListener('keydown', onKeyDown, true)
  }, [])
}
