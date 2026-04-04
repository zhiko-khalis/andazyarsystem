export type HistoryItemType = 'POS' | 'CARD' | 'REPAIR' | 'EXPENSE'

export interface HistoryItem {
  id:         string
  type:       HistoryItemType
  title:      string
  titleFull?: string
  amount:     number
  createdAt:  string   // ISO string over the wire
}

export interface HistorySummary {
  totalIncome:   number
  totalExpenses: number
  netBalance:    number
  totalItems:    number
}

export interface HistoryData {
  items:   HistoryItem[]
  summary: HistorySummary
}

export type HistoryTypeFilter = 'ALL' | HistoryItemType
