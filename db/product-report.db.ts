import { prisma } from './prisma'
import { formatSaleItems } from '@/lib/format-sale-items'
import { getCurrentMonthRange, getOptionalPrismaDateFilter } from '@/lib/date-filters'

const round2 = (n: number) => Math.round(n * 100) / 100

export interface ProductSaleRow {
  id:            string
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  description:   string
  descriptionFull?: string
  createdAt:     Date
}

interface SaleRow {
  id:            string
  total:         number
  paymentMethod: string
  createdAt:     Date
  items:         { quantity: number; product: { name: string } }[]
  transaction:   { description: string | null } | null
}

function resolveMonthFilter(from?: string, to?: string): { gte: Date; lte: Date } {
  const filter = getOptionalPrismaDateFilter(from, to)
  if (filter) {
    return filter
  }

  const currentMonth = getCurrentMonthRange()
  return getOptionalPrismaDateFilter(currentMonth.from, currentMonth.to) as { gte: Date; lte: Date }
}

function buildDescription(row: SaleRow): { description: string; descriptionFull?: string } {
  if (row.items.length > 0) {
    const { display, full } = formatSaleItems(
      row.items.map((item) => ({
        name:     item.product.name,
        quantity: item.quantity,
      })),
    )
    const strippedDisplay = display.startsWith('Product Sale: ')
      ? display.slice(14)
      : display
    const strippedFull = full.startsWith('Product Sale: ') ? full.slice(14) : full

    return strippedDisplay === strippedFull
      ? { description: strippedDisplay }
      : { description: strippedDisplay, descriptionFull: strippedFull }
  }

  const fallback = row.transaction?.description ?? 'Product Sale'
  return { description: fallback }
}

export const productReportDb = {
  findAll: async (from?: string, to?: string): Promise<ProductSaleRow[]> => {
    const dateFilter = resolveMonthFilter(from, to)

    const rows = await prisma.sale.findMany({
      where: {
        saleType:  'POS',
        createdAt: dateFilter,
      },
      select: {
        id:            true,
        total:         true,
        paymentMethod: true,
        createdAt:     true,
        items: {
          select: {
            quantity: true,
            product:  { select: { name: true } },
          },
        },
        transaction: { select: { description: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return (rows as SaleRow[]).map((row) => {
      const text = buildDescription(row)
      return {
        id:            row.id,
        total:         row.total,
        paymentMethod: row.paymentMethod as 'CASH' | 'CARD',
        createdAt:     row.createdAt,
        description:   text.description,
        ...(text.descriptionFull != null ? { descriptionFull: text.descriptionFull } : {}),
      }
    })
  },

  getMonthlyTotals: async (from?: string, to?: string): Promise<{ monthlyRevenue: number; monthlySales: number }> => {
    const dateFilter = resolveMonthFilter(from, to)

    interface Agg { _sum: { total: number | null }; _count: number }

    const monthAgg = await prisma.sale.aggregate({
      where:  { saleType: 'POS', createdAt: dateFilter },
      _sum:   { total: true },
      _count: true,
    }) as Agg

    return {
      monthlyRevenue: round2(monthAgg._sum.total ?? 0),
      monthlySales:   monthAgg._count,
    }
  },
}
