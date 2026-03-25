import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { HistoryData } from '../types/history.types'

export const historyApi = {
  getHistory: async (from?: string, to?: string): Promise<HistoryData> => {
    const params = new URLSearchParams()
    if (from) params.set('from', from)
    if (to)   params.set('to',   to)

    const query = params.toString()
    const url   = query ? `${API_ENDPOINTS.history.data}?${query}` : API_ENDPOINTS.history.data

    const res = await apiClient.get<HistoryData>(url)
    return res.data
  },
}
