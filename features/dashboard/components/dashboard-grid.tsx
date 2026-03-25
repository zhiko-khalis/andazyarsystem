import { dashboardItems } from '../data/dashboard-items'
import { DashboardCard } from './dashboard-card'

export function DashboardGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {dashboardItems.map((item) => (
        <DashboardCard
          key={item.id}
          title={item.title}
          icon={item.icon}
          colorClass={item.colorClass}
          route={item.route}
        />
      ))}
    </div>
  )
}
