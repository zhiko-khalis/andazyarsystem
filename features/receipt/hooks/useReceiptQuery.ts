import { receiptQueryClient } from '../services/receipt.client'

export function useReceiptQuery(saleId: string) {
  return receiptQueryClient.useReceipt(saleId)
}
