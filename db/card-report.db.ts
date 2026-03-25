import { prisma } from './prisma'

const round2 = (n: number) => Math.round(n * 100) / 100

export interface CardSaleRow {
  id:            string
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  description:   string   // from transaction.description — card names & prices
  createdAt:     Date
}

export interface CardReportSummary {
  totalRevenue:   number
  totalSales:     number
  revenueToday:   number
  salesToday:     number
}

// Prisma result shape (withAccelerate loses inference — use explicit interface)
interface SaleRow {
  id:            string
  total:         number
  paymentMethod: string
  createdAt:     Date
  transaction:   { description: string | null } | null
}

function startOfDay(d: Date) {
  const r = new Date(d)
  r.setHours(0, 0, 0, 0)
  return r
}

export const cardReportDb = {
  findAll: async (opts?: {
    from?: Date
    to?:   Date
  }): Promise<CardSaleRow[]> => {
    const rows = await prisma.sale.findMany({
      where: {
        saleType:  'CARD',
        ...(opts?.from || opts?.to
          ? { createdAt: { ...(opts.from ? { gte: opts.from } : {}), ...(opts.to ? { lte: opts.to } : {}) } }
          : {}),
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

  getSummary: async (): Promise<CardReportSummary> => {
    const today = startOfDay(new Date())

    interface Agg { _sum: { total: number | null }; _count: number }

    const [all, todayAgg] = await Promise.all([
      prisma.sale.aggregate({
        where:  { saleType: 'CARD' },
        _sum:   { total: true },
        _count: true,
      }) as Promise<Agg>,
      prisma.sale.aggregate({
        where:  { saleType: 'CARD', createdAt: { gte: today } },
        _sum:   { total: true },
        _count: true,
      }) as Promise<Agg>,
    ])

    return {
      totalRevenue:  round2(all._sum.total       ?? 0),
      totalSales:    all._count,
      revenueToday:  round2(todayAgg._sum.total   ?? 0),
      salesToday:    todayAgg._count,
    }
  },
}
