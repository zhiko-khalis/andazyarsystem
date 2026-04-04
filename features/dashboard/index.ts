// Main landing (service cards)
export { DashboardHeader } from './components/dashboard-header'
export { DashboardGrid }   from './components/dashboard-grid'
export { DashboardCard }   from './components/dashboard-card'
export { dashboardItems }  from './data/dashboard-items'
export type { DashboardItem } from './data/dashboard-items'

// Daily overview dashboard
export { DashboardOverview }     from './components/dashboard-overview'
export { dashboardQueryClient }  from './services/dashboard.client'
export type {
  Activity,
  ActivityItem,
  ActivityType,
  DashboardData,
  DashboardSummary,
  HourlySlot,
} from './types/dashboard.types'
