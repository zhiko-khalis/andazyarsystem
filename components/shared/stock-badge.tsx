import { Badge } from '@/components/ui/badge'
import { getStockStatus } from '@/lib/stock'

interface StockBadgeProps {
  stock: number
}

export function StockBadge({ stock }: StockBadgeProps) {
  const status = getStockStatus(stock)
  if (status === 'OUT') return <Badge variant="danger">Out of Stock</Badge>
  if (status === 'LOW') return <Badge variant="warning">{stock} — Low Stock</Badge>
  return <Badge variant="success">{stock} in stock</Badge>
}
