'use client'

import { Loader2, ShoppingBag, CreditCard, Banknote } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { formatIQD } from '@/lib/currency'
import type { CardPaymentMethod } from '../types/cards-sale.types'

interface CardsSaleSummaryProps {
  total:          number
  itemCount:      number
  paymentMethod:  CardPaymentMethod
  onPaymentChange: (m: CardPaymentMethod) => void
  onComplete:     () => void
  isProcessing:   boolean
}

export function CardsSaleSummary({
  total,
  itemCount,
  paymentMethod,
  onPaymentChange,
  onComplete,
  isProcessing,
}: CardsSaleSummaryProps) {
  const isEmpty = itemCount === 0

  return (
    <div className="shrink-0 space-y-4 border-t border-white/5 pt-4">
      {/* Subtotal row */}
      <div className="flex items-center justify-between text-sm">
        <span className="text-white/50">
          {itemCount > 0 ? `${itemCount} card${itemCount !== 1 ? 's' : ''}` : 'No cards'}
        </span>
        <span className="font-medium text-white/80">{formatIQD(total)}</span>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/5" />

      {/* Total */}
      <div className="flex items-center justify-between">
        <span className="text-base font-bold text-white">Total</span>
        <span className="text-2xl font-black tracking-tight text-yellow-400">
          {formatIQD(total)}
        </span>
      </div>

      {/* Payment method */}
      <div className="grid grid-cols-2 gap-2">
        {(['CASH', 'CARD'] as CardPaymentMethod[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => onPaymentChange(m)}
            className={cn(
              'flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-medium transition-all',
              paymentMethod === m
                ? 'border-yellow-500/50 bg-yellow-500/15 text-yellow-300'
                : 'border-white/10 text-white/40 hover:border-white/20 hover:text-white/60',
            )}
          >
            {m === 'CASH'
              ? <Banknote  className="h-4 w-4" />
              : <CreditCard className="h-4 w-4" />}
            {m}
          </button>
        ))}
      </div>

      {/* Complete button */}
      <Button
        onClick={onComplete}
        disabled={isEmpty || isProcessing}
        className="h-12 w-full gap-2 rounded-xl bg-yellow-500 text-base font-bold text-black shadow-lg shadow-yellow-900/30 hover:bg-yellow-400 disabled:opacity-30"
      >
        {isProcessing
          ? <><Loader2 className="h-5 w-5 animate-spin" /> Processing…</>
          : <><ShoppingBag className="h-5 w-5" /> Complete Sale</>}
      </Button>
    </div>
  )
}
