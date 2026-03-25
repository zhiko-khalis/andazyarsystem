export type TransactionType = 'sale' | 'expense'

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  description: string
  createdAt: Date
}

export interface SaleItem {
  productId: string
  productName: string
  quantity: number
  price: number
  cost: number
}

export interface Sale {
  id: string
  items: SaleItem[]
  subtotal: number
  total: number
  cogs: number
  grossProfit: number
  paymentMethod: 'cash' | 'card'
  createdAt: Date
}

export interface Expense {
  id: string
  title: string
  amount: number
  category: string
  createdAt: Date
}

export type ExpenseFormData = Omit<Expense, 'id' | 'createdAt'>
export type ExpenseFormErrors = Partial<Record<keyof ExpenseFormData, string>>

export interface FinanceSummary {
  totalRevenue: number
  totalCOGS: number
  grossProfit: number
  grossProfitMargin: number
  totalExpenses: number
  netProfit: number
  netProfitMargin: number
  totalSales: number
  totalTransactions: number
}
