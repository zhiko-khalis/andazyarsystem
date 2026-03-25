import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { cardReportApi } from './card-report.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { CardReportData } from '../types/card-report.types'

export const cardReportQueryClient = {
  useCardReport: (from?: string, to?: string): UseQueryResult<CardReportData> =>
    useQuery({
      queryKey: QUERY_KEYS.cardReport.data(from, to),
      queryFn:  () => cardReportApi.getReport(from, to),
      staleTime: 30 * 1000,
    }),
}
