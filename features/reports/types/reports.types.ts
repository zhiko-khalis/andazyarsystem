export interface ReportSummary {
  revenueToday:  number
  revenueWeek:   number
  revenueMonth:  number
  salesToday:    number
  salesWeek:     number
  salesMonth:    number
  totalProducts: number
  lowStockCount: number
}

export interface DailyRevenue {
  date:    string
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

export interface InventoryReportItem {
  id:           string
  name:         string
  sku:          string
  category:     string
  stock:        number
  price:        number
  cost:         number
  totalValue:   number  // stock × price  (what we can sell it for)
  totalCost:    number  // stock × cost   (what we paid for it)
  potentialProfit: number  // totalValue - totalCost
}

export interface InventoryReportSummary {
  items:              InventoryReportItem[]
  grandTotalValue:    number
  grandTotalCost:     number
  grandTotalProfit:   number
  totalUnits:         number
  totalProducts:      number
  outOfStockCount:    number
  lowStockCount:      number
}
