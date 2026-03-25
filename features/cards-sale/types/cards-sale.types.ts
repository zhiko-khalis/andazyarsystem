export interface CardItem {
  id: string
  name: string
  price: number
}

export type CardPaymentMethod = 'CASH' | 'CARD'

export interface CardSalePayload {
  items: CardItem[]
  paymentMethod: CardPaymentMethod
}

export interface CardSaleResult {
  id: string
  total: number
}
