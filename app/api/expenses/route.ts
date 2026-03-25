import { financeDb } from '@/db/finance.db'
import { ok, created, badRequest, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const expenses = await financeDb.getExpenses()
    return ok(expenses)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch expenses'
    return serverError(msg)
  }
}

interface CreateExpenseBody {
  title:    string
  amount:   number
  category: string
}

function isValidExpenseBody(b: unknown): b is CreateExpenseBody {
  if (typeof b !== 'object' || b === null) return false
  const o = b as Record<string, unknown>
  return (
    typeof o.title    === 'string' && o.title.trim().length    > 0 &&
    typeof o.amount   === 'number' && o.amount > 0 &&
    typeof o.category === 'string' && o.category.trim().length > 0
  )
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json()

    if (!isValidExpenseBody(body)) {
      return badRequest('Missing or invalid fields: title, amount (> 0), and category are required')
    }

    const expense = await financeDb.createExpense({
      title:    body.title.trim(),
      amount:   body.amount,
      category: body.category.trim(),
    })

    return created(expense)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to create expense'
    return serverError(msg)
  }
}
