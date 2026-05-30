export const QUERY_KEYS = {
  inventory: {
    products: ['inventory', 'products'] as const,
  },
  pos: {
    products: ['pos', 'products'] as const,
  },
  finance: {
    summary: (from?: string, to?: string) => ['finance', 'summary', from, to] as const,
    transactions: (from?: string, to?: string) => ['finance', 'transactions', from, to] as const,
    sales: ['finance', 'sales'] as const,
    expenses: ['finance', 'expenses'] as const,
  },
  receipt: {
    sale: (id: string) => ['receipt', 'sale', id] as const,
  },
  customers: {
    list:   ['customers', 'list'] as const,
    detail: (id: string) => ['customers', 'detail', id] as const,
  },
  users: {
    list:   ['users', 'list'] as const,
    detail: (id: string) => ['users', 'detail', id] as const,
  },
  sales: {
    list:   ['sales', 'list'] as const,
    detail: (id: string) => ['sales', 'detail', id] as const,
  },
  cardReport: {
    data: (from?: string, to?: string) => ['card-report', 'data', from, to] as const,
  },
  repairReport: {
    data: (from?: string, to?: string) => ['repair-report', 'data', from, to] as const,
  },
  history: {
    data: (from?: string, to?: string) => ['history', 'data', from, to] as const,
  },
  dashboard: {
    today: ['dashboard', 'today'] as const,
  },
  reports: {
    summary:         (from?: string, to?: string) => ['reports', 'summary', from, to] as const,
    salesTrend:      (from?: string, to?: string) => ['reports', 'sales-trend', from, to] as const,
    topProducts:     (from?: string, to?: string) => ['reports', 'top-products', from, to] as const,
    productSales:    (from?: string, to?: string) => ['reports', 'product-sales', from, to] as const,
    inventoryReport: ['reports', 'inventory'] as const,
  },
} as const
