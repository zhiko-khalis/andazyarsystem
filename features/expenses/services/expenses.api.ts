import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { Expense, CreateExpenseInput } from '../types/expenses.types'

export const expensesApi = {
  getAll: async (): Promise<Expense[]> => {
    const res = await apiClient.get<Expense[]>(API_ENDPOINTS.expenses.list)
    return res.data
  },

  create: async (input: CreateExpenseInput): Promise<Expense> => {
    const res = await apiClient.post<Expense>(API_ENDPOINTS.expenses.create, {
      title:    input.title.trim(),
      amount:   input.amount,
      category: input.category.trim() || 'General',
    })
    return res.data
  },

  remove: async (id: string): Promise<void> => {
    await apiClient.delete(API_ENDPOINTS.expenses.delete(id))
  },
}
