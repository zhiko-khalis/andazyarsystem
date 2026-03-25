import { formatIQD } from '@/lib/currency'
import type { Receipt } from '../types/receipt.types'

interface ReceiptSummaryProps {
  receipt: Receipt
}

export function ReceiptSummary({ receipt }: ReceiptSummaryProps) {
  const { subtotal, total } = receipt

  return (
    <div className="receipt-summary space-y-2 pb-4 text-sm">
      <div className="flex justify-between text-gray-500">
        <span>Subtotal</span>
        <span className="tabular-nums">{formatIQD(subtotal)}</span>
      </div>

      {/* Total — large & prominent */}
      <div className="border-t-2 border-black pt-3">
        <div className="flex items-center justify-between">
          <span className="text-lg font-black text-black">TOTAL</span>
          <span className="text-2xl font-black tabular-nums text-black">
            {formatIQD(total)}
          </span>
        </div>
      </div>
    </div>
  )
}
