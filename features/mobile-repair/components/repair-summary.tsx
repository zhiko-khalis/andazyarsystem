'use client'

import { Loader2, Wrench, CreditCard, Banknote } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatIQD } from '@/lib/currency'
import type { RepairPaymentMethod } from '../types/repair.types'

interface RepairSummaryProps {
  total:           number
  itemCount:       number
  paymentMethod:   RepairPaymentMethod
  onPaymentChange: (m: RepairPaymentMethod) => void
  onComplete:      () => void
  isProcessing:    boolean
}

export function RepairSummary({
  total, itemCount, paymentMethod,
  onPaymentChange, onComplete, isProcessing,
}: RepairSummaryProps) {
  const isEmpty = itemCount === 0

  return (
    <div className="shrink-0 space-y-4 border-t border-white/5 pt-4">
      <div className="flex items-center justify-between text-sm">
        <span className="text-white/50">
          {itemCount > 0 ? `${itemCount} repair${itemCount !== 1 ? 's' : ''}` : 'No repairs'}
        </span>
        <span className="font-medium text-white/80">{formatIQD(total)}</span>
      </div>

      <div className="h-px bg-white/5" />

      <div className="flex items-center justify-between">
        <span className="text-base font-bold text-white">Total</span>
        <span className="text-2xl font-black tracking-tight text-violet-400">
          {formatIQD(total)}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {(['CASH', 'CARD'] as RepairPaymentMethod[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => onPaymentChange(m)}
            className={cn(
              'flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium transition-all',
              paymentMethod === m
                ? 'border-violet-500/50 bg-violet-500/15 text-violet-300'
                : 'border-white/10 text-white/40 hover:border-white/20 hover:text-white/60',
            )}
          >
            {m === 'CASH' ? <Banknote className="h-4 w-4" /> : <CreditCard className="h-4 w-4" />}
            {m}
          </button>
        ))}
      </div>

      <Button
        onClick={onComplete}
        disabled={isEmpty || isProcessing}
        className="h-12 w-full gap-2 rounded-xl bg-violet-600 text-base font-bold text-white shadow-lg shadow-violet-900/30 hover:bg-violet-500 disabled:opacity-30"
      >
        {isProcessing
          ? <><Loader2 className="h-5 w-5 animate-spin" /> Processing…</>
          : <><Wrench className="h-5 w-5" /> Complete Repair</>}
      </Button>
    </div>
  )
}
