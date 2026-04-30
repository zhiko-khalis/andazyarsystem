import { prisma } from './prisma'
import type { Transaction, Expense } from '@prisma/client'

export type { Transaction, Expense }

export interface CreateExpenseData {
  title:    string
  amount:   number
  category: string
}

export interface FinanceSummaryResult {
  totalRevenue:      number
  totalCOGS:         number
  grossProfit:       number
  grossProfitMargin: number
  totalExpenses:     number
  netProfit:         number
  netProfitMargin:   number
  totalSales:        number
  totalTransactions: number
}

const round2 = (n: number) => Math.round(n * 100) / 100

function getDateRangeFilter(from?: string, to?: string): { gte?: Date; lte?: Date } | undefined {
  if (!from || !to) {
    return undefined
  }

  const start = new Date(`${from}T00:00:00.000Z`)
  const end = new Date(`${to}T23:59:59.999Z`)

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return undefined
  }

  return start <= end ? { gte: start, lte: end } : { gte: end, lte: start }
}

export const financeDb = {
  getTransactions: (from?: string, to?: string): Promise<Transaction[]> => {
    const dateFilter = getDateRangeFilter(from, to)
    return prisma.transaction.findMany({
      where: dateFilter ? { createdAt: dateFilter } : undefined,
      orderBy: { createdAt: 'desc' },
    })
  },

  findExpenseById: (id: string): Promise<Expense | null> =>
    prisma.expense.findUnique({ where: { id } }),

  getExpenses: (): Promise<Expense[]> =>
    prisma.expense.findMany({ orderBy: { createdAt: 'desc' } }),

  getSummary: async (from?: string, to?: string): Promise<FinanceSummaryResult> => {
    const dateFilter = getDateRangeFilter(from, to)
    const [saleAgg, expenseAgg, saleCount, txnCount] = await Promise.all([
      prisma.sale.aggregate({
        where: dateFilter ? { createdAt: dateFilter } : undefined,
        _sum: { total: true, cogs: true, grossProfit: true },
      }),
      prisma.transaction.aggregate({
        where: { type: 'EXPENSE', ...(dateFilter ? { createdAt: dateFilter } : {}) },
        _sum: { amount: true },
      }),
      prisma.sale.count({ where: dateFilter ? { createdAt: dateFilter } : undefined }),
      prisma.transaction.count({ where: dateFilter ? { createdAt: dateFilter } : undefined }),
    ])

    const totalRevenue  = saleAgg._sum.total       ?? 0
    const totalCOGS     = saleAgg._sum.cogs        ?? 0
    const grossProfit   = saleAgg._sum.grossProfit ?? 0
    const totalExpenses = expenseAgg._sum.amount   ?? 0
    const netProfit     = grossProfit - totalExpenses

    return {
      totalRevenue:      round2(totalRevenue),
      totalCOGS:         round2(totalCOGS),
      grossProfit:       round2(grossProfit),
      grossProfitMargin: totalRevenue > 0 ? round2((grossProfit / totalRevenue) * 100) : 0,
      totalExpenses:     round2(totalExpenses),
      netProfit:         round2(netProfit),
      netProfitMargin:   totalRevenue > 0 ? round2((netProfit / totalRevenue) * 100) : 0,
      totalSales:        saleCount,
      totalTransactions: txnCount,
    }
  },

  /**
   * Creates an Expense with its linked Transaction ledger entry in a single
   * nested write. Prisma Accelerate does not support interactive transactions,
   * so we use Prisma's nested create API instead of `$transaction(async tx =>)`.
   */
  createExpense: (data: CreateExpenseData): Promise<Expense> =>
    prisma.expense.create({
      data: {
        title:    data.title,
        amount:   data.amount,
        category: data.category,
        transaction: {
          create: {
            type:        'EXPENSE' as const,
            amount:      data.amount,
            description: data.title,
          },
        },
      },
    }),

  deleteExpense: async (id: string): Promise<Expense> => {
    const existing = await prisma.expense.findUnique({ where: { id } })
    if (!existing) {
      throw new Error('Expense not found')
    }

    const [, deletedExpense] = await prisma.$transaction([
      prisma.transaction.deleteMany({
        where: {
          type: 'EXPENSE',
          expenseId: id,
        },
      }),
      prisma.expense.delete({ where: { id } }),
    ])

    return deletedExpense
  },
}
