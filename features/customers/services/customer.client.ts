import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
  type UseMutationResult,
} from '@tanstack/react-query'
import { customerApi } from './customer.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { Customer, CustomerFormData } from '../types/customer.types'

export const customerQueryClient = {
  useCustomers: (): UseQueryResult<Customer[]> =>
    useQuery({
      queryKey: QUERY_KEYS.customers.list,
      queryFn:  customerApi.getCustomers,
    }),

  useCreateCustomer: (): UseMutationResult<Customer, Error, CustomerFormData> => {
    const qc = useQueryClient()
    return useMutation({
      mutationFn: customerApi.createCustomer,
      onSuccess:  () => qc.invalidateQueries({ queryKey: QUERY_KEYS.customers.list }),
    })
  },

  useUpdateCustomer: (): UseMutationResult<Customer, Error, { id: string; data: Partial<CustomerFormData> }> => {
    const qc = useQueryClient()
    return useMutation({
      mutationFn: ({ id, data }) => customerApi.updateCustomer(id, data),
      onSuccess:  () => qc.invalidateQueries({ queryKey: QUERY_KEYS.customers.list }),
    })
  },
}
