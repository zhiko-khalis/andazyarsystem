import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { Receipt } from '../types/receipt.types'

export const receiptApi = {
  getReceipt: async (saleId: string): Promise<Receipt> => {
    const res = await apiClient.get<Receipt>(API_ENDPOINTS.sales.detail(saleId))
    return res.data
  },
}
