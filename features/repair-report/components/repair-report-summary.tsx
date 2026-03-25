'use client'

import { DollarSign, Wrench, TrendingUp, CalendarDays } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatIQD } from '@/lib/currency'
import type { RepairReportSummary } from '../types/repair-report.types'

interface TileProps {
  label: string
  value: string
  sub?:  string
  icon:  React.ReactNode
  color: string
}

function Tile({ label, value, sub, icon, color }: TileProps) {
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

interface RepairReportSummaryProps {
  summary?:  RepairReportSummary
  isLoading: boolean
}

export function RepairReportSummarySection({ summary, isLoading }: RepairReportSummaryProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonTile key={i} />)}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <Tile label="Total Revenue"  value={formatIQD(summary?.totalRevenue  ?? 0)} sub="all time" icon={<DollarSign  className="h-5 w-5 text-white" />} color="border-violet-700 bg-violet-700/50" />
      <Tile label="Total Repairs"  value={String(summary?.totalSales ?? 0)}       sub="all time" icon={<Wrench      className="h-5 w-5 text-white" />} color="border-violet-600 bg-violet-600/40" />
      <Tile label="Revenue Today"  value={formatIQD(summary?.revenueToday  ?? 0)} sub="today"    icon={<TrendingUp  className="h-5 w-5 text-white" />} color="border-purple-700 bg-purple-700/50" />
      <Tile label="Repairs Today"  value={String(summary?.salesToday ?? 0)}       sub="today"    icon={<CalendarDays className="h-5 w-5 text-white" />} color="border-purple-600 bg-purple-600/40" />
    </div>
  )
}
