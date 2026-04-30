import { financeDb } from '@/db/finance.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get('from') ?? undefined
    const to = searchParams.get('to') ?? undefined
    const summary = await financeDb.getSummary(from, to)
    return ok(summary)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to compute finance summary'
    return serverError(msg)
  }
}
