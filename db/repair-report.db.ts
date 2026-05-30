import { prisma } from './prisma'
import { getCurrentMonthRange, getOptionalPrismaDateFilter } from '@/lib/date-filters'

const round2 = (n: number) => Math.round(n * 100) / 100

export interface RepairSaleRow {
  id:            string
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  description:   string
  createdAt:     Date
}

export interface RepairReportSummary {
  monthlyRevenue: number
  monthlySales:   number
}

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

export const repairReportDb = {
  findAll: async (from?: string, to?: string): Promise<RepairSaleRow[]> => {
    const dateFilter = resolveMonthFilter(from, to)
    const rows = await prisma.sale.findMany({
      where: {
        saleType: 'REPAIR',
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
      description:   r.transaction?.description ?? 'Repair Sale',
      createdAt:     r.createdAt,
    }))
  },

  getSummary: async (from?: string, to?: string): Promise<RepairReportSummary> => {
    const dateFilter = resolveMonthFilter(from, to)
    interface Agg { _sum: { total: number | null }; _count: number }

    const monthAgg = await prisma.sale.aggregate({
      where: { saleType: 'REPAIR', createdAt: dateFilter },
      _sum: { total: true },
      _count: true,
    }) as Agg

    return {
      monthlyRevenue: round2(monthAgg._sum.total ?? 0),
      monthlySales:   monthAgg._count,
    }
  },
}
