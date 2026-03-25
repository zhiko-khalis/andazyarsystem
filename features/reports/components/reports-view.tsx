'use client'

import { PageShell } from '@/components/shared/page-shell'
import { ReportSummaryCards } from './report-summary-cards'
import { SalesTrendChart } from './sales-trend-chart'
import { TopProductsChart } from './top-products-chart'
import { reportsQueryClient } from '../services/reports.client'

export function ReportsView() {
  const { data: summary,          isLoading: loadingSummary } = reportsQueryClient.useSummary()
  const { data: trend = [],       isLoading: loadingTrend   } = reportsQueryClient.useSalesTrend(14)
  const { data: topProducts = [], isLoading: loadingTop     } = reportsQueryClient.useTopProducts()

  return (
    <PageShell title="Reports & Analytics" subtitle="Live performance overview">
      {/* Sales KPI cards */}
      <ReportSummaryCards
        summary={summary ?? {
          revenueToday: 0, revenueWeek: 0, revenueMonth: 0,
          salesToday: 0, salesWeek: 0, salesMonth: 0,
          totalProducts: 0, lowStockCount: 0,
        }}
        isLoading={loadingSummary}
      />

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SalesTrendChart  data={trend}       isLoading={loadingTrend} />
        <TopProductsChart data={topProducts} isLoading={loadingTop}  />
      </div>
    </PageShell>
  )
}
