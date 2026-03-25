import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { reportsApi } from './reports.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { ReportSummary, DailyRevenue, TopProduct, InventoryReportSummary } from '../types/reports.types'

export const reportsQueryClient = {
  useSummary: (): UseQueryResult<ReportSummary> =>
    useQuery({
      queryKey:        QUERY_KEYS.reports.summary,
      queryFn:         reportsApi.getSummary,
      refetchInterval: 5 * 60 * 1000,
    }),

  useSalesTrend: (days = 14): UseQueryResult<DailyRevenue[]> =>
    useQuery({
      queryKey: QUERY_KEYS.reports.salesTrend(days),
      queryFn:  () => reportsApi.getSalesTrend(days),
    }),

  useTopProducts: (): UseQueryResult<TopProduct[]> =>
    useQuery({
      queryKey: QUERY_KEYS.reports.topProducts,
      queryFn:  reportsApi.getTopProducts,
    }),

  useInventoryReport: (): UseQueryResult<InventoryReportSummary> =>
    useQuery({
      queryKey: QUERY_KEYS.reports.inventoryReport,
      queryFn:  reportsApi.getInventoryReport,
    }),
}
