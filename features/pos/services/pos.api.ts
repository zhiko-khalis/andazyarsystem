import { apiClient } from '@/services/api/api.client'
import { API_ENDPOINTS } from '@/constants/api-endpoints'
import type { PosProduct, SaleRecord } from '../types/pos.types'

// ── DTO ───────────────────────────────────────────────────────────────────────

interface ProductDto {
  id:       string
  name:     string
  sku:      string
  price:    number
  cost:     number
  stock:    number
  category: string
}

interface SaleDto {
  id: string
}

// ── API ───────────────────────────────────────────────────────────────────────

export const posApi = {
  getProducts: async (): Promise<PosProduct[]> => {
    const res = await apiClient.get<ProductDto[]>(API_ENDPOINTS.products.list)
    return res.data.map((p) => ({
      id:       p.id,
      name:     p.name,
      sku:      p.sku,
      price:    p.price,
      cost:     p.cost,
      stock:    p.stock,
      category: p.category,
    }))
  },

  completeSale: async (sale: SaleRecord): Promise<{ receiptId: string }> => {
    const calculatedSubtotal = sale.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    )
    const hasCustomTotal = sale.total !== calculatedSubtotal

    const res = await apiClient.post<SaleDto>(API_ENDPOINTS.sales.create, {
      items: sale.items.map((item) => ({
        productId: item.productId,
        quantity:  item.quantity,
        price:     item.price,
      })),
      // Prisma enum requires uppercase; frontend stores lowercase 'cash'|'card'
      paymentMethod: sale.paymentMethod.toUpperCase() as 'CASH' | 'CARD',
      ...(hasCustomTotal ? { total: sale.total } : {}),
    })

    return { receiptId: res.data.id }
  },
}
