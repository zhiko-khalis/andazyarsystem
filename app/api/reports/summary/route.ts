import { reportsDb } from '@/db/reports.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get('from') ?? undefined
    const to = searchParams.get('to') ?? undefined
    const summary = await reportsDb.getSummary(from, to)
    return ok(summary)
  } catch (err) {
    return serverError(err instanceof Error ? err.message : 'Failed to load report summary')
  }
}
