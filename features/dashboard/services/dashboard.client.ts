import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { dashboardApi } from './dashboard.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { DashboardData } from '../types/dashboard.types'

export const dashboardQueryClient = {
  useToday: (): UseQueryResult<DashboardData> =>
    useQuery({
      queryKey: QUERY_KEYS.dashboard.today,
      queryFn:  dashboardApi.getToday,
      // Refresh every minute so the dashboard stays live
      refetchInterval: 60 * 1000,
      staleTime:       30 * 1000,
    }),
}
