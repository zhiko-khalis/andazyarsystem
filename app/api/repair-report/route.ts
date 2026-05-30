import { repairReportDb } from '@/db/repair-report.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get('from') ?? undefined
    const to   = searchParams.get('to')   ?? undefined

    const [rows, summary] = await Promise.all([
      repairReportDb.findAll(from, to),
      repairReportDb.getSummary(from, to),
    ])

    return ok({ rows, summary })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch repair report'
    return serverError(msg)
  }
}
