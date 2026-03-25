import { PrismaClient } from '@prisma/client'
import { withAccelerate } from '@prisma/extension-accelerate'

// ── Singleton pattern ─────────────────────────────────────────────────────────
// Next.js hot-reloads modules in development, which would otherwise create a
// new PrismaClient instance on every reload and exhaust the connection pool.
// We attach the instance to `globalThis` so it survives hot reloads.

type AcceleratedPrismaClient = ReturnType<typeof buildClient>

function buildClient() {
  return new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  }).$extends(withAccelerate())
}

const globalForPrisma = globalThis as unknown as {
  prisma: AcceleratedPrismaClient | undefined
}

export const prisma: AcceleratedPrismaClient =
  globalForPrisma.prisma ?? buildClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
