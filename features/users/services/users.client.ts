import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
  type UseMutationResult,
} from '@tanstack/react-query'
import { usersApi } from './users.api'
import { QUERY_KEYS } from '@/constants/query-keys'
import type { AppUser, UserFormData, UserRole } from '../types/user.types'

type UpdateUserPayload = { id: string; data: { name?: string; email?: string; role?: UserRole; isActive?: boolean } }

export const usersQueryClient = {
  useUsers: (): UseQueryResult<AppUser[]> =>
    useQuery({
      queryKey: QUERY_KEYS.users.list,
      queryFn:  usersApi.getUsers,
    }),

  useCreateUser: (): UseMutationResult<AppUser, Error, UserFormData> => {
    const qc = useQueryClient()
    return useMutation({
      mutationFn: usersApi.createUser,
      onSuccess:  () => qc.invalidateQueries({ queryKey: QUERY_KEYS.users.list }),
    })
  },

  useUpdateUser: (): UseMutationResult<AppUser, Error, UpdateUserPayload> => {
    const qc = useQueryClient()
    return useMutation({
      mutationFn: ({ id, data }) => usersApi.updateUser(id, data),
      onSuccess:  () => qc.invalidateQueries({ queryKey: QUERY_KEYS.users.list }),
    })
  },
}
