'use client'

import { useState, useMemo } from 'react'
import { PageShell } from '@/components/shared/page-shell'
import { formatIQD } from '@/lib/currency'
import { cardReportQueryClient } from '../services/card-report.client'
import { CardReportSummarySection } from './card-report-summary'
import { CardReportFilters } from './card-report-filters'
import { CardReportTable } from './card-report-table'

export function CardReportView() {
  const [search,   setSearch]   = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate,   setToDate]   = useState('')

  const { data, isLoading } = cardReportQueryClient.useCardReport(
    fromDate || undefined,
    toDate   || undefined,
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
    setFromDate('')
    setToDate('')
  }

  const subtitle = isLoading
    ? '…'
    : `${data?.summary.totalSales ?? 0} transactions · ${formatIQD(data?.summary.totalRevenue ?? 0)} total`

  return (
    <PageShell
      title="Card Report"
      subtitle={subtitle}
      backHref="/"
    >
      {/* Summary tiles */}
      <CardReportSummarySection summary={data?.summary} isLoading={isLoading} />

      {/* Filters */}
      <CardReportFilters
        search={search}
        fromDate={fromDate}
        toDate={toDate}
        onSearch={setSearch}
        onFrom={setFromDate}
        onTo={setToDate}
        onClear={handleClear}
      />

      {/* Table */}
      <CardReportTable rows={filteredRows} isLoading={isLoading} />
    </PageShell>
  )
}
