import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { reportsApi } from './reports.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { ReportSummary, DailyRevenue, TopProduct, InventoryReportSummary } from '../types/reports.types'
import type { ProductReportData } from '../types/product-report.types'

export const reportsQueryClient = {
  useSummary: (from?: string, to?: string): UseQueryResult<ReportSummary> =>
    useQuery({
      queryKey:        QUERY_KEYS.reports.summary(from, to),
      queryFn:         () => reportsApi.getSummary(from, to),
      refetchInterval: 5 * 60 * 1000,
    }),

  useSalesTrend: (from?: string, to?: string): UseQueryResult<DailyRevenue[]> =>
    useQuery({
      queryKey: QUERY_KEYS.reports.salesTrend(from, to),
      queryFn:  () => reportsApi.getSalesTrend(from, to),
    }),

  useTopProducts: (from?: string, to?: string): UseQueryResult<TopProduct[]> =>
    useQuery({
      queryKey: QUERY_KEYS.reports.topProducts(from, to),
      queryFn:  () => reportsApi.getTopProducts(from, to),
    }),

  useInventoryReport: (): UseQueryResult<InventoryReportSummary> =>
    useQuery({
      queryKey: QUERY_KEYS.reports.inventoryReport,
      queryFn:  reportsApi.getInventoryReport,
    }),

  useProductSales: (from?: string, to?: string): UseQueryResult<ProductReportData> =>
    useQuery({
      queryKey: QUERY_KEYS.reports.productSales(from, to),
      queryFn:  () => reportsApi.getProductSales(from, to),
      staleTime: 30 * 1000,
    }),
}
