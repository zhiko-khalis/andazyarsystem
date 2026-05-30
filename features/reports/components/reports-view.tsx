'use client'

import { useMemo, useState } from 'react'
import { PageShell } from '@/components/shared/page-shell'
import { MonthReportSelector } from '@/components/shared/month-report-selector'
import { useReportMonth } from '@/hooks/use-report-month'
import { formatIQD } from '@/lib/currency'
import { ReportSummaryCards } from './report-summary-cards'
import { ProductReportFilters } from './product-report-filters'
import { ProductReportTable } from './product-report-table'
import { reportsQueryClient } from '../services/reports.client'

export function ReportsView() {
  const { selection, setSelection, monthRange, monthOptions } = useReportMonth()
  const [search, setSearch] = useState('')

  const { data: summaryData, isLoading: loadingSummary } = reportsQueryClient.useSummary(
    monthRange.from,
    monthRange.to,
  )
  const { data: productData, isLoading: loadingSales } = reportsQueryClient.useProductSales(
    monthRange.from,
    monthRange.to,
  )

  const filteredRows = useMemo(() => {
    const rows = productData?.rows ?? []
    if (!search.trim()) {
      return rows
    }

    const query = search.toLowerCase()
    return rows.filter((row) =>
      row.description.toLowerCase().includes(query) ||
      row.id.toLowerCase().includes(query),
    )
  }, [productData?.rows, search])

  function handleClear() {
    setSearch('')
  }

  const monthlySales = productData?.summary.monthlySales ?? summaryData?.sales ?? 0
  const monthlyRevenue = productData?.summary.monthlyRevenue ?? summaryData?.revenue ?? 0

  const subtitle = loadingSales
    ? '…'
    : `${monthlySales} sale${monthlySales !== 1 ? 's' : ''} · ${formatIQD(monthlyRevenue)} · ${monthRange.label}`

  return (
    <PageShell
      title="Product Report"
      subtitle={subtitle}
      backHref="/"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4">
        <MonthReportSelector
          value={selection}
          options={monthOptions}
          onChange={setSelection}
        />
        <p className="text-sm font-semibold text-muted-foreground">{monthRange.label}</p>
      </div>

      <ReportSummaryCards
        summary={summaryData ?? {
          revenue: 0,
          sales: 0,
          totalProducts: 0,
          lowStockCount: 0,
        }}
        isLoading={loadingSummary}
        monthLabel={monthRange.label}
      />

      <ProductReportFilters
        search={search}
        onSearch={setSearch}
        onClear={handleClear}
      />

      <ProductReportTable rows={filteredRows} isLoading={loadingSales} />
    </PageShell>
  )
}
