export interface CardSaleRow {
  id:            string
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  description:   string
  createdAt:     string  // ISO string over the wire
}

export interface CardReportSummary {
  totalRevenue:  number
  totalSales:    number
  revenueToday:  number
  salesToday:    number
}

export interface CardReportData {
  rows:    CardSaleRow[]
  summary: CardReportSummary
}
