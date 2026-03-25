export interface Product {
  id: string
  name: string
  sku: string
  price: number
  cost: number
  stock: number
  category: string
  createdAt: Date
}

export type ProductFormData = Omit<Product, 'id' | 'createdAt'>

export type ProductFormErrors = Partial<Record<keyof ProductFormData, string>>

export interface ProductFilters {
  search: string
}

export type StockStatus = 'in-stock' | 'low-stock' | 'out-of-stock'

export function getStockStatus(stock: number): StockStatus {
  if (stock === 0) return 'out-of-stock'
  if (stock <= 5) return 'low-stock'
  return 'in-stock'
}
