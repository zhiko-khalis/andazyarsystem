import { salesDb } from '@/db/sales.db'
import { ok, notFound, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ id: string }> }

export async function GET(_req: Request, { params }: Context): Promise<Response> {
  try {
    const { id } = await params
    const sale = await salesDb.findById(id)
    if (!sale) return notFound('Sale not found')

    // For card sales (no SaleItems), surface the transaction description as `note`
    const note =
      sale.items.length === 0 && sale.transaction?.description
        ? sale.transaction.description
        : undefined

    return ok({ ...sale, note })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch sale'
    return serverError(msg)
  }
}
