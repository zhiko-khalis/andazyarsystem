import { prisma } from './prisma'
import type { InventoryReportSummary } from '@/features/reports/types/reports.types'

export interface DailyRevenue {
  date:    string  // 'YYYY-MM-DD'
  revenue: number
  sales:   number
}

export interface TopProduct {
  productId:    string
  name:         string
  sku:          string
  totalQty:     number
  totalRevenue: number
}

export interface ReportSummary {
  revenue:       number
  sales:         number
  totalProducts: number
  lowStockCount: number
}

const round2 = (n: number) => Math.round(n * 100) / 100

function startOfDay(d: Date) {
  const r = new Date(d); r.setHours(0, 0, 0, 0); return r
}
function daysAgo(n: number) {
  const d = new Date(); d.setDate(d.getDate() - n); return startOfDay(d)
}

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

// ── Explicit types for Prisma query results ───────────────────────────────────
// withAccelerate() can lose type inference on some query variants;
// explicit types keep the compiler happy without using `any`.

interface SaleAggregate {
  _sum:   { total: number | null }
  _count: number
}

interface SaleItemGroup {
  productId: string
  _sum:      { quantity: number | null; price: number | null }
}

interface ProductSummary {
  id:   string
  name: string
  sku:  string
}

// ─────────────────────────────────────────────────────────────────────────────

export const reportsDb = {
  getSummary: async (from?: string, to?: string): Promise<ReportSummary> => {
    const dateFilter = getDateRangeFilter(from, to)

    const [rangeSales, productCount, lowStock] = await Promise.all([
      prisma.sale.aggregate({
        where: { saleType: 'POS', ...(dateFilter ? { createdAt: dateFilter } : {}) },
        _sum: { total: true },
        _count: true,
      }) as Promise<SaleAggregate>,
      prisma.product.count({ where: { isActive: true } }),
      prisma.product.count({ where: { isActive: true, stock: { lte: 1 } } }),
    ])

    return {
      revenue:       round2(rangeSales._sum.total ?? 0),
      sales:         rangeSales._count,
      totalProducts: productCount,
      lowStockCount: lowStock,
    }
  },

  getSalesTrend: async (from?: string, to?: string): Promise<DailyRevenue[]> => {
    const dateFilter = getDateRangeFilter(from, to)
    const startDate = dateFilter?.gte ?? daysAgo(13)
    const endDate = dateFilter?.lte ?? new Date()
    const sales = await prisma.sale.findMany({
      where:   { saleType: 'POS', createdAt: { gte: startDate, lte: endDate } },
      select:  { total: true, createdAt: true },
      orderBy: { createdAt: 'asc' },
    })

    const map = new Map<string, { revenue: number; sales: number }>()

    // Pre-fill all days with 0
    const cursor = new Date(startDate)
    cursor.setHours(0, 0, 0, 0)
    const maxDate = new Date(endDate)
    maxDate.setHours(0, 0, 0, 0)

    while (cursor <= maxDate) {
      const d = new Date(cursor)
      const key = d.toISOString().slice(0, 10)
      map.set(key, { revenue: 0, sales: 0 })
      cursor.setDate(cursor.getDate() + 1)
    }

    for (const s of sales) {
      const key   = s.createdAt.toISOString().slice(0, 10)
      const entry = map.get(key) ?? { revenue: 0, sales: 0 }
      entry.revenue = round2(entry.revenue + s.total)
      entry.sales  += 1
      map.set(key, entry)
    }

    return Array.from(map.entries()).map(([date, v]) => ({
      date,
      revenue: v.revenue,
      sales:   v.sales,
    }))
  },

  getTopProducts: async (limit = 8, from?: string, to?: string): Promise<TopProduct[]> => {
    const dateFilter = getDateRangeFilter(from, to)
    const rawItems = await prisma.saleItem.groupBy({
      by:      ['productId'],
      where:   dateFilter ? { sale: { createdAt: dateFilter, saleType: 'POS' } } : { sale: { saleType: 'POS' } },
      _sum:    { quantity: true, price: true },
      orderBy: { _sum: { quantity: 'desc' } },
      take:    limit,
    })

    // Cast to our explicit interface to satisfy the compiler
    const items = rawItems as unknown as SaleItemGroup[]

    if (items.length === 0) return []

    const productIds: string[] = items.map((i) => i.productId)

    const rawProducts = await prisma.product.findMany({
      where:  { id: { in: productIds } },
      select: { id: true, name: true, sku: true },
    })
    const products = rawProducts as ProductSummary[]

    const productMap = new Map<string, ProductSummary>(
      products.map((p) => [p.id, p]),
    )

    const result: (TopProduct | null)[] = items.map((item) => {
      const product = productMap.get(item.productId)
      if (!product) return null
      return {
        productId:    item.productId,
        name:         product.name,
        sku:          product.sku,
        totalQty:     item._sum.quantity     ?? 0,
        totalRevenue: round2((item._sum.price ?? 0) * (item._sum.quantity ?? 0)),
      }
    })

    return result.filter((x): x is TopProduct => x !== null)
  },

  getInventoryReport: async (): Promise<InventoryReportSummary> => {
    // Explicit interface to work around withAccelerate() inference loss
    interface ProductRow {
      id:       string
      name:     string
      sku:      string
      category: string
      stock:    number
      price:    number
      cost:     number
    }

    const rawProducts = await prisma.product.findMany({
      where:   { isActive: true },
      select: {
        id: true, name: true, sku: true,
        category: true, stock: true, price: true, cost: true,
      },
      orderBy: { category: 'asc' },
    })
    const products = rawProducts as ProductRow[]

    const items = products.map((p: ProductRow) => {
      const totalValue      = round2(p.stock * p.price)
      const totalCost       = round2(p.stock * p.cost)
      const potentialProfit = round2(totalValue - totalCost)
      return { ...p, totalValue, totalCost, potentialProfit }
    })

    type ItemRow = ProductRow & { totalValue: number; totalCost: number; potentialProfit: number }

    const grandTotalValue  = round2((items as ItemRow[]).reduce((s: number, i: ItemRow) => s + i.totalValue,      0))
    const grandTotalCost   = round2((items as ItemRow[]).reduce((s: number, i: ItemRow) => s + i.totalCost,       0))
    const grandTotalProfit = round2((items as ItemRow[]).reduce((s: number, i: ItemRow) => s + i.potentialProfit, 0))
    const totalUnits       = (items as ItemRow[]).reduce((s: number, i: ItemRow) => s + i.stock, 0)

    return {
      items,
      grandTotalValue,
      grandTotalCost,
      grandTotalProfit,
      totalUnits,
      totalProducts:   items.length,
      outOfStockCount: (items as ItemRow[]).filter((i: ItemRow) => i.stock === 0).length,
      lowStockCount:   (items as ItemRow[]).filter((i: ItemRow) => i.stock > 0 && i.stock <= 1).length,
    }
  },
}
