import { prisma } from './prisma'
import type { Product, Prisma } from '@prisma/client'

export type { Product }

export interface CreateProductData {
  name: string
  sku: string
  price: number
  cost: number
  stock: number
  category: string
}

export type UpdateProductData = Partial<CreateProductData>

export const productsDb = {
  findAll: (): Promise<Product[]> =>
    prisma.product.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    }),

  findById: (id: string): Promise<Product | null> =>
    prisma.product.findUnique({ where: { id } }),

  findBySku: (sku: string): Promise<Product | null> =>
    prisma.product.findUnique({ where: { sku } }),

  create: (data: CreateProductData): Promise<Product> =>
    prisma.product.create({ data }),

  update: (id: string, data: UpdateProductData): Promise<Product> =>
    prisma.product.update({ where: { id }, data }),

  softDelete: (id: string): Promise<Product> =>
    prisma.product.update({
      where: { id },
      data: { isActive: false },
    }),
} satisfies Record<string, (...args: never[]) => Promise<unknown>>
