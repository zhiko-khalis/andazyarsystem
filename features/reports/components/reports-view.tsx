'use client'

import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/shared/page-shell'
import { useMonthlyDateRange } from '@/hooks/use-monthly-date-range'
import { ReportSummaryCards } from './report-summary-cards'
import { SalesTrendChart } from './sales-trend-chart'
import { TopProductsChart } from './top-products-chart'
import { reportsQueryClient } from '../services/reports.client'

export function ReportsView() {
  const { range, setFrom, setTo } = useMonthlyDateRange()
  const { data: summary,          isLoading: loadingSummary } = reportsQueryClient.useSummary(range.from, range.to)
  const { data: trend = [],       isLoading: loadingTrend   } = reportsQueryClient.useSalesTrend(range.from, range.to)
  const { data: topProducts = [], isLoading: loadingTop     } = reportsQueryClient.useTopProducts(range.from, range.to)

  return (
    <PageShell title="Reports & Analytics" subtitle="Live performance overview">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border bg-card p-4">
        <span className="text-sm font-medium text-muted-foreground">Date range</span>
        <input
          type="date"
          value={range.from}
          onChange={(event) => setFrom(event.target.value)}
          className="rounded-md border bg-background px-3 py-2 text-sm"
        />
        <ArrowRight className="h-4 w-4 text-muted-foreground" />
        <input
          type="date"
          value={range.to}
          onChange={(event) => setTo(event.target.value)}
          className="rounded-md border bg-background px-3 py-2 text-sm"
        />
      </div>

      {/* Sales KPI cards */}
      <ReportSummaryCards
        summary={summary ?? {
          revenue: 0, sales: 0,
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
