export const QUERY_KEYS = {
  inventory: {
    products: ['inventory', 'products'] as const,
  },
  pos: {
    products: ['pos', 'products'] as const,
  },
  finance: {
    summary: ['finance', 'summary'] as const,
    transactions: ['finance', 'transactions'] as const,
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
    summary:         ['reports', 'summary'] as const,
    salesTrend:      (days: number) => ['reports', 'sales-trend', days] as const,
    topProducts:     ['reports', 'top-products'] as const,
    inventoryReport: ['reports', 'inventory'] as const,
  },
} as const
