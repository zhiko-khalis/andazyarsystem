'use client'

import { useState, useMemo } from 'react'
import { PageShell } from '@/components/shared/page-shell'
import { MonthReportSelector } from '@/components/shared/month-report-selector'
import { useReportMonth } from '@/hooks/use-report-month'
import { formatIQD } from '@/lib/currency'
import { cardReportQueryClient } from '../services/card-report.client'
import { CardReportSummarySection } from './card-report-summary'
import { CardReportFilters } from './card-report-filters'
import { CardReportTable } from './card-report-table'

export function CardReportView() {
  const { selection, setSelection, monthRange, monthOptions } = useReportMonth()
  const [search, setSearch] = useState('')

  const { data, isLoading } = cardReportQueryClient.useCardReport(
    monthRange.from,
    monthRange.to,
  )

  const filteredRows = useMemo(() => {
    if (!data?.rows) return []
    if (!search.trim()) return data.rows
    const q = search.toLowerCase()
    return data.rows.filter((r) =>
      r.description.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q),
    )
  }, [data?.rows, search])

  function handleClear() {
    setSearch('')
  }

  const subtitle = isLoading
    ? '…'
    : `${data?.summary.monthlySales ?? 0} transactions · ${formatIQD(data?.summary.monthlyRevenue ?? 0)} · ${monthRange.label}`

  return (
    <PageShell
      title="Card Report"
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

      <CardReportSummarySection
        summary={data?.summary}
        isLoading={isLoading}
        monthLabel={monthRange.label}
      />

      <CardReportFilters
        search={search}
        onSearch={setSearch}
        onClear={handleClear}
      />

      <CardReportTable rows={filteredRows} isLoading={isLoading} />
    </PageShell>
  )
}
