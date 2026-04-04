/**
 * Formats POS line items for activity/history titles.
 * Long lists are truncated for display; use `full` for tooltips.
 */

export interface SaleItemForFormat {
  name:     string
  quantity: number
}

export interface FormatSaleItemsOptions {
  /** How many item segments to show before "… +N more" (default 3). */
  maxVisible?: number
  /** Prefix before the item list (default "Product Sale: "). */
  prefix?: string
}

export interface FormatSaleItemsResult {
  /** May be truncated when there are many lines. */
  display: string
  /** Full list, same as display when nothing was truncated. */
  full: string
}

export function formatSaleItems(
  items: SaleItemForFormat[],
  options?: FormatSaleItemsOptions,
): FormatSaleItemsResult {
  const prefix = options?.prefix ?? 'Product Sale: '
  const maxVisible = options?.maxVisible ?? 3

  if (items.length === 0) {
    const fallback = `${prefix}(no items)`
    return { display: fallback, full: fallback }
  }

  const segments = items.map((item) =>
    item.quantity > 1 ? `${item.name} x${item.quantity}` : item.name,
  )
  const fullBody = segments.join(', ')
  const full = prefix + fullBody

  if (segments.length <= maxVisible) {
    return { display: full, full }
  }

  const shown = segments.slice(0, maxVisible).join(', ')
  const more = segments.length - maxVisible
  return {
    display: `${prefix}${shown} … +${more} more`,
    full,
  }
}
