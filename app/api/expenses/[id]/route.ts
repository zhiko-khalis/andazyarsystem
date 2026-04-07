import { financeDb } from '@/db/finance.db'
import { ok, notFound, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ id: string }> }

export async function DELETE(_req: Request, { params }: Context): Promise<Response> {
  try {
    const { id } = await params

    const existing = await financeDb.findExpenseById(id)
    if (!existing) return notFound('Expense not found')

    await financeDb.deleteExpense(id)
    return ok({ id })
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to delete expense'
    return serverError(msg)
  }
}
