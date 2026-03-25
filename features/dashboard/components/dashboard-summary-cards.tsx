'use client'

import { TrendingUp, TrendingDown, Scale, ShoppingBag, CreditCard, Wrench, ShoppingCart } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatIQD } from '@/lib/currency'
import type { DashboardSummary } from '../types/dashboard.types'

interface TileProps {
  label:    string
  value:    string
  sub?:     string
  icon:     React.ReactNode
  color:    string
  isLarge?: boolean
}

function Tile({ label, value, sub, icon, color, isLarge = false }: TileProps) {
  return (
    <div className={cn('flex items-center gap-4 rounded-xl border p-5', color)}>
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-black/20">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-white/60">{label}</p>
        <p className={cn('mt-0.5 font-black text-white', isLarge ? 'text-3xl' : 'text-2xl')}>{value}</p>
        {sub && <p className="truncate text-xs text-white/50">{sub}</p>}
      </div>
    </div>
  )
}

function SkeletonTile() {
  return <div className="h-[88px] animate-pulse rounded-xl border bg-white/5" />
}

interface DashboardSummaryCardsProps {
  summary?:  DashboardSummary
  isLoading: boolean
}

export function DashboardSummaryCards({ summary, isLoading }: DashboardSummaryCardsProps) {
  if (isLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <SkeletonTile key={i} />)}
      </div>
    )
  }

  const s   = summary
  const net = s?.netProfit ?? 0

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Tile
          label="Total Revenue"
          value={formatIQD(s?.totalRevenue ?? 0)}
          sub={`${s?.salesCount ?? 0} sale${s?.salesCount !== 1 ? 's' : ''} today`}
          icon={<TrendingUp  className="h-5 w-5 text-white" />}
          color="border-emerald-700 bg-emerald-700/40"
          isLarge
        />
        <Tile
          label="Total Expenses"
          value={formatIQD(s?.totalExpenses ?? 0)}
          sub={`${s?.expenseCount ?? 0} expense${s?.expenseCount !== 1 ? 's' : ''} today`}
          icon={<TrendingDown className="h-5 w-5 text-white" />}
          color="border-red-700 bg-red-700/40"
          isLarge
        />
        <Tile
          label="Net Profit"
          value={`${net < 0 ? '−' : ''}${formatIQD(Math.abs(net))}`}
          sub="Revenue − Expenses"
          icon={<Scale className="h-5 w-5 text-white" />}
          color={net >= 0 ? 'border-blue-700 bg-blue-700/40' : 'border-orange-700 bg-orange-700/40'}
          isLarge
        />
        <Tile
          label="Total Sales"
          value={String(s?.salesCount ?? 0)}
          sub="transactions today"
          icon={<ShoppingBag className="h-5 w-5 text-white" />}
          color="border-slate-600 bg-slate-700/40"
          isLarge
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Tile
          label="POS Revenue"
          value={formatIQD(s?.posRevenue ?? 0)}
          sub="product sales"
          icon={<ShoppingCart className="h-5 w-5 text-white" />}
          color="border-blue-600/50 bg-blue-600/20"
        />
        <Tile
          label="Card Revenue"
          value={formatIQD(s?.cardRevenue ?? 0)}
          sub="card sales"
          icon={<CreditCard   className="h-5 w-5 text-white" />}
          color="border-yellow-600/50 bg-yellow-600/20"
        />
        <Tile
          label="Repair Revenue"
          value={formatIQD(s?.repairRevenue ?? 0)}
          sub="repair services"
          icon={<Wrench       className="h-5 w-5 text-white" />}
          color="border-violet-600/50 bg-violet-600/20"
        />
      </div>
    </div>
  )
}
