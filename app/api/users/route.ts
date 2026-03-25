import { Prisma } from '@prisma/client'
import { usersDb } from '@/db/users.db'
import { ok, created, badRequest, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const users = await usersDb.findAll()
    // Never expose password hashes
    return ok(users.map(({ password: _pw, ...u }) => u))
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch users'
    return serverError(msg)
  }
}

interface CreateUserBody {
  name:  string
  email: string
  role:  'ADMIN' | 'STAFF'
}

function isValidCreateBody(b: unknown): b is CreateUserBody {
  if (typeof b !== 'object' || b === null) return false
  const o = b as Record<string, unknown>
  return (
    typeof o.name  === 'string' && o.name.trim().length  > 0 &&
    typeof o.email === 'string' && o.email.trim().length > 0 &&
    (o.role === 'ADMIN' || o.role === 'STAFF')
  )
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json()
    if (!isValidCreateBody(body)) {
      return badRequest('Required: name, email, role (ADMIN|STAFF)')
    }

    const existing = await usersDb.findByEmail(body.email.trim().toLowerCase())
    if (existing) return badRequest('A user with this email already exists')

    const user = await usersDb.create({
      name:     body.name.trim(),
      email:    body.email.trim().toLowerCase(),
      // Password management is handled by auth system; placeholder for now
      password: '$placeholder$',
      role:     body.role,
    })

    const { password: _pw, ...safeUser } = user
    return created(safeUser)
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === 'P2002') return badRequest('A user with this email already exists')
    }
    const msg = err instanceof Error ? err.message : 'Failed to create user'
    return serverError(msg)
  }
}
