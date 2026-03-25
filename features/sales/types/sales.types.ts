export interface SaleListItem {
  id:            string
  subtotal:      number
  total:         number
  paymentMethod: 'CASH' | 'CARD'
  createdAt:     string
  customer:      { id: string; name: string } | null
  items:         Array<{
    id:        string
    quantity:  number
    price:     number
    product:   { name: string; sku: string }
  }>
}
