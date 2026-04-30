import { reportsDb } from '@/db/reports.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get('from') ?? undefined
    const to = searchParams.get('to') ?? undefined
    const trend = await reportsDb.getSalesTrend(from, to)
    return ok(trend)
  } catch (err) {
    return serverError(err instanceof Error ? err.message : 'Failed to load sales trend')
  }
}
