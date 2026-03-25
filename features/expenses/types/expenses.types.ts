export interface Expense {
  id:        string
  title:     string
  amount:    number
  category:  string
  createdAt: string   // ISO string over the wire
}

export interface CreateExpenseInput {
  title:    string
  amount:   number
  category: string
}

export type CreateExpenseErrors = Partial<Record<keyof CreateExpenseInput, string>>

export interface ExpenseSummary {
  total:     number
  count:     number
  largest:   number
  thisMonth: number
}
