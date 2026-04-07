export const API_ENDPOINTS = {
  products: {
    list:   '/api/products',
    create: '/api/products',
    detail: (id: string) => `/api/products/${id}`,
    update: (id: string) => `/api/products/${id}`,
    delete: (id: string) => `/api/products/${id}`,
  },
  sales: {
    list:   '/api/sales',
    create: '/api/sales',
    detail: (id: string) => `/api/sales/${id}`,
  },
  customers: {
    list:   '/api/customers',
    create: '/api/customers',
    detail: (id: string) => `/api/customers/${id}`,
    update: (id: string) => `/api/customers/${id}`,
  },
  transactions: {
    list: '/api/transactions',
  },
  expenses: {
    list:   '/api/expenses',
    create: '/api/expenses',
    delete: (id: string) => `/api/expenses/${id}`,
  },
  finance: {
    summary: '/api/finance/summary',
  },
  users: {
    list:   '/api/users',
    create: '/api/users',
    detail: (id: string) => `/api/users/${id}`,
    update: (id: string) => `/api/users/${id}`,
  },
  cardsSale: {
    create: '/api/cards-sale',
  },
  cardReport: {
    data: '/api/card-report',
  },
  repairSale: {
    create: '/api/repair-sale',
  },
  repairReport: {
    data: '/api/repair-report',
  },
  history: {
    data: '/api/history',
  },
  dashboard: {
    today: '/api/dashboard',
  },
  reports: {
    summary:          '/api/reports/summary',
    salesTrend:       (days?: number) => `/api/reports/sales-trend${days ? `?days=${days}` : ''}`,
    topProducts:      '/api/reports/top-products',
    inventoryReport:  '/api/reports/inventory',
  },
} as const
