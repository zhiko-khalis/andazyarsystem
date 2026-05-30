'use client'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { formatIQD } from '@/lib/currency'
import type { HourlySlot, DashboardSummary } from '../types/dashboard.types'

// ── Colour palette ─────────────────────────────────────────────────────────────

const PIE_COLORS = {
  POS:    '#3b82f6',   // blue
  CARD:   '#eab308',   // yellow
  REPAIR: '#8b5cf6',   // violet
}

// ── Skeleton ───────────────────────────────────────────────────────────────────

function ChartSkeleton({ height }: { height: number }) {
  return (
    <div
      className="animate-pulse rounded-xl bg-white/5"
      style={{ height }}
    />
  )
}

// ── Hourly area chart ─────────────────────────────────────────────────────────

interface HourlyChartProps {
  data:      HourlySlot[]
  isLoading: boolean
}

export function HourlyRevenueChart({ data, isLoading }: HourlyChartProps) {
  if (isLoading) return <ChartSkeleton height={220} />

  // Only render hours with data ± a small window to keep the chart readable
  const activeHours = data.filter((s) => s.total > 0)
  const chartData   = activeHours.length > 0 ? data : []

  return (
    <div className="rounded-xl border border-white/5 bg-[#1c2128] p-5">
      <h3 className="mb-4 text-sm font-semibold text-white/70">Today&apos;s Revenue by Hour</h3>
      {chartData.length === 0 ? (
        <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
          No sales recorded yet today
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="gPos"    x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={PIE_COLORS.POS}    stopOpacity={0.3} />
                <stop offset="95%" stopColor={PIE_COLORS.POS}    stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gCard"   x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={PIE_COLORS.CARD}   stopOpacity={0.3} />
                <stop offset="95%" stopColor={PIE_COLORS.CARD}   stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gRepair" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={PIE_COLORS.REPAIR} stopOpacity={0.3} />
                <stop offset="95%" stopColor={PIE_COLORS.REPAIR} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="hour"
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
              tickFormatter={(v: string) => `${v}h`}
              interval={3}
            />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
              tickFormatter={(v: number) => formatIQD(v)}
            />
            <Tooltip
              contentStyle={{ background: '#1c2128', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
              labelStyle={{ color: 'rgba(255,255,255,0.6)', fontSize: 12 }}
              itemStyle={{ fontSize: 12 }}
            />
            <Area type="monotone" dataKey="pos"    stroke={PIE_COLORS.POS}    fill="url(#gPos)"    strokeWidth={2} name="POS"    />
            <Area type="monotone" dataKey="card"   stroke={PIE_COLORS.CARD}   fill="url(#gCard)"   strokeWidth={2} name="Card"   />
            <Area type="monotone" dataKey="repair" stroke={PIE_COLORS.REPAIR} fill="url(#gRepair)" strokeWidth={2} name="Repair" />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}

// ── Revenue breakdown pie chart ───────────────────────────────────────────────

interface PieChartProps {
  summary?:  DashboardSummary
  isLoading: boolean
}

export function RevenueBreakdownChart({ summary, isLoading }: PieChartProps) {
  if (isLoading) return <ChartSkeleton height={220} />

  const pieData = [
    { name: 'POS',    value: summary?.posRevenue    ?? 0, color: PIE_COLORS.POS    },
    { name: 'Card',   value: summary?.cardRevenue   ?? 0, color: PIE_COLORS.CARD   },
    { name: 'Repair', value: summary?.repairRevenue ?? 0, color: PIE_COLORS.REPAIR },
  ].filter((d) => d.value > 0)

  return (
    <div className="rounded-xl border border-white/5 bg-[#1c2128] p-5">
      <h3 className="mb-4 text-sm font-semibold text-white/70">Today&apos;s Revenue Breakdown</h3>
      {pieData.length === 0 ? (
        <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
          No revenue data yet today
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
              dataKey="value"
            >
              {pieData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: '#1c2128', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
            />
            <Legend
              formatter={(value) => <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
