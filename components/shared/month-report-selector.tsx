'use client'

import type { MonthOption } from '@/lib/date-filters'

interface MonthReportSelectorProps {
  value: string
  options: MonthOption[]
  onChange: (value: string) => void
  className?: string
}

export function MonthReportSelector({
  value,
  options,
  onChange,
  className = '',
}: MonthReportSelectorProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <span className="text-sm font-medium text-muted-foreground">Month</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-md border bg-background px-3 py-2 text-sm"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
