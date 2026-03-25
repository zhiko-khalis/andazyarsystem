import type { Product } from '@/features/inventory/types/inventory.types'
import type { Transaction, Sale, Expense } from '@/features/finance/types/finance.types'

// ── Unified product catalogue ──────────────────────────────────────────────
const INITIAL_PRODUCTS: Product[] = [
  { id: '1',  name: 'iPhone 15 Pro Max',       sku: 'APL-IP15PM-256', price: 1199, cost: 950,  stock: 12, category: 'Apple',       createdAt: new Date('2024-01-10') },
  { id: '2',  name: 'iPhone 15 Pro',            sku: 'APL-IP15P-128',  price: 999,  cost: 780,  stock: 7,  category: 'Apple',       createdAt: new Date('2024-01-12') },
  { id: '3',  name: 'iPhone 14',                sku: 'APL-IP14-128',   price: 699,  cost: 520,  stock: 3,  category: 'Apple',       createdAt: new Date('2024-02-01') },
  { id: '4',  name: 'iPhone 13',                sku: 'APL-IP13-128',   price: 499,  cost: 370,  stock: 5,  category: 'Apple',       createdAt: new Date('2024-02-10') },
  { id: '5',  name: 'Samsung Galaxy S24 Ultra', sku: 'SAM-GS24U-512',  price: 1099, cost: 850,  stock: 8,  category: 'Samsung',     createdAt: new Date('2024-01-15') },
  { id: '6',  name: 'Samsung Galaxy S24',       sku: 'SAM-GS24-256',   price: 799,  cost: 610,  stock: 11, category: 'Samsung',     createdAt: new Date('2024-01-20') },
  { id: '7',  name: 'Samsung Galaxy A54',       sku: 'SAM-GA54-128',   price: 399,  cost: 280,  stock: 22, category: 'Samsung',     createdAt: new Date('2024-03-01') },
  { id: '8',  name: 'Samsung Galaxy A34',       sku: 'SAM-GA34-128',   price: 299,  cost: 210,  stock: 15, category: 'Samsung',     createdAt: new Date('2024-03-05') },
  { id: '9',  name: 'Google Pixel 8 Pro',       sku: 'GOG-PX8P-256',   price: 899,  cost: 680,  stock: 0,  category: 'Google',      createdAt: new Date('2024-02-10') },
  { id: '10', name: 'Google Pixel 8',           sku: 'GOG-PX8-128',    price: 699,  cost: 520,  stock: 4,  category: 'Google',      createdAt: new Date('2024-02-15') },
  { id: '11', name: 'OnePlus 12',               sku: 'OP-12-256',      price: 799,  cost: 590,  stock: 6,  category: 'OnePlus',     createdAt: new Date('2024-02-20') },
  { id: '12', name: 'Xiaomi 14 Pro',            sku: 'XMI-14P-512',    price: 749,  cost: 550,  stock: 0,  category: 'Xiaomi',      createdAt: new Date('2024-03-10') },
  { id: '13', name: 'AirPods Pro 2',            sku: 'APL-APP2',       price: 249,  cost: 160,  stock: 18, category: 'Accessories', createdAt: new Date('2024-01-25') },
  { id: '14', name: 'Samsung Galaxy Buds2',     sku: 'SAM-GB2',        price: 149,  cost: 90,   stock: 13, category: 'Accessories', createdAt: new Date('2024-02-05') },
  { id: '15', name: 'MagSafe Charger',          sku: 'APL-MAGSAFE',    price: 39,   cost: 22,   stock: 30, category: 'Accessories', createdAt: new Date('2024-01-05') },
  { id: '16', name: 'USB-C Fast Charger 65W',  sku: 'ACC-USBC65',     price: 29,   cost: 15,   stock: 45, category: 'Accessories', createdAt: new Date('2024-01-05') },
]

// ── Seed sales (3 pre-existing) ───────────────────────────────────────────
const INITIAL_SALES: Sale[] = [
  {
    id: 'sale-001',
    items: [{ productId: '1', productName: 'iPhone 15 Pro Max', quantity: 1, price: 1199, cost: 950 }],
    subtotal: 1199, total: 1199, cogs: 950, grossProfit: 249,
    paymentMethod: 'card', createdAt: new Date('2024-03-10'),
  },
  {
    id: 'sale-002',
    items: [{ productId: '6', productName: 'Samsung Galaxy S24', quantity: 2, price: 799, cost: 610 }],
    subtotal: 1598, total: 1598, cogs: 1220, grossProfit: 378,
    paymentMethod: 'cash', createdAt: new Date('2024-03-12'),
  },
  {
    id: 'sale-003',
    items: [
      { productId: '13', productName: 'AirPods Pro 2',   quantity: 3, price: 249, cost: 160 },
      { productId: '15', productName: 'MagSafe Charger', quantity: 2, price: 39,  cost: 22  },
    ],
    subtotal: 825, total: 825, cogs: 524, grossProfit: 301,
    paymentMethod: 'card', createdAt: new Date('2024-03-15'),
  },
]

// ── Seed expenses ─────────────────────────────────────────────────────────
const INITIAL_EXPENSES: Expense[] = [
  { id: 'exp-1', title: 'Monthly Rent',       amount: 2000, category: 'Rent',      createdAt: new Date('2024-03-01') },
  { id: 'exp-2', title: 'Electricity Bill',   amount: 250,  category: 'Utilities', createdAt: new Date('2024-03-05') },
  { id: 'exp-3', title: 'Staff Salaries',     amount: 3500, category: 'Staff',     createdAt: new Date('2024-03-01') },
]

// ── Seed transactions (mirrors above) ─────────────────────────────────────
const INITIAL_TRANSACTIONS: Transaction[] = [
  { id: 'txn-s1', type: 'sale',    amount: 1318.9, description: 'Sale #sale-001 — 1 item',  createdAt: new Date('2024-03-10') },
  { id: 'txn-s2', type: 'sale',    amount: 1757.8, description: 'Sale #sale-002 — 1 item',  createdAt: new Date('2024-03-12') },
  { id: 'txn-s3', type: 'sale',    amount: 907.5,  description: 'Sale #sale-003 — 2 items', createdAt: new Date('2024-03-15') },
  { id: 'txn-e1', type: 'expense', amount: 2000,   description: 'Monthly Rent',             createdAt: new Date('2024-03-01') },
  { id: 'txn-e2', type: 'expense', amount: 250,    description: 'Electricity Bill',         createdAt: new Date('2024-03-05') },
  { id: 'txn-e3', type: 'expense', amount: 3500,   description: 'Staff Salaries',           createdAt: new Date('2024-03-01') },
]

// ── Shared in-memory store (single source of truth) ───────────────────────
export interface MockStore {
  products: Product[]
  transactions: Transaction[]
  sales: Sale[]
  expenses: Expense[]
}

export const mockStore: MockStore = {
  products:     [...INITIAL_PRODUCTS],
  transactions: [...INITIAL_TRANSACTIONS],
  sales:        [...INITIAL_SALES],
  expenses:     [...INITIAL_EXPENSES],
}
