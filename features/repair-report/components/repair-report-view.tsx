'use client'

import { useState, useMemo } from 'react'
import { PageShell } from '@/components/shared/page-shell'
import { formatIQD } from '@/lib/currency'
import { repairReportQueryClient } from '../services/repair-report.client'
import { RepairReportSummarySection } from './repair-report-summary'
import { RepairReportFilters } from './repair-report-filters'
import { RepairReportTable } from './repair-report-table'

export function RepairReportView() {
  const [search,   setSearch]   = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate,   setToDate]   = useState('')

  const { data, isLoading } = repairReportQueryClient.useRepairReport(
    fromDate || undefined,
    toDate   || undefined,
  )

  const filteredRows = useMemo(() => {
    if (!data?.rows) return []
    if (!search.trim()) return data.rows
    const q = search.toLowerCase()
    return data.rows.filter((r) =>
      r.description.toLowerCase().includes(q) || r.id.toLowerCase().includes(q),
    )
  }, [data?.rows, search])

  function handleClear() {
    setSearch('')
    setFromDate('')
    setToDate('')
  }

  const subtitle = isLoading
    ? '…'
    : `${data?.summary.totalSales ?? 0} repairs · ${formatIQD(data?.summary.totalRevenue ?? 0)} total`

  return (
    <PageShell title="Repair Report" subtitle={subtitle} backHref="/">
      <RepairReportSummarySection summary={data?.summary} isLoading={isLoading} />
      <RepairReportFilters
        search={search} fromDate={fromDate} toDate={toDate}
        onSearch={setSearch} onFrom={setFromDate} onTo={setToDate}
        onClear={handleClear}
      />
      <RepairReportTable rows={filteredRows} isLoading={isLoading} />
    </PageShell>
  )
}
