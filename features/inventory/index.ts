export { InventoryView } from './components/inventory-view'
export { InventoryTable } from './components/inventory-table'
export { InventoryToolbar } from './components/inventory-toolbar'
export { InventoryForm } from './components/inventory-form'
export { InventoryDialog } from './components/inventory-dialog'
export { InventoryDeleteDialog } from './components/inventory-delete-dialog'
export { InventoryRowActions } from './components/inventory-row-actions'

export { useInventoryQuery } from './hooks/useInventoryQuery'
export { useCreateProduct } from './hooks/useCreateProduct'
export { useUpdateProduct } from './hooks/useUpdateProduct'
export { useDeleteProduct } from './hooks/useDeleteProduct'

export { inventoryApi } from './services/inventory.api'
export { inventoryQueryClient, PRODUCTS_QUERY_KEY } from './services/inventory.client'

export type { Product, ProductFormData, ProductFormErrors, ProductFilters } from './types/inventory.types'
