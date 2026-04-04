import { formatSaleItems } from '@/lib/format-sale-items'

/** Minimal sale shape needed to build a POS product title. */
export interface SaleTitleSlice {
  saleType: string
  items:    { quantity: number; product: { name: string } }[]
}

export interface ResolvedActivityTitle {
  title:     string
  titleFull?: string
}

/**
 * Builds a human-readable title for a ledger row (POS / card / repair / expense).
 */
export function resolveActivityTitle(input: {
  transactionType: string
  description:     string | null
  sale:            SaleTitleSlice | null
  expense:         { title: string } | null
}): ResolvedActivityTitle {
  if (input.transactionType === 'EXPENSE') {
    const t =
      input.expense?.title?.trim() || input.description?.trim() || 'Expense'
    return { title: t }
  }

  const st = input.sale?.saleType ?? 'POS'
  if (st === 'POS' && input.sale && input.sale.items.length > 0) {
    const { display, full } = formatSaleItems(
      input.sale.items.map((i) => ({
        name:     i.product.name,
        quantity: i.quantity,
      })),
    )
    return display === full ? { title: display } : { title: display, titleFull: full }
  }

  const d = input.description
  if (!d) return { title: 'Sale' }
  if (d.startsWith('Card Sale: ')) return { title: d.slice(11) }
  if (d.startsWith('Repair Sale: ')) return { title: d.slice(13) }
  return { title: d }
}
