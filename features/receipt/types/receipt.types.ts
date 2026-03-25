// ── Receipt data types ────────────────────────────────────────────────────────
// These mirror the shape returned by GET /api/sales/[id], with dates as strings
// (JSON serialisation) since they come over the wire.

export interface ReceiptItem {
  id:          string
  productId:   string
  quantity:    number
  price:       number
  cost:        number
  product:     { name: string; sku: string }
}

export type ReceiptPaymentMethod = 'CASH' | 'CARD'

export interface ReceiptCustomer {
  id:   string
  name: string
}

export interface Receipt {
  id:            string
  subtotal:      number
  total:         number
  paymentMethod: ReceiptPaymentMethod
  createdAt:     string   // ISO date string (kept as string for easy formatting)
  items:         ReceiptItem[]
  customer:      ReceiptCustomer | null
  /** Populated for card sales (no items): human-readable description from Transaction */
  note?: string
}
