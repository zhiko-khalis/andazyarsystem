import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { salesHistoryApi } from './sales.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { SaleListItem } from '../types/sales.types'

export const salesQueryClient = {
  useSales: (): UseQueryResult<SaleListItem[]> =>
    useQuery({
      queryKey: QUERY_KEYS.sales.list,
      queryFn:  salesHistoryApi.getSales,
    }),
}
