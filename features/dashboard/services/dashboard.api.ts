import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { DashboardData } from '../types/dashboard.types'

export const dashboardApi = {
  getToday: async (): Promise<DashboardData> => {
    const res = await apiClient.get<DashboardData>(API_ENDPOINTS.dashboard.today)
    return res.data
  },
}
