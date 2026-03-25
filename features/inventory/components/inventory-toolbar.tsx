'use client'

import { Search, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface InventoryToolbarProps {
  search: string
  onSearchChange: (value: string) => void
  onAddProduct: () => void
}

export function InventoryToolbar({ search, onSearchChange, onAddProduct }: InventoryToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="relative max-w-sm flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search by name or SKU…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
      <Button onClick={onAddProduct} className="shrink-0">
        <Plus className="mr-2 h-4 w-4" />
        Add Product
      </Button>
    </div>
  )
}
