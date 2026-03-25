export interface RepairSaleRow {
  id:            string
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  description:   string
  createdAt:     string
}

export interface RepairReportSummary {
  totalRevenue:  number
  totalSales:    number
  revenueToday:  number
  salesToday:    number
}

export interface RepairReportData {
  rows:    RepairSaleRow[]
  summary: RepairReportSummary
}
