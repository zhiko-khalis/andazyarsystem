'use client'

import { Printer, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export function ReceiptActions() {
  function handlePrint() {
    window.print()
  }

  return (
    <div className="receipt-actions-bar mt-6 flex gap-3 print:hidden">
      <Link
        href="/pos"
        className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to POS
      </Link>

      <button
        type="button"
        onClick={handlePrint}
        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-gray-800"
      >
        <Printer className="h-4 w-4" />
        Print Receipt
      </button>
    </div>
  )
}
