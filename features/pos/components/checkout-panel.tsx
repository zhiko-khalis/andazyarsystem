'use client'

import { ShoppingBag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCartStore } from '../store/cart.store'
import { computeCartTotals } from '../types/pos.types'
import { formatIQD } from '@/lib/currency'

interface CheckoutPanelProps {
  onCheckout: () => void
}

export function CheckoutPanel({ onCheckout }: CheckoutPanelProps) {
  const items = useCartStore((state) => state.items)
  const { subtotal, total, itemCount } = computeCartTotals(items)
  const isEmpty = items.length === 0

  return (
    <div className="shrink-0 border-t border-white/5 p-4 space-y-3">
      {/* Line items */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-sm">
          <span className="text-white/50">
            Subtotal{itemCount > 0 ? ` (${itemCount} item${itemCount !== 1 ? 's' : ''})` : ''}
          </span>
          <span className="font-medium text-white/80">{formatIQD(subtotal)}</span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/5" />

      {/* Total */}
      <div className="flex items-center justify-between">
        <span className="text-base font-bold text-white">Total</span>
        <span className="text-2xl font-bold tracking-tight text-emerald-400">
          {formatIQD(total)}
        </span>
      </div>

      {/* Checkout button */}
      <Button
        onClick={onCheckout}
        disabled={isEmpty}
        className="h-12 w-full rounded-xl bg-emerald-600 text-base font-semibold text-white shadow-lg shadow-emerald-900/40 transition-all hover:bg-emerald-500 active:scale-[0.99] disabled:opacity-30"
      >
        <ShoppingBag className="mr-2 h-5 w-5" />
        Checkout
      </Button>
    </div>
  )
}
