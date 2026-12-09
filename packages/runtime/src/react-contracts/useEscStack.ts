import { useEffect, useRef } from 'react';

export type EscLayerType = 'select' | 'popover' | 'modal' | 'fullscreen' | 'drawer';

export const ESC_PRIORITIES: Record<EscLayerType, number> = {
  select: 75,
  popover: 70,
  modal: 60,
  fullscreen: 55,
  drawer: 51
};

export interface EscLayer {
  id: string;
  layer?: EscLayerType;
  /** Higher priority closes first: select(75) > popover(70) > modal(60) > fullscreen(55) > drawer(51+) */
  priority: number;
  close: () => void;
}

interface InternalLayer extends EscLayer {
  seq: number;
}

const activeLayers = new Map<string, InternalLayer>();
let seqCounter = 0;

/**
 * Registers an active overlay in the global Esc priority stack.
 * Closing via Escape strictly closes only the topmost layer (highest priority, LIFO tie-breaker).
 */
export function useEscLayer(active: boolean, layer: EscLayer): void {
  const closeRef = useRef(layer.close);
  closeRef.current = layer.close;

  useEffect(() => {
    if (!active) {
      activeLayers.delete(layer.id);
      return;
    }
    activeLayers.set(layer.id, {
      ...layer,
      seq: ++seqCounter,
      close: () => closeRef.current()
    });
    return () => {
      activeLayers.delete(layer.id);
    };
  }, [active, layer.id, layer.layer, layer.priority]);
}

/**
 * Mount once at the application root to handle global Escape keydown.
 */
export function useGlobalEscListener(): void {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || activeLayers.size === 0) return;

      let topLayer: InternalLayer | null = null;
      for (const entry of activeLayers.values()) {
        if (
          !topLayer ||
          entry.priority > topLayer.priority ||
          (entry.priority === topLayer.priority && entry.seq > topLayer.seq)
        ) {
          topLayer = entry;
        }
      }

      if (topLayer) {
        e.preventDefault();
        e.stopPropagation();
        activeLayers.delete(topLayer.id);
        topLayer.close();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, []);
}
