import { Prisma } from '@prisma/client'
import { productsDb } from '@/db/products.db'
import { ok, created, badRequest, serverError } from '@/lib/api-response'

export const dynamic = 'force-dynamic'

export async function GET(): Promise<Response> {
  try {
    const products = await productsDb.findAll()
    return ok(products)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Failed to fetch products'
    return serverError(msg)
  }
}

interface CreateProductBody {
  name: string
  sku: string
  price: number
  cost: number
  stock: number
  category: string
}

function isValidCreateBody(b: unknown): b is CreateProductBody {
  if (typeof b !== 'object' || b === null) return false
  const o = b as Record<string, unknown>
  return (
    typeof o.name     === 'string' && o.name.trim().length > 0 &&
    typeof o.sku      === 'string' && o.sku.trim().length  > 0 &&
    typeof o.price    === 'number' && o.price    >= 0 &&
    typeof o.cost     === 'number' && o.cost     >= 0 &&
    typeof o.stock    === 'number' && o.stock    >= 0 &&
    typeof o.category === 'string' && o.category.trim().length > 0
  )
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body: unknown = await request.json()

    if (!isValidCreateBody(body)) {
      return badRequest('Missing or invalid fields: name, sku, price, cost, stock, category are required')
    }

    const product = await productsDb.create({
      name:     body.name.trim(),
      sku:      body.sku.trim().toUpperCase(),
      price:    body.price,
      cost:     body.cost,
      stock:    body.stock,
      category: body.category.trim(),
    })

    return created(product)
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === 'P2002') return badRequest('A product with this SKU already exists')
    }
    const msg = err instanceof Error ? err.message : 'Failed to create product'
    return serverError(msg)
  }
}
