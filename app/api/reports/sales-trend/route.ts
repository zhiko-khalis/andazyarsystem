import { reportsDb } from '@/db/reports.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)
    const days = Math.min(90, Math.max(7, parseInt(searchParams.get('days') ?? '14', 10)))
    const trend = await reportsDb.getSalesTrend(days)
    return ok(trend)
  } catch (err) {
    return serverError(err instanceof Error ? err.message : 'Failed to load sales trend')
  }
}
