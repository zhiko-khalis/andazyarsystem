'use client'

import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ProductGrid } from './product-grid'
import { Cart } from './cart'
import { CheckoutPanel } from './checkout-panel'
import { PaymentDialog } from './payment-dialog'
import { useProductsQuery } from '../hooks/useProductsQuery'

export function PosLayout() {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)
  const { data: products = [], isLoading } = useProductsQuery()

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#0e1117]">
      {/* Top bar */}
      <header className="flex shrink-0 items-center gap-3 border-b border-white/5 bg-[#0e1117] px-4 py-2.5">
        <Button variant="ghost" size="icon" asChild className="h-8 w-8 text-white/40 hover:text-white">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-sm font-bold text-white tracking-wide">Point of Sale</h1>
          <p className="text-[10px] text-white/30 uppercase tracking-widest">
            Andazyar Phone System
          </p>
        </div>
      </header>

      {/* Main split */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* LEFT — products (70%) */}
        <div className="flex flex-1 flex-col overflow-hidden p-5">
          <ProductGrid products={products} isLoading={isLoading} />
        </div>

        {/* RIGHT — cart (30%, min 320px) */}
        <aside className="flex w-[340px] shrink-0 flex-col border-l border-white/5 bg-[#0d1219]">
          <Cart />
          <CheckoutPanel onCheckout={() => setIsPaymentOpen(true)} />
        </aside>
      </div>

      <PaymentDialog open={isPaymentOpen} onClose={() => setIsPaymentOpen(false)} />
    </div>
  )
}
