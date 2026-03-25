import { prisma } from './prisma'
import type { Customer } from '@prisma/client'

export type { Customer }

export interface CreateCustomerData {
  name: string
  phone?: string
  email?: string
  address?: string
}

export interface UpdateCustomerData {
  name?:    string
  phone?:   string | null
  email?:   string | null
  address?: string | null
}

export const customersDb = {
  findAll: (): Promise<Customer[]> =>
    prisma.customer.findMany({ orderBy: { createdAt: 'desc' } }),

  findById: (id: string): Promise<Customer | null> =>
    prisma.customer.findUnique({ where: { id } }),

  create: (data: CreateCustomerData): Promise<Customer> =>
    prisma.customer.create({ data }),

  update: (id: string, data: UpdateCustomerData): Promise<Customer> =>
    prisma.customer.update({ where: { id }, data }),
}
