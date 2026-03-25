'use client'

import { CheckCircle2, XCircle, Info, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useToastStore } from '@/store/toast.store'

const ICON_MAP = {
  success: <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />,
  error:   <XCircle     className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />,
  info:    <Info        className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />,
}

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts)
  const removeToast = useToastStore((state) => state.removeToast)

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-[200] flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'flex min-w-[300px] max-w-[420px] items-start gap-3',
            'rounded-xl border border-white/10 bg-[#161b22] p-4 shadow-2xl',
          )}
        >
          {ICON_MAP[toast.variant]}
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-white">{toast.title}</p>
            {toast.description && (
              <p className="mt-0.5 text-xs text-white/50">{toast.description}</p>
            )}
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="ml-1 shrink-0 text-white/20 transition-colors hover:text-white/60"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
