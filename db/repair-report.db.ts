import { prisma } from './prisma'

const round2 = (n: number) => Math.round(n * 100) / 100

export interface RepairSaleRow {
  id:            string
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  description:   string
  createdAt:     Date
}

export interface RepairReportSummary {
  totalRevenue:  number
  totalSales:    number
  revenueToday:  number
  salesToday:    number
}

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

export const repairReportDb = {
  findAll: async (opts?: { from?: Date; to?: Date }): Promise<RepairSaleRow[]> => {
    const rows = await prisma.sale.findMany({
      where: {
        saleType: 'REPAIR',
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
      description:   r.transaction?.description ?? 'Repair Sale',
      createdAt:     r.createdAt,
    }))
  },

  getSummary: async (): Promise<RepairReportSummary> => {
    const today = startOfDay(new Date())
    interface Agg { _sum: { total: number | null }; _count: number }

    const [all, todayAgg] = await Promise.all([
      prisma.sale.aggregate({ where: { saleType: 'REPAIR' }, _sum: { total: true }, _count: true }) as Promise<Agg>,
      prisma.sale.aggregate({ where: { saleType: 'REPAIR', createdAt: { gte: today } }, _sum: { total: true }, _count: true }) as Promise<Agg>,
    ])

    return {
      totalRevenue: round2(all._sum.total      ?? 0),
      totalSales:   all._count,
      revenueToday: round2(todayAgg._sum.total  ?? 0),
      salesToday:   todayAgg._count,
    }
  },
}
