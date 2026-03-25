import { cardReportDb } from '@/db/card-report.db'
import { ok, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(request: Request): Promise<Response> {
  try {
    const { searchParams } = new URL(request.url)

    const fromParam = searchParams.get('from')
    const toParam   = searchParams.get('to')

    const from = fromParam ? new Date(fromParam) : undefined
    const to   = toParam   ? new Date(toParam)   : undefined

    const [rows, summary] = await Promise.all([
      cardReportDb.findAll({ from, to }),
      cardReportDb.getSummary(),
    ])

    return ok({ rows, summary })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch card report'
    return serverError(msg)
  }
}
