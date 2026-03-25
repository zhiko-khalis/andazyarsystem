import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { historyApi } from './history.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { HistoryData } from '../types/history.types'

export const historyQueryClient = {
  useHistory: (from?: string, to?: string): UseQueryResult<HistoryData> =>
    useQuery({
      queryKey: QUERY_KEYS.history.data(from, to),
      queryFn:  () => historyApi.getHistory(from, to),
      staleTime: 30 * 1000,
    }),
}
