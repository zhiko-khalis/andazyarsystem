'use client'

import { memo, useCallback } from 'react'
import { Plus, CheckCircle2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { formatIQD } from '@/lib/currency'
import { getStockStatus } from '@/lib/stock'
import { useCartStore } from '../store/cart.store'
import type { PosProduct } from '../types/pos.types'

interface ProductCardProps {
  product: PosProduct
}

export const ProductCard = memo(function ProductCard({ product }: ProductCardProps) {
  const quantity = useCartStore(
    (state) => state.items.find((i) => i.productId === product.id)?.quantity ?? 0,
  )
  const addItem = useCartStore((state) => state.addItem)

  const isOutOfStock = product.stock === 0
  const inCart = quantity > 0
  const atMaxStock = quantity >= product.stock

  const handleAdd = useCallback(() => {
    if (!isOutOfStock && !atMaxStock) addItem(product)
  }, [product, isOutOfStock, atMaxStock, addItem])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        handleAdd()
      }
    },
    [handleAdd],
  )

  return (
    <div
      role="button"
      tabIndex={isOutOfStock ? -1 : 0}
      onClick={handleAdd}
      onKeyDown={handleKeyDown}
      aria-label={`Add ${product.name} to cart`}
      aria-disabled={isOutOfStock}
      className={cn(
        'group relative flex flex-col gap-2 rounded-xl border p-4 transition-all duration-150 select-none',
        'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500',
        inCart
          ? 'border-emerald-500/50 bg-emerald-950/30 ring-1 ring-emerald-500/20'
          : 'border-white/5 bg-[#1c2128] hover:border-white/10 hover:bg-[#22272e]',
        isOutOfStock && 'cursor-not-allowed opacity-40',
        !isOutOfStock && 'active:scale-[0.98]',
      )}
    >
      {/* In-cart quantity badge */}
      {inCart && (
        <span className="absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white shadow">
          {quantity}
        </span>
      )}

      {/* Category */}
      <span className="text-[10px] font-medium uppercase tracking-widest text-white/30">
        {product.category}
      </span>

      {/* Name */}
      <p className="line-clamp-2 text-sm font-semibold leading-snug text-white/90">
        {product.name}
      </p>

      {/* Price + stock row */}
      <div className="mt-auto flex items-center justify-between gap-2">
        <span className="text-base font-bold text-white">{formatIQD(product.price)}</span>
        {(() => {
          const status = getStockStatus(product.stock)
          if (status === 'OUT')
            return <Badge variant="danger" className="text-[10px] tabular-nums">Out of stock</Badge>
          if (status === 'LOW')
            return <Badge variant="warning" className="text-[10px] tabular-nums">{product.stock} left</Badge>
          return <Badge variant="success" className="text-[10px] tabular-nums">{product.stock} in stock</Badge>
        })()}
      </div>

      {/* Add overlay icon */}
      {!isOutOfStock && (
        <div
          className={cn(
            'absolute bottom-3 right-3 opacity-0 transition-opacity duration-150 group-hover:opacity-100',
            inCart && 'opacity-100',
          )}
        >
          {inCart ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          ) : (
            <Plus className="h-4 w-4 text-white/40" />
          )}
        </div>
      )}
    </div>
  )
})
