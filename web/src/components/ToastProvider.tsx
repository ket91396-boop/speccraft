import React, { createContext, useCallback, useContext, useState } from 'react'
import { Check } from 'lucide-react'

interface ToastItem {
  id: number
  text: string
  actionLabel?: string
  onAction?: () => void
}

interface ToastContextValue {
  showToast: (text: string, options?: { actionLabel?: string; onAction?: () => void }) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const showToast = useCallback(
    (text: string, options?: { actionLabel?: string; onAction?: () => void }) => {
      const id = Date.now() + Math.floor(Math.random() * 1000)
      setToasts((prev) => [...prev.slice(-2), { id, text, ...options }])
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id))
      }, 2800)
    },
    []
  )

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            <Check className="i" />
            <span>{t.text}</span>
            {t.actionLabel && t.onAction && (
              <button
                type="button"
                onClick={() => {
                  t.onAction?.()
                  setToasts((prev) => prev.filter((item) => item.id !== t.id))
                }}
              >
                {t.actionLabel}
              </button>
            )}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return ctx
}
