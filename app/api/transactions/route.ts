import { financeDb } from '@/db/finance.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const transactions = await financeDb.getTransactions()
    return ok(transactions)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch transactions'
    return serverError(msg)
  }
}
