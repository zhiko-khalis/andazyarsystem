/**
 * Global stock-status utility — single source of truth for the entire app.
 * Thresholds: 0 → OUT, 1 → LOW, >1 → OK
 */
export type StockStatus = 'OUT' | 'LOW' | 'OK'

export function getStockStatus(stock: number): StockStatus {
  if (stock === 0) return 'OUT'
  if (stock <= 1) return 'LOW'
  return 'OK'
}
