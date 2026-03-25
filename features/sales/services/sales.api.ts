import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { SaleListItem } from '../types/sales.types'

export const salesHistoryApi = {
  getSales: async (): Promise<SaleListItem[]> => {
    const res = await apiClient.get<SaleListItem[]>(API_ENDPOINTS.sales.list)
    return res.data
  },
}
