import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { RepairReportData } from '../types/repair-report.types'

export const repairReportApi = {
  getReport: async (from?: string, to?: string): Promise<RepairReportData> => {
    const params = new URLSearchParams()
    if (from) params.set('from', from)
    if (to)   params.set('to',   to)

    const query = params.toString()
    const url   = query
      ? `${API_ENDPOINTS.repairReport.data}?${query}`
      : API_ENDPOINTS.repairReport.data

    const res = await apiClient.get<RepairReportData>(url)
    return res.data
  },
}
