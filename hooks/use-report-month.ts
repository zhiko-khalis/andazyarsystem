'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  buildMonthOptions,
  getCurrentMonthKey,
  resolveMonthSelection,
  type MonthOption,
  type MonthRange,
} from '@/lib/date-filters'

interface UseReportMonthResult {
  selection: string
  setSelection: (value: string) => void
  monthRange: MonthRange
  monthOptions: MonthOption[]
}

export function useReportMonth(): UseReportMonthResult {
  const [selection, setSelection] = useState('current')
  const [monthTick, setMonthTick] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (selection === 'current') {
        setMonthTick((value) => value + 1)
        return
      }

      const currentKey = getCurrentMonthKey()
      if (selection === currentKey) {
        setSelection('current')
        setMonthTick((value) => value + 1)
      }
    }, 60_000)

    return () => window.clearInterval(interval)
  }, [selection])

  const monthRange = useMemo(
    () => resolveMonthSelection(selection),
    [selection, monthTick],
  )

  const monthOptions = useMemo(() => buildMonthOptions(12), [])

  return {
    selection,
    setSelection,
    monthRange,
    monthOptions,
  }
}
