export { PosLayout } from './components/pos-layout'
export { ProductGrid } from './components/product-grid'
export { ProductCard } from './components/product-card'
export { Cart } from './components/cart'
export { CartItem } from './components/cart-item'
export { CheckoutPanel } from './components/checkout-panel'
export { PaymentDialog } from './components/payment-dialog'

export { useProductsQuery } from './hooks/useProductsQuery'
export { useCartStore } from './hooks/useCartStore'

export { posApi } from './services/pos.api'
export { posQueryClient, POS_PRODUCTS_QUERY_KEY } from './services/pos.client'

export type {
  PosProduct,
  CartItem as CartItemType,
  PaymentMethod,
  SaleRecord,
  CartTotals,
} from './types/pos.types'
