export type ActivityType = 'SALE' | 'CARD' | 'REPAIR' | 'EXPENSE'

/** Unified timeline row for today (POS product sale → SALE). */
export interface Activity {
  id:         string
  type:       ActivityType
  title:      string
  titleFull?: string
  amount:     number
  createdAt:  string
}

export type ActivityItem = Activity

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

export interface HourlySlot {
  hour:   string   // "00" … "23"
  pos:    number
  card:   number
  repair: number
  total:  number
}

export interface DashboardData {
  summary:        DashboardSummary
  recentActivity: Activity[]
  hourlyRevenue:  HourlySlot[]
  date:           string
}
