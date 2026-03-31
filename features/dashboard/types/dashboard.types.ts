export type ActivityType = 'POS' | 'CARD' | 'REPAIR' | 'EXPENSE'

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

export interface ActivityItem {
  id:        string
  type:      ActivityType
  title:     string
  amount:    number
  createdAt: string   // ISO string over the wire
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
  recentActivity: ActivityItem[]
  hourlyRevenue:  HourlySlot[]
  date:           string
}
