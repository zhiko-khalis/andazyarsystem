import { Prisma } from '@prisma/client'
import { customersDb } from '@/db/customers.db'
import { ok, created, badRequest, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const customers = await customersDb.findAll()
    return ok(customers)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch customers'
    return serverError(msg)
  }
}

interface CreateCustomerBody {
  name:     string
  phone?:   string
  email?:   string
  address?: string
}

function isValidCreateBody(b: unknown): b is CreateCustomerBody {
  if (typeof b !== 'object' || b === null) return false
  const o = b as Record<string, unknown>
  if (typeof o.name !== 'string' || o.name.trim().length === 0) return false
  if ('phone'   in o && o.phone   !== undefined && typeof o.phone   !== 'string') return false
  if ('email'   in o && o.email   !== undefined && typeof o.email   !== 'string') return false
  if ('address' in o && o.address !== undefined && typeof o.address !== 'string') return false
  return true
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json()

    if (!isValidCreateBody(body)) {
      return badRequest('Missing or invalid fields: name is required')
    }

    const customer = await customersDb.create({
      name:     body.name.trim(),
      phone:    body.phone?.trim()   || undefined,
      email:    body.email?.trim()   || undefined,
      address:  body.address?.trim() || undefined,
    })

    return created(customer)
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === 'P2002') return badRequest('A customer with this phone or email already exists')
    }
    const msg = err instanceof Error ? err.message : 'Failed to create customer'
    return serverError(msg)
  }
}
