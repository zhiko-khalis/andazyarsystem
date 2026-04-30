'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  getMonthKey,
  getStartOfCurrentMonth,
  getToday,
  normalizeDateRange,
  type DateRange,
} from '@/lib/date-range'

interface UseMonthlyDateRangeResult {
  range: DateRange
  setFrom: (from: string) => void
  setTo: (to: string) => void
}

export function useMonthlyDateRange(): UseMonthlyDateRangeResult {
  const [range, setRange] = useState<DateRange>(() => ({
    from: getStartOfCurrentMonth(),
    to: getToday(),
  }))

  useEffect(() => {
    const checkForNewMonth = () => {
      const currentMonth = getMonthKey(getToday())
      const rangeMonth = getMonthKey(range.from)

      if (currentMonth !== rangeMonth) {
        setRange({
          from: getStartOfCurrentMonth(),
          to: getToday(),
        })
      }
    }

    const timer = window.setInterval(checkForNewMonth, 60_000)
    return () => window.clearInterval(timer)
  }, [range.from])

  const actions = useMemo(
    () => ({
      setFrom: (from: string) => {
        setRange((prev) => normalizeDateRange({ from, to: prev.to }))
      },
      setTo: (to: string) => {
        setRange((prev) => normalizeDateRange({ from: prev.from, to }))
      },
    }),
    [],
  )

  return { range, ...actions }
}
