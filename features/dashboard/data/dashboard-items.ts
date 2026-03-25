import {
  Package,
  Warehouse,
  RefreshCcw,
  Archive,
  ShoppingCart,
  CreditCard,
  BarChart2,
  Users,
  History,
  DollarSign,
  Receipt,
  UserCog,
  Shield,
  TrendingUp,
  PieChart,
  LayoutDashboard,
  ClipboardList,
  Wrench,
  FileText,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface DashboardItem {
  id: string
  title: string
  icon: LucideIcon
  colorClass: string
  route: string
}

export const dashboardItems: DashboardItem[] = [

  {
    id: 'main-dashboard',
    title: 'Dashboard',
    icon: LayoutDashboard,
    colorClass: 'bg-red-600 hover:bg-red-500',
    route: '/dashboard',
  },

  {
    id: 'pos',
    title: 'Sale of Products',
    icon: ShoppingCart,
    colorClass: 'bg-yellow-500 hover:bg-yellow-400',
    route: '/pos',
  },
  {
    id: 'cards-sale',
    title: 'Sale of Cards',
    icon: CreditCard,
    colorClass: 'bg-yellow-500 hover:bg-yellow-400',
    route: '/cards-sale',
  },

  {
    id: 'mobile-repair',
    title: 'Mobile Repair',
    icon: Wrench,
    colorClass: 'bg-yellow-500 hover:bg-yellow-400',
    route: '/mobile-repair',
  },

  {
    id: 'expenses',
    title: 'Expenses',
    icon: Receipt,
    colorClass: 'bg-red-500 hover:bg-red-400',
    route: '/expenses',
  },

  {
    id: 'reports',
    title: 'Product Report',
    icon: BarChart2,
    colorClass: 'bg-violet-700 hover:bg-violet-600',
    route: '/reports',
  },

  {
    id: 'card-report',
    title: 'Card Report',
    icon: BarChart2,
    colorClass: 'bg-violet-700 hover:bg-violet-600',
    route: '/card-report',
  },
  
  {
    id: 'repair-report',
    title: 'Repair Report',
    icon: FileText,
    colorClass: 'bg-violet-700 hover:bg-violet-600',
    route: '/repair-report',
  },

  {
    id: 'finance',
    title: 'Finance & Accounting',
    icon: DollarSign,
    colorClass: 'bg-pink-500 hover:bg-pink-400',
    route: '/finance',
  },

  {
    id: 'history',
    title: 'History',
    icon: History,
    colorClass: 'bg-orange-500 hover:bg-orange-400',
    route: '/history',
  },

  {
    id: 'inventory',
    title: 'Inventory Management',
    icon: Package,
    colorClass: 'bg-teal-500 hover:bg-teal-400',
    route: '/inventory',
  },
  {
    id: 'stock-overview',
    title: 'Inventory Stock',
    icon: Warehouse,
    colorClass: 'bg-teal-500 hover:bg-teal-400',
    route: '/inventory/stock',
  },
  {
    id: 'inventory-report',
    title: 'Inventory Report',
    icon: ClipboardList,
    colorClass: 'bg-teal-500 hover:bg-teal-400',
    route: '/inventory/report',
  },


  // {
  //   id: 'customers',
  //   title: 'Customer Accounts',
  //   icon: Users,
  //   colorClass: 'bg-emerald-500 hover:bg-emerald-400',
  //   route: '/customers',
  // },

  // {
  //   id: 'returns',
  //   title: 'Returns',
  //   icon: RefreshCcw,
  //   colorClass: 'bg-orange-500 hover:bg-orange-400',
  //   route: '/inventory/returns',
  // },

  // {
  //   id: 'stock-archive',
  //   title: 'Stock Archive',
  //   icon: Archive,
  //   colorClass: 'bg-orange-500 hover:bg-orange-400',
  //   route: '/inventory/archive',
  // },

  // {
  //   id: 'payment-methods',
  //   title: 'Payment Methods',
  //   icon: CreditCard,
  //   colorClass: 'bg-cyan-500 hover:bg-cyan-400',
  //   route: '/finance/payments',
  // },
  
  
  
  {
    id: 'users',
    title: 'User Management',
    icon: UserCog,
    colorClass: 'bg-purple-600 hover:bg-purple-500',
    route: '/settings/users',
  },
  // {
  //   id: 'access-control',
  //   title: 'Access Control',
  //   icon: Shield,
  //   colorClass: 'bg-pink-600 hover:bg-pink-500',
  //   route: '/settings/access',
  // },
  {
    id: 'sales-analytics',
    title: 'Sales Analytics',
    icon: TrendingUp,
    colorClass: 'bg-green-600 hover:bg-green-500',
    route: '/reports/sales',
  },
  // {
  //   id: 'profit-loss',
  //   title: 'Profit / Loss',
  //   icon: PieChart,
  //   colorClass: 'bg-red-500 hover:bg-red-400',
  //   route: '/finance/profit-loss',
  // },
 
]
