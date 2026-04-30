export interface DateRange {
  from: string
  to: string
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

export function getStartOfCurrentMonth(): string {
  const now = new Date()
  return toDateInputValue(new Date(now.getFullYear(), now.getMonth(), 1))
}

export function getToday(): string {
  return toDateInputValue(new Date())
}

export function getMonthKey(value: string): string {
  return value.slice(0, 7)
}

export function normalizeDateRange(range: DateRange): DateRange {
  if (range.from <= range.to) {
    return range
  }

  return {
    from: range.to,
    to: range.from,
  }
}
