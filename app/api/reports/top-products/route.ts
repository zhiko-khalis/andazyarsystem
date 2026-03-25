import { reportsDb } from '@/db/reports.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const products = await reportsDb.getTopProducts(8)
    return ok(products)
  } catch (err) {
    return serverError(err instanceof Error ? err.message : 'Failed to load top products')
  }
}
