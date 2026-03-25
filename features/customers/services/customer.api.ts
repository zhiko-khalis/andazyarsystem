import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { Customer, CustomerFormData } from '../types/customer.types'

export const customerApi = {
  getCustomers: async (): Promise<Customer[]> => {
    const res = await apiClient.get<Customer[]>(API_ENDPOINTS.customers.list)
    return res.data
  },

  createCustomer: async (data: CustomerFormData): Promise<Customer> => {
    const res = await apiClient.post<Customer>(API_ENDPOINTS.customers.create, {
      name:    data.name.trim(),
      phone:   data.phone.trim()   || undefined,
      email:   data.email.trim()   || undefined,
      address: data.address.trim() || undefined,
    })
    return res.data
  },

  updateCustomer: async (id: string, data: Partial<CustomerFormData>): Promise<Customer> => {
    const res = await apiClient.put<Customer>(API_ENDPOINTS.customers.update(id), data)
    return res.data
  },
}
