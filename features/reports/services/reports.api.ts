import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { ReportSummary, DailyRevenue, TopProduct, InventoryReportSummary } from '../types/reports.types'
import type { ProductReportData } from '../types/product-report.types'

export const reportsApi = {
  getSummary: async (from?: string, to?: string): Promise<ReportSummary> => {
    const res = await apiClient.get<ReportSummary>(API_ENDPOINTS.reports.summary(from, to))
    return res.data
  },

  getSalesTrend: async (from?: string, to?: string): Promise<DailyRevenue[]> => {
    const res = await apiClient.get<DailyRevenue[]>(API_ENDPOINTS.reports.salesTrend(from, to))
    return res.data
  },

  getTopProducts: async (from?: string, to?: string): Promise<TopProduct[]> => {
    const res = await apiClient.get<TopProduct[]>(API_ENDPOINTS.reports.topProducts(from, to))
    return res.data
  },

  getInventoryReport: async (): Promise<InventoryReportSummary> => {
    const res = await apiClient.get<InventoryReportSummary>(API_ENDPOINTS.reports.inventoryReport)
    return res.data
  },

  getProductSales: async (from?: string, to?: string): Promise<ProductReportData> => {
    const res = await apiClient.get<ProductReportData>(API_ENDPOINTS.reports.productSales(from, to))
    return res.data
  },
}
