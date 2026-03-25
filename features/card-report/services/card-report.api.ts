import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { CardReportData } from '../types/card-report.types'

export const cardReportApi = {
  getReport: async (from?: string, to?: string): Promise<CardReportData> => {
    const params = new URLSearchParams()
    if (from) params.set('from', from)
    if (to)   params.set('to',   to)

    const query = params.toString()
    const url   = query
      ? `${API_ENDPOINTS.cardReport.data}?${query}`
      : API_ENDPOINTS.cardReport.data

    const res = await apiClient.get<CardReportData>(url)
    return res.data
  },
}
