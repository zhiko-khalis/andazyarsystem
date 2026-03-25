import { prisma } from './prisma'
import type { User } from '@prisma/client'

export type { User }

export interface CreateUserData {
  name:     string
  email:    string
  password: string
  role:     'ADMIN' | 'STAFF'
}

export interface UpdateUserData {
  name?:     string
  email?:    string
  role?:     'ADMIN' | 'STAFF'
  isActive?: boolean
}

export const usersDb = {
  findAll: (): Promise<User[]> =>
    prisma.user.findMany({ orderBy: { createdAt: 'desc' } }),

  findById: (id: string): Promise<User | null> =>
    prisma.user.findUnique({ where: { id } }),

  findByEmail: (email: string): Promise<User | null> =>
    prisma.user.findUnique({ where: { email } }),

  create: (data: CreateUserData): Promise<User> =>
    prisma.user.create({ data }),

  update: (id: string, data: UpdateUserData): Promise<User> =>
    prisma.user.update({ where: { id }, data }),

  deactivate: (id: string): Promise<User> =>
    prisma.user.update({ where: { id }, data: { isActive: false } }),
}
