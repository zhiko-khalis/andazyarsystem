import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
  type UseMutationResult,
} from '@tanstack/react-query'
import { inventoryApi } from './inventory.api'
import type { Product, ProductFormData } from '../types/inventory.types'

export const PRODUCTS_QUERY_KEY = ['inventory', 'products'] as const

export const inventoryQueryClient = {
  useProducts: (): UseQueryResult<Product[]> =>
    useQuery({
      queryKey: PRODUCTS_QUERY_KEY,
      queryFn: inventoryApi.getProducts,
    }),

  useCreateProduct: (): UseMutationResult<Product, Error, ProductFormData> => {
    const qc = useQueryClient()
    return useMutation({
      mutationFn: inventoryApi.createProduct,
      onSuccess: () => qc.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY }),
    })
  },

  useUpdateProduct: (): UseMutationResult<
    Product,
    Error,
    { id: string; data: Partial<ProductFormData> }
  > => {
    const qc = useQueryClient()
    return useMutation({
      mutationFn: ({ id, data }) => inventoryApi.updateProduct(id, data),
      onSuccess: () => qc.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY }),
    })
  },

  useDeleteProduct: (): UseMutationResult<void, Error, string> => {
    const qc = useQueryClient()
    return useMutation({
      mutationFn: inventoryApi.deleteProduct,
      onSuccess: () => qc.invalidateQueries({ queryKey: PRODUCTS_QUERY_KEY }),
    })
  },
}
