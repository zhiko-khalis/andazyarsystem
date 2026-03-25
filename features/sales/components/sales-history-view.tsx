'use client'

import { useState, useMemo } from 'react'
import { History, Eye } from 'lucide-react'
import { formatIQD } from '@/lib/currency'
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { PageShell } from '@/components/shared/page-shell'
import { EmptyState } from '@/components/shared/empty-state'
import { SaleDetailDialog } from './sale-detail-dialog'
import { salesQueryClient } from '../services/sales.client'
import type { SaleListItem } from '../types/sales.types'

function SkeletonRow() {
  return (
    <TableRow>
      {Array.from({ length: 6 }).map((_, i) => (
        <TableCell key={i}><div className="h-4 w-full animate-pulse rounded bg-muted" /></TableCell>
      ))}
    </TableRow>
  )
}

export function SalesHistoryView() {
  const [search, setSearch]   = useState('')
  const [dateFrom, setFrom]   = useState('')
  const [dateTo, setTo]       = useState('')
  const [selected, setSelected] = useState<SaleListItem | null>(null)

  const { data: sales = [], isLoading } = salesQueryClient.useSales()

  const filtered = useMemo(() => {
    let list = sales
    if (search.trim()) {
      const t = search.toLowerCase()
      list = list.filter(
        (s) =>
          s.id.toLowerCase().includes(t) ||
          (s.customer?.name ?? '').toLowerCase().includes(t),
      )
    }
    if (dateFrom) list = list.filter((s) => s.createdAt >= dateFrom)
    if (dateTo)   list = list.filter((s) => s.createdAt <= dateTo + 'T23:59:59')
    return list
  }, [sales, search, dateFrom, dateTo])

  const totalRevenue = filtered.reduce((s, x) => s + x.total, 0)

  return (
    <PageShell
      title="Sales History"
      subtitle={isLoading ? '…' : `${filtered.length} sale${filtered.length !== 1 ? 's' : ''} · ${formatIQD(totalRevenue)} total`}
    >
      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <Input
          placeholder="Search by ID or customer…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => setFrom(e.target.value)}
          className="w-40"
          placeholder="From"
        />
        <Input
          type="date"
          value={dateTo}
          onChange={(e) => setTo(e.target.value)}
          className="w-40"
          placeholder="To"
        />
        {(dateFrom || dateTo || search) && (
          <Button variant="ghost" size="sm" onClick={() => { setSearch(''); setFrom(''); setTo('') }}>
            Clear
          </Button>
        )}
      </div>

      {/* Table */}
      <div className="rounded-xl border bg-card">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice #</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Items</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead className="text-right">Total</TableHead>
              <TableHead className="w-[60px]" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
            ) : filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>
                  <EmptyState icon={History} title="No sales found" description="Adjust your filters or date range" />
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((sale) => (
                <TableRow key={sale.id} className="cursor-pointer hover:bg-muted/40" onClick={() => setSelected(sale)}>
                  <TableCell className="font-mono text-xs font-medium">
                    #{sale.id.slice(0, 8).toUpperCase()}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(sale.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                  </TableCell>
                  <TableCell>{sale.customer?.name ?? <span className="text-muted-foreground">Walk-in</span>}</TableCell>
                  <TableCell>{sale.items.length} item{sale.items.length !== 1 ? 's' : ''}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="capitalize">
                      {sale.paymentMethod.toLowerCase()}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-semibold">{formatIQD(sale.total)}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => { e.stopPropagation(); setSelected(sale) }}>
                      <Eye className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <SaleDetailDialog sale={selected} onClose={() => setSelected(null)} />
    </PageShell>
  )
}
