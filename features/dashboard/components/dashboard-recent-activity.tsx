'use client'

import { Activity } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatIQD } from '@/lib/currency'
import type { ActivityItem, ActivityType } from '../types/dashboard.types'

// ── Type badge ────────────────────────────────────────────────────────────────

const TYPE_CONFIG: Record<ActivityType, { label: string; dot: string; amount: string }> = {
  POS:     { label: 'POS',     dot: 'bg-blue-500',   amount: 'text-emerald-400' },
  CARD:    { label: 'Card',    dot: 'bg-yellow-500', amount: 'text-emerald-400' },
  REPAIR:  { label: 'Repair',  dot: 'bg-violet-500', amount: 'text-emerald-400' },
  EXPENSE: { label: 'Expense', dot: 'bg-red-500',    amount: 'text-red-400'    },
}

// ── Skeleton ──────────────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-white/10" />
      <div className="flex-1 space-y-1">
        <div className="h-3.5 w-36 animate-pulse rounded bg-white/10" />
        <div className="h-3 w-20 animate-pulse rounded bg-white/5" />
      </div>
      <div className="h-4 w-16 animate-pulse rounded bg-white/10" />
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

interface DashboardRecentActivityProps {
  activities: ActivityItem[]
  isLoading:  boolean
}

export function DashboardRecentActivity({ activities, isLoading }: DashboardRecentActivityProps) {
  return (
    <div className="rounded-xl border border-white/5 bg-[#1c2128] p-5">
      <h3 className="mb-4 text-sm font-semibold text-white/70">Recent Activity</h3>

      {isLoading ? (
        <div className="divide-y divide-white/5">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)}
        </div>
      ) : activities.length === 0 ? (
        <div className="flex h-36 flex-col items-center justify-center gap-2 text-muted-foreground">
          <Activity className="h-8 w-8 opacity-20" />
          <p className="text-sm">No activity recorded today</p>
        </div>
      ) : (
        <ul className="divide-y divide-white/5">
          {activities.map((item) => {
            const cfg     = TYPE_CONFIG[item.type]
            const d       = new Date(item.createdAt)
            const timeStr = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
            const isExp   = item.type === 'EXPENSE'

            return (
              <li key={item.id} className="flex items-center gap-3 py-3">
                {/* Colour dot */}
                <span className={cn('h-2.5 w-2.5 shrink-0 rounded-full', cfg.dot)} />

                {/* Title + badge */}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white/90">{item.title}</p>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className="text-xs text-white/30">{cfg.label}</span>
                    <span className="text-xs text-white/15">·</span>
                    <span className="text-xs text-white/30">{timeStr}</span>
                  </div>
                </div>

                {/* Amount */}
                <span className={cn('tabular-nums text-sm font-semibold', cfg.amount)}>
                  {isExp ? '−' : '+'}{formatIQD(item.amount)}
                </span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
