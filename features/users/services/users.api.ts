import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { AppUser, UserFormData, UserRole } from '../types/user.types'

export const usersApi = {
  getUsers: async (): Promise<AppUser[]> => {
    const res = await apiClient.get<AppUser[]>(API_ENDPOINTS.users.list)
    return res.data
  },

  createUser: async (data: UserFormData): Promise<AppUser> => {
    const res = await apiClient.post<AppUser>(API_ENDPOINTS.users.create, data)
    return res.data
  },

  updateUser: async (id: string, data: { name?: string; email?: string; role?: UserRole; isActive?: boolean }): Promise<AppUser> => {
    const res = await apiClient.put<AppUser>(API_ENDPOINTS.users.update(id), data)
    return res.data
  },
}
