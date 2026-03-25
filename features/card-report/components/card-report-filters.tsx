'use client'

import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'

interface CardReportFiltersProps {
  search:    string
  fromDate:  string
  toDate:    string
  onSearch:  (v: string) => void
  onFrom:    (v: string) => void
  onTo:      (v: string) => void
  onClear:   () => void
}

export function CardReportFilters({
  search, fromDate, toDate,
  onSearch, onFrom, onTo, onClear,
}: CardReportFiltersProps) {
  const hasFilters = search || fromDate || toDate

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search card name…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="w-56 pl-9"
        />
      </div>

      {/* Date from */}
      <div className="flex items-center gap-2">
        <label className="text-xs text-muted-foreground">From</label>
        <Input
          type="date"
          value={fromDate}
          onChange={(e) => onFrom(e.target.value)}
          className="w-40"
        />
      </div>

      {/* Date to */}
      <div className="flex items-center gap-2">
        <label className="text-xs text-muted-foreground">To</label>
        <Input
          type="date"
          value={toDate}
          onChange={(e) => onTo(e.target.value)}
          className="w-40"
        />
      </div>

      {/* Clear */}
      {hasFilters && (
        <button
          type="button"
          onClick={onClear}
          className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-red-500/30 hover:text-red-400"
        >
          <X className="h-3.5 w-3.5" />
          Clear
        </button>
      )}
    </div>
  )
}
