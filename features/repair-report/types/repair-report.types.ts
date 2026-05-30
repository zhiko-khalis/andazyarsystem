export interface RepairSaleRow {
  id:            string
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  description:   string
  createdAt:     string
}

export interface RepairReportSummary {
  monthlyRevenue: number
  monthlySales:   number
}

export interface RepairReportData {
  rows:    RepairSaleRow[]
  summary: RepairReportSummary
}
