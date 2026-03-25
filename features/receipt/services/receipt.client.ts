import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { receiptApi } from './receipt.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { Receipt } from '../types/receipt.types'

export const receiptQueryClient = {
  useReceipt: (saleId: string): UseQueryResult<Receipt> =>
    useQuery({
      queryKey:  QUERY_KEYS.receipt.sale(saleId),
      queryFn:   () => receiptApi.getReceipt(saleId),
      enabled:   !!saleId,
      staleTime: Infinity, // Receipts are immutable — never re-fetch
      retry:     2,
    }),
}
