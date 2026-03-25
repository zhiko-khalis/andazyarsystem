import { Prisma } from '@prisma/client'
import { customersDb } from '@/db/customers.db'
import { ok, badRequest, notFound, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ id: string }> }

export async function GET(_req: Request, { params }: Context): Promise<Response> {
  try {
    const { id } = await params
    const customer = await customersDb.findById(id)
    if (!customer) return notFound('Customer not found')
    return ok(customer)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch customer'
    return serverError(msg)
  }
}

interface UpdateCustomerBody {
  name?:    string
  phone?:   string
  email?:   string
  address?: string
}

function isValidUpdateBody(b: unknown): b is UpdateCustomerBody {
  if (typeof b !== 'object' || b === null) return false
  const o = b as Record<string, unknown>
  if ('name'    in o && (typeof o.name    !== 'string' || o.name.trim().length    === 0)) return false
  if ('phone'   in o && o.phone   !== undefined && typeof o.phone   !== 'string') return false
  if ('email'   in o && o.email   !== undefined && typeof o.email   !== 'string') return false
  if ('address' in o && o.address !== undefined && typeof o.address !== 'string') return false
  return true
}

export async function PUT(request: Request, { params }: Context): Promise<Response> {
  try {
    const { id } = await params
    const body: unknown = await request.json()

    if (!isValidUpdateBody(body)) {
      return badRequest('Invalid field values provided')
    }

    const existing = await customersDb.findById(id)
    if (!existing) return notFound('Customer not found')

    const updated = await customersDb.update(id, {
      ...(body.name    !== undefined ? { name:    body.name.trim()    } : {}),
      ...(body.phone   !== undefined ? { phone:   body.phone?.trim()   || null } : {}),
      ...(body.email   !== undefined ? { email:   body.email?.trim()   || null } : {}),
      ...(body.address !== undefined ? { address: body.address?.trim() || null } : {}),
    })

    return ok(updated)
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === 'P2002') return badRequest('A customer with this phone or email already exists')
      if (err.code === 'P2025') return notFound('Customer not found')
    }
    const msg = err instanceof Error ? err.message : 'Failed to update customer'
    return serverError(msg)
  }
}
