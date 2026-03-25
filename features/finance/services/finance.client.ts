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
  useSummary: (): UseQueryResult<FinanceSummary> =>
    useQuery({
      queryKey: QUERY_KEYS.finance.summary,
      queryFn: financeApi.getSummary,
    }),

  useTransactions: (): UseQueryResult<Transaction[]> =>
    useQuery({
      queryKey: QUERY_KEYS.finance.transactions,
      queryFn: financeApi.getTransactions,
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
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.transactions })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.summary })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.expenses })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.history.data() })
      },
    })
  },
}
