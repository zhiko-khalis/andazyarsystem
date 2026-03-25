import { prisma } from './prisma'

export type HistoryItemType = 'POS' | 'CARD' | 'REPAIR' | 'EXPENSE'

export interface HistoryItem {
  id:        string
  type:      HistoryItemType
  title:     string
  amount:    number
  createdAt: Date
}

export interface HistorySummary {
  totalIncome:   number
  totalExpenses: number
  netBalance:    number
  totalItems:    number
}

// Explicit interface to work around withAccelerate() inference loss
interface TransactionRow {
  id:          string
  type:        string          // 'SALE' | 'EXPENSE'
  amount:      number
  description: string | null
  createdAt:   Date
  sale:        { saleType: string } | null
}

const round2 = (n: number) => Math.round(n * 100) / 100

function resolveType(row: TransactionRow): HistoryItemType {
  if (row.type === 'EXPENSE') return 'EXPENSE'
  const st = row.sale?.saleType ?? 'POS'
  if (st === 'CARD')   return 'CARD'
  if (st === 'REPAIR') return 'REPAIR'
  return 'POS'
}

function resolveTitle(row: TransactionRow): string {
  if (!row.description) return row.type === 'EXPENSE' ? 'Expense' : 'Sale'

  // Strip well-known prefixes so the title stays concise
  if (row.description.startsWith('Card Sale: '))   return row.description.slice(11)
  if (row.description.startsWith('Repair Sale: ')) return row.description.slice(13)
  return row.description
}

export const historyDb = {
  findAll: async (opts?: {
    from?:  Date
    to?:    Date
  }): Promise<HistoryItem[]> => {
    const dateFilter = opts?.from || opts?.to
      ? { createdAt: { ...(opts.from ? { gte: opts.from } : {}), ...(opts.to ? { lte: opts.to } : {}) } }
      : {}

    const raw = await prisma.transaction.findMany({
      where:   dateFilter,
      select: {
        id:          true,
        type:        true,
        amount:      true,
        description: true,
        createdAt:   true,
        sale:        { select: { saleType: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return (raw as TransactionRow[]).map((row) => ({
      id:        row.id,
      type:      resolveType(row),
      title:     resolveTitle(row),
      amount:    row.amount,
      createdAt: row.createdAt,
    }))
  },

  getSummary: async (): Promise<HistorySummary> => {
    interface Agg { _sum: { amount: number | null }; _count: number }

    const [income, expenses] = await Promise.all([
      prisma.transaction.aggregate({
        where:  { type: 'SALE' },
        _sum:   { amount: true },
        _count: true,
      }) as Promise<Agg>,
      prisma.transaction.aggregate({
        where:  { type: 'EXPENSE' },
        _sum:   { amount: true },
        _count: true,
      }) as Promise<Agg>,
    ])

    const totalIncome   = round2(income._sum.amount   ?? 0)
    const totalExpenses = round2(expenses._sum.amount ?? 0)

    return {
      totalIncome,
      totalExpenses,
      netBalance:  round2(totalIncome - totalExpenses),
      totalItems:  income._count + expenses._count,
    }
  },
}
