'use client'

import { DollarSign, CreditCard, TrendingUp, CalendarDays } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatIQD } from '@/lib/currency'
import type { CardReportSummary } from '../types/card-report.types'

interface SummaryTileProps {
  label: string
  value: string
  sub?:  string
  icon:  React.ReactNode
  color: string
}

function SummaryTile({ label, value, sub, icon, color }: SummaryTileProps) {
  return (
    <div className={cn('flex items-center gap-4 rounded-xl border p-5', color)}>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-black/20">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-white/60">{label}</p>
        <p className="mt-0.5 text-2xl font-black text-white">{value}</p>
        {sub && <p className="text-xs text-white/50">{sub}</p>}
      </div>
    </div>
  )
}

function SkeletonTile() {
  return <div className="h-24 animate-pulse rounded-xl border bg-muted/20" />
}

interface CardReportSummaryProps {
  summary?:  CardReportSummary
  isLoading: boolean
}

export function CardReportSummarySection({ summary, isLoading }: CardReportSummaryProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonTile key={i} />)}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <SummaryTile
        label="Total Revenue"
        value={formatIQD(summary?.totalRevenue ?? 0)}
        sub="all time"
        icon={<DollarSign className="h-5 w-5 text-white" />}
        color="border-yellow-700 bg-yellow-700/50"
      />
      <SummaryTile
        label="Total Transactions"
        value={String(summary?.totalSales ?? 0)}
        sub="all time"
        icon={<CreditCard className="h-5 w-5 text-white" />}
        color="border-yellow-600 bg-yellow-600/40"
      />
      <SummaryTile
        label="Revenue Today"
        value={formatIQD(summary?.revenueToday ?? 0)}
        sub="today"
        icon={<TrendingUp className="h-5 w-5 text-white" />}
        color="border-amber-700 bg-amber-700/50"
      />
      <SummaryTile
        label="Sales Today"
        value={String(summary?.salesToday ?? 0)}
        sub="today"
        icon={<CalendarDays className="h-5 w-5 text-white" />}
        color="border-amber-600 bg-amber-600/40"
      />
    </div>
  )
}
