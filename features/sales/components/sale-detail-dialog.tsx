'use client'

import { ExternalLink } from 'lucide-react'
import Link from 'next/link'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import { formatIQD } from '@/lib/currency'
import type { SaleListItem } from '../types/sales.types'

interface SaleDetailDialogProps {
  sale:    SaleListItem | null
  onClose: () => void
}

export function SaleDetailDialog({ sale, onClose }: SaleDetailDialogProps) {
  if (!sale) return null

  const d = new Date(sale.createdAt)
  const dateStr = d.toLocaleDateString('en-US', { dateStyle: 'medium' })
  const timeStr = d.toLocaleTimeString('en-US', { timeStyle: 'short' })

  return (
    <Dialog open={!!sale} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            Sale #{sale.id.slice(0, 8).toUpperCase()}
            <Link href={`/receipt/${sale.id}`} target="_blank" className="text-muted-foreground hover:text-foreground">
              <ExternalLink className="h-4 w-4" />
            </Link>
          </DialogTitle>
        </DialogHeader>

        {/* Meta */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="rounded-lg bg-muted/40 p-3">
            <p className="text-muted-foreground">Date</p>
            <p className="font-medium">{dateStr} · {timeStr}</p>
          </div>
          <div className="rounded-lg bg-muted/40 p-3">
            <p className="text-muted-foreground">Payment</p>
            <p className="font-medium capitalize">{sale.paymentMethod.toLowerCase()}</p>
          </div>
          {sale.customer && (
            <div className="col-span-2 rounded-lg bg-muted/40 p-3">
              <p className="text-muted-foreground">Customer</p>
              <p className="font-medium">{sale.customer.name}</p>
            </div>
          )}
        </div>

        {/* Items */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead className="text-center">Qty</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sale.items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <p className="font-medium">{item.product.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">{item.product.sku}</p>
                </TableCell>
                <TableCell className="text-center">{item.quantity}</TableCell>
                <TableCell className="text-right">{formatIQD(item.price)}</TableCell>
                <TableCell className="text-right">{formatIQD(item.price * item.quantity)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Totals */}
        <div className="space-y-1 border-t pt-3 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span><span>{formatIQD(sale.subtotal)}</span>
          </div>
          <div className="flex justify-between pt-1 text-base font-bold">
            <span>Total</span><span>{formatIQD(sale.total)}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
