'use client'

import { useState, useMemo } from 'react'
import { PackageOpen, TrendingUp, DollarSign, Boxes, AlertTriangle } from 'lucide-react'
import { formatIQD } from '@/lib/currency'
import { getStockStatus } from '@/lib/stock'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { StockBadge } from '@/components/shared/stock-badge'
import { cn } from '@/lib/utils'
import type { InventoryReportSummary, InventoryReportItem } from '../types/reports.types'

// ── Summary strip ─────────────────────────────────────────────────────────────

interface SummaryTileProps {
  label: string
  value: string
  sub?:  string
  icon:  React.ReactNode
  color: string
}

function SummaryTile({ label, value, sub, icon, color }: SummaryTileProps) {
  return (
    <div className={cn('flex items-center gap-3 rounded-xl border p-4', color)}>
      <div className="shrink-0">{icon}</div>
      <div className="min-w-0">
        <p className="truncate text-xs text-muted-foreground">{label}</p>
        <p className="text-lg font-bold">{value}</p>
        {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      </div>
    </div>
  )
}

// ── Skeleton ──────────────────────────────────────────────────────────────────

function SkeletonRow() {
  return (
    <TableRow>
      {Array.from({ length: 8 }).map((_, i) => (
        <TableCell key={i}><div className="h-4 w-full animate-pulse rounded bg-muted" /></TableCell>
      ))}
    </TableRow>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

interface InventoryReportProps {
  report:    InventoryReportSummary | undefined
  isLoading: boolean
}

export function InventoryReport({ report, isLoading }: InventoryReportProps) {
  const [search, setSearch]             = useState('')
  const [category, setCategory]         = useState('All')
  const [lowStockOnly, setLowStockOnly] = useState(false)

  const categories = useMemo(() => {
    if (!report) return ['All']
    const cats = Array.from(new Set(report.items.map((i) => i.category))).sort()
    return ['All', ...cats]
  }, [report])

  const filtered = useMemo((): InventoryReportItem[] => {
    if (!report) return []
    let list = report.items
    if (lowStockOnly) list = list.filter((i) => getStockStatus(i.stock) !== 'OK')
    if (category !== 'All') list = list.filter((i) => i.category === category)
    if (search.trim()) {
      const t = search.toLowerCase()
      list = list.filter(
        (i) => i.name.toLowerCase().includes(t) || i.sku.toLowerCase().includes(t),
      )
    }
    return list
  }, [report, search, category, lowStockOnly])

  // Recompute totals for the filtered view
  const filteredValue  = filtered.reduce((s, i) => s + i.totalValue,      0)
  const filteredCost   = filtered.reduce((s, i) => s + i.totalCost,       0)
  const filteredProfit = filtered.reduce((s, i) => s + i.potentialProfit, 0)
  const filteredUnits  = filtered.reduce((s, i) => s + i.stock,           0)

  return (
    <div className="space-y-5">
      {/* Section title */}
      <div className="flex items-center gap-2">
        <Boxes className="h-5 w-5 text-muted-foreground" />
        <h2 className="text-lg font-semibold">Inventory Report</h2>
      </div>

      {/* Summary tiles */}
      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 animate-pulse rounded-xl border bg-muted/30" />
          ))}
        </div>
      ) : report ? (
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <SummaryTile
            label="Total Stock Value"
            value={formatIQD(report.grandTotalValue)}
            sub={`${report.totalUnits.toLocaleString()} units`}
            icon={<DollarSign className="h-6 w-6 text-emerald-400" />}
            color="border-emerald-500/20 bg-emerald-500/5"
          />
          <SummaryTile
            label="Total Stock Cost"
            value={formatIQD(report.grandTotalCost)}
            sub="what you paid"
            icon={<DollarSign className="h-6 w-6 text-blue-400" />}
            color="border-blue-500/20 bg-blue-500/5"
          />
          <SummaryTile
            label="Potential Profit"
            value={formatIQD(report.grandTotalProfit)}
            sub="if all stock sells"
            icon={<TrendingUp className="h-6 w-6 text-violet-400" />}
            color="border-violet-500/20 bg-violet-500/5"
          />
          <SummaryTile
            label="Stock Alerts"
            value={String(report.outOfStockCount + report.lowStockCount)}
            sub={`${report.outOfStockCount} out · ${report.lowStockCount} low`}
            icon={<AlertTriangle className="h-6 w-6 text-yellow-400" />}
            color={
              report.outOfStockCount + report.lowStockCount > 0
                ? 'border-yellow-500/20 bg-yellow-500/5'
                : 'border-gray-500/10 bg-muted/20'
            }
          />
        </div>
      ) : null}

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder="Search product or SKU…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <button
          type="button"
          onClick={() => setLowStockOnly((v) => !v)}
          className={cn(
            'flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
            lowStockOnly
              ? 'border-yellow-500/60 bg-yellow-500/15 text-yellow-500'
              : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground',
          )}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          Low Stock Only
        </button>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors',
                category === cat
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-primary/40 hover:text-foreground',
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead className="text-right">Unit Price</TableHead>
              <TableHead className="text-right">Unit Cost</TableHead>
              <TableHead className="text-right">Total Value</TableHead>
              <TableHead className="text-right">Total Cost</TableHead>
              <TableHead className="text-right">Pot. Profit</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="py-16 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <PackageOpen className="h-10 w-10 opacity-30" />
                    <p className="text-sm">No products match your filter</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              <>
                {filtered.map((item) => {
                  const status = getStockStatus(item.stock)
                  return (
                    <TableRow
                      key={item.id}
                      className={cn(
                        status === 'OUT' && 'bg-red-500/5',
                        status === 'LOW' && 'bg-yellow-500/5',
                      )}
                    >
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground">{item.sku}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{item.category}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <StockBadge stock={item.stock} />
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatIQD(item.price)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">
                        {formatIQD(item.cost)}
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums text-emerald-500">
                        {formatIQD(item.totalValue)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-muted-foreground">
                        {formatIQD(item.totalCost)}
                      </TableCell>
                      <TableCell className={cn(
                        'text-right font-semibold tabular-nums',
                        item.potentialProfit >= 0 ? 'text-violet-400' : 'text-red-400',
                      )}>
                        {formatIQD(item.potentialProfit)}
                      </TableCell>
                    </TableRow>
                  )
                })}

                {/* ── Totals footer row ── */}
                <TableRow className="border-t-2 bg-muted/20 font-bold">
                  <TableCell colSpan={3} className="text-muted-foreground">
                    {filtered.length} product{filtered.length !== 1 ? 's' : ''}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {filteredUnits.toLocaleString()}
                  </TableCell>
                  <TableCell colSpan={2} />
                  <TableCell className="text-right tabular-nums text-emerald-500">
                    {formatIQD(filteredValue)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums text-muted-foreground">
                    {formatIQD(filteredCost)}
                  </TableCell>
                  <TableCell className={cn(
                    'text-right tabular-nums',
                    filteredProfit >= 0 ? 'text-violet-400' : 'text-red-400',
                  )}>
                    {formatIQD(filteredProfit)}
                  </TableCell>
                </TableRow>
              </>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
