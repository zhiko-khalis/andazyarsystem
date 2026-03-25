import { useQuery, type UseQueryResult } from '@tanstack/react-query'
import { repairReportApi } from './repair-report.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { RepairReportData } from '../types/repair-report.types'

export const repairReportQueryClient = {
  useRepairReport: (from?: string, to?: string): UseQueryResult<RepairReportData> =>
    useQuery({
      queryKey: QUERY_KEYS.repairReport.data(from, to),
      queryFn:  () => repairReportApi.getReport(from, to),
      staleTime: 30 * 1000,
    }),
}
