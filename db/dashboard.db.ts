import { prisma } from './prisma'
import { resolveActivityTitle } from './activity-title'

// ── Shared types ──────────────────────────────────────────────────────────────

export interface DashboardSummary {
  totalRevenue:  number
  posRevenue:    number
  cardRevenue:   number
  repairRevenue: number
  totalExpenses: number
  netProfit:     number
  salesCount:    number
  expenseCount:  number
  lowStockCount: number
}

/** Unified activity row for today’s timeline (ledger-backed). */
export interface ActivityItem {
  id:         string
  type:       'SALE' | 'CARD' | 'REPAIR' | 'EXPENSE'
  title:      string
  titleFull?: string
  amount:     number
  createdAt:  Date
}

export interface HourlySlot {
  hour:   string   // "00" … "23"
  pos:    number
  card:   number
  repair: number
  total:  number
}

export interface DashboardData {
  summary:         DashboardSummary
  recentActivity:  ActivityItem[]
  hourlyRevenue:   HourlySlot[]
  date:            string   // ISO date string for the queried day
}

// ── Internal row types (avoids `any` with withAccelerate()) ───────────────────

interface TransactionRow {
  id:          string
  type:        string          // 'SALE' | 'EXPENSE'
  amount:      number
  description: string | null
  createdAt:   Date
  sale:        {
    saleType: string
    items:    { quantity: number; product: { name: string } }[]
  } | null
  expense:     { title: string } | null
}

// ── Helpers ───────────────────────────────────────────────────────────────────

const round2 = (n: number) => Math.round(n * 100) / 100

function resolveType(row: TransactionRow): ActivityItem['type'] {
  if (row.type === 'EXPENSE') return 'EXPENSE'
  const st = row.sale?.saleType ?? 'POS'
  if (st === 'CARD') return 'CARD'
  if (st === 'REPAIR') return 'REPAIR'
  return 'SALE'
}

// ── Main query ────────────────────────────────────────────────────────────────

export const dashboardDb = {
  getToday: async (): Promise<DashboardData> => {
    const now   = new Date()
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    const end = new Date(now)
    end.setHours(23, 59, 59, 999)

    const [raw, lowStockCount] = await Promise.all([
      prisma.transaction.findMany({
        where:  { createdAt: { gte: start, lte: end } },
        select: {
          id:          true,
          type:        true,
          amount:      true,
          description: true,
          createdAt:   true,
          sale: {
            select: {
              saleType: true,
              items:    {
                select: {
                  quantity: true,
                  product:  { select: { name: true } },
                },
              },
            },
          },
          expense:     { select: { title: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count({ where: { isActive: true, stock: { lte: 1 } } }),
    ])

    const rows = raw as TransactionRow[]

    // ── Summary ───────────────────────────────────────────────────────────────
    let posRevenue    = 0
    let cardRevenue   = 0
    let repairRevenue = 0
    let totalExpenses = 0
    let salesCount    = 0
    let expenseCount  = 0

    for (const row of rows) {
      const t = resolveType(row)
      if      (t === 'SALE')    { posRevenue    += row.amount; salesCount++ }
      else if (t === 'CARD')   { cardRevenue   += row.amount; salesCount++ }
      else if (t === 'REPAIR') { repairRevenue += row.amount; salesCount++ }
      else if (t === 'EXPENSE') { totalExpenses += row.amount; expenseCount++ }
    }

    const totalRevenue = posRevenue + cardRevenue + repairRevenue
    const netProfit    = totalRevenue - totalExpenses

    const summary: DashboardSummary = {
      totalRevenue:  round2(totalRevenue),
      posRevenue:    round2(posRevenue),
      cardRevenue:   round2(cardRevenue),
      repairRevenue: round2(repairRevenue),
      totalExpenses: round2(totalExpenses),
      netProfit:     round2(netProfit),
      salesCount,
      expenseCount,
      lowStockCount,
    }

    // ── Today’s full activity timeline (all ledger rows for this day) ─────────
    const recentActivity: ActivityItem[] = rows.map((row) => {
      const resolved = resolveActivityTitle({
        transactionType: row.type,
        description:     row.description,
        sale:            row.sale,
        expense:         row.expense,
      })
      return {
        id:        row.id,
        type:      resolveType(row),
        title:     resolved.title,
        ...(resolved.titleFull != null ? { titleFull: resolved.titleFull } : {}),
        amount:    row.amount,
        createdAt: row.createdAt,
      }
    })

    // ── Hourly breakdown (24 slots, indexed 0–23) ─────────────────────────────
    const slots: Record<number, HourlySlot> = {}
    for (let h = 0; h < 24; h++) {
      const label = h.toString().padStart(2, '0')
      slots[h]    = { hour: label, pos: 0, card: 0, repair: 0, total: 0 }
    }

    for (const row of rows) {
      const h = row.createdAt.getHours()
      const t = resolveType(row)
      if (t === 'SALE')   { slots[h].pos    += row.amount; slots[h].total += row.amount }
      if (t === 'CARD')   { slots[h].card   += row.amount; slots[h].total += row.amount }
      if (t === 'REPAIR') { slots[h].repair += row.amount; slots[h].total += row.amount }
    }

    const hourlyRevenue = Object.values(slots).map((s) => ({
      ...s,
      pos:    round2(s.pos),
      card:   round2(s.card),
      repair: round2(s.repair),
      total:  round2(s.total),
    }))

    return {
      summary,
      recentActivity,
      hourlyRevenue,
      date: start.toISOString(),
    }
  },
}
