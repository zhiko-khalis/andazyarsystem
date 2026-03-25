import { CreditCard } from 'lucide-react'
import { formatIQD } from '@/lib/currency'
import type { ReceiptItem } from '../types/receipt.types'

interface ReceiptItemsProps {
  items: ReceiptItem[]
  note?: string
}

export function ReceiptItems({ items, note }: ReceiptItemsProps) {
  // ── Card sale (no inventory items) ─────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="receipt-items pb-4">
        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-4 py-3">
          <CreditCard className="h-4 w-4 shrink-0 text-gray-400" />
          <p className="text-sm text-gray-600">{note ?? 'Card Sale'}</p>
        </div>
        <div className="mt-4 border-t border-gray-200" />
      </div>
    )
  }

  // ── Regular product sale ────────────────────────────────────────────────────
  return (
    <div className="receipt-items space-y-3 pb-4">
      {/* Column headers */}
      <div className="grid grid-cols-[1fr_auto_auto_auto] gap-x-3 text-xs font-semibold uppercase tracking-wide text-gray-400">
        <span>Item</span>
        <span className="text-center">Qty</span>
        <span className="text-right">Price</span>
        <span className="text-right">Total</span>
      </div>

      <div className="border-t border-gray-200" />

      {items.map((item) => {
        const lineTotal = item.price * item.quantity
        return (
          <div
            key={item.id}
            className="grid grid-cols-[1fr_auto_auto_auto] items-start gap-x-3 text-sm"
          >
            <div className="min-w-0">
              <p className="truncate font-medium text-black">{item.product.name}</p>
              <p className="font-mono text-xs text-gray-400">{item.product.sku}</p>
            </div>
            <span className="text-center tabular-nums text-gray-600">{item.quantity}</span>
            <span className="text-right tabular-nums text-gray-600">
              {formatIQD(item.price)}
            </span>
            <span className="text-right font-semibold tabular-nums text-black">
              {formatIQD(lineTotal)}
            </span>
          </div>
        )
      })}

      <div className="border-t border-gray-200" />
    </div>
  )
}
