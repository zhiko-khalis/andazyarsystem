export interface MonthRange {
  monthKey: string
  from: string
  to: string
  label: string
}

function pad(value: number): string {
  return String(value).padStart(2, '0')
}

export function toDateInputValue(date: Date): string {
  const year = date.getFullYear()
  const month = pad(date.getMonth() + 1)
  const day = pad(date.getDate())
  return `${year}-${month}-${day}`
}

export function getMonthRange(year: number, monthIndex: number): MonthRange {
  const firstDay = new Date(year, monthIndex, 1)
  const lastDay = new Date(year, monthIndex + 1, 0)

  return {
    monthKey: `${year}-${pad(monthIndex + 1)}`,
    from: toDateInputValue(firstDay),
    to: toDateInputValue(lastDay),
    label: firstDay.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
  }
}

export function getCurrentMonthRange(): MonthRange {
  const now = new Date()
  return getMonthRange(now.getFullYear(), now.getMonth())
}

export function getPreviousMonthRange(): MonthRange {
  const now = new Date()
  return getMonthRange(now.getFullYear(), now.getMonth() - 1)
}

export function getMonthRangeFromKey(monthKey: string): MonthRange {
  const [yearPart, monthPart] = monthKey.split('-')
  const year = Number(yearPart)
  const monthIndex = Number(monthPart) - 1

  if (!Number.isFinite(year) || !Number.isFinite(monthIndex) || monthIndex < 0 || monthIndex > 11) {
    return getCurrentMonthRange()
  }

  return getMonthRange(year, monthIndex)
}

export function getCurrentMonthKey(): string {
  return getCurrentMonthRange().monthKey
}

export function getPrismaDateFilter(from: string, to: string): { gte: Date; lte: Date } {
  const start = new Date(`${from}T00:00:00.000Z`)
  const end = new Date(`${to}T23:59:59.999Z`)
  return start <= end ? { gte: start, lte: end } : { gte: end, lte: start }
}

export function getOptionalPrismaDateFilter(
  from?: string,
  to?: string,
): { gte: Date; lte: Date } | undefined {
  if (!from || !to) {
    return undefined
  }

  const start = new Date(`${from}T00:00:00.000Z`)
  const end = new Date(`${to}T23:59:59.999Z`)

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return undefined
  }

  return start <= end ? { gte: start, lte: end } : { gte: end, lte: start }
}

export function resolveMonthRangeFromParams(from?: string, to?: string): MonthRange {
  if (from && to) {
    const fromDate = new Date(`${from}T00:00:00.000Z`)
    if (!Number.isNaN(fromDate.getTime())) {
      return getMonthRange(fromDate.getFullYear(), fromDate.getMonth())
    }
  }

  return getCurrentMonthRange()
}

export interface MonthOption {
  value: string
  label: string
}

export function buildMonthOptions(monthsBack = 12): MonthOption[] {
  const options: MonthOption[] = [
    { value: 'current', label: 'Current Month' },
    { value: 'previous', label: 'Previous Month' },
  ]

  const now = new Date()
  for (let offset = 2; offset <= monthsBack; offset++) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1)
    const range = getMonthRange(date.getFullYear(), date.getMonth())
    options.push({ value: range.monthKey, label: range.label })
  }

  return options
}

export function resolveMonthSelection(selection: string): MonthRange {
  if (selection === 'current') {
    return getCurrentMonthRange()
  }

  if (selection === 'previous') {
    return getPreviousMonthRange()
  }

  return getMonthRangeFromKey(selection)
}

export function filterByMonth<T extends { createdAt: Date | string }>(
  items: T[],
  monthKey: string,
): T[] {
  return items.filter((item) => {
    const date = typeof item.createdAt === 'string' ? new Date(item.createdAt) : item.createdAt
    const key = `${date.getFullYear()}-${pad(date.getMonth() + 1)}`
    return key === monthKey
  })
}
