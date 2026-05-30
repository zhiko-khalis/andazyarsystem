import { prisma } from './prisma'
import { getCurrentMonthRange, getOptionalPrismaDateFilter } from '@/lib/date-filters'

const round2 = (n: number) => Math.round(n * 100) / 100

export interface CardSaleRow {
  id:            string
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  description:   string   // from transaction.description — card names & prices
  createdAt:     Date
}

export interface CardReportSummary {
  monthlyRevenue: number
  monthlySales:   number
}

// Prisma result shape (withAccelerate loses inference — use explicit interface)
interface SaleRow {
  id:            string
  total:         number
  paymentMethod: string
  createdAt:     Date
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

export const cardReportDb = {
  findAll: async (from?: string, to?: string): Promise<CardSaleRow[]> => {
    const dateFilter = resolveMonthFilter(from, to)
    const rows = await prisma.sale.findMany({
      where: {
        saleType:  'CARD',
        createdAt: dateFilter,
      },
      select: {
        id:            true,
        total:         true,
        paymentMethod: true,
        createdAt:     true,
        transaction:   { select: { description: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return (rows as SaleRow[]).map((r) => ({
      id:            r.id,
      total:         r.total,
      paymentMethod: r.paymentMethod as 'CASH' | 'CARD',
      description:   r.transaction?.description ?? 'Card Sale',
      createdAt:     r.createdAt,
    }))
  },

  getSummary: async (from?: string, to?: string): Promise<CardReportSummary> => {
    const dateFilter = resolveMonthFilter(from, to)

    interface Agg { _sum: { total: number | null }; _count: number }

    const monthAgg = await prisma.sale.aggregate({
      where:  { saleType: 'CARD', createdAt: dateFilter },
      _sum:   { total: true },
      _count: true,
    }) as Agg

    return {
      monthlyRevenue: round2(monthAgg._sum.total ?? 0),
      monthlySales:   monthAgg._count,
    }
  },
}
