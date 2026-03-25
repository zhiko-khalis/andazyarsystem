import { reportsDb } from '@/db/reports.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const summary = await reportsDb.getSummary()
    return ok(summary)
  } catch (err) {
    return serverError(err instanceof Error ? err.message : 'Failed to load report summary')
  }
}
