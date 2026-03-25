import { dashboardDb } from '@/db/dashboard.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const data = await dashboardDb.getToday()
    return ok(data)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch dashboard data'
    return serverError(msg)
  }
}
