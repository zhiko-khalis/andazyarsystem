import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
  type UseMutationResult,
} from '@tanstack/react-query'
import { financeApi } from './finance.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type {
  Transaction,
  Sale,
  Expense,
  FinanceSummary,
  ExpenseFormData,
} from '../types/finance.types'

export const financeQueryClient = {
  useSummary: (from?: string, to?: string): UseQueryResult<FinanceSummary> =>
    useQuery({
      queryKey: QUERY_KEYS.finance.summary(from, to),
      queryFn: () => financeApi.getSummary(from, to),
    }),

  useTransactions: (from?: string, to?: string): UseQueryResult<Transaction[]> =>
    useQuery({
      queryKey: QUERY_KEYS.finance.transactions(from, to),
      queryFn: () => financeApi.getTransactions(from, to),
    }),

  useSales: (): UseQueryResult<Sale[]> =>
    useQuery({
      queryKey: QUERY_KEYS.finance.sales,
      queryFn: financeApi.getSales,
    }),

  useExpenses: (): UseQueryResult<Expense[]> =>
    useQuery({
      queryKey: QUERY_KEYS.finance.expenses,
      queryFn: financeApi.getExpenses,
    }),

  useCreateExpense: (): UseMutationResult<Expense, Error, ExpenseFormData> => {
    const qc = useQueryClient()
    return useMutation({
      mutationFn: financeApi.createExpense,
      onSuccess: () => {
        qc.invalidateQueries({ queryKey: ['finance', 'transactions'] })
        qc.invalidateQueries({ queryKey: ['finance', 'summary'] })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.expenses })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.history.data() })
      },
    })
  },
}
