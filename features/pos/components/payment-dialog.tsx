'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { CreditCard, Banknote, CheckCircle2, Loader2, Receipt, Edit2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { formatIQD } from '@/lib/currency'
import { getStockStatus } from '@/lib/stock'
import { useToastStore } from '@/store/toast.store'
import { posQueryClient } from '../services/pos.client'
import { useCartStore } from '../store/cart.store'
import { computeCartTotals, type PaymentMethod, type SaleRecord } from '../types/pos.types'

interface PaymentDialogProps {
  open: boolean
  onClose: () => void
}

type DialogPhase = 'payment' | 'processing' | 'success'

export function PaymentDialog({ open, onClose }: PaymentDialogProps) {
  const router = useRouter()
  const items = useCartStore((state) => state.items)
  const customTotal = useCartStore((state) => state.customTotal)
  const clearCart = useCartStore((state) => state.clearCart)
  const updateItemPrice = useCartStore((state) => state.updateItemPrice)
  const setCustomTotal = useCartStore((state) => state.setCustomTotal)
  const completeSaleMutation = posQueryClient.useCompleteSale()
  const addToast = useToastStore((state) => state.addToast)

  const [method, setMethod] = useState<PaymentMethod>('cash')
  const [amountReceived, setAmountReceived] = useState('')
  const [phase, setPhase] = useState<DialogPhase>('payment')
  const [receiptId, setReceiptId] = useState('')

  // Local input state for price editing (raw strings to allow smooth typing)
  const [itemPriceInputs, setItemPriceInputs] = useState<Record<string, string>>({})
  const [totalInput, setTotalInput] = useState('')

  const { subtotal, total, itemCount } = computeCartTotals(items, customTotal)

  const parsedAmount = parseFloat(amountReceived) || 0
  const change = Math.max(0, Math.round((parsedAmount - total) * 100) / 100)
  const cashInsufficient = method === 'cash' && parsedAmount < total && amountReceived !== ''
  const canComplete =
    method === 'card' || (method === 'cash' && parsedAmount >= total)

  // Initialise local inputs when dialog opens
  useEffect(() => {
    if (open) {
      setMethod('cash')
      setAmountReceived('')
      setPhase('payment')
      setReceiptId('')

      const priceMap: Record<string, string> = {}
      for (const item of items) {
        priceMap[item.productId] = String(item.price)
      }
      setItemPriceInputs(priceMap)
      setTotalInput(customTotal != null ? String(customTotal) : String(subtotal))
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Keep totalInput in sync when subtotal changes (only when no custom override)
  useEffect(() => {
    if (customTotal == null && open) {
      setTotalInput(String(subtotal))
    }
  }, [subtotal, customTotal, open])

  const handleItemPriceChange = useCallback(
    (productId: string, raw: string) => {
      setItemPriceInputs((prev) => ({ ...prev, [productId]: raw }))
      const parsed = parseFloat(raw)
      if (!isNaN(parsed) && parsed >= 0) {
        updateItemPrice(productId, parsed)
      }
    },
    [updateItemPrice],
  )

  const handleTotalChange = useCallback(
    (raw: string) => {
      setTotalInput(raw)
      if (raw === '' || raw === null) {
        setCustomTotal(null)
        return
      }
      const parsed = parseFloat(raw)
      if (!isNaN(parsed) && parsed >= 0) {
        setCustomTotal(parsed)
      }
    },
    [setCustomTotal],
  )

  async function handleCompleteSale() {
    setPhase('processing')
    const sale: SaleRecord = {
      items,
      subtotal,
      tax: 0,
      total,
      paymentMethod: method,
      amountReceived: method === 'cash' ? parsedAmount : total,
      change: method === 'cash' ? change : 0,
      timestamp: new Date(),
    }
    completeSaleMutation.mutate(sale, {
      onSuccess: (res) => {
        setReceiptId(res.receiptId)
        setPhase('success')
        clearCart()
        addToast({
          variant: 'success',
          title: 'Sale Complete!',
          description: `Receipt ${res.receiptId.slice(0, 8).toUpperCase()} · ${formatIQD(total)} charged`,
        })

        // Warn if any item stock became low or out after this sale
        const newlyLow = sale.items.filter((item) => {
          const postSaleStock = item.stock - item.quantity
          return item.stock > 1 && postSaleStock <= 1 && postSaleStock >= 0
        })
        if (newlyLow.length > 0) {
          const preview = newlyLow
            .slice(0, 2)
            .map((i) => i.name)
            .join(' & ')
          const suffix = newlyLow.length > 2 ? ` + ${newlyLow.length - 2} more` : ''
          const status = getStockStatus(newlyLow[0].stock - newlyLow[0].quantity)
          addToast({
            variant: 'error',
            title: status === 'OUT' ? 'Out of Stock!' : 'Low Stock Alert',
            description: `${preview}${suffix} ${newlyLow.length === 1 ? 'is' : 'are'} running critically low`,
          })
        }

        setTimeout(() => {
          onClose()
          router.push(`/receipt/${res.receiptId}`)
        }, 1800)
      },
      onError: () => setPhase('payment'),
    })
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && phase !== 'processing' && onClose()}>
      <DialogContent className="border-white/10 bg-[#161b22] sm:max-w-lg">
        {phase === 'success' ? (
          /* ── Success state ── */
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
              <CheckCircle2 className="h-9 w-9 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Sale Complete!</h2>
              <p className="mt-1 font-mono text-sm text-white/50">
                #{receiptId.slice(0, 8).toUpperCase()}
              </p>
            </div>
            <div className="w-full rounded-xl border border-white/5 bg-[#1c2128] p-4 text-sm">
              <div className="flex justify-between text-white/60">
                <span>Items</span>
                <span>{itemCount}</span>
              </div>
              <div className="mt-1 flex justify-between font-bold text-white">
                <span>Total Charged</span>
                <span className="text-emerald-400">{formatIQD(total)}</span>
              </div>
              {method === 'cash' && (
                <div className="mt-1 flex justify-between text-white/60">
                  <span>Change Given</span>
                  <span>{formatIQD(change)}</span>
                </div>
              )}
            </div>
            <p className="text-xs text-white/30">Opening receipt…</p>
          </div>
        ) : (
          /* ── Payment form ── */
          <>
            <DialogHeader>
              <DialogTitle className="text-white">
                <Receipt className="mr-2 inline h-5 w-5 text-emerald-400" />
                Complete Payment
              </DialogTitle>
              <DialogDescription className="text-white/40">
                {itemCount} item{itemCount !== 1 ? 's' : ''} · {formatIQD(total)} due
              </DialogDescription>
            </DialogHeader>

            {/* ── Editable Item List ── */}
            <div className="rounded-xl border border-white/5 bg-[#1c2128] p-4">
              <div className="mb-3 flex items-center gap-1.5">
                <Edit2 className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  Items
                </span>
              </div>
              <div className="space-y-2">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="grid items-center gap-2"
                    style={{ gridTemplateColumns: '1fr auto 140px' }}
                  >
                    <span className="truncate text-sm text-white" title={item.name}>
                      {item.name}
                    </span>
                    <span className="whitespace-nowrap text-xs text-white/40">
                      ×{item.quantity}
                    </span>
                    <div className="relative">
                      <Input
                        type="number"
                        min={0}
                        step="1"
                        value={itemPriceInputs[item.productId] ?? String(item.price)}
                        onChange={(e) => handleItemPriceChange(item.productId, e.target.value)}
                        className="h-8 border-white/10 bg-[#161b22] pr-12 text-right text-sm text-white focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/30"
                      />
                      <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-white/30">
                        IQD
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Order summary ── */}
            <div className="rounded-xl border border-white/5 bg-[#1c2128] p-4 text-sm">
              <div className="flex justify-between text-white/50">
                <span>Subtotal</span>
                <span>{formatIQD(subtotal)}</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-white/5 pt-2">
                <span className="font-bold text-white">Total</span>
                <div className="relative w-44">
                  <Input
                    type="number"
                    min={0}
                    step="1"
                    value={totalInput}
                    onChange={(e) => handleTotalChange(e.target.value)}
                    className="h-9 border-emerald-500/30 bg-[#161b22] pr-12 text-right text-lg font-bold text-emerald-400 focus-visible:border-emerald-500/60 focus-visible:ring-emerald-500/30"
                  />
                  <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-emerald-400/50">
                    IQD
                  </span>
                </div>
              </div>
              {customTotal != null && customTotal !== subtotal && (
                <p className="mt-1.5 text-right text-xs text-amber-400/70">
                  Custom total — calculated was {formatIQD(subtotal)}
                </p>
              )}
            </div>

            {/* ── Payment method ── */}
            <div className="space-y-2">
              <Label className="text-white/60">Payment Method</Label>
              <div className="grid grid-cols-2 gap-2">
                {(['cash', 'card'] as PaymentMethod[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m)}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-medium transition-all',
                      method === m
                        ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                        : 'border-white/10 bg-[#1c2128] text-white/50 hover:border-white/20 hover:text-white/70',
                    )}
                  >
                    {m === 'cash' ? (
                      <Banknote className="h-4 w-4" />
                    ) : (
                      <CreditCard className="h-4 w-4" />
                    )}
                    {m === 'cash' ? 'Cash' : 'Card'}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Cash input ── */}
            {method === 'cash' && (
              <div className="space-y-3">
                <div className="space-y-1.5">
                  <Label className="text-white/60">Amount Received (IQD)</Label>
                  <Input
                    type="number"
                    min={0}
                    step="1"
                    placeholder={String(total)}
                    value={amountReceived}
                    onChange={(e) => setAmountReceived(e.target.value)}
                    className="border-white/10 bg-[#1c2128] text-white placeholder:text-white/20 focus-visible:ring-emerald-500/50"
                    autoFocus
                  />
                  {cashInsufficient && (
                    <p className="text-xs text-red-400">
                      Insufficient — need {formatIQD(total - parsedAmount)} more
                    </p>
                  )}
                </div>
                {parsedAmount >= total && amountReceived !== '' && (
                  <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 px-4 py-2.5">
                    <span className="text-sm text-emerald-300/70">Change</span>
                    <span className="text-lg font-bold text-emerald-400">{formatIQD(change)}</span>
                  </div>
                )}
              </div>
            )}

            {/* ── Actions ── */}
            <div className="flex gap-2 pt-1">
              <Button
                variant="outline"
                onClick={onClose}
                disabled={phase === 'processing'}
                className="flex-1 border-white/10 text-white/60 hover:bg-white/5 hover:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleCompleteSale}
                disabled={!canComplete || phase === 'processing'}
                className="flex-1 bg-emerald-600 text-white hover:bg-emerald-500 disabled:opacity-30"
              >
                {phase === 'processing' ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                )}
                {phase === 'processing' ? 'Processing…' : 'Complete Sale'}
              </Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
