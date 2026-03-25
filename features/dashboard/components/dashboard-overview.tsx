'use client'

import { dashboardQueryClient }    from '../services/dashboard.client'
import { DashboardSummaryCards }   from './dashboard-summary-cards'
import { HourlyRevenueChart, RevenueBreakdownChart } from './dashboard-charts'
import { DashboardRecentActivity } from './dashboard-recent-activity'

export function DashboardOverview() {
  const { data, isLoading } = dashboardQueryClient.useToday()

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  })

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#0e1117]">
      {/* Header */}
      <div className="shrink-0 border-b border-white/5 bg-[#0e1117] px-6 py-5">
        <h1 className="text-2xl font-black text-white">Today&apos;s Overview</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">{today}</p>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-6 pb-8 pt-6">
        <div className="mx-auto max-w-6xl space-y-6">
          {/* KPI cards */}
          <DashboardSummaryCards summary={data?.summary} isLoading={isLoading} />

          {/* Charts row */}
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <HourlyRevenueChart
                data={data?.hourlyRevenue ?? []}
                isLoading={isLoading}
              />
            </div>
            <RevenueBreakdownChart
              summary={data?.summary}
              isLoading={isLoading}
            />
          </div>

          {/* Recent activity */}
          <DashboardRecentActivity
            activities={data?.recentActivity ?? []}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  )
}
