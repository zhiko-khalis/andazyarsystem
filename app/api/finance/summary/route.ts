import { financeDb } from '@/db/finance.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const summary = await financeDb.getSummary()
    return ok(summary)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to compute finance summary'
    return serverError(msg)
  }
}
