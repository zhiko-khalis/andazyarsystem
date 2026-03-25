import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { ReportSummary, DailyRevenue, TopProduct, InventoryReportSummary } from '../types/reports.types'

export const reportsApi = {
  getSummary: async (): Promise<ReportSummary> => {
    const res = await apiClient.get<ReportSummary>(API_ENDPOINTS.reports.summary)
    return res.data
  },

  getSalesTrend: async (days = 14): Promise<DailyRevenue[]> => {
    const res = await apiClient.get<DailyRevenue[]>(API_ENDPOINTS.reports.salesTrend(days))
    return res.data
  },

  getTopProducts: async (): Promise<TopProduct[]> => {
    const res = await apiClient.get<TopProduct[]>(API_ENDPOINTS.reports.topProducts)
    return res.data
  },

  getInventoryReport: async (): Promise<InventoryReportSummary> => {
    const res = await apiClient.get<InventoryReportSummary>(API_ENDPOINTS.reports.inventoryReport)
    return res.data
  },
}
