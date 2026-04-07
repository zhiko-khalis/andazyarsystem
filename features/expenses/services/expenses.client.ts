import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
  type UseMutationResult,
} from '@tanstack/react-query'
import { expensesApi } from './expenses.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import { useToastStore } from '@/store/toast.store'
import { formatIQD } from '@/lib/currency'
import type { Expense, CreateExpenseInput } from '../types/expenses.types'

export const expensesQueryClient = {
  useExpenses: (): UseQueryResult<Expense[]> =>
    useQuery({
      queryKey: QUERY_KEYS.finance.expenses,
      queryFn:  expensesApi.getAll,
      staleTime: 30 * 1000,
    }),

  useCreateExpense: (): UseMutationResult<Expense, Error, CreateExpenseInput> => {
    const qc           = useQueryClient()
    const { addToast } = useToastStore()

    return useMutation({
      mutationFn: expensesApi.create,
      onSuccess: (expense) => {
        // Invalidate all caches that show expense data
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.expenses })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.summary })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.transactions })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.history.data() })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.reports.summary })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.dashboard.today })

        addToast({
          variant:     'success',
          title:       'Expense Added',
          description: `${expense.title} — ${formatIQD(expense.amount)}`,
        })
      },
      onError: () => {
        addToast({
          variant:     'error',
          title:       'Failed to add expense',
          description: 'Please check your input and try again.',
        })
      },
    })
  },

  useDeleteExpense: (): UseMutationResult<void, Error, string> => {
    const qc           = useQueryClient()
    const { addToast } = useToastStore()

    return useMutation<void, Error, string, { previousExpenses?: Expense[] }>({
      mutationFn: expensesApi.remove,
      onMutate: async (expenseId) => {
        await qc.cancelQueries({ queryKey: QUERY_KEYS.finance.expenses })

        const previousExpenses = qc.getQueryData<Expense[]>(QUERY_KEYS.finance.expenses)
        qc.setQueryData<Expense[]>(QUERY_KEYS.finance.expenses, (old) =>
          old?.filter((expense) => expense.id !== expenseId) ?? [],
        )

        return { previousExpenses }
      },
      onError: (_error, _expenseId, context) => {
        if (context?.previousExpenses) {
          qc.setQueryData<Expense[]>(QUERY_KEYS.finance.expenses, context.previousExpenses)
        }
        addToast({
          variant:     'error',
          title:       'Failed to delete expense',
          description: 'Please try again.',
        })
      },
      onSuccess: () => {
        addToast({
          variant: 'success',
          title:   'Expense deleted successfully',
        })
      },
      onSettled: () => {
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.expenses })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.summary })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.finance.transactions })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.history.data() })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.reports.summary })
        qc.invalidateQueries({ queryKey: QUERY_KEYS.dashboard.today })
      },
    })
  },
}
