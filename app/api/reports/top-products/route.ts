import { reportsDb } from '@/db/reports.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get('from') ?? undefined
    const to = searchParams.get('to') ?? undefined
    const products = await reportsDb.getTopProducts(8, from, to)
    return ok(products)
  } catch (err) {
    return serverError(err instanceof Error ? err.message : 'Failed to load top products')
  }
}
