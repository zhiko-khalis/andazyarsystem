export interface ProductSaleRow {
  id:              string
  total:           number
  paymentMethod:   'CASH' | 'CARD'
  description:     string
  descriptionFull?: string
  createdAt:       string
}

export interface ProductReportSummary {
  monthlyRevenue: number
  monthlySales:   number
}

export interface ProductReportData {
  rows:    ProductSaleRow[]
  summary: ProductReportSummary
}
