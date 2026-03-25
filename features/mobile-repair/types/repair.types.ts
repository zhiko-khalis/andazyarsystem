export interface RepairItem {
  id:    string
  name:  string
  price: number
}

export type RepairPaymentMethod = 'CASH' | 'CARD'

export interface RepairSaleResult {
  id:    string
  total: number
}
